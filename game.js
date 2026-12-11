(()=>{var jp=0,rf=1,t0=2;var Ws=1,e0=2,ba=3,Xs=0,Ln=1,xn=2,dr=0,Sa=1,Kn=2,af=3,of=4,n0=5;var pr=100,i0=101,s0=102,r0=103,a0=104,o0=200,l0=201,c0=202,h0=203,lf=204,cf=205,u0=206,f0=207,d0=208,p0=209,m0=210,g0=211,x0=212,_0=213,y0=214,cc=0,hc=1,uc=2,sa=3,fc=4,dc=5,pc=6,mc=7,Wc=0,v0=1,M0=2,qi=0,hf=1,uf=2,ff=3,df=4,pf=5,mf=6,gf=7;var xf=300,mr=301,wa=302,Xc=303,qc=304,ra=1e3,Hi=1001,gc=1002,on=1003,b0=1004;var $o=1005;var In=1006,Yc=1007;var vs=1008;var Qn=1009,_f=1010,yf=1011,Ea=1012,Zc=1013,Ii=1014,_i=1015,oi=1016,$c=1017,Jc=1018,gr=1020,vf=35902,Mf=35899,bf=1021,Sf=1022,Pi=1023,xs=1026,Ms=1027,Kc=1028,Qc=1029,qs=1030,jc=1031;var th=1033,Jo=33776,Ko=33777,Qo=33778,jo=33779,eh=35840,nh=35841,ih=35842,sh=35843,rh=36196,ah=37492,oh=37496,lh=37488,ch=37489,tl=37490,hh=37491,uh=37808,fh=37809,dh=37810,ph=37811,mh=37812,gh=37813,xh=37814,_h=37815,yh=37816,vh=37817,Mh=37818,bh=37819,Sh=37820,wh=37821,Eh=36492,Th=36494,Ah=36495,Rh=36283,Ch=36284,el=36285,Ih=36286;var mo=2300,xc=2301,oc=2302,Wu=2303,Xu=2400,qu=2401,Yu=2402;var S0=3200;var nl=0,w0=1,Li="",Xn="srgb",go="srgb-linear",xo="linear",Ue="srgb";var lc=7680;var E0=519,T0=512,A0=513,R0=514,wf=515,C0=516,I0=517,Ef=518,Tf=519,Af=35044;var Rf="300 es",mi=2e3,aa=2001;function xx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _x(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function P0(){let n=_o("canvas");return n.style.display="block",n}var pp={},oa=null;function yo(...n){let t="THREE."+n.shift();oa?oa("log",t,...n):console.log(t,...n)}function L0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=L0(n);let t="THREE."+n.shift();if(oa)oa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function se(...n){n=L0(n);let t="THREE."+n.shift();if(oa)oa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function co(...n){let t=n.join(" ");t in pp||(pp[t]=!0,ie(...n))}function D0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var N0={[cc]:cc,[uc]:pc,[fc]:fc,[sa]:dc,[hc]:hc,[pc]:uc,[mc]:mc,[dc]:sa},Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mp=1234567,ho=Math.PI/180,cr=180/Math.PI;function bs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function be(n,t,e){return Math.max(t,Math.min(e,n))}function Cf(n,t){return(n%t+t)%t}function yx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vx(n,t,e){return n!==t?(e-n)/(t-n):0}function uo(n,t,e){return(1-e)*n+e*t}function Mx(n,t,e,i){return uo(n,t,1-Math.exp(-e*i))}function bx(n,t=1){return t-Math.abs(Cf(n,t*2)-t)}function Sx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function wx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ex(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Tx(n,t){return n+Math.random()*(t-n)}function Ax(n){return n*(.5-Math.random())}function Rx(n){n!==void 0&&(mp=n);let t=mp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cx(n){return n*ho}function Ix(n){return n*cr}function Px(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Lx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function If(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dx(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),f=r((t-i)/2),h=a((t-i)/2),d=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*f,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*d,o*u,o*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ph(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(n,t){if(t.constructor===Float32Array)return n;let e=Ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Lf(n,t){if(t.constructor===Float32Array)return n;let e=Ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Lh={DEG2RAD:ho,RAD2DEG:cr,generateUUID:bs,clamp:be,euclideanModulo:Cf,mapLinear:yx,inverseLerp:vx,lerp:uo,damp:Mx,pingpong:bx,smoothstep:Sx,smootherstep:wx,randInt:Ex,randFloat:Tx,randFloatSpread:Ax,seededRandom:Rx,degToRad:Cx,radToDeg:Ix,isPowerOfTwo:Px,ceilPowerOfTwo:Lx,floorPowerOfTwo:If,setQuaternionFromProperEuler:Dx,normalize:Lf,denormalize:Pf},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==d||u!==m){let x=l*h+c*d+u*m+f*v;x<0&&(h=-h,d=-d,m=-m,v=-v,x=-x);let g=1-o;if(x<.9995){let y=Math.acos(x),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+v*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-c*h,t[e+1]=l*m+u*h+c*f-o*d,t[e+2]=c*m+u*d+o*h-l*f,t[e+3]=u*m-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yu.copy(this).projectOnVector(t),this.sub(yu)}reflect(t){return this.sub(yu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new O,gp=new yn,he=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],v=s[0],x=s[3],g=s[6],y=s[1],M=s[4],S=s[7],w=s[2],_=s[5],p=s[8];return r[0]=a*v+o*y+l*w,r[3]=a*x+o*M+l*_,r[6]=a*g+o*S+l*p,r[1]=c*v+u*y+f*w,r[4]=c*x+u*M+f*_,r[7]=c*g+u*S+f*p,r[2]=h*v+d*y+m*w,r[5]=h*x+d*M+m*_,r[8]=h*g+d*S+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*f+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vu.makeScale(t,e)),this}rotate(t){return co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vu.makeRotation(-t)),this}translate(t,e){return co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vu=new he,xp=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_p=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nx(){let n={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=ia(s.r),s.g=ia(s.g),s.b=ia(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[go]:{primaries:t,whitePoint:i,transfer:xo,toXYZ:xp,fromXYZ:_p,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:xp,fromXYZ:_p,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),n}var Re=Nx();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Br,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Br===void 0&&(Br=_o("canvas")),Br.width=t.width,Br.height=t.height;let s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Br}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gs(e[i]/255)*255):e[i]=gs(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ux=0,la=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mu(s[a].image)):r.push(Mu(s[a]))}else r=Mu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Fx=0,bu=new O,Yn=class n extends Vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Hi,s=Hi,r=In,a=vs,o=Pi,l=Qn,c=n.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=bs(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bu).x}get height(){return this.source.getSize(bu).y}get depth(){return this.source.getSize(bu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ra:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ra:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=xf;Yn.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],v=l[2],x=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(d+1)/2,w=(g+1)/2,_=(u+h)/4,p=(f+v)/4,b=(m+x)/4;return M>S&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=_/i,r=p/i):S>w?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=_/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=p/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((x-m)*(x-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(x-m)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new la(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vo=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,m,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,v,x)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,v,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=m,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/kr.setFromMatrixColumn(t,0).length(),r=1/kr.setFromMatrixColumn(t,1).length(),a=1/kr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,m=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,m=c*u,v=c*f;e[0]=h+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,m=c*u,v=c*f;e[0]=h-v*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,m=o*u,v=o*f;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+v,e[1]=l*f,e[5]=v*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=v-h*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+m,e[10]=h-v*f}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+v,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ox,t,zx)}lookAt(t,e,i){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Is.crossVectors(i,ni),Is.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Is.crossVectors(i,ni)),Is.normalize(),Pl.crossVectors(ni,Is),s[0]=Is.x,s[4]=Pl.x,s[8]=ni.x,s[1]=Is.y,s[5]=Pl.y,s[9]=ni.y,s[2]=Is.z,s[6]=Pl.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],v=i[6],x=i[10],g=i[14],y=i[3],M=i[7],S=i[11],w=i[15],_=s[0],p=s[4],b=s[8],C=s[12],I=s[1],D=s[5],N=s[9],z=s[13],P=s[2],W=s[6],X=s[10],H=s[14],J=s[3],V=s[7],$=s[11],it=s[15];return r[0]=a*_+o*I+l*P+c*J,r[4]=a*p+o*D+l*W+c*V,r[8]=a*b+o*N+l*X+c*$,r[12]=a*C+o*z+l*H+c*it,r[1]=u*_+f*I+h*P+d*J,r[5]=u*p+f*D+h*W+d*V,r[9]=u*b+f*N+h*X+d*$,r[13]=u*C+f*z+h*H+d*it,r[2]=m*_+v*I+x*P+g*J,r[6]=m*p+v*D+x*W+g*V,r[10]=m*b+v*N+x*X+g*$,r[14]=m*C+v*z+x*H+g*it,r[3]=y*_+M*I+S*P+w*J,r[7]=y*p+M*D+S*W+w*V,r[11]=y*b+M*N+S*X+w*$,r[15]=y*C+M*z+S*H+w*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],v=t[7],x=t[11],g=t[15],y=l*d-c*h,M=o*d-c*f,S=o*h-l*f,w=a*d-c*u,_=a*h-l*u,p=a*f-o*u;return e*(v*y-x*M+g*S)-i*(m*y-x*w+g*_)+s*(m*M-v*w+g*p)-r*(m*S-v*_+x*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],v=t[13],x=t[14],g=t[15],y=e*o-i*a,M=e*l-s*a,S=e*c-r*a,w=i*l-s*o,_=i*c-r*o,p=s*c-r*l,b=u*v-f*m,C=u*x-h*m,I=u*g-d*m,D=f*x-h*v,N=f*g-d*v,z=h*g-d*x,P=y*z-M*N+S*D+w*I-_*C+p*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/P;return t[0]=(o*z-l*N+c*D)*W,t[1]=(s*N-i*z-r*D)*W,t[2]=(v*p-x*_+g*w)*W,t[3]=(h*_-f*p-d*w)*W,t[4]=(l*I-a*z-c*C)*W,t[5]=(e*z-s*I+r*C)*W,t[6]=(x*S-m*p-g*M)*W,t[7]=(u*p-h*S+d*M)*W,t[8]=(a*N-o*I+c*b)*W,t[9]=(i*I-e*N-r*b)*W,t[10]=(m*_-v*S+g*y)*W,t[11]=(f*S-u*_-d*y)*W,t[12]=(o*C-a*D-l*b)*W,t[13]=(e*D-i*C+s*b)*W,t[14]=(v*M-m*w-x*y)*W,t[15]=(u*w-f*M+h*y)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,v=a*u,x=a*f,g=o*f,y=l*c,M=l*u,S=l*f,w=i.x,_=i.y,p=i.z;return s[0]=(1-(v+g))*w,s[1]=(d+S)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(h+g))*_,s[6]=(x+y)*_,s[7]=0,s[8]=(m+M)*p,s[9]=(x-y)*p,s[10]=(1-(h+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=kr.set(s[0],s[1],s[2]).length(),o=kr.set(s[4],s[5],s[6]).length(),l=kr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,u=1/o,f=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,e.setFromRotationMatrix(wi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===mi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===aa)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===mi)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===aa)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},kr=new O,wi=new ve,Ox=new O(0,0,0),zx=new O(1,1,1),Is=new O,Pl=new O,ni=new O,yp=new ve,vp=new yn,si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vp.setFromEuler(this),this.setFromQuaternion(vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bx=0,Mp=new O,Hr=new yn,hs=new ve,Ll=new O,Qa=new O,kx=new O,Hx=new yn,bp=new O(1,0,0),Sp=new O(0,1,0),wp=new O(0,0,1),Ep={type:"added"},Gx={type:"removed"},Gr={type:"childadded",child:null},Su={type:"childremoved",child:null},Ve=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new si,i=new yn,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new he}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(bp,t)}rotateY(t){return this.rotateOnAxis(Sp,t)}rotateZ(t){return this.rotateOnAxis(wp,t)}translateOnAxis(t,e){return Mp.copy(t).applyQuaternion(this.quaternion),this.position.add(Mp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bp,t)}translateY(t){return this.translateOnAxis(Sp,t)}translateZ(t){return this.translateOnAxis(wp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ll.copy(t):Ll.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Qa,Ll,this.up):hs.lookAt(Ll,Qa,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(hs),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ep),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gx),Su.child=t,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ep),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,kx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,Hx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new O(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var re=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vx={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,i),g=this._getHandJoint(c,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},U0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function wu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=Cf(t,1),e=be(e,0,1),i=be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wu(a,r,t+1/3),this.g=wu(a,r,t),this.b=wu(a,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let i=U0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=ia(t.r),this.g=ia(t.g),this.b=ia(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return Re.workingToColorSpace(On.copy(this),t),Math.round(be(On.r*255,0,255))*65536+Math.round(be(On.g*255,0,255))*256+Math.round(be(On.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Xn){Re.workingToColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(Dl);let i=uo(Ps.h,Dl.h,e),s=uo(Ps.s,Dl.s,e),r=uo(Ps.l,Dl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new bt;bt.NAMES=U0;var bo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Us=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new O,us=new O,Eu=new O,fs=new O,Vr=new O,Wr=new O,Tp=new O,Tu=new O,Au=new O,Ru=new O,Cu=new $e,Iu=new $e,Pu=new $e,ms=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ei.subVectors(s,e),us.subVectors(i,e),Eu.subVectors(t,e);let a=Ei.dot(Ei),o=Ei.dot(us),l=Ei.dot(Eu),c=us.dot(us),u=us.dot(Eu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(a,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Cu.setScalar(0),Iu.setScalar(0),Pu.setScalar(0),Cu.fromBufferAttribute(t,e),Iu.fromBufferAttribute(t,i),Pu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cu,r.x),a.addScaledVector(Iu,r.y),a.addScaledVector(Pu,r.z),a}static isFrontFacing(t,e,i,s){return Ei.subVectors(i,e),us.subVectors(t,e),Ei.cross(us).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ei.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Vr.subVectors(s,i),Wr.subVectors(r,i),Tu.subVectors(t,i);let l=Vr.dot(Tu),c=Wr.dot(Tu);if(l<=0&&c<=0)return e.copy(i);Au.subVectors(t,s);let u=Vr.dot(Au),f=Wr.dot(Au);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Vr,a);Ru.subVectors(t,r);let d=Vr.dot(Ru),m=Wr.dot(Ru);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Wr,o);let x=u*m-d*f;if(x<=0&&f-u>=0&&d-m>=0)return Tp.subVectors(r,s),o=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(Tp,o);let g=1/(x+v+h);return a=v*g,o=h*g,e.copy(i).addScaledVector(Vr,a).addScaledVector(Wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nl.copy(i.boundingBox)),Nl.applyMatrix4(t.matrixWorld),this.union(Nl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ja),Ul.subVectors(this.max,ja),Xr.subVectors(t.a,ja),qr.subVectors(t.b,ja),Yr.subVectors(t.c,ja),Ls.subVectors(qr,Xr),Ds.subVectors(Yr,qr),rr.subVectors(Xr,Yr);let e=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-rr.z,rr.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,rr.z,0,-rr.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-rr.y,rr.x,0];return!Lu(e,Xr,qr,Yr,Ul)||(e=[1,0,0,0,1,0,0,0,1],!Lu(e,Xr,qr,Yr,Ul))?!1:(Fl.crossVectors(Ls,Ds),e=[Fl.x,Fl.y,Fl.z],Lu(e,Xr,qr,Yr,Ul))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new O,new O,new O,new O,new O,new O,new O,new O],Ti=new O,Nl=new Wi,Xr=new O,qr=new O,Yr=new O,Ls=new O,Ds=new O,rr=new O,ja=new O,Ul=new O,Fl=new O,ar=new O;function Lu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ar.fromArray(n,r);let o=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=t.dot(ar),c=e.dot(ar),u=i.dot(ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var pn=new O,Ol=new _t,Wx=0,mn=class extends Vi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Af,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Ph(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ol.fromBufferAttribute(this,e),Ol.applyMatrix3(t),this.setXY(e,Ol.x,Ol.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.array)}};var So=class extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wo=class extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var we=class extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xx=new Wi,to=new O,Du=new O,Xi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;to.subVectors(t,this.center);let e=to.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(to,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(to.copy(t.center).add(Du)),this.expandByPoint(to.copy(t.center).sub(Du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qx=0,pi=new ve,Nu=new Ve,Zr=new O,ii=new Wi,eo=new Wi,En=new O,Je=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xx(t)?wo:So)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new he().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return Nu.lookAt(t),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(ii.min,eo.min),ii.expandByPoint(En),En.addVectors(ii.max,eo.max),ii.expandByPoint(En)):(ii.expandByPoint(eo.min),ii.expandByPoint(eo.max))}ii.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)En.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(En));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)En.fromBufferAttribute(o,c),l&&(Zr.fromBufferAttribute(t,c),En.add(Zr)),s=Math.max(s,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;let u=new O,f=new O,h=new O,d=new _t,m=new _t,v=new _t,x=new O,g=new O;function y(C,I,D){c[C]=c[I]=c[D]=1,u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,I),h.fromBufferAttribute(i,D),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,I),v.fromBufferAttribute(r,D),f.sub(u),h.sub(u),m.sub(d),v.sub(d);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(x.copy(f).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(N),g.copy(h).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(N),o[C].add(x),o[I].add(x),o[D].add(x),l[C].add(g),l[I].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,I=M.length;C<I;++C){let D=M[C],N=D.start,z=D.count;for(let P=N,W=N+z;P<W;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new O,w=new O,_=new O,p=new O;function b(C){_.fromBufferAttribute(s,C),p.copy(_);let I=o[C];S.copy(I),S.sub(_.multiplyScalar(_.dot(I))).normalize(),w.crossVectors(p,I);let N=w.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,N)}for(let C=0,I=i.count;C<I;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,f=new O;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),v=t.getX(h+1),x=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new mn(h,u,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Af,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ap(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ap(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ap(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Wn=new O,ha=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Ph(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.data.array)}},Uu=new O,Yx=new O,Zx=new he,Ai=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Uu.subVectors(i,e).cross(Yx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zx.getNormalMatrix(t),s=this.coplanarPoint(Uu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$x=0,gi=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Sa,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lf,this.blendDst=cf,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=E0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lc,this.stencilZFail=lc,this.stencilZPass=lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ai().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},hr=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$r,no=new O,Jr=new O,Kr=new O,Qr=new _t,io=new _t,F0=new ve,zl=new O,so=new O,Bl=new O,Rp=new _t,Fu=new _t,Cp=new _t,ua=class extends Ve{constructor(t=new hr){if(super(),this.isSprite=!0,this.type="Sprite",$r===void 0){$r=new Je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Eo(e,5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute("position",new ha(i,3,0,!1)),$r.setAttribute("uv",new ha(i,2,3,!1))}this.geometry=$r,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),F0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Kr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;kl(zl.set(-.5,-.5,0),Kr,a,Jr,s,r),kl(so.set(.5,-.5,0),Kr,a,Jr,s,r),kl(Bl.set(.5,.5,0),Kr,a,Jr,s,r),Rp.set(0,0),Fu.set(1,0),Cp.set(1,1);let o=t.ray.intersectTriangle(zl,so,Bl,!1,no);if(o===null&&(kl(so.set(-.5,.5,0),Kr,a,Jr,s,r),Fu.set(0,1),o=t.ray.intersectTriangle(zl,Bl,so,!1,no),o===null))return;let l=t.ray.origin.distanceTo(no);l<t.near||l>t.far||e.push({distance:l,point:no.clone(),uv:ms.getInterpolation(no,zl,so,Bl,Rp,Fu,Cp,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function kl(n,t,e,i,s,r){Qr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(io.x=r*Qr.x-s*Qr.y,io.y=s*Qr.x+r*Qr.y):io.copy(Qr),n.copy(t),n.x+=io.x,n.y+=io.y,n.applyMatrix4(F0)}var ps=new O,Ou=new O,Hl=new O,Gl=new O,fa=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ou.copy(t).add(e).multiplyScalar(.5),Hl.copy(e).sub(t).normalize(),Gl.copy(this.origin).sub(Ou);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hl),o=Gl.dot(this.direction),l=-Gl.dot(Hl),c=Gl.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ou).addScaledVector(Hl,h),d}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let i=ps.dot(this.direction),s=ps.dot(ps)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,x=e.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,S=Math.abs(l),w=Math.abs(c),_=Math.abs(u),p,b,C,I,D,N,z,P,W,X,H,J;if(S>=w&&S>=_?(C=l,N=f,W=m,J=g,l>=0?(p=c,b=u,I=h,D=d,z=v,P=x,X=y,H=M):(p=u,b=c,I=d,D=h,z=x,P=v,X=M,H=y)):w>=_?(C=c,N=h,W=v,J=y,c>=0?(p=u,b=l,I=d,D=f,z=x,P=m,X=M,H=g):(p=l,b=u,I=f,D=d,z=m,P=x,X=g,H=M)):(C=u,N=d,W=x,J=M,u>=0?(p=l,b=c,I=f,D=h,z=m,P=v,X=g,H=y):(p=c,b=l,I=h,D=f,z=v,P=m,X=y,H=g)),C===0)return null;let V=p/C,$=b/C,it=1/C,Ut=I-V*N,G=D-$*N,U=z-V*W,K=P-$*W,j=X-V*J,dt=H-$*J,tt=j*K-dt*U,xt=Ut*dt-G*j,Ht=U*G-K*Ut;if(s){if(tt<0||xt<0||Ht<0)return null}else if((tt<0||xt<0||Ht<0)&&(tt>0||xt>0||Ht>0))return null;let pt=tt+xt+Ht;if(pt===0)return null;let Vt=it*(tt*N+xt*W+Ht*J);return(pt>0?Vt<0:Vt>0)?null:this.at(Vt/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ip=new ve,or=new fa,Vl=new Xi,Pp=new O,Wl=new O,Xl=new O,ql=new O,zu=new O,Yl=new O,Lp=new O,Zl=new O,Ft=class extends Ve{constructor(t=new Je,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(zu.fromBufferAttribute(f,t),a?Yl.addScaledVector(zu,u):Yl.addScaledVector(zu.sub(e),u))}e.add(Yl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(Vl.containsPoint(or.origin)===!1&&(or.intersectSphere(Vl,Pp)===null||or.origin.distanceToSquared(Pp)>(t.far-t.near)**2))&&(Ip.copy(r).invert(),or.copy(t.ray).applyMatrix4(Ip),!(i.boundingBox!==null&&or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let x=h[m],g=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let S=y,w=M;S<w;S+=3){let _=o.getX(S),p=o.getX(S+1),b=o.getX(S+2);s=$l(this,g,t,i,c,u,f,_,p,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let x=m,g=v;x<g;x+=3){let y=o.getX(x),M=o.getX(x+1),S=o.getX(x+2);s=$l(this,a,t,i,c,u,f,y,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let x=h[m],g=a[x.materialIndex],y=Math.max(x.start,d.start),M=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let S=y,w=M;S<w;S+=3){let _=S,p=S+1,b=S+2;s=$l(this,g,t,i,c,u,f,_,p,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let x=m,g=v;x<g;x+=3){let y=x,M=x+1,S=x+2;s=$l(this,a,t,i,c,u,f,y,M,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Jx(n,t,e,i,s,r,a,o){let l;if(t.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Xs,o),l===null)return null;Zl.copy(o),Zl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zl);return c<e.near||c>e.far?null:{distance:c,point:Zl.clone(),object:n}}function $l(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Wl),n.getVertexPosition(l,Xl),n.getVertexPosition(c,ql);let u=Jx(n,t,e,i,Wl,Xl,ql,Lp);if(u){let f=new O;ms.getBarycoord(Lp,Wl,Xl,ql,f),s&&(u.uv=ms.getInterpolatedAttribute(s,o,l,c,f,new _t)),r&&(u.uv1=ms.getInterpolatedAttribute(r,o,l,c,f,new _t)),a&&(u.normal=ms.getInterpolatedAttribute(a,o,l,c,f,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new O,materialIndex:0};ms.getNormal(Wl,Xl,ql,h.normal),u.face=h,u.barycoord=f}return u}var To=class extends Yn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=on,u=on,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var da=class extends mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new ve,Dp=new ve,Jl=[],Np=new Wi,Kx=new ve,ro=new Ft,ao=new Xi,Pn=class extends Ft{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Kx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),Np.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(Np)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),ao.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),t.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),Dp.multiplyMatrices(i,jr),ro.matrixWorld=Dp,ro.raycast(t,Jl);for(let a=0,o=Jl.length;a<o;a++){let l=Jl[a];l.instanceId=r,l.object=this,e.push(l)}Jl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,Kc,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lr=new Xi,Qx=new _t(.5,.5),Kl=new O,Fs=class{constructor(t=new Ai,e=new Ai,i=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],v=r[9],x=r[10],g=r[11],y=r[12],M=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,g-m,w-y).normalize(),s[1].setComponents(c+a,d+u,g+m,w+y).normalize(),s[2].setComponents(c+o,d+f,g+v,w+M).normalize(),s[3].setComponents(c-o,d-f,g-v,w-M).normalize(),i)s[4].setComponents(l,h,x,S).normalize(),s[5].setComponents(c-l,d-h,g-x,w-S).normalize();else if(s[4].setComponents(c-l,d-h,g-x,w-S).normalize(),e===mi)s[5].setComponents(c+l,d+h,g+x,w+S).normalize();else if(e===aa)s[5].setComponents(l,h,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){lr.center.set(0,0,0);let e=Qx.distanceTo(t.center);return lr.radius=.7071067811865476+e,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Kl.x=s.normal.x>0?t.max.x:t.min.x,Kl.y=s.normal.y>0?t.max.y:t.min.y,Kl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Up=new ve,Mc=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Up.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fs),i[s].setFromProjectionMatrix(Up,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var pa=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bc=new O,Sc=new O,Fp=new ve,oo=new fa,Ql=new Xi,Bu=new O,Op=new O,Ao=class extends Ve{constructor(t=new Je,e=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)bc.fromBufferAttribute(e,s-1),Sc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=bc.distanceTo(Sc);t.setAttribute("lineDistance",new we(i,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,t.ray.intersectsSphere(Ql)===!1)return;Fp.copy(s).invert(),oo.copy(t.ray).applyMatrix4(Fp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,x=m-1;v<x;v+=c){let g=u.getX(v),y=u.getX(v+1),M=jl(this,t,oo,l,g,y,v);M&&e.push(M)}if(this.isLineLoop){let v=u.getX(m-1),x=u.getX(d),g=jl(this,t,oo,l,v,x,m-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,x=m-1;v<x;v+=c){let g=jl(this,t,oo,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=jl(this,t,oo,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(bc.fromBufferAttribute(o,s),Sc.fromBufferAttribute(o,r),e.distanceSqToSegment(bc,Sc,Bu,Op)>i)return;Bu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bu);if(!(c<t.near||c>t.far))return{distance:c,point:Op.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var ma=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zp=new ve,Zu=new fa,tc=new Xi,ec=new O,Ro=class extends Ve{constructor(t=new Je,e=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;zp.copy(s).invert(),Zu.copy(t.ray).applyMatrix4(zp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,v=d;m<v;m++){let x=c.getX(m);ec.fromBufferAttribute(f,x),Bp(ec,x,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,v=d;m<v;m++)ec.fromBufferAttribute(f,m),Bp(ec,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bp(n,t,e,i,s,r,a){let o=Zu.distanceSqToPoint(n);if(o<e){let l=new O;Zu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Co=class extends Yn{constructor(t=[],e=mr,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ga=class extends Yn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _s=class extends Yn{constructor(t,e,i=Ii,s,r,a,o=on,l=on,c,u=xs,f=1){if(u!==xs&&u!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new la(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Io=class extends _s{constructor(t,e=Ii,i=mr,s,r,a=on,o=on,l,c=xs){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class n extends Je{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(f,2));function m(v,x,g,y,M,S,w,_,p,b,C){let I=S/p,D=w/b,N=S/2,z=w/2,P=_/2,W=p+1,X=b+1,H=0,J=0,V=new O;for(let $=0;$<X;$++){let it=$*D-z;for(let Ut=0;Ut<W;Ut++){let G=Ut*I-N;V[v]=G*y,V[x]=it*M,V[g]=P,c.push(V.x,V.y,V.z),V[v]=0,V[x]=0,V[g]=_>0?1:-1,u.push(V.x,V.y,V.z),f.push(Ut/p),f.push(1-$/b),H+=1}}for(let $=0;$<b;$++)for(let it=0;it<p;it++){let Ut=h+it+W*$,G=h+it+W*($+1),U=h+(it+1)+W*($+1),K=h+(it+1)+W*$;l.push(Ut,G,K),l.push(G,U,K),J+=6}o.addGroup(d,J,C),d+=J,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Os=class n extends Je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,u=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vn=class n extends Je{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,v=[],x=i/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2));function y(){let S=new O,w=new O,_=0,p=(e-t)/i;for(let b=0;b<=r;b++){let C=[],I=b/r,D=I*(e-t)+t;for(let N=0;N<=s;N++){let z=N/s,P=z*l+o,W=Math.sin(P),X=Math.cos(P);w.x=D*W,w.y=-I*i+x,w.z=D*X,f.push(w.x,w.y,w.z),S.set(W,p,X).normalize(),h.push(S.x,S.y,S.z),d.push(z,1-I),C.push(m++)}v.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let I=v[C][b],D=v[C+1][b],N=v[C+1][b+1],z=v[C][b+1];(t>0||C!==0)&&(u.push(I,D,z),_+=3),(e>0||C!==r-1)&&(u.push(D,N,z),_+=3)}c.addGroup(g,_,0),g+=_}function M(S){let w=m,_=new _t,p=new O,b=0,C=S===!0?t:e,I=S===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,x*I,0),h.push(0,I,0),d.push(.5,.5),m++;let D=m;for(let N=0;N<=s;N++){let P=N/s*l+o,W=Math.cos(P),X=Math.sin(P);p.x=C*X,p.y=x*I,p.z=C*W,f.push(p.x,p.y,p.z),h.push(0,I,0),_.x=W*.5+.5,_.y=X*.5*I+.5,d.push(_.x,_.y),m++}for(let N=0;N<s;N++){let z=w+N,P=D+N;S===!0?u.push(P,P+1,z):u.push(P+1,P,z),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gn=class n extends vn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lo=class n extends Je{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new O,S=new O,w=new O;for(let _=0;_<e.length;_+=3)d(e[_+0],M),d(e[_+1],S),d(e[_+2],w),l(M,S,w,y)}function l(y,M,S,w){let _=w+1,p=[];for(let b=0;b<=_;b++){p[b]=[];let C=y.clone().lerp(S,b/_),I=M.clone().lerp(S,b/_),D=_-b;for(let N=0;N<=D;N++)N===0&&b===_?p[b][N]=C:p[b][N]=C.clone().lerp(I,N/D)}for(let b=0;b<_;b++)for(let C=0;C<2*(_-b)-1;C++){let I=Math.floor(C/2);C%2===0?(h(p[b][I+1]),h(p[b+1][I]),h(p[b][I])):(h(p[b][I+1]),h(p[b+1][I+1]),h(p[b+1][I]))}}function c(y){let M=new O;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let y=new O;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let S=x(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(S,1-w)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let M=a[y+0],S=a[y+2],w=a[y+4],_=Math.max(M,S,w),p=Math.min(M,S,w);_>.9&&p<.1&&(M<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,M){let S=y*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function m(){let y=new O,M=new O,S=new O,w=new O,_=new _t,p=new _t,b=new _t;for(let C=0,I=0;C<r.length;C+=9,I+=6){y.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),_.set(a[I+0],a[I+1]),p.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),w.copy(y).add(M).add(S).divideScalar(3);let D=x(w);v(_,I+0,y,D),v(p,I+2,M,D),v(b,I+4,S,D)}}function v(y,M,S,w){w<0&&y.x===1&&(a[M]=y.x-1),S.x===0&&S.z===0&&(a[M]=w/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Do=class n extends Lo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new _t:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new ve;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xa=class extends ri{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wc=class extends xa{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Df(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var kp=new O,Hp=new O,ku=new Df,Hu=new Df,Gu=new Df,Ec=class extends ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Hp.subVectors(s[0],s[1]).add(s[0]),c=Hp);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(kp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=kp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),ku.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,v,x),Hu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,v,x),Gu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,v,x)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Hu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Gu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(ku.calc(l),Hu.calc(l),Gu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function jx(n,t){let e=1-n;return e*e*t}function t_(n,t){return 2*(1-n)*n*t}function e_(n,t){return n*n*t}function fo(n,t,e,i){return jx(n,t)+t_(n,e)+e_(n,i)}function n_(n,t){let e=1-n;return e*e*e*t}function i_(n,t){let e=1-n;return 3*e*e*n*t}function s_(n,t){return 3*(1-n)*n*n*t}function r_(n,t){return n*n*n*t}function po(n,t,e,i,s){return n_(n,t)+i_(n,e)+s_(n,i)+r_(n,s)}var No=class extends ri{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(po(t,s.x,r.x,a.x,o.x),po(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends ri{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(po(t,s.x,r.x,a.x,o.x),po(t,s.y,r.y,a.y,o.y),po(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends ri{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends ri{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends ri{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fo(t,s.x,r.x,a.x),fo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends ri{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(fo(t,s.x,r.x,a.x),fo(t,s.y,r.y,a.y),fo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Gp(o,l.x,c.x,u.x,f.x),Gp(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},$u=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:Ec,CubicBezierCurve:No,CubicBezierCurve3:Tc,EllipseCurve:xa,LineCurve:Uo,LineCurve3:Ac,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:Rc,SplineCurve:Oo}),Cc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $u[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new $u[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zo=class extends Cc{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Uo(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Fo(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new No(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Oo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new xa(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zs=class extends zo{constructor(t){super(t),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new zo().fromJSON(s))}return this}};function a_(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=O0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=u_(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=n[h],m=n[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Bo(r,a,e,o,l,c,0),a}function O0(n,t,e,i,s){let r;if(s===b_(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Vp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Vp(a/i|0,n[a],n[a+1],r);return r&&_a(r,r.next)&&(Ho(r),r=r.next),r}function ur(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_a(e,e.next)||tn(e.prev,e,e.next)===0)){if(Ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Bo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&g_(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?l_(n,i,s,r):o_(n)){t.push(l.i,n.i,c.i),Ho(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=c_(ur(n),t),Bo(n,t,e,i,s,r,2)):a===2&&h_(n,t,e,i,s,r):Bo(ur(n),t,e,i,s,r,1);break}}}function o_(n){let t=n.prev,e=n,i=n.next;if(tn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&lo(s,o,r,l,a,c,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function l_(n,t,e,i){let s=n.prev,r=n,a=n.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,f,h),v=Math.max(o,l,c),x=Math.max(u,f,h),g=Ju(d,m,t,e,i),y=Ju(v,x,t,e,i),M=n.prevZ,S=n.nextZ;for(;M&&M.z>=g&&S&&S.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=x&&M!==s&&M!==a&&lo(o,u,l,f,c,h,M.x,M.y)&&tn(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=v&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&lo(o,u,l,f,c,h,S.x,S.y)&&tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=x&&M!==s&&M!==a&&lo(o,u,l,f,c,h,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=x&&S!==s&&S!==a&&lo(o,u,l,f,c,h,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function c_(n,t){let e=n;do{let i=e.prev,s=e.next.next;!_a(i,s)&&B0(i,e,e.next,s)&&ko(i,s)&&ko(s,i)&&(t.push(i.i,e.i,s.i),Ho(e),Ho(e.next),e=n=s),e=e.next}while(e!==n);return ur(e)}function h_(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y_(a,o)){let l=k0(a,o);a=ur(a,a.next),l=ur(l,l.next),Bo(a,t,e,i,s,r,0),Bo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function u_(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=O0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(__(c))}s.sort(f_);for(let r=0;r<s.length;r++)e=d_(s[r],e);return e}function f_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function d_(n,t){let e=p_(n,t);if(!e)return t;let i=k0(e,n);return ur(i,i.next),ur(e,e.next)}function p_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(_a(n,e))return e;do{if(_a(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&z0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);ko(e,n)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&m_(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function m_(n,t){return tn(n.prev,n,t.prev)<0&&tn(t.next,n,n.next)<0}function g_(n,t,e,i){let s=n;do s.z===0&&(s.z=Ju(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,x_(s)}function x_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Ju(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function __(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function z0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function lo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&z0(n,t,e,i,s,r,a,o)}function y_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!v_(n,t)&&(ko(n,t)&&ko(t,n)&&M_(n,t)&&(tn(n.prev,n,t.prev)||tn(n,t.prev,t))||_a(n,t)&&tn(n.prev,n,n.next)>0&&tn(t.prev,t,t.next)>0)}function tn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _a(n,t){return n.x===t.x&&n.y===t.y}function B0(n,t,e,i){let s=ic(tn(n,t,e)),r=ic(tn(n,t,i)),a=ic(tn(e,i,n)),o=ic(tn(e,i,t));return!!(s!==r&&a!==o||s===0&&nc(n,e,t)||r===0&&nc(n,i,t)||a===0&&nc(e,n,i)||o===0&&nc(e,t,i))}function nc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ic(n){return n>0?1:n<0?-1:0}function v_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&B0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ko(n,t){return tn(n.prev,n,n.next)<0?tn(n,t,n.next)>=0&&tn(n,n.prev,t)>=0:tn(n,t,n.prev)<0||tn(n,n.next,t)<0}function M_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function k0(n,t){let e=Ku(n.i,n.x,n.y),i=Ku(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Vp(n,t,e,i){let s=Ku(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ku(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b_(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Qu=class{static triangulate(t,e,i=2){return a_(t,e,i)}},Gi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wp(t),Xp(i,t);let a=t.length;e.forEach(Wp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Xp(i,e[l]);let o=Qu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Go=class n extends Je{constructor(t=new zs([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:S_,M,S=!1,w,_,p,b;if(g){M=g.getSpacedPoints(u),S=!0,h=!1;let rt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,rt),_=new O,p=new O,b=new O}h||(x=0,d=0,m=0,v=0);let C=o.extractPoints(c),I=C.shape,D=C.holes;if(!Gi.isClockWise(I)){I=I.reverse();for(let rt=0,vt=D.length;rt<vt;rt++){let mt=D[rt];Gi.isClockWise(mt)&&(D[rt]=mt.reverse())}}function z(rt){let mt=10000000000000001e-36,Ct=rt[0];for(let wt=1;wt<=rt.length;wt++){let oe=wt%rt.length,Xt=rt[oe],xe=Xt.x-Ct.x,le=Xt.y-Ct.y,_e=xe*xe+le*le,B=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Ct.x),Math.abs(Ct.y)),rn=mt*B*B;if(_e<=rn){rt.splice(oe,1),wt--;continue}Ct=Xt}}z(I),D.forEach(z);let P=D.length,W=I;for(let rt=0;rt<P;rt++){let vt=D[rt];I=I.concat(vt)}function X(rt,vt,mt){return vt||se("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(vt,mt)}let H=I.length;function J(rt,vt,mt){let Ct,wt,oe,Xt=rt.x-vt.x,xe=rt.y-vt.y,le=mt.x-rt.x,_e=mt.y-rt.y,B=Xt*Xt+xe*xe,rn=Xt*_e-xe*le;if(Math.abs(rn)>Number.EPSILON){let fe=Math.sqrt(B),De=Math.sqrt(le*le+_e*_e),Pt=vt.x-xe/fe,an=vt.y+Xt/fe,ee=mt.x-_e/De,ce=mt.y+le/De,L=((ee-Pt)*_e-(ce-an)*le)/(Xt*_e-xe*le);Ct=Pt+Xt*L-rt.x,wt=an+xe*L-rt.y;let E=Ct*Ct+wt*wt;if(E<=2)return new _t(Ct,wt);oe=Math.sqrt(E/2)}else{let fe=!1;Xt>Number.EPSILON?le>Number.EPSILON&&(fe=!0):Xt<-Number.EPSILON?le<-Number.EPSILON&&(fe=!0):Math.sign(xe)===Math.sign(_e)&&(fe=!0),fe?(Ct=-xe,wt=Xt,oe=Math.sqrt(B)):(Ct=Xt,wt=xe,oe=Math.sqrt(B/2))}return new _t(Ct/oe,wt/oe)}let V=[];for(let rt=0,vt=W.length,mt=vt-1,Ct=rt+1;rt<vt;rt++,mt++,Ct++)mt===vt&&(mt=0),Ct===vt&&(Ct=0),V[rt]=J(W[rt],W[mt],W[Ct]);let $=[],it,Ut=V.concat();for(let rt=0,vt=P;rt<vt;rt++){let mt=D[rt];it=[];for(let Ct=0,wt=mt.length,oe=wt-1,Xt=Ct+1;Ct<wt;Ct++,oe++,Xt++)oe===wt&&(oe=0),Xt===wt&&(Xt=0),it[Ct]=J(mt[Ct],mt[oe],mt[Xt]);$.push(it),Ut=Ut.concat(it)}let G;if(x===0)G=Gi.triangulateShape(W,D);else{let rt=[],vt=[];for(let mt=0;mt<x;mt++){let Ct=mt/x,wt=d*Math.cos(Ct*Math.PI/2),oe=m*Math.sin(Ct*Math.PI/2)+v;for(let Xt=0,xe=W.length;Xt<xe;Xt++){let le=X(W[Xt],V[Xt],oe);xt(le.x,le.y,-wt),Ct===0&&rt.push(le)}for(let Xt=0,xe=P;Xt<xe;Xt++){let le=D[Xt];it=$[Xt];let _e=[];for(let B=0,rn=le.length;B<rn;B++){let fe=X(le[B],it[B],oe);xt(fe.x,fe.y,-wt),Ct===0&&_e.push(fe)}Ct===0&&vt.push(_e)}}G=Gi.triangulateShape(rt,vt)}let U=G.length,K=m+v;for(let rt=0;rt<H;rt++){let vt=h?X(I[rt],Ut[rt],K):I[rt];S?(p.copy(w.normals[0]).multiplyScalar(vt.x),_.copy(w.binormals[0]).multiplyScalar(vt.y),b.copy(M[0]).add(p).add(_),xt(b.x,b.y,b.z)):xt(vt.x,vt.y,0)}for(let rt=1;rt<=u;rt++)for(let vt=0;vt<H;vt++){let mt=h?X(I[vt],Ut[vt],K):I[vt];S?(p.copy(w.normals[rt]).multiplyScalar(mt.x),_.copy(w.binormals[rt]).multiplyScalar(mt.y),b.copy(M[rt]).add(p).add(_),xt(b.x,b.y,b.z)):xt(mt.x,mt.y,f/u*rt)}for(let rt=x-1;rt>=0;rt--){let vt=rt/x,mt=d*Math.cos(vt*Math.PI/2),Ct=m*Math.sin(vt*Math.PI/2)+v;for(let wt=0,oe=W.length;wt<oe;wt++){let Xt=X(W[wt],V[wt],Ct);xt(Xt.x,Xt.y,f+mt)}for(let wt=0,oe=D.length;wt<oe;wt++){let Xt=D[wt];it=$[wt];for(let xe=0,le=Xt.length;xe<le;xe++){let _e=X(Xt[xe],it[xe],Ct);S?xt(_e.x,_e.y+M[u-1].y,M[u-1].x+mt):xt(_e.x,_e.y,f+mt)}}}j(),dt();function j(){let rt=s.length/3;if(h){let vt=0,mt=H*vt;for(let Ct=0;Ct<U;Ct++){let wt=G[Ct];Ht(wt[2]+mt,wt[1]+mt,wt[0]+mt)}vt=u+x*2,mt=H*vt;for(let Ct=0;Ct<U;Ct++){let wt=G[Ct];Ht(wt[0]+mt,wt[1]+mt,wt[2]+mt)}}else{for(let vt=0;vt<U;vt++){let mt=G[vt];Ht(mt[2],mt[1],mt[0])}for(let vt=0;vt<U;vt++){let mt=G[vt];Ht(mt[0]+H*u,mt[1]+H*u,mt[2]+H*u)}}i.addGroup(rt,s.length/3-rt,0)}function dt(){let rt=s.length/3,vt=0;tt(W,vt),vt+=W.length;for(let mt=0,Ct=D.length;mt<Ct;mt++){let wt=D[mt];tt(wt,vt),vt+=wt.length}i.addGroup(rt,s.length/3-rt,1)}function tt(rt,vt){let mt=rt.length;for(;--mt>=0;){let Ct=mt,wt=mt-1;wt<0&&(wt=rt.length-1);for(let oe=0,Xt=u+x*2;oe<Xt;oe++){let xe=H*oe,le=H*(oe+1),_e=vt+Ct+xe,B=vt+wt+xe,rn=vt+wt+le,fe=vt+Ct+le;pt(_e,B,rn,fe)}}}function xt(rt,vt,mt){l.push(rt),l.push(vt),l.push(mt)}function Ht(rt,vt,mt){Vt(rt),Vt(vt),Vt(mt);let Ct=s.length/3,wt=y.generateTopUV(i,s,Ct-3,Ct-2,Ct-1);Wt(wt[0]),Wt(wt[1]),Wt(wt[2])}function pt(rt,vt,mt,Ct){Vt(rt),Vt(vt),Vt(Ct),Vt(vt),Vt(mt),Vt(Ct);let wt=s.length/3,oe=y.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);Wt(oe[0]),Wt(oe[1]),Wt(oe[3]),Wt(oe[1]),Wt(oe[2]),Wt(oe[3])}function Vt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function Wt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return w_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $u[s.type]().fromJSON(s)),new n(i,t.options)}},S_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new _t(r,a),new _t(o,l),new _t(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new _t(a,1-l),new _t(c,1-f),new _t(h,1-m),new _t(v,1-g)]:[new _t(o,1-l),new _t(u,1-f),new _t(d,1-m),new _t(x,1-g)]}};function w_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bs=class n extends Lo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ri=class n extends Je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],m=[],v=[],x=[];for(let g=0;g<u;g++){let y=g*h-a;for(let M=0;M<c;M++){let S=M*f-r;m.push(S,-y,0),v.push(0,0,1),x.push(M/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,S=y+c*(g+1),w=y+1+c*(g+1),_=y+1+c*g;d.push(M,S,_),d.push(S,w,_)}this.setIndex(d),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Vo=class n extends Je{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,d=new O,m=new _t;for(let v=0;v<=s;v++){for(let x=0;x<=i;x++){let g=r+x/i*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}f+=h}for(let v=0;v<s;v++){let x=v*(i+1);for(let g=0;g<i;g++){let y=g+x,M=y,S=y+i+1,w=y+i+2,_=y+1;o.push(M,S,_),o.push(S,w,_)}}this.setIndex(o),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wo=class n extends Je{constructor(t=new zs([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(a,2));function c(u){let f=s.length/3,h=u.extractPoints(e),d=h.shape,m=h.holes;Gi.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,g=m.length;x<g;x++){let y=m[x];Gi.isClockWise(y)===!0&&(m[x]=y.reverse())}let v=Gi.triangulateShape(d,m);for(let x=0,g=m.length;x<g;x++){let y=m[x];d=d.concat(y)}for(let x=0,g=d.length;x<g;x++){let y=d[x];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let x=0,g=v.length;x<g;x++){let y=v[x],M=y[0]+f,S=y[1]+f,w=y[2]+f;i.push(M,S,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return E_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function E_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(qp(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function zn(n){let t={};for(let e=0;e<n.length;e++){let i=xr(n[e]);for(let s in i)t[s]=i[s]}return t}function qp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function T_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var H0={clone:xr,merge:zn},A_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A_,this.fragmentShader=R_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=T_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new he().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ic=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ys=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var en=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pc=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lc=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ta(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xu,endingEnd:Xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qu:r=t,o=2*e-i;break;case Yu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:a=t,l=2*i-e;break;case Yu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,x=v*m,g=-h*x+2*h*v-h*m,y=(1+h)*x+(-1.5-2*h)*v+(-.5+h)*m+1,M=(-1-d)*x+(1.5+d)*v+.5*m,S=d*x-d*v;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+y*a[c+w]+M*a[l+w]+S*a[f+w];return r}},Nc=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Uc=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fc=class extends ks{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-e)/(s-e),v=1-m;for(let x=0;x!==o;++x)r[x]=a[c+x]*v+a[l+x]*m;return r}let h=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],x=a[l+m],g=d*h+m*2,y=f[g],M=f[g+1],S=t*h+m*2,w=u[S],_=u[S+1],p=I_(i,e,y,w,s);r[m]=G0(p,v,M,_,x)}return r}};function G0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function C_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function I_(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=G0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=C_(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),sc(t.settings)&&(i.settings={inTangents:ta(t.settings.inTangents,Array),outTangents:ta(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case xc:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break;case Wu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;sc(this.settings)&&(Yp(this.settings.inTangents,t),Yp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;sc(this.settings)&&(Zp(this.settings.inTangents,t),Zp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_x(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let m=0;m!==i;++m){let v=e[f+m];if(v!==e[h+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Zp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=xc;var Hs=class extends ai{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=mo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="color";var zc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};zc.prototype.ValueTypeName="number";var Bc=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xo=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends ai{constructor(t,e,i){super(t,e,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=mo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};kc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},V0=new Hc,Gc=class{constructor(t){this.manager=t!==void 0?t:V0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qo=class extends fr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vu=new ve,$p=new O,Jp=new O,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$p.setFromMatrixPosition(t.matrixWorld),e.position.copy($p),Jp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Vu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===aa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rc=new O,ac=new yn,ki=new O,Yo=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rc,ac,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(rc,ac,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new O,Kp=new _t,Qp=new _t,qn=class extends Yo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z)}getViewSize(t,e){return this.getViewBounds(t,Kp,Qp),e.subVectors(Qp,Kp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ho*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ju=class extends ya{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=cr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},va=class extends fr{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ju}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},tf=class extends ya{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}},Ci=class extends fr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Vs=class extends Yo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ef=class extends ya{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new ef}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ea=-90,na=1,Ma=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(ea,na,t,e);s.layers=this.layers,this.add(s);let r=new qn(ea,na,t,e);r.layers=this.layers,this.add(r);let a=new qn(ea,na,t,e);a.layers=this.layers,this.add(a);let o=new qn(ea,na,t,e);o.layers=this.layers,this.add(o);let l=new qn(ea,na,t,e);l.layers=this.layers,this.add(l);let c=new qn(ea,na,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Vc=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uf="\\[\\]\\.:\\/",P_=new RegExp("["+Uf+"]","g"),Ff="[^"+Uf+"]",L_="[^"+Uf.replace("\\.","")+"]",D_=/((?:WC+[\/:])*)/.source.replace("WC",Ff),N_=/(WCOD+)?/.source.replace("WCOD",L_),U_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),F_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),O_=new RegExp("^"+D_+N_+U_+F_+"$"),z_=["material","materials","bones","map"],nf=class{constructor(t,e,i){let s=i||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P_,"")}static parseTrackName(t){let e=O_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);z_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=nf;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yw=new Float32Array(1);var sf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Of(n,t,e,i){let s=B_(i);switch(e){case bf:return n*t;case Kc:return n*t/s.components*s.byteLength;case Qc:return n*t/s.components*s.byteLength;case qs:return n*t*2/s.components*s.byteLength;case jc:return n*t*2/s.components*s.byteLength;case Sf:return n*t*3/s.components*s.byteLength;case Pi:return n*t*4/s.components*s.byteLength;case th:return n*t*4/s.components*s.byteLength;case Jo:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qo:case jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:case sh:return Math.max(n,16)*Math.max(t,8)/4;case eh:case ih:return Math.max(n,8)*Math.max(t,8)/2;case rh:case ah:case lh:case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oh:case tl:case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Eh:case Th:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case el:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function B_(n){switch(n){case Qn:case _f:return{byteLength:1,components:1};case Ea:case yf:case oi:return{byteLength:2,components:1};case $c:case Jc:return{byteLength:2,components:4};case Ii:case Zc:case _i:return{byteLength:4,components:1};case vf:case Mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function um(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function W_(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let v=f[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var X_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q_=`#ifdef USE_ALPHAHASH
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
#endif`,Y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K_=`#ifdef USE_AOMAP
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
#endif`,Q_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j_=`#ifdef USE_BATCHING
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
#endif`,ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ey=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sy=`#ifdef USE_IRIDESCENCE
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
#endif`,ry=`#ifdef USE_BUMPMAP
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
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,py=`#define PI 3.141592653589793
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
} // validated`,my=`vec3 transformedNormal = objectNormal;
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
#endif`,gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vy="gl_FragColor = linearToOutputTexel( gl_FragColor );",My=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,by=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Py=`#ifdef USE_GRADIENTMAP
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
}`,Ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fy=`#ifdef USE_ENVMAP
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
#endif`,Oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,By=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hy=`PhysicalMaterial material;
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
#endif`,Gy=`uniform sampler2D dfgLUT;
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
}`,Vy=`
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
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ky=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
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
#endif`,r1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,L1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform float backgroundBlurriness;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,K1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,j1=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:X_,alphahash_pars_fragment:q_,alphamap_fragment:Y_,alphamap_pars_fragment:Z_,alphatest_fragment:$_,alphatest_pars_fragment:J_,aomap_fragment:K_,aomap_pars_fragment:Q_,batching_pars_vertex:j_,batching_vertex:ty,begin_vertex:ey,beginnormal_vertex:ny,bsdfs:iy,iridescence_fragment:sy,bumpmap_pars_fragment:ry,clipping_planes_fragment:ay,clipping_planes_pars_fragment:oy,clipping_planes_pars_vertex:ly,clipping_planes_vertex:cy,color_fragment:hy,color_pars_fragment:uy,color_pars_vertex:fy,color_vertex:dy,common:py,defaultnormal_vertex:my,displacementmap_pars_vertex:gy,displacementmap_vertex:xy,emissivemap_fragment:_y,emissivemap_pars_fragment:yy,colorspace_fragment:vy,colorspace_pars_fragment:My,envmap_fragment:by,envmap_common_pars_fragment:Sy,envmap_pars_fragment:wy,envmap_pars_vertex:Ey,envmap_physical_pars_fragment:Fy,envmap_vertex:Ty,fog_vertex:Ay,fog_pars_vertex:Ry,fog_fragment:Cy,fog_pars_fragment:Iy,gradientmap_pars_fragment:Py,lightmap_pars_fragment:Ly,lights_lambert_fragment:Dy,lights_lambert_pars_fragment:Ny,lights_pars_begin:Uy,lights_toon_fragment:Oy,lights_toon_pars_fragment:zy,lights_phong_fragment:By,lights_phong_pars_fragment:ky,lights_physical_fragment:Hy,lights_physical_pars_fragment:Gy,lights_fragment_begin:Vy,lights_fragment_maps:Wy,lights_fragment_end:Xy,lightprobes_pars_fragment:qy,logdepthbuf_fragment:Yy,logdepthbuf_pars_fragment:Zy,logdepthbuf_pars_vertex:$y,logdepthbuf_vertex:Jy,map_fragment:Ky,map_pars_fragment:Qy,map_particle_fragment:jy,map_particle_pars_fragment:t1,metalnessmap_fragment:e1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:a1,morphtarget_vertex:o1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:h1,normal_pars_vertex:u1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:x1,opaque_fragment:_1,packing:y1,premultiplied_alpha_fragment:v1,project_vertex:M1,dithering_fragment:b1,dithering_pars_fragment:S1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:E1,shadowmap_pars_fragment:T1,shadowmap_pars_vertex:A1,shadowmap_vertex:R1,shadowmask_pars_fragment:C1,skinbase_vertex:I1,skinning_pars_vertex:P1,skinning_vertex:L1,skinnormal_vertex:D1,specularmap_fragment:N1,specularmap_pars_fragment:U1,tonemapping_fragment:F1,tonemapping_pars_fragment:O1,transmission_fragment:z1,transmission_pars_fragment:B1,uv_pars_fragment:k1,uv_pars_vertex:H1,uv_vertex:G1,worldpos_vertex:V1,background_vert:W1,background_frag:X1,backgroundCube_vert:q1,backgroundCube_frag:Y1,cube_vert:Z1,cube_frag:$1,depth_vert:J1,depth_frag:K1,distance_vert:Q1,distance_frag:j1,equirect_vert:tv,equirect_frag:ev,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:av,meshlambert_frag:ov,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:fv,meshphong_frag:dv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:_v,points_frag:yv,shadow_vert:vv,shadow_frag:Mv,sprite_vert:bv,sprite_frag:Sv},zt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Zi={basic:{uniforms:zn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:zn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:zn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:zn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:zn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:zn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:zn([zt.points,zt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:zn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:zn([zt.common,zt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:zn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:zn([zt.sprite,zt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:zn([zt.common,zt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:zn([zt.lights,zt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Zi.physical={uniforms:zn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var Dh={r:0,b:0,g:0},wv=new ve,fm=new he;fm.set(-1,0,0,0,1,0,0,0,1);function Ev(n,t,e,i,s,r){let a=new bt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let S=y.backgroundBlurriness>0;M=t.get(M,S)}return M}function m(y){let M=!1,S=d(y);S===null?x(a,o):S&&S.isColor&&(x(S,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,M){let S=d(M);S&&S.isCubeTexture?(c===void 0&&(c=new Ft(new Fe(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:xr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,_,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fm),c.material.toneMapped=Re.getTransfer(S.colorSpace)!==Ue,(u!==S||f!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ft(new Ri(2,2),new xi({name:"BackgroundMaterial",uniforms:xr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Re.getTransfer(S.colorSpace)!==Ue,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,M){y.getRGB(Dh,Nf(n)),e.buffers.color.setClear(Dh.r,Dh.g,Dh.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,x(a,o)},render:m,addToRenderList:v,dispose:g}}function Tv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,N,z,P,W){let X=!1,H=f(D,P,z,N);r!==H&&(r=H,c(r.object)),X=d(D,P,z,W),X&&m(D,P,z,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(D,N,z,P),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function f(D,N,z,P){let W=P.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let H=D.isInstancedMesh===!0?D.id:0,J=X[H];J===void 0&&(J={},X[H]=J);let V=J[z.id];V===void 0&&(V={},J[z.id]=V);let $=V[W];return $===void 0&&($=h(l()),V[W]=$),$}function h(D){let N=[],z=[],P=[];for(let W=0;W<e;W++)N[W]=0,z[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,N,z,P){let W=r.attributes,X=N.attributes,H=0,J=z.getAttributes();for(let V in J)if(J[V].location>=0){let it=W[V],Ut=X[V];if(Ut===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Ut=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Ut=D.instanceColor)),it===void 0||it.attribute!==Ut||Ut&&it.data!==Ut.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function m(D,N,z,P){let W={},X=N.attributes,H=0,J=z.getAttributes();for(let V in J)if(J[V].location>=0){let it=X[V];it===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(it=D.instanceColor));let Ut={};Ut.attribute=it,it&&it.data&&(Ut.data=it.data),W[V]=Ut,H++}r.attributes=W,r.attributesNum=H,r.index=P}function v(){let D=r.newAttributes;for(let N=0,z=D.length;N<z;N++)D[N]=0}function x(D){g(D,0)}function g(D,N){let z=r.newAttributes,P=r.enabledAttributes,W=r.attributeDivisors;z[D]=1,P[D]===0&&(n.enableVertexAttribArray(D),P[D]=1),W[D]!==N&&(n.vertexAttribDivisor(D,N),W[D]=N)}function y(){let D=r.newAttributes,N=r.enabledAttributes;for(let z=0,P=N.length;z<P;z++)N[z]!==D[z]&&(n.disableVertexAttribArray(z),N[z]=0)}function M(D,N,z,P,W,X,H){H===!0?n.vertexAttribIPointer(D,N,z,W,X):n.vertexAttribPointer(D,N,z,P,W,X)}function S(D,N,z,P){v();let W=P.attributes,X=z.getAttributes(),H=N.defaultAttributeValues;for(let J in X){let V=X[J];if(V.location>=0){let $=W[J];if($===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let it=$.normalized,Ut=$.itemSize,G=t.get($);if(G===void 0)continue;let U=G.buffer,K=G.type,j=G.bytesPerElement,dt=K===n.INT||K===n.UNSIGNED_INT||$.gpuType===Zc;if($.isInterleavedBufferAttribute){let tt=$.data,xt=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,Ht=$.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let pt=0;pt<V.locationSize;pt++)g(V.location+pt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let pt=0;pt<V.locationSize;pt++)x(V.location+pt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let pt=0;pt<V.locationSize;pt++)M(V.location+pt,Ut/V.locationSize,K,it,xt*j,(Ht+Ut/V.locationSize*pt)*j,dt)}else{if($.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)g(V.location+tt,$.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let tt=0;tt<V.locationSize;tt++)x(V.location+tt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let tt=0;tt<V.locationSize;tt++)M(V.location+tt,Ut/V.locationSize,K,it,Ut*j,Ut/V.locationSize*tt*j,dt)}}else if(H!==void 0){let it=H[J];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(V.location,it);break;case 3:n.vertexAttrib3fv(V.location,it);break;case 4:n.vertexAttrib4fv(V.location,it);break;default:n.vertexAttrib1fv(V.location,it)}}}}y()}function w(){C();for(let D in i){let N=i[D];for(let z in N){let P=N[z];for(let W in P){let X=P[W];for(let H in X)u(X[H].object),delete X[H];delete P[W]}}delete i[D]}}function _(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let z in N){let P=N[z];for(let W in P){let X=P[W];for(let H in X)u(X[H].object),delete X[H];delete P[W]}}delete i[D.id]}function p(D){for(let N in i){let z=i[N];for(let P in z){let W=z[P];if(W[D.id]===void 0)continue;let X=W[D.id];for(let H in X)u(X[H].object),delete X[H];delete W[D.id]}}}function b(D){for(let N in i){let z=i[N],P=D.isInstancedMesh===!0?D.id:0,W=z[P];if(W!==void 0){for(let X in W){let H=W[X];for(let J in H)u(H[J].object),delete H[J];delete W[X]}delete z[P],Object.keys(z).length===0&&delete i[N]}}}function C(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:x,disableUnusedAttributes:y}}function Av(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Pi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Qn&&p!==_i&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:w,samples:_}}function Cv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ai,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let y=r?0:i,M=y*4,S=g.clippingState||null;l.value=S,S=u(m,h,M,d);for(let w=0;w!==M;++w)S[w]=e[w];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,m){let v=f!==null?f.length:0,x=null;if(v!==0){if(x=l.value,m!==!0||x===null){let g=d+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<g)&&(x=new Float32Array(g));for(let M=0,S=d;M!==v;++M,S+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}var rl=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:dr});r.uniforms.tEquirect.value=e;let a=new Ft(s,r),o=e.minFilter;return e.minFilter===vs&&(e.minFilter=In),new Ma(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},W0=256,Iv=3,Pv=20,dm=256,pm=16,Lv=3,Dv=new O,Nv=new bt,Aa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ma(1,10,null),this._boxMesh=new Ft(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Dv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Nv));let x=new Ma(i,s,u);return x.position.copy(o),x.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(W0,If(t))}_fromTexture(t,e){t.mapping===mr||t.mapping===wa?this._setSize(t.image.length===0?W0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=X0(t,!1,!1),i=Math.log2(t)-Iv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=X0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===mr||t.mapping===wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=q0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uv(),this._integrationMaterial=Fv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Lv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(dm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ov());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function X0(n,t,e){return new rl(n,{minFilter:vs,generateMipmaps:t,type:oi,colorSpace:go,depthBuffer:e})}function al(n,t,e){return new xi({name:n,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Ln,blending:dr,depthTest:!1,depthWrite:!1})}function Uv(){return al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function Fv(){return al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pm}},`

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
	`)}function Ov(){return al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pv}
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
	`)}function q0(){return al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Y0(){return al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Xc||d===qc)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let v=new rl(m.height);return v.fromEquirectangularTexture(n,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Xc||d===qc,v=d===mr||d===wa;if(m||v){let x=e.get(h),g=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Aa(n)),x=m?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let y=h.image;return m&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Aa(n)),x=m?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function o(h,d){return d===Xc?h.mapping=mr:d===qc&&(h.mapping=wa),h}function l(h){let d=0,m=6;for(let v=0;v<m;v++)h[v]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Bv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&co("WebGLRenderer: "+i+" extension not supported."),s}}}function kv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(m){let v=m.attributes;for(let x in v)t.update(v[x],n.ARRAY_BUFFER)}function f(m){let v=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let y=v!==null?v.array.length:x.array.length/3-1,M=x.count>=65535?wo:So,S=new M(Math.ceil(y/3)*6,1),w=S.array;if(v!==null){let p=v.array;g=v.version;for(let b=0,C=0;b<y;b+=3){let I=p[b+0],D=p[b+1],N=p[b+2];w[C++]=I,w[C++]=D,w[C++]=D,w[C++]=N,w[C++]=N,w[C++]=I}}else{g=x.version;for(let p=0,b=0;p<y;p+=3){let C=p+0,I=p+1,D=p+2;w[b++]=C,w[b++]=I,w[b++]=I,w[b++]=D,w[b++]=D,w[b++]=C}}S.version=g;let _=r.get(m);_&&t.remove(_),r.set(m,S)}function h(m){let v=r.get(m);if(v){let x=m.index;x!==null&&v.version<x.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Hv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),e.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),e.update(h,i,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let v=0;for(let x=0;x<d;x++)v+=h[x];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Gv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Vv(n,t,e){let i=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let C=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let S=o.attributes.position.count*M,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*w*4*f),p=new vo(_,S,w,f);p.type=_i,p.needsUpdate=!0;let b=M*4;for(let I=0;I<f;I++){let D=x[I],N=g[I],z=y[I],P=S*w*4*I;for(let W=0;W<D.count;W++){let X=W*b;d===!0&&(s.fromBufferAttribute(D,W),_[P+X+0]=s.x,_[P+X+1]=s.y,_[P+X+2]=s.z,_[P+X+3]=0),m===!0&&(s.fromBufferAttribute(N,W),_[P+X+4]=s.x,_[P+X+5]=s.y,_[P+X+6]=s.z,_[P+X+7]=0),v===!0&&(s.fromBufferAttribute(z,W),_[P+X+8]=s.x,_[P+X+9]=s.y,_[P+X+10]=s.z,_[P+X+11]=z.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new _t(S,w)},i.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Wv(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Xv={[hf]:"LINEAR_TONE_MAPPING",[uf]:"REINHARD_TONE_MAPPING",[ff]:"CINEON_TONE_MAPPING",[df]:"ACES_FILMIC_TONE_MAPPING",[mf]:"AGX_TONE_MAPPING",[gf]:"NEUTRAL_TONE_MAPPING",[pf]:"CUSTOM_TONE_MAPPING"};function qv(n,t,e,i,s,r){let a=new Zn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Je;u.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new we([0,2,0,0,2,0],2));let f=new Ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ft(u,f),d=new Vs(-1,1,1,-1,0,1),m=null,v=null,x=!1,g,y=null,M=[],S=!1;this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let p=0;p<M.length;p++){let b=M[p];b.setSize&&b.setSize(w,_)}},this.setEffects=function(w){M=w,S=M.length>0&&M[0].isRenderPass===!0;let _=a.width,p=a.height;M.length>0&&o===null&&(o=new Zn(_,p,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(_,p,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new _s(_,p),r===!0&&(c.format=Ms,c.type=gr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<M.length;C++){let I=M[C];I.setSize&&I.setSize(_,p),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,_){if(x||w.toneMapping===qi&&M.length===0)return!1;if(y=_,_!==null){let p=_.width,b=_.height;(a.width!==p||a.height!==b)&&this.setSize(p,b)}return S===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=qi,!0},this.hasRenderPass=function(){return S},this.end=function(w,_){w.toneMapping=g,x=!0;let p=a,b=o;for(let C=0;C<M.length;C++){let I=M[C];I.enabled!==!1&&(I.render(w,b,p,_),I.needsSwap!==!1&&(p=b,b=b===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,f.defines={},Re.getTransfer(m)===Ue&&(f.defines.SRGB_TRANSFER="");let C=Xv[v];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,w.setRenderTarget(y),w.render(h,d),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var mm=new Yn,gm=new _s(1,1),xm=new Io(1),_m=new vo,ym=new vc,vm=new Co,Z0=[],$0=[],J0=new Float32Array(16),K0=new Float32Array(9),Q0=new Float32Array(4);function Ra(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Z0[s];if(r===void 0&&(r=new Float32Array(s),Z0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fh(n,t){let e=$0[t];e===void 0&&(e=new Int32Array(t),$0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Yv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function Kv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;Q0.set(i),n.uniformMatrix2fv(this.addr,!1,Q0),bn(e,i)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;K0.set(i),n.uniformMatrix3fv(this.addr,!1,K0),bn(e,i)}}function jv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,i))return;J0.set(i),n.uniformMatrix4fv(this.addr,!1,J0),bn(e,i)}}function tM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function eM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function nM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function iM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function sM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function aM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function oM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function Oh(n){return n.version===0&&(n.compareFunction=Tf,n.needsUpdate=!0),n}function lM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Oh(gm):r=mm,e.setTexture2D(t||r,s)}function cM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ym,s)}function hM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Oh(xm):r=vm,e.setTextureCube(t||r,s)}function uM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_m,s)}function fM(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return $v;case 35666:return Jv;case 35674:return Kv;case 35675:return Qv;case 35676:return jv;case 5124:case 35670:return tM;case 35667:case 35671:return eM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return aM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}function dM(n,t){n.uniform1fv(this.addr,t)}function pM(n,t){let e=Ra(t,this.size,2);n.uniform2fv(this.addr,e)}function mM(n,t){let e=Ra(t,this.size,3);n.uniform3fv(this.addr,e)}function gM(n,t){let e=Ra(t,this.size,4);n.uniform4fv(this.addr,e)}function xM(n,t){let e=Ra(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _M(n,t){let e=Ra(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yM(n,t){let e=Ra(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vM(n,t){n.uniform1iv(this.addr,t)}function MM(n,t){n.uniform2iv(this.addr,t)}function bM(n,t){n.uniform3iv(this.addr,t)}function SM(n,t){n.uniform4iv(this.addr,t)}function wM(n,t){n.uniform1uiv(this.addr,t)}function EM(n,t){n.uniform2uiv(this.addr,t)}function TM(n,t){n.uniform3uiv(this.addr,t)}function AM(n,t){n.uniform4uiv(this.addr,t)}function RM(n,t,e){let i=this.cache,s=t.length,r=Fh(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Oh(gm):a=mm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function CM(n,t,e){let i=this.cache,s=t.length,r=Fh(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ym,r[a])}function IM(n,t,e){let i=this.cache,s=t.length,r=Fh(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Oh(xm):a=vm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function PM(n,t,e){let i=this.cache,s=t.length,r=Fh(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_m,r[a])}function LM(n){switch(n){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return xM;case 35675:return _M;case 35676:return yM;case 5124:case 35670:return vM;case 35667:case 35671:return MM;case 35668:case 35672:return bM;case 35669:case 35673:return SM;case 5125:return wM;case 36294:return EM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return PM}}var kf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fM(e.type)}},Hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=LM(e.type)}},Gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},zf=/(\w+)(\])?(\[|\.)?/g;function j0(n,t){n.seq.push(t),n.map[t.id]=t}function DM(n,t,e){let i=n.name,s=i.length;for(zf.lastIndex=0;;){let r=zf.exec(i),a=zf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){j0(e,c===void 0?new kf(o,n,t):new Hf(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Gf(o),j0(e,f)),e=f}}}var Ta=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);DM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function tm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var NM=37297,UM=0;function FM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var em=new he;function OM(n){Re._getMatrix(em,Re.workingColorSpace,n);let t=`mat3( ${em.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case xo:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+FM(n.getShaderSource(t),o)}else return r}function zM(n,t){let e=OM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var BM={[hf]:"Linear",[uf]:"Reinhard",[ff]:"Cineon",[df]:"ACESFilmic",[mf]:"AgX",[gf]:"Neutral",[pf]:"Custom"};function kM(n,t){let e=BM[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nh=new O;function HM(){Re.getLuminanceCoefficients(Nh);let n=Nh.x.toFixed(4),t=Nh.y.toFixed(4),e=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function VM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function WM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function sl(n){return n!==""}function im(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var XM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(n){return n.replace(XM,qM)}function qM(n,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vf(e)}var YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rm(n){return n.replace(YM,ZM)}function ZM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var $M={[Ws]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function JM(n){return $M[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var KM={[wa]:"ENVMAP_MODE_REFRACTION"};function QM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":KM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jM={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[v0]:"ENVMAP_BLENDING_MIX",[M0]:"ENVMAP_BLENDING_ADD"};function tb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":jM[n.combine]||"ENVMAP_BLENDING_NONE"}function eb(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=JM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=QM(e),f=tb(e),h=GM(e),d=VM(r),m=s.createProgram(),v,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sl).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(sl).join(`
`),x.length>0&&(x+=`
`)):(v=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),x=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Me.tonemapping_pars_fragment:"",e.toneMapping!==qi?kM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,zM("linearToOutputTexel",e.outputColorSpace),HM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sl).join(`
`)),a=Vf(a),a=im(a,e),a=sm(a,e),o=Vf(o),o=im(o,e),o=sm(o,e),a=rm(a),o=rm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===Rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=g+v+a,M=g+x+o,S=tm(s,s.VERTEX_SHADER,y),w=tm(s,s.FRAGMENT_SHADER,M);s.attachShader(m,S),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(I){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(w)||"",P=D.trim(),W=N.trim(),X=z.trim(),H=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,w);else{let V=nm(s,S,"vertex"),$=nm(s,w,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+V+`
`+$)}else P!==""?ie("WebGLProgram: Program Info Log:",P):(W===""||X==="")&&(J=!1);J&&(I.diagnostics={runnable:H,programLog:P,vertexShader:{log:W,prefix:v},fragmentShader:{log:X,prefix:x}})}s.deleteShader(S),s.deleteShader(w),p=new Ta(s,m),b=WM(s,m)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,NM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=UM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}var nb=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Xf(t),e.set(t,i)),i}},Xf=class{constructor(t){this.id=nb++,this.code=t,this.usedTimes=0}};function ib(n){return n===qs||n===tl||n===el}function sb(n,t,e,i,s,r){let a=new Mo,o=new Wf,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,C,I,D,N){let z=I.fog,P=D.geometry,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=t.get(p.envMap||W,X),J=h[p.type],V=i.precision;p.precision!==null&&(V=i.getMaxPrecision(p.precision),V!==p.precision&&ie("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,it=$!==void 0?$.length:0,Ut=0;P.morphAttributes.position!==void 0&&(Ut=1),P.morphAttributes.normal!==void 0&&(Ut=2),P.morphAttributes.color!==void 0&&(Ut=3);let G,U,K,j;if(J){let Ot=Zi[J];G=Ot.vertexShader,U=Ot.fragmentShader}else{G=p.vertexShader,U=p.fragmentShader;let Ot=o.getVertexShaderStage(p),Be=o.getFragmentShaderStage(p);o.update(p,Ot,Be),K=Ot.id,j=Be.id}let dt=n.getRenderTarget(),tt=n.state.buffers.depth.getReversed(),xt=D.isInstancedMesh===!0,Ht=D.isBatchedMesh===!0,pt=!!p.map,Vt=!!p.matcap,Wt=!!H,rt=Wt&&H.isPMREMTexture===!0,vt=!!p.aoMap,mt=!!p.lightMap,Ct=!!p.bumpMap&&p.wireframe===!1,wt=!!p.normalMap,oe=!!p.displacementMap,Xt=!!p.emissiveMap,xe=!!p.metalnessMap,le=!!p.roughnessMap,_e=p.anisotropy>0,B=p.clearcoat>0,rn=p.diffuseRoughness>0,fe=p.dispersion>0,De=p.retroreflectivity>0,Pt=p.iridescence>0,an=p.sheen>0,ee=p.transmission>0,ce=_e&&!!p.anisotropyMap,L=B&&!!p.clearcoatMap,E=B&&!!p.clearcoatNormalMap,Y=B&&!!p.clearcoatRoughnessMap,yt=rn&&!!p.diffuseRoughnessMap,ut=Pt&&!!p.iridescenceMap,Et=Pt&&!!p.iridescenceThicknessMap,Lt=an&&!!p.sheenColorMap,at=an&&!!p.sheenRoughnessMap,lt=!!p.specularMap,At=!!p.specularColorMap,F=!!p.specularIntensityMap,ct=ee&&!!p.transmissionMap,et=ee&&!!p.thicknessMap,Rt=!!p.gradientMap,St=!!p.alphaMap,Tt=p.alphaTest>0,Kt=!!p.alphaHash,ye=!!p.extensions,Mt=qi;p.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let te=rt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,pe={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:G,fragmentShader:U,defines:p.defines,customVertexShaderID:K,customFragmentShaderID:j,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:Ht,batchingColor:Ht&&D._colorsTexture!==null,instancing:xt,instancingColor:xt&&D.instanceColor!==null,instancingMorph:xt&&D.morphTexture!==null,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:pt,matcap:Vt,envMap:Wt,envMapMode:Wt&&H.mapping,envMapPMREM:rt,envMapMaxLod:rt?te.length-1:null,envMapSize:rt?te[0].width:null,aoMap:vt,lightMap:mt,bumpMap:Ct,normalMap:wt,displacementMap:oe,emissiveMap:Xt,normalMapObjectSpace:wt&&p.normalMapType===w0,normalMapTangentSpace:wt&&p.normalMapType===nl,packedNormalMap:wt&&p.normalMapType===nl&&ib(p.normalMap.format),metalnessMap:xe,roughnessMap:le,anisotropy:_e,anisotropyMap:ce,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:rn,diffuseRoughnessMap:yt,dispersion:fe,retroreflection:De,iridescence:Pt,iridescenceMap:ut,iridescenceThicknessMap:Et,sheen:an,sheenColorMap:Lt,sheenRoughnessMap:at,specularMap:lt,specularColorMap:At,specularIntensityMap:F,transmission:ee,transmissionMap:ct,thicknessMap:et,gradientMap:Rt,opaque:p.transparent===!1&&p.blending===Sa&&p.alphaToCoverage===!1,alphaMap:St,alphaTest:Tt,alphaHash:Kt,combine:p.combine,mapUv:pt&&d(p.map.channel),aoMapUv:vt&&d(p.aoMap.channel),lightMapUv:mt&&d(p.lightMap.channel),bumpMapUv:Ct&&d(p.bumpMap.channel),normalMapUv:wt&&d(p.normalMap.channel),displacementMapUv:oe&&d(p.displacementMap.channel),emissiveMapUv:Xt&&d(p.emissiveMap.channel),metalnessMapUv:xe&&d(p.metalnessMap.channel),roughnessMapUv:le&&d(p.roughnessMap.channel),anisotropyMapUv:ce&&d(p.anisotropyMap.channel),clearcoatMapUv:L&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(p.sheenRoughnessMap.channel),specularMapUv:lt&&d(p.specularMap.channel),specularColorMapUv:At&&d(p.specularColorMap.channel),specularIntensityMapUv:F&&d(p.specularIntensityMap.channel),transmissionMapUv:ct&&d(p.transmissionMap.channel),thicknessMapUv:et&&d(p.thicknessMap.channel),alphaMapUv:St&&d(p.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(wt||_e),vertexNormals:!!P.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(pt||St),fog:!!z,useFog:p.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||P.attributes.normal===void 0&&wt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Ut,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:pt&&p.map.isVideoTexture===!0&&Re.getTransfer(p.map.colorSpace)===Ue,decodeVideoTextureEmissive:Xt&&p.emissiveMap.isVideoTexture===!0&&Re.getTransfer(p.emissiveMap.colorSpace)===Ue,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===xn,flipSided:p.side===Ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ye&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&p.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function v(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)b.push(C),b.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(x(b,p),g(b,p),b.push(n.outputColorSpace)),b.push(p.customProgramCacheKey),b.join()}function x(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbes),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let b=h[p.type],C;if(b){let I=Zi[b];C=H0.clone(I.uniforms)}else C=p.uniforms;return C}function M(p,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new eb(n,b,p,s),c.push(C),u.set(b,C)),C}function S(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:_}}function rb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ab(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function om(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,v,x,g){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:x,group:g},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=m,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=x,y.group=g),t++,y}function l(h,d,m,v,x,g,y){y.reversedDepth===!0&&(x=-x);let M=o(h,d,m,v,x,g);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(h,d,m,v,x,g){let y=o(h,d,m,v,x,g);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,d){e.length>1&&e.sort(h||ab),i.length>1&&i.sort(d||om),s.length>1&&s.sort(d||om)}function f(){for(let h=t,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function ob(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new lm,n.set(i,[a])):s>=r.length?(a=new lm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function lb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new bt};break;case"SpotLight":e={position:new O,direction:new O,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var hb=0;function ub(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fb(n){let t=new lb,e=cb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new ve,a=new ve;function o(c){let u=0,f=0,h=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,m=0,v=0,x=0,g=0,y=0,M=0,S=0,w=0,_=0,p=0,b=0,C=0,I=0;c.sort(ub);for(let N=0,z=c.length;N<z;N++){let P=c[N],W=P.color,X=P.intensity,H=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===qs?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=W.r*X,f+=W.g*X,h+=W.b*X;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],X);I++}else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,it=e.get(P);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=it,i.sunShadowMap[m]=J;let Ut=$.getViewportCount();for(let G=0;G<Ut;G++)i.sunShadowMatrix[v+G]=$.getMatrix(G),i.sunShadowCascade[v+G]=$._cascadeData[G];v+=Ut,m++}i.sun[d]=V,d++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,it=e.get(P);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize=$.mapSize,i.directionalShadow[x]=it,i.directionalShadowMap[x]=J,i.directionalShadowMatrix[x]=P.shadow.matrix,w++}i.directional[x]=V,x++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(W).multiplyScalar(X),V.distance=H,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[y]=V;let $=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,$.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[y]=$.matrix,P.castShadow){let it=e.get(P);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize=$.mapSize,i.spotShadow[y]=it,i.spotShadowMap[y]=J,p++}y++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(W).multiplyScalar(X),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=V,M++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let $=P.shadow,it=e.get(P);it.shadowIntensity=$.intensity,it.shadowBias=$.bias,it.shadowNormalBias=$.normalBias,it.shadowRadius=$.radius,it.shadowMapSize=$.mapSize,it.shadowCameraNear=$.camera.near,it.shadowCameraFar=$.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=V,g++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(X),V.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[S]=V,S++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let D=i.hash;(D.sunLength!==d||D.directionalLength!==x||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==M||D.hemiLength!==S||D.numSunShadows!==m||D.numDirectionalShadows!==w||D.numPointShadows!==_||D.numSpotShadows!==p||D.numSpotMaps!==b||D.numLightProbes!==I)&&(i.sun.length=d,i.directional.length=x,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,D.sunLength=d,D.directionalLength=x,D.pointLength=g,D.spotLength=y,D.rectAreaLength=M,D.hemiLength=S,D.numSunShadows=m,D.numDirectionalShadows=w,D.numPointShadows=_,D.numSpotShadows=p,D.numSpotMaps=b,D.numLightProbes=I,i.version=hb++)}function l(c,u){let f=0,h=0,d=0,m=0,v=0,x=0,g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let S=c[y];if(S.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(S.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function cm(n){let t=new fb(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function db(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cm(n),t.set(s,[o])):r>=a.length?(o=new cm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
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
}`,gb=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],xb=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],hm=new ve,il=new O,Bf=new O;function _b(n,t,e){let i=new Fs,s=new _t,r=new _t,a=new $e,o=new Pc,l=new Lc,c={},u=e.maxTextureSize,f={[Xs]:Ln,[Ln]:Xs,[xn]:xn},h=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new Je;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ft(m,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let g=this.type;this.render=function(_,p,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===e0&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let C=n.getRenderTarget(),I=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(dr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=g!==this.type;z&&p.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=_.length;P<W;P++){let X=_[P],H=X.shadow;if(H===void 0){ie("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ba){if(X.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Zn(s.x,s.y,{format:qs,type:oi,minFilter:In,magFilter:In,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new _s(s.x,s.y,_i),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=xs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on}else X.isPointLight?(H.map=new rl(s.x),H.map.depthTexture=new Io(s.x,Ii)):(H.map=new Zn(s.x,s.y),H.map.depthTexture=new _s(s.x,s.y,Ii)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=xs,this.type===Ws?(H.map.depthTexture.compareFunction=V?Ef:wf,H.map.depthTexture.minFilter=In,H.map.depthTexture.magFilter=In):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=on,H.map.depthTexture.magFilter=on);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let $=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,b);let it=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ut=0;Ut<$;Ut++){let G=H.getCamera(Ut);if(X.isPointLight){let U=H.camera,K=H.matrix,j=X.distance||U.far;j!==U.far&&(U.far=j,U.updateProjectionMatrix()),il.setFromMatrixPosition(X.matrixWorld),U.position.copy(il),Bf.copy(U.position),Bf.add(gb[Ut]),U.up.copy(xb[Ut]),U.lookAt(Bf),U.updateMatrixWorld(),K.makeTranslation(-il.x,-il.y,-il.z),hm.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),H._frustum.setFromProjectionMatrix(hm,U.coordinateSystem,U.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Ut),n.clear();else{Ut===0&&(n.setRenderTarget(H.map),n.clear());let U=H.getViewport(Ut);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),N.viewport(a)}i=H.getFrustum(Ut),S(p,b,G,X,it,this.type)}H.isPointLightShadow!==!0&&this.type===ba&&y(H,b),H.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(C,I,D)};function y(_,p){let b=t.update(v);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Zn(s.x,s.y,{format:qs,type:oi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(p,null,b,h,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(p,null,b,d,v,null)}function M(_,p,b,C){let I=null,D=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)I=D;else if(I=b.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let N=I.uuid,z=p.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let W=P[z];W===void 0&&(W=I.clone(),P[z]=W,p.addEventListener("dispose",w)),I=W}if(I.visible=p.visible,I.wireframe=p.wireframe,C===ba?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:f[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=n.properties.get(I);N.light=b}return I}function S(_,p,b,C,I,D){if(_.visible===!1)return;if(_.layers.test(I)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===ba)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let P=t.update(_),W=_.material;if(Array.isArray(W)){let X=P.groups;for(let H=0,J=X.length;H<J;H++){let V=X[H],$=W[V.materialIndex];if($&&$.visible){let it=M(_,$,C,D);_.onBeforeShadow(n,_,p,b,P,it,V),n.renderBufferDirect(b,null,P,it,_,V),_.onAfterShadow(n,_,p,b,P,it,V)}}}else if(W.visible){let X=M(_,W,C,D);_.onBeforeShadow(n,_,p,b,P,X,null),n.renderBufferDirect(b,null,P,X,_,null),_.onAfterShadow(n,_,p,b,P,X,null)}}let z=_.children;for(let P=0,W=z.length;P<W;P++)S(z[P],p,b,C,I,D)}function w(_){_.target.removeEventListener("dispose",w);for(let b in c){let C=c[b],I=_.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}}function yb(n,t){function e(){let F=!1,ct=new $e,et=null,Rt=new $e(0,0,0,0);return{setMask:function(St){et!==St&&!F&&(n.colorMask(St,St,St,St),et=St)},setLocked:function(St){F=St},setClear:function(St,Tt,Kt,ye,Mt){Mt===!0&&(St*=ye,Tt*=ye,Kt*=ye),ct.set(St,Tt,Kt,ye),Rt.equals(ct)===!1&&(n.clearColor(St,Tt,Kt,ye),Rt.copy(ct))},reset:function(){F=!1,et=null,Rt.set(-1,0,0,0)}}}function i(){let F=!1,ct=!1,et=null,Rt=null,St=null;return{setReversed:function(Tt){if(ct!==Tt){let Kt=t.get("EXT_clip_control");Tt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),ct=Tt;let ye=St;St=null,this.setClear(ye)}},getReversed:function(){return ct},setTest:function(Tt){Tt?tt(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(Tt){et!==Tt&&!F&&(n.depthMask(Tt),et=Tt)},setFunc:function(Tt){if(ct&&(Tt=N0[Tt]),Rt!==Tt){switch(Tt){case cc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case sa:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Rt=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){St!==Tt&&(St=Tt,ct&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){F=!1,et=null,Rt=null,St=null,ct=!1}}}function s(){let F=!1,ct=null,et=null,Rt=null,St=null,Tt=null,Kt=null,ye=null,Mt=null;return{setTest:function(te){F||(te?tt(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(te){ct!==te&&!F&&(n.stencilMask(te),ct=te)},setFunc:function(te,pe,Ot){(et!==te||Rt!==pe||St!==Ot)&&(n.stencilFunc(te,pe,Ot),et=te,Rt=pe,St=Ot)},setOp:function(te,pe,Ot){(Tt!==te||Kt!==pe||ye!==Ot)&&(n.stencilOp(te,pe,Ot),Tt=te,Kt=pe,ye=Ot)},setLocked:function(te){F=te},setClear:function(te){Mt!==te&&(n.clearStencil(te),Mt=te)},reset:function(){F=!1,ct=null,et=null,Rt=null,St=null,Tt=null,Kt=null,ye=null,Mt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],v=null,x=!1,g=null,y=null,M=null,S=null,w=null,_=null,p=null,b=new bt(0,0,0),C=0,I=!1,D=null,N=null,z=null,P=null,W=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=J>=2);let $=null,it={},Ut=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),U=new $e().fromArray(Ut),K=new $e().fromArray(G);function j(F,ct,et,Rt){let St=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(F,Tt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<et;Kt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(ct+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Tt}let dt={};dt[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),a.setFunc(sa),Ct(!1),wt(rf),tt(n.CULL_FACE),vt(dr);function tt(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function xt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ht(F,ct){return h[F]!==ct?(n.bindFramebuffer(F,ct),h[F]=ct,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ct),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function pt(F,ct){let et=m,Rt=!1;if(F){et=d.get(ct),et===void 0&&(et=[],d.set(ct,et));let St=F.textures;if(et.length!==St.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,Kt=St.length;Tt<Kt;Tt++)et[Tt]=n.COLOR_ATTACHMENT0+Tt;et.length=St.length,Rt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,Rt=!0);Rt&&n.drawBuffers(et)}function Vt(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let Wt={[pr]:n.FUNC_ADD,[i0]:n.FUNC_SUBTRACT,[s0]:n.FUNC_REVERSE_SUBTRACT};Wt[r0]=n.MIN,Wt[a0]=n.MAX;let rt={[o0]:n.ZERO,[l0]:n.ONE,[c0]:n.SRC_COLOR,[lf]:n.SRC_ALPHA,[m0]:n.SRC_ALPHA_SATURATE,[d0]:n.DST_COLOR,[u0]:n.DST_ALPHA,[h0]:n.ONE_MINUS_SRC_COLOR,[cf]:n.ONE_MINUS_SRC_ALPHA,[p0]:n.ONE_MINUS_DST_COLOR,[f0]:n.ONE_MINUS_DST_ALPHA,[g0]:n.CONSTANT_COLOR,[x0]:n.ONE_MINUS_CONSTANT_COLOR,[_0]:n.CONSTANT_ALPHA,[y0]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(F,ct,et,Rt,St,Tt,Kt,ye,Mt,te){if(F===dr){x===!0&&(xt(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),F!==n0){if(F!==g||te!==I){if((y!==pr||w!==pr)&&(n.blendEquation(n.FUNC_ADD),y=pr,w=pr),te)switch(F){case Sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case of:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:se("WebGLState: Invalid blending: ",F);break}else switch(F){case Sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case af:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",F);break}M=null,S=null,_=null,p=null,b.set(0,0,0),C=0,g=F,I=te}return}St=St||ct,Tt=Tt||et,Kt=Kt||Rt,(ct!==y||St!==w)&&(n.blendEquationSeparate(Wt[ct],Wt[St]),y=ct,w=St),(et!==M||Rt!==S||Tt!==_||Kt!==p)&&(n.blendFuncSeparate(rt[et],rt[Rt],rt[Tt],rt[Kt]),M=et,S=Rt,_=Tt,p=Kt),(ye.equals(b)===!1||Mt!==C)&&(n.blendColor(ye.r,ye.g,ye.b,Mt),b.copy(ye),C=Mt),g=F,I=!1}function mt(F,ct){F.side===xn?xt(n.CULL_FACE):tt(n.CULL_FACE);let et=F.side===Ln;ct&&(et=!et),Ct(et),F.blending===Sa&&F.transparent===!1?vt(dr):vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Rt=F.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function wt(F){F!==jp?(tt(n.CULL_FACE),F!==N&&(F===rf?n.cullFace(n.BACK):F===t0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),N=F}function oe(F){F!==z&&(H&&n.lineWidth(F),z=F)}function Xt(F,ct,et){F?(tt(n.POLYGON_OFFSET_FILL),(P!==ct||W!==et)&&(P=ct,W=et,a.getReversed()&&(ct=-ct,et=-et),n.polygonOffset(ct,et))):xt(n.POLYGON_OFFSET_FILL)}function xe(F){F?tt(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function le(F){F===void 0&&(F=n.TEXTURE0+X-1),$!==F&&(n.activeTexture(F),$=F)}function _e(F,ct,et){et===void 0&&($===null?et=n.TEXTURE0+X-1:et=$);let Rt=it[et];Rt===void 0&&(Rt={type:void 0,texture:void 0},it[et]=Rt),(Rt.type!==F||Rt.texture!==ct)&&($!==et&&(n.activeTexture(et),$=et),n.bindTexture(F,ct||dt[F]),Rt.type=F,Rt.texture=ct)}function B(){let F=it[$];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function rn(){try{n.compressedTexImage2D(...arguments)}catch(F){se("WebGLState:",F)}}function fe(){try{n.compressedTexImage3D(...arguments)}catch(F){se("WebGLState:",F)}}function De(){try{n.texSubImage2D(...arguments)}catch(F){se("WebGLState:",F)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(F){se("WebGLState:",F)}}function an(){try{n.compressedTexSubImage2D(...arguments)}catch(F){se("WebGLState:",F)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(F){se("WebGLState:",F)}}function ce(){try{n.texStorage2D(...arguments)}catch(F){se("WebGLState:",F)}}function L(){try{n.texStorage3D(...arguments)}catch(F){se("WebGLState:",F)}}function E(){try{n.texImage2D(...arguments)}catch(F){se("WebGLState:",F)}}function Y(){try{n.texImage3D(...arguments)}catch(F){se("WebGLState:",F)}}function yt(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function ut(F,ct){f[F]!==ct&&(n.pixelStorei(F,ct),f[F]=ct)}function Et(F){U.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),U.copy(F))}function Lt(F){K.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function at(F,ct){let et=c.get(ct);et===void 0&&(et=new WeakMap,c.set(ct,et));let Rt=et.get(F);Rt===void 0&&(Rt=n.getUniformBlockIndex(ct,F.name),n.uniformBlockBinding(ct,Rt,Rt),et.set(F,Rt))}function lt(F,ct,et){let St=c.get(ct).get(F);l[St]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,et),l[St]=et)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,it={},h={},l={},d=new WeakMap,m=[],v=null,x=!1,g=null,y=null,M=null,S=null,w=null,_=null,p=null,b=new bt(0,0,0),C=0,I=!1,D=null,N=null,z=null,P=null,W=null,U.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:xt,bindFramebuffer:Ht,drawBuffers:pt,useProgram:Vt,setBlending:vt,setMaterial:mt,setFlipSided:Ct,setCullFace:wt,setLineWidth:oe,setPolygonOffset:Xt,setScissorTest:xe,activeTexture:le,bindTexture:_e,unbindTexture:B,compressedTexImage2D:rn,compressedTexImage3D:fe,texImage2D:E,texImage3D:Y,pixelStorei:ut,getParameter:yt,updateUBOMapping:at,uniformBlockBinding:lt,texStorage2D:ce,texStorage3D:L,texSubImage2D:De,texSubImage3D:Pt,compressedTexSubImage2D:an,compressedTexSubImage3D:ee,scissor:Et,viewport:Lt,reset:At}}function vb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,v=new FinalizationRegistry(L=>m.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return x?new OffscreenCanvas(L,E):_o("canvas")}function y(L,E,Y){let yt=1,ut=ce(L);if((ut.width>Y||ut.height>Y)&&(yt=Y/Math.max(ut.width,ut.height)),yt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Et=Math.floor(yt*ut.width),Lt=Math.floor(yt*ut.height);h===void 0&&(h=g(Et,Lt));let at=E?g(Et,Lt):h;return at.width=Et,at.height=Lt,at.getContext("2d").drawImage(L,0,0,Et,Lt),ie("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Et+"x"+Lt+")."),at}else return"data"in L&&ie("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),L;return L}function M(L){return L.generateMipmaps}function S(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,E,Y,yt,ut,Et=!1){if(L!==null){if(n[L]!==void 0)return n[L];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Lt;yt&&(Lt=t.get("EXT_texture_norm16"),Lt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=E;if(E===n.RED&&(Y===n.FLOAT&&(at=n.R32F),Y===n.HALF_FLOAT&&(at=n.R16F),Y===n.UNSIGNED_BYTE&&(at=n.R8),Y===n.UNSIGNED_SHORT&&Lt&&(at=Lt.R16_EXT),Y===n.SHORT&&Lt&&(at=Lt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.R8UI),Y===n.UNSIGNED_SHORT&&(at=n.R16UI),Y===n.UNSIGNED_INT&&(at=n.R32UI),Y===n.BYTE&&(at=n.R8I),Y===n.SHORT&&(at=n.R16I),Y===n.INT&&(at=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(at=n.RG32F),Y===n.HALF_FLOAT&&(at=n.RG16F),Y===n.UNSIGNED_BYTE&&(at=n.RG8),Y===n.UNSIGNED_SHORT&&Lt&&(at=Lt.RG16_EXT),Y===n.SHORT&&Lt&&(at=Lt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RG8UI),Y===n.UNSIGNED_SHORT&&(at=n.RG16UI),Y===n.UNSIGNED_INT&&(at=n.RG32UI),Y===n.BYTE&&(at=n.RG8I),Y===n.SHORT&&(at=n.RG16I),Y===n.INT&&(at=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(at=n.RGB16UI),Y===n.UNSIGNED_INT&&(at=n.RGB32UI),Y===n.BYTE&&(at=n.RGB8I),Y===n.SHORT&&(at=n.RGB16I),Y===n.INT&&(at=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),Y===n.UNSIGNED_INT&&(at=n.RGBA32UI),Y===n.BYTE&&(at=n.RGBA8I),Y===n.SHORT&&(at=n.RGBA16I),Y===n.INT&&(at=n.RGBA32I)),E===n.RGB&&(Y===n.UNSIGNED_SHORT&&Lt&&(at=Lt.RGB16_EXT),Y===n.SHORT&&Lt&&(at=Lt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),E===n.RGBA){let lt=Et?xo:Re.getTransfer(ut);Y===n.FLOAT&&(at=n.RGBA32F),Y===n.HALF_FLOAT&&(at=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(at=lt===Ue?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Lt&&(at=Lt.RGBA16_EXT),Y===n.SHORT&&Lt&&(at=Lt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function p(L,E){let Y;return L?E===null||E===Ii||E===gr?Y=n.DEPTH24_STENCIL8:E===_i?Y=n.DEPTH32F_STENCIL8:E===Ea&&(Y=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ii||E===gr?Y=n.DEPTH_COMPONENT24:E===_i?Y=n.DEPTH_COMPONENT32F:E===Ea&&(Y=n.DEPTH_COMPONENT16),Y}function b(L,E){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function C(L){let E=new WeakRef(L);i.get(L).__ref=E,m.add(E),v.register(L,E,E)}function I(L){let E=i.get(L).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function D(L){z(L.target)}function N(L){P(L.target)}function z(L){L.removeEventListener("dispose",D),I(L),X(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function P(L){L.removeEventListener("dispose",N),I(L),J(L)}function W(){for(let L of m){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):z(E))}m.clear(),f.clear()}function X(L){let E=i.get(L);if(E.__webglInit===void 0)return;let Y=L.source,yt=d.get(Y);if(yt){let ut=yt[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&H(L),Object.keys(yt).length===0&&d.delete(Y)}i.remove(L)}function H(L){let E=i.get(L);n.deleteTexture(E.__webglTexture);let Y=L.source,yt=d.get(Y);delete yt[E.__cacheKey],a.memory.textures--}function J(L){let E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&z(Y),L.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(E.__webglFramebuffer[ut]))for(let Et=0;Et<E.__webglFramebuffer[ut].length;Et++)n.deleteFramebuffer(E.__webglFramebuffer[ut][Et]);else n.deleteFramebuffer(E.__webglFramebuffer[ut]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ut])}else{if(Array.isArray(E.__webglFramebuffer))for(let ut=0;ut<E.__webglFramebuffer.length;ut++)n.deleteFramebuffer(E.__webglFramebuffer[ut]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ut=0;ut<E.__webglColorRenderbuffer.length;ut++)E.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ut]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let yt=L.textures;for(let ut=0,Et=yt.length;ut<Et;ut++){let Lt=i.get(yt[ut]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),a.memory.textures--),i.remove(yt[ut])}i.remove(L)}let V=0;function $(){V=0}function it(){return V}function Ut(L){V=L}function G(){let L=V;return L>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function U(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function K(L,E){let Y=i.get(L);if(L.isVideoTexture&&an(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let yt=L.image;if(yt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function j(L,E){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){mt(Y,L,E);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function dt(L,E){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){mt(Y,L,E);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function tt(L,E){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){Ct(Y,L,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}let xt={[ra]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},Ht={[on]:n.NEAREST,[b0]:n.NEAREST_MIPMAP_NEAREST,[$o]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[Yc]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},pt={[T0]:n.NEVER,[Tf]:n.ALWAYS,[A0]:n.LESS,[wf]:n.LEQUAL,[R0]:n.EQUAL,[Ef]:n.GEQUAL,[C0]:n.GREATER,[I0]:n.NOTEQUAL};function Vt(L,E){if(E.type===_i&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===In||E.magFilter===Yc||E.magFilter===$o||E.magFilter===vs||E.minFilter===In||E.minFilter===Yc||E.minFilter===$o||E.minFilter===vs)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,xt[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,xt[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,xt[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ht[E.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ht[E.minFilter]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==$o&&E.minFilter!==vs||E.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Wt(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",D),C(E));let yt=E.source,ut=d.get(yt);ut===void 0&&(ut={},d.set(yt,ut));let Et=U(E);if(Et!==L.__cacheKey){ut[Et]===void 0&&(ut[Et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ut[Et].usedTimes++;let Lt=ut[L.__cacheKey];Lt!==void 0&&(ut[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&H(E)),L.__cacheKey=Et,L.__webglTexture=ut[Et].texture}return Y}function rt(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function vt(L,E,Y,yt){let Et=L.updateRanges;if(Et.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Y,yt,E.data);else{Et.sort((F,ct)=>F.start-ct.start);let Lt=0;for(let F=1;F<Et.length;F++){let ct=Et[Lt],et=Et[F],Rt=ct.start+ct.count,St=rt(et.start,E.width,4),Tt=rt(ct.start,E.width,4);et.start<=Rt+1&&St===Tt&&rt(et.start+et.count-1,E.width,4)===St?ct.count=Math.max(ct.count,et.start+et.count-ct.start):(++Lt,Et[Lt]=et)}Et.length=Lt+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let F=0,ct=Et.length;F<ct;F++){let et=Et[F],Rt=Math.floor(et.start/4),St=Math.ceil(et.count/4),Tt=Rt%E.width,Kt=Math.floor(Rt/E.width),ye=St,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(n.TEXTURE_2D,0,Tt,Kt,ye,Mt,Y,yt,E.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function mt(L,E,Y){let yt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(yt=n.TEXTURE_3D);let ut=Wt(L,E),Et=E.source;e.bindTexture(yt,L.__webglTexture,n.TEXTURE0+Y);let Lt=i.get(Et);if(Et.version!==Lt.__version||ut===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Mt=Re.getPrimaries(Re.workingColorSpace),te=E.colorSpace===Li?null:Re.getPrimaries(E.colorSpace),pe=E.colorSpace===Li||Mt===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let lt=y(E.image,!1,s.maxTextureSize);lt=ee(E,lt);let At=r.convert(E.format,E.colorSpace),F=r.convert(E.type),ct=_(E.internalFormat,At,F,E.normalized,E.colorSpace,E.isVideoTexture);Vt(yt,E);let et,Rt=E.mipmaps,St=E.isVideoTexture!==!0,Tt=Lt.__version===void 0||ut===!0,Kt=Et.dataReady,ye=b(E,lt);if(E.isDepthTexture)ct=p(E.format===Ms,E.type),Tt&&(St?e.texStorage2D(n.TEXTURE_2D,1,ct,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,ct,lt.width,lt.height,0,At,F,null));else if(E.isDataTexture)if(Rt.length>0){St&&Tt&&e.texStorage2D(n.TEXTURE_2D,ye,ct,Rt[0].width,Rt[0].height);for(let Mt=0,te=Rt.length;Mt<te;Mt++)et=Rt[Mt],St?Kt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,et.width,et.height,At,F,et.data):e.texImage2D(n.TEXTURE_2D,Mt,ct,et.width,et.height,0,At,F,et.data);E.generateMipmaps=!1}else St?(Tt&&e.texStorage2D(n.TEXTURE_2D,ye,ct,lt.width,lt.height),Kt&&vt(E,lt,At,F)):e.texImage2D(n.TEXTURE_2D,0,ct,lt.width,lt.height,0,At,F,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){St&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ye,ct,Rt[0].width,Rt[0].height,lt.depth);for(let Mt=0,te=Rt.length;Mt<te;Mt++)if(et=Rt[Mt],E.format!==Pi)if(At!==null)if(St){if(Kt)if(E.layerUpdates.size>0){let pe=Of(et.width,et.height,E.format,E.type);for(let Ot of E.layerUpdates){let Be=et.data.subarray(Ot*pe/et.data.BYTES_PER_ELEMENT,(Ot+1)*pe/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Ot,et.width,et.height,1,At,Be)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,et.width,et.height,lt.depth,At,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,ct,et.width,et.height,lt.depth,0,et.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,et.width,et.height,lt.depth,At,F,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,ct,et.width,et.height,lt.depth,0,At,F,et.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{St&&Tt&&e.texStorage2D(n.TEXTURE_2D,ye,ct,Rt[0].width,Rt[0].height);for(let Mt=0,te=Rt.length;Mt<te;Mt++)et=Rt[Mt],E.format!==Pi?At!==null?St?Kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,et.width,et.height,At,et.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,ct,et.width,et.height,0,et.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Kt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,et.width,et.height,At,F,et.data):e.texImage2D(n.TEXTURE_2D,Mt,ct,et.width,et.height,0,At,F,et.data)}else if(E.isDataArrayTexture)if(St){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ye,ct,lt.width,lt.height,lt.depth),Kt)if(E.layerUpdates.size>0){let Mt=Of(lt.width,lt.height,E.format,E.type);for(let te of E.layerUpdates){let pe=lt.data.subarray(te*Mt/lt.data.BYTES_PER_ELEMENT,(te+1)*Mt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,lt.width,lt.height,1,At,F,pe)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,F,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ct,lt.width,lt.height,lt.depth,0,At,F,lt.data);else if(E.isData3DTexture)St?(Tt&&e.texStorage3D(n.TEXTURE_3D,ye,ct,lt.width,lt.height,lt.depth),Kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,F,lt.data)):e.texImage3D(n.TEXTURE_3D,0,ct,lt.width,lt.height,lt.depth,0,At,F,lt.data);else if(E.isFramebufferTexture){if(Tt)if(St)e.texStorage2D(n.TEXTURE_2D,ye,ct,lt.width,lt.height);else{let Mt=lt.width,te=lt.height;for(let pe=0;pe<ye;pe++)e.texImage2D(n.TEXTURE_2D,pe,ct,Mt,te,0,At,F,null),Mt>>=1,te>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let Mt=n.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),lt.parentNode!==Mt){Mt.appendChild(lt),f.add(E),Mt.onpaint=te=>{let pe=te.changedElements;for(let Ot of f)pe.includes(Ot.image)&&(Ot.needsUpdate=!0)},Mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,lt);else{let pe=n.RGBA,Ot=n.RGBA,Be=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pe,Ot,Be,lt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(St&&Tt){let Mt=ce(Rt[0]);e.texStorage2D(n.TEXTURE_2D,ye,ct,Mt.width,Mt.height)}for(let Mt=0,te=Rt.length;Mt<te;Mt++)et=Rt[Mt],St?Kt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,At,F,et):e.texImage2D(n.TEXTURE_2D,Mt,ct,At,F,et);E.generateMipmaps=!1}else if(St){if(Tt){let Mt=ce(lt);e.texStorage2D(n.TEXTURE_2D,ye,ct,Mt.width,Mt.height)}Kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,F,lt)}else e.texImage2D(n.TEXTURE_2D,0,ct,At,F,lt);M(E)&&E.mipmapsAutoUpdate===!0&&S(yt),Lt.__version=Et.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ct(L,E,Y){if(E.image.length!==6)return;let yt=Wt(L,E),ut=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Y);let Et=i.get(ut);if(ut.version!==Et.__version||yt===!0){e.activeTexture(n.TEXTURE0+Y);let Lt=Re.getPrimaries(Re.workingColorSpace),at=E.colorSpace===Li?null:Re.getPrimaries(E.colorSpace),lt=E.colorSpace===Li||Lt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let At=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,ct=[];for(let Ot=0;Ot<6;Ot++)!At&&!F?ct[Ot]=y(E.image[Ot],!0,s.maxCubemapSize):ct[Ot]=F?E.image[Ot].image:E.image[Ot],ct[Ot]=ee(E,ct[Ot]);let et=ct[0],Rt=r.convert(E.format,E.colorSpace),St=r.convert(E.type),Tt=_(E.internalFormat,Rt,St,E.normalized,E.colorSpace),Kt=E.isVideoTexture!==!0,ye=Et.__version===void 0||yt===!0,Mt=ut.dataReady,te=b(E,et);Vt(n.TEXTURE_CUBE_MAP,E);let pe;if(E.isDepthTexture){if(Tt=p(E.format===Ms,E.type),ye)if(Kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Tt,et.width,et.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Tt,et.width,et.height,0,Rt,St,null)}else if(At){Kt&&ye&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,Tt,et.width,et.height);for(let Ot=0;Ot<6;Ot++){pe=ct[Ot].mipmaps;for(let Be=0;Be<pe.length;Be++){let Sn=pe[Be];E.format!==Pi?Rt!==null?Kt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Be,0,0,Sn.width,Sn.height,Rt,Sn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Be,Tt,Sn.width,Sn.height,0,Sn.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Be,0,0,Sn.width,Sn.height,Rt,St,Sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Be,Tt,Sn.width,Sn.height,0,Rt,St,Sn.data)}}}else{if(pe=E.mipmaps,Kt&&ye){pe.length>0&&te++;let Ot=ce(ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,Tt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(F){Kt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,ct[Ot].width,ct[Ot].height,Rt,St,ct[Ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Tt,ct[Ot].width,ct[Ot].height,0,Rt,St,ct[Ot].data);for(let Be=0;Be<pe.length;Be++){let Rs=pe[Be].image[Ot].image;Kt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Be+1,0,0,Rs.width,Rs.height,Rt,St,Rs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Be+1,Tt,Rs.width,Rs.height,0,Rt,St,Rs.data)}}else{Kt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,Rt,St,ct[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Tt,Rt,St,ct[Ot]);for(let Be=0;Be<pe.length;Be++){let Sn=pe[Be];Kt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Be+1,0,0,Rt,St,Sn.image[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Be+1,Tt,Rt,St,Sn.image[Ot])}}}M(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Et.__version=ut.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function wt(L,E,Y,yt,ut,Et){let Lt=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),lt=_(Y.internalFormat,Lt,at,Y.normalized,Y.colorSpace),At=i.get(E),F=i.get(Y);if(F.__renderTarget=E,!At.__hasExternalTextures){let ct=Math.max(1,E.width>>Et),et=Math.max(1,E.height>>Et);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,Et,lt,ct,et,E.depth,0,Lt,at,null):e.texImage2D(ut,Et,lt,ct,et,0,Lt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Pt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,ut,F.__webglTexture,0,De(E)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,ut,F.__webglTexture,Et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(L,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){let yt=E.depthTexture,ut=yt&&yt.isDepthTexture?yt.type:null,Et=p(E.stencilBuffer,ut),Lt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(E),Et,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(E),Et,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Et,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,L)}else{let yt=E.textures;for(let ut=0;ut<yt.length;ut++){let Et=yt[ut],Lt=r.convert(Et.format,Et.colorSpace),at=r.convert(Et.type),lt=_(Et.internalFormat,Lt,at,Et.normalized,Et.colorSpace);Pt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(E),lt,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(E),lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,lt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(L,E,Y){let yt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(E.depthTexture);ut.__renderTarget=E;let Et=yt?E.depthTexture.image[0]:E.depthTexture.image;(!ut.__webglTexture||Et.width!==E.width||Et.height!==E.height)&&(Et.width=E.width,Et.height=E.height,E.depthTexture.needsUpdate=!0),yt?tt(E.depthTexture,0):K(E.depthTexture,0);let Lt=ut.__webglTexture,at=De(E),lt=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,At=E.depthTexture.format===Ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===xs)Pt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,lt,Lt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,At,lt,Lt,0);else if(E.depthTexture.format===Ms)Pt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,lt,Lt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,At,lt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(L){let E=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let yt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),yt){let ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,yt.removeEventListener("dispose",ut)};yt.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=yt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let yt=0;yt<6;yt++)Xt(E.__webglFramebuffer[yt],L,yt);else L.texture.mipmaps.length>0?Xt(E.__webglFramebuffer[0],L,0):Xt(E.__webglFramebuffer,L,0);else if(Y){E.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[yt]),E.__webglDepthbuffer[yt]===void 0)E.__webglDepthbuffer[yt]=n.createRenderbuffer(),oe(E.__webglDepthbuffer[yt],L,!1);else{let ut=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=E.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Et)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),oe(E.__webglDepthbuffer,L,!1);else{let ut=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(L,E,Y){let yt=i.get(L);E!==void 0&&wt(yt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&xe(L)}function _e(L){let E=L.texture,Y=i.get(L),yt=i.get(E);L.addEventListener("dispose",N),C(L);let ut=L.textures,Et=L.isWebGLCubeRenderTarget===!0,Lt=ut.length>1;if(Lt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=E.version,a.memory.textures++),Et){Y.__webglFramebuffer=[];for(let at=0;at<6;at++)if(E.mipmaps.length>0){Y.__webglFramebuffer[at]=[];for(let lt=0;lt<E.mipmaps.length;lt++)Y.__webglFramebuffer[at][lt]=n.createFramebuffer()}else Y.__webglFramebuffer[at]=n.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let at=0;at<E.mipmaps.length;at++)Y.__webglFramebuffer[at]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let at=0,lt=ut.length;at<lt;at++){let At=i.get(ut[at]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Pt(L)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let at=0;at<ut.length;at++){let lt=ut[at];Y.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let At=r.convert(lt.format,lt.colorSpace),F=r.convert(lt.type),ct=_(lt.internalFormat,At,F,lt.normalized,lt.colorSpace,L.isXRRenderTarget===!0),et=De(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,ct,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,Y.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Et){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,E);for(let at=0;at<6;at++)if(E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)wt(Y.__webglFramebuffer[at][lt],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else wt(Y.__webglFramebuffer[at],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);M(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let at=0,lt=ut.length;at<lt;at++){let At=ut[at],F=i.get(At),ct=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,F.__webglTexture),Vt(ct,At),wt(Y.__webglFramebuffer,L,At,n.COLOR_ATTACHMENT0+at,ct,0),M(At)&&S(ct)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(at=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,yt.__webglTexture),Vt(at,E),E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)wt(Y.__webglFramebuffer[lt],L,E,n.COLOR_ATTACHMENT0,at,lt);else wt(Y.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,at,0);M(E)?S(at):E.mipmaps.length>0&&n.texParameteri(at,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&xe(L)}function B(L){let E=L.textures;for(let Y=0,yt=E.length;Y<yt;Y++){let ut=E[Y];if(M(ut)&&ut.mipmapsAutoUpdate===!0){let Et=w(L),Lt=i.get(ut).__webglTexture;e.bindTexture(Et,Lt),S(Et),e.unbindTexture()}}}let rn=[];function fe(L){if(L.samples>0){if(Pt(L)===!1){let E=L.textures,Y=L.width,yt=L.height,ut=n.COLOR_BUFFER_BIT,Et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(L),at=E.length>1;if(at)for(let At=0;At<E.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let At=0;At<E.length;At++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);let F=i.get(E[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,Y,yt,0,0,Y,yt,ut,n.NEAREST),l===!0&&(rn.length=0,rn.push(n.COLOR_ATTACHMENT0+At),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&rn.push(Et),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<E.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);let F=i.get(E[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function De(L){return Math.min(s.maxSamples,L.samples)}function Pt(L){let E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function an(L){let E=a.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function ee(L,E){let Y=L.colorSpace,yt=L.format,ut=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==go&&Y!==Li&&(Re.getTransfer(Y)===Ue?(yt!==Pi||ut!==Qn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",Y)),E}function ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=$,this.getTextureUnits=it,this.setTextureUnits=Ut,this.setTexture2D=K,this.setTexture2DArray=j,this.setTexture3D=dt,this.setTextureCube=tt,this.rebindTextures=le,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Pt,this.dispose=W}function Mb(n,t){function e(i,s=Li){let r,a=Re.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_f)return n.BYTE;if(i===yf)return n.SHORT;if(i===Ea)return n.UNSIGNED_SHORT;if(i===Zc)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===bf)return n.ALPHA;if(i===Sf)return n.RGB;if(i===Pi)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Ms)return n.DEPTH_STENCIL;if(i===Kc)return n.RED;if(i===Qc)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===th)return n.RGBA_INTEGER;if(i===Jo||i===Ko||i===Qo||i===jo)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===nh||i===ih||i===sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===ah||i===oh||i===lh||i===ch||i===tl||i===hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rh||i===ah)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return r.COMPRESSED_R11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===tl)return r.COMPRESSED_RG11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===yh||i===vh||i===Mh||i===bh||i===Sh||i===wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eh||i===Th||i===Ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Eh)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===el||i===Ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xi({vertexShader:bb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends Vi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,v=typeof XRWebGLBinding<"u",x=new qf,g={},y=e.getContextAttributes(),M=null,S=null,w=[],_=[],p=new _t,b=null,C=null,I=new qn;I.viewport=new $e;let D=new qn;D.viewport=new $e;let N=[I,D],z=new Vc,P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let K=w[U];return K===void 0&&(K=new ca,w[U]=K),K.getTargetRaySpace()},this.getControllerGrip=function(U){let K=w[U];return K===void 0&&(K=new ca,w[U]=K),K.getGripSpace()},this.getHand=function(U){let K=w[U];return K===void 0&&(K=new ca,w[U]=K),K.getHandSpace()};function X(U){let K=_.indexOf(U.inputSource);if(K===-1)return;let j=w[K];j!==void 0&&(j.update(U.inputSource,U.frame,c||a),j.dispatchEvent({type:U.type,data:U.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let U=0;U<w.length;U++){let K=_[U];K!==null&&(_[U]=null,w[U].disconnect(K))}P=null,W=null,x.reset();for(let U in g)delete g[U];if(t.setRenderTarget(M),d=null,h=null,f=null,s=null,S=null,G.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),C!==null){let U=C.camera;U.fov=C.fov,U.zoom=C.zoom,U.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,dt=null,tt=null;y.depth&&(tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=y.stencil?Ms:xs,dt=y.stencil?gr:Ii);let xt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(xt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Zn(h.textureWidth,h.textureHeight,{format:Pi,type:Qn,depthTexture:new _s(h.textureWidth,h.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Zn(d.framebufferWidth,d.framebufferHeight,{format:Pi,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),G.setContext(s),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(U){for(let K=0;K<U.removed.length;K++){let j=U.removed[K],dt=_.indexOf(j);dt>=0&&(_[dt]=null,w[dt].disconnect(j))}for(let K=0;K<U.added.length;K++){let j=U.added[K],dt=_.indexOf(j);if(dt===-1){for(let xt=0;xt<w.length;xt++)if(xt>=_.length){_.push(j),dt=xt;break}else if(_[xt]===null){_[xt]=j,dt=xt;break}if(dt===-1)break}let tt=w[dt];tt&&tt.connect(j)}}function V(U,K){K===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(K.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let K=U.near,j=U.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(j=x.depthFar)),z.near=D.near=I.near=K,z.far=D.far=I.far=j,(P!==z.near||W!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,W=z.far),z.layers.mask=U.layers.mask|6,I.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;let dt=U.parent,tt=z.cameras;V(z,dt);for(let xt=0;xt<tt.length;xt++)V(tt[xt],dt);z.projectionMatrix.copy(I.projectionMatrix),z.projectionMatrixInverse.copy(I.projectionMatrixInverse),C===null&&U.isPerspectiveCamera&&(C={camera:U,fov:U.fov,zoom:U.zoom}),$(U,z,dt)};function $(U,K,j){j===null?U.matrix.copy(K.matrixWorld):(U.matrix.copy(j.matrixWorld),U.matrix.invert(),U.matrix.multiply(K.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=cr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(U){l=U,h!==null&&(h.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(U){return g[U]};let it=null;function Ut(U,K){if(u=K.getViewerPose(c||a),m=K,u!==null){let j=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let dt=!1;j.length!==z.cameras.length&&(z.cameras.length=0,dt=!0);for(let pt=0;pt<j.length;pt++){let Vt=j[pt],Wt=null;if(d!==null)Wt=d.getViewport(Vt);else{let vt=f.getViewSubImage(h,Vt);Wt=vt.viewport,pt===0&&(t.setRenderTargetTextures(S,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(S))}let rt=N[pt];rt===void 0&&(rt=new qn,rt.layers.enable(pt),rt.viewport=new $e,N[pt]=rt),rt.matrix.fromArray(Vt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Vt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),pt===0&&(z.matrix.copy(rt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),dt===!0&&z.cameras.push(rt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let pt=f.getDepthInformation(j[0]);pt&&pt.isValid&&pt.texture&&x.init(pt,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let pt=0;pt<j.length;pt++){let Vt=j[pt].camera;if(Vt){let Wt=g[Vt];Wt||(Wt=new Po,g[Vt]=Wt);let rt=f.getCameraImage(Vt);Wt.sourceTexture=rt}}}}for(let j=0;j<w.length;j++){let dt=_[j],tt=w[j];dt!==null&&tt!==void 0&&tt.update(dt,K,c||a)}it&&it(U,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let G=new um;G.setAnimationLoop(Ut),this.setAnimationLoop=function(U){it=U},this.dispose=function(){}}},wb=new ve,Mm=new he;Mm.set(-1,0,0,0,1,0,0,0,1);function Eb(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Nf(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,y,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),h(x,g),g.isMeshPhysicalMaterial&&d(x,g,S)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),v(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,y,M):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Ln&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Ln&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,S=y.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Mm),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,y,M){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*y,x.scale.value=M*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function h(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,y){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function v(x,g){let y=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tb(n,t,e,i){let s={},r={};function a(y,M){let S=M.program;i.uniformBlockBinding(y,S,s[y.id])}function o(y,M){let S=s[y.id];S===void 0&&(m(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",x));let w=M.program;i.updateUBOMapping(y,w);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let M=n.createBuffer(),S=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],S=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,p=S.length;_<p;_++){let b=S[_];if(Array.isArray(b))for(let C=0,I=b.length;C<I;C++)u(b[C],_,C,w);else u(b,_,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,M,S,w){if(h(y,M,S,w)===!0){let _=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let C=0;C<p.length;C++){let I=p[C],D=v(I,!0);f(I,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function f(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function h(y,M,S,w){let _=y.value,p=M+"_"+S;if(Array.isArray(_)){w[p]===void 0&&(w[p]=[]);let b=w[p],C=!1;for(let I=0;I<_.length;I++)d(_[I],b,I)===!0&&(C=!0);return C}return d(_,w,p)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let w=M[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function m(y){let M=y.uniforms,S=0,w=16;for(let p=0,b=M.length;p<b;p++){let C=Array.isArray(M[p])?M[p]:[M[p]];for(let I=0,D=C.length;I<D;I++){let N=C[I],z=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(M[p])||Array.isArray(N.value),W=S;for(let H=0,J=z.length;H<J;H++){let V=z[H],$=v(V,P),it=S%w,Ut=it%$.boundary,G=it+Ut;S+=Ut,G!==0&&w-G<$.storage&&(S+=w-G),H===0&&(W=S),S+=$.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((S-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let _=S%w;return _>0&&(S+=w-_),y.__size=S,y.__cache={},this}function v(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(y){let M=y.target;M.removeEventListener("dispose",x),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function Rb(){return Yi===null&&(Yi=new To(Ab,16,16,qs,oi),Yi.name="DFG_LUT",Yi.minFilter=In,Yi.magFilter=In,Yi.wrapS=Hi,Yi.wrapT=Hi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Uh=class{constructor(t={}){let{canvas:e=P0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Qn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=d,x=new Set([th,jc,Qc]),g=new Set([Qn,Ii,Ea,gr,$c,Jc]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,_=null,p=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,N=null,z=null,P=null,W=null;this._outputColorSpace=Xn;let X=0,H=0,J=null,V=-1,$=null,it=new $e,Ut=new $e,G=null,U=new bt(0),K=0,j=e.width,dt=e.height,tt=1,xt=null,Ht=null,pt=new $e(0,0,j,dt),Vt=new $e(0,0,j,dt),Wt=!1,rt=new Fs,vt=new Mc,mt=!1,Ct=!1,wt=new ve,oe=new O,Xt=new $e,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function _e(){return J===null?tt:1}let B=i;function rn(T,k){return e.getContext(T,k)}let fe,De,Pt,an,ee,ce,L,E,Y,yt,ut,Et,Lt,at,lt,At,F,ct,et,Rt,St,Tt,Kt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),B===null){let k="webgl2";if(B=rn(k,T),B===null)throw rn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(T){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),se("WebGLRenderer: "+T.message),T}function ye(){fe=new Bv(B),fe.init(),St=new Mb(B,fe),De=new Rv(B,fe,t,St),Pt=new yb(B,fe),De.reversedDepthBuffer&&h&&Pt.buffers.depth.setReversed(!0),z=B.createFramebuffer(),P=B.createFramebuffer(),W=B.createFramebuffer(),an=new Gv(B),ee=new rb,ce=new vb(B,fe,Pt,ee,De,St,an),L=new zv(I),E=new W_(B),Tt=new Tv(B,E),Y=new kv(B,E,an,Tt),yt=new Wv(B,Y,E,Tt,an),ct=new Vv(B,De,ce),lt=new Cv(ee),ut=new sb(I,L,fe,De,Tt,lt),Et=new Eb(I,ee),Lt=new ob,at=new db(fe),F=new Ev(I,L,Pt,yt,m,l),At=new _b(I,yt,De),Kt=new Tb(B,an,De,Pt),et=new Av(B,fe,an),Rt=new Hv(B,fe,an),an.programs=ut.programs,I.capabilities=De,I.extensions=fe,I.properties=ee,I.renderLists=Lt,I.shadowMap=At,I.state=Pt,I.info=an}v!==Qn&&(C=new qv(v,e.width,e.height,o,s,r));let Mt=new Yf(I,B);this.xr=Mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(T){T!==void 0&&(tt=T,this.setSize(j,dt,!1))},this.getSize=function(T){return T.set(j,dt)},this.setSize=function(T,k,Q=!0){if(Mt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,dt=k,e.width=Math.floor(T*tt),e.height=Math.floor(k*tt),Q===!0&&(e.style.width=T+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(j*tt,dt*tt).floor()},this.setDrawingBufferSize=function(T,k,Q){j=T,dt=k,tt=Q,e.width=Math.floor(T*Q),e.height=Math.floor(k*Q),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(v===Qn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(it)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,k,Q,q){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,k,Q,q),Pt.viewport(it.copy(pt).multiplyScalar(_e()).round())},this.getScissor=function(T){return T.copy(Vt)},this.setScissor=function(T,k,Q,q){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,k,Q,q),Pt.scissor(Ut.copy(Vt).multiplyScalar(_e()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(T){Pt.setScissorTest(Wt=T)},this.setOpaqueSort=function(T){xt=T},this.setTransparentSort=function(T){Ht=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Q=!0){let q=0;if(T){let Z=!1;if(J!==null){let Dt=J.texture.format;Z=x.has(Dt)}if(Z){let Dt=J.texture.type,qt=g.has(Dt),It=F.getClearColor(),kt=F.getClearAlpha(),Jt=It.r,ue=It.g,Te=It.b;qt?(y[0]=Jt,y[1]=ue,y[2]=Te,y[3]=kt,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=Jt,M[1]=ue,M[2]=Te,M[3]=kt,B.clearBufferiv(B.COLOR,0,M))}else q|=B.COLOR_BUFFER_BIT}k&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),F.dispose(),Lt.dispose(),at.dispose(),ce.dispose(),ee.dispose(),L.dispose(),yt.dispose(),Y.dispose(),Tt.dispose(),Kt.dispose(),ut.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",sp),Mt.removeEventListener("sessionend",rp),nr.stop()};function te(T){T.preventDefault(),yo("WebGLRenderer: Context Lost."),D=!0}function pe(){yo("WebGLRenderer: Context Restored."),D=!1;let T=an.autoReset,k=At.enabled,Q=At.autoUpdate,q=At.needsUpdate,Z=At.type;ye(),an.autoReset=T,At.enabled=k,At.autoUpdate=Q,At.needsUpdate=q,At.type=Z}function Ot(T){se("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Be(T){let k=T.target;k.removeEventListener("dispose",Be),Sn(k)}function Sn(T){Rs(T),ee.remove(T)}function Rs(T){let k=ee.get(T).programs;k!==void 0&&(k.forEach(function(Q){ut.releaseProgram(Q)}),T.isShaderMaterial&&ut.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Q,q,Z,Dt){k===null&&(k=xe);let qt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,It=px(T,k,Q,q,Z);Pt.setMaterial(q,qt);let kt=Q.index,Jt=1;if(q.wireframe===!0){if(kt=Y.getWireframeAttribute(Q),kt===void 0)return;Jt=2}let ue=Q.drawRange,Te=Q.attributes.position,Yt=ue.start*Jt,Ae=(ue.start+ue.count)*Jt;Dt!==null&&(Yt=Math.max(Yt,Dt.start*Jt),Ae=Math.min(Ae,(Dt.start+Dt.count)*Jt)),kt!==null?(Yt=Math.max(Yt,0),Ae=Math.min(Ae,kt.count)):Te!=null&&(Yt=Math.max(Yt,0),Ae=Math.min(Ae,Te.count));let dn=Ae-Yt;if(dn<0||dn===1/0)return;Tt.setup(Z,q,It,Q,kt);let Xe,Ge=et;if(kt!==null&&(Xe=E.get(kt),Ge=Rt,Ge.setIndex(Xe)),Z.isMesh)q.wireframe===!0?(Pt.setLineWidth(q.wireframeLinewidth*_e()),Ge.setMode(B.LINES)):Ge.setMode(B.TRIANGLES);else if(Z.isLine){let Nn=q.linewidth;Nn===void 0&&(Nn=1),Pt.setLineWidth(Nn*_e()),Z.isLineSegments?Ge.setMode(B.LINES):Z.isLineLoop?Ge.setMode(B.LINE_LOOP):Ge.setMode(B.LINE_STRIP)}else Z.isPoints?Ge.setMode(B.POINTS):Z.isSprite&&Ge.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Ge.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Nn=Z._multiDrawStarts,Zt=Z._multiDrawCounts,Vn=Z._multiDrawCount,Ne=kt?E.get(kt).bytesPerElement:1,ir=ee.get(q).currentProgram.getUniforms();for(let Un=0;Un<Vn;Un++)ir.setValue(B,"_gl_DrawID",Un),Ge.render(Nn[Un]/Ne,Zt[Un])}else if(Z.isInstancedMesh)Ge.renderInstances(Yt,dn,Z.count);else if(Q.isInstancedBufferGeometry){let Nn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Zt=Math.min(Q.instanceCount,Nn);Ge.renderInstances(Yt,dn,Zt)}else Ge.render(Yt,dn)};function ip(T,k,Q,q){N!==null&&T.isNodeMaterial&&N.setObject(q,T),mt===!0&&lt.setState(T,Q,!1),T.transparent===!0&&T.side===xn&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,Ka(T,k,q),T.side=Xs,T.needsUpdate=!0,Ka(T,k,q),T.side=xn):Ka(T,k,q)}this.compile=function(T,k,Q=null){Q===null&&(Q=T),N!==null&&N.renderStart(T,k,Q),_=at.get(Q),_.init(k),b.push(_),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),T!==Q&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights(),N!==null&&N.updateLights(_.state.lightsArray),Ct=this.localClippingEnabled,mt=lt.init(this.clippingPlanes,Ct),mt===!0&&lt.setGlobalState(this.clippingPlanes,k),N!==null&&At.render(_.state.shadowsArray,Q,k);let q=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Dt=Z.material;if(Dt)if(Array.isArray(Dt))for(let qt=0;qt<Dt.length;qt++){let It=Dt[qt];ip(It,Q,k,Z),q.add(It)}else ip(Dt,Q,k,Z),q.add(Dt)}),_=b.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(T,k,Q=null){let q=this.compile(T,k,Q);return new Promise(Z=>{function Dt(){if(q.forEach(function(qt){let kt=ee.get(qt).currentProgram;(kt===void 0||kt.isReady())&&q.delete(qt)}),q.size===0){Z(T);return}setTimeout(Dt,10)}fe.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let xu=null;function fx(T){xu&&xu(T)}function sp(){nr.stop()}function rp(){nr.start()}let nr=new um;nr.setAnimationLoop(fx),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(T){xu=T,Mt.setAnimationLoop(T),T===null?nr.stop():nr.start()},Mt.addEventListener("sessionstart",sp),Mt.addEventListener("sessionend",rp),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(T,k);let Q=Mt.enabled===!0&&Mt.isPresenting===!0,q=C!==null&&(J===null||Q)&&C.begin(I,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(k),k=Mt.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,k,J),_=at.get(T,b.length),_.init(k),_.state.textureUnits=ce.getTextureUnits(),b.push(_),wt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?vt.setFromArrayCamera(k):rt.setFromProjectionMatrix(wt,mi,k.reversedDepth),Ct=this.localClippingEnabled,mt=lt.init(this.clippingPlanes,Ct),w=Lt.get(T,p.length),w.init(),p.push(w),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let qt=I.xr.getDepthSensingMesh();qt!==null&&_u(qt,k,-1/0,I.sortObjects)}_u(T,k,0,I.sortObjects),w.finish(),N!==null&&N.updateLights(_.state.lightsArray),I.sortObjects===!0&&w.sort(xt,Ht),le=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,le&&F.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),mt===!0&&lt.beginShadows();let Z=_.state.shadowsArray;if(At.render(Z,T,k),mt===!0&&lt.endShadows(),(q&&C.hasRenderPass())===!1){let qt=w.opaque,It=w.transmissive;if(_.setupLights(),k.isArrayCamera){let kt=k.cameras;if(It.length>0)for(let Jt=0,ue=kt.length;Jt<ue;Jt++){let Te=kt[Jt];op(qt,It,T,Te)}le&&F.render(T);for(let Jt=0,ue=kt.length;Jt<ue;Jt++){let Te=kt[Jt];ap(w,T,Te,Te.viewport)}}else It.length>0&&op(qt,It,T,k),le&&F.render(T),ap(w,T,k)}J!==null&&H===0&&(ce.updateMultisampleRenderTarget(J),ce.updateRenderTargetMipmap(J)),q&&C.end(I),T.isScene===!0&&T.onAfterRender(I,T,k),Tt.resetDefaultState(),V=-1,$=null,b.pop(),b.length>0?(_=b[b.length-1],ce.setTextureUnits(_.state.textureUnits),mt===!0&&lt.setGlobalState(I.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,N!==null&&N.renderEnd()};function _u(T,k,Q,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let qt=k.isArrayCamera?vt:rt;if(!T.frustumCulled||T.intersectsFrustum(qt)){q&&Xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(wt);let It=yt.update(T),kt=T.material;kt.visible&&w.push(T,It,kt,Q,Xt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let qt=k.isArrayCamera?vt:rt;if(!T.frustumCulled||T.intersectsFrustum(qt)){let It=yt.update(T),kt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xt.copy(T.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Xt.copy(It.boundingSphere.center)),Xt.applyMatrix4(T.matrixWorld).applyMatrix4(wt)),Array.isArray(kt)){let Jt=It.groups;for(let ue=0,Te=Jt.length;ue<Te;ue++){let Yt=Jt[ue],Ae=kt[Yt.materialIndex];Ae&&Ae.visible&&w.push(T,It,Ae,Q,Xt.z,Yt,k)}}else kt.visible&&w.push(T,It,kt,Q,Xt.z,null,k)}}}let Dt=T.children;for(let qt=0,It=Dt.length;qt<It;qt++)_u(Dt[qt],k,Q,q)}function ap(T,k,Q,q){let{opaque:Z,transmissive:Dt,transparent:qt}=T;_.setupLightsView(Q),mt===!0&&lt.setGlobalState(I.clippingPlanes,Q),q&&Pt.viewport(it.copy(q)),Z.length>0&&Cl(Z,k,Q),Dt.length>0&&Cl(Dt,k,Q),qt.length>0&&Cl(qt,k,Q),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function op(T,k,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[q.id]===void 0){let Yt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[q.id]=new Zn(1,1,{generateMipmaps:!0,type:Yt?oi:Qn,minFilter:vs,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let Dt=_.state.transmissionRenderTarget[q.id],qt=q.viewport||it;Dt.setSize(qt.z*I.transmissionResolutionScale,qt.w*I.transmissionResolutionScale);let It=I.getRenderTarget(),kt=I.getActiveCubeFace(),Jt=I.getActiveMipmapLevel();I.setRenderTarget(Dt),I.getClearColor(U),K=I.getClearAlpha(),K<1&&I.setClearColor(16777215,.5),I.clear(),le&&F.render(Q);let ue=I.toneMapping;I.toneMapping=qi;let Te=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),_.setupLightsView(q),mt===!0&&lt.setGlobalState(I.clippingPlanes,q),Cl(T,Q,q),ce.updateMultisampleRenderTarget(Dt),ce.updateRenderTargetMipmap(Dt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ae=0,dn=k.length;Ae<dn;Ae++){let Xe=k[Ae],{object:Ge,geometry:Nn,material:Zt,group:Vn}=Xe;if(Zt.side===xn&&Ge.layers.test(q.layers)){let Ne=Zt.side;Zt.side=Ln,Zt.needsUpdate=!0,lp(Ge,Q,q,Nn,Zt,Vn),Zt.side=Ne,Zt.needsUpdate=!0,Yt=!0}}Yt===!0&&(ce.updateMultisampleRenderTarget(Dt),ce.updateRenderTargetMipmap(Dt))}I.setRenderTarget(It,kt,Jt),I.setClearColor(U,K),Te!==void 0&&(q.viewport=Te),I.toneMapping=ue}function Cl(T,k,Q){let q=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Dt=T.length;Z<Dt;Z++){let qt=T[Z],{object:It,geometry:kt,group:Jt}=qt,ue=qt.material;ue.allowOverride===!0&&q!==null&&(ue=q),It.layers.test(Q.layers)&&lp(It,k,Q,kt,ue,Jt)}}function lp(T,k,Q,q,Z,Dt){N!==null&&Z.isNodeMaterial&&N.setObject(T,Z),T.onBeforeRender(I,k,Q,q,Z,Dt),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(I,k,Q,q,T,Dt),Z.transparent===!0&&Z.side===xn&&Z.forceSinglePass===!1?(Z.side=Ln,Z.needsUpdate=!0,I.renderBufferDirect(Q,k,q,Z,T,Dt),Z.side=Xs,Z.needsUpdate=!0,I.renderBufferDirect(Q,k,q,Z,T,Dt),Z.side=xn):I.renderBufferDirect(Q,k,q,Z,T,Dt),T.onAfterRender(I,k,Q,q,Z,Dt)}function cp(T){let k=0;for(let Q of T)Q.texture!==null&&k++;return k}function Ka(T,k,Q){k.isScene!==!0&&(k=xe);let q=ee.get(T),Z=_.state.lights,Dt=_.state.shadowsArray,qt=Z.state.version,It=ut.getParameters(T,Z.state,Dt,k,Q,_.state.lightProbeGridArray),kt=ut.getProgramCacheKey(It),Jt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let ue=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=L.get(T.envMap||q.environment,ue),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",Be),Jt=new Map,q.programs=Jt,q.programVariants=new Map);let Te=Jt.get(kt);if(Te!==void 0){if(q.currentProgram===Te&&q.lightsStateVersion===qt)return up(T,It),Te}else It.uniforms=ut.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,Q,It),T.onBeforeCompile(It,I),Te=ut.acquireProgram(It,kt),Jt.set(kt,Te),q.uniforms=It.uniforms;let Yt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Yt.clippingPlanes=lt.uniform),up(T,It),q.needsLights=gx(T),q.lightsStateVersion=qt,q.needsLights&&(Yt.ambientLightColor.value=Z.state.ambient,Yt.lightProbe.value=Z.state.probe,Yt.sunLights.value=Z.state.sun,Yt.sunLightShadows.value=Z.state.sunShadow,Yt.directionalLights.value=Z.state.directional,Yt.directionalLightShadows.value=Z.state.directionalShadow,Yt.spotLights.value=Z.state.spot,Yt.spotLightShadows.value=Z.state.spotShadow,Yt.rectAreaLights.value=Z.state.rectArea,Yt.ltc_1.value=Z.state.rectAreaLTC1,Yt.ltc_2.value=Z.state.rectAreaLTC2,Yt.pointLights.value=Z.state.point,Yt.pointLightShadows.value=Z.state.pointShadow,Yt.hemisphereLights.value=Z.state.hemi,Yt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Yt.sunShadowCascade.value=Z.state.sunShadowCascade,Yt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Yt.spotLightMatrix.value=Z.state.spotLightMatrix,Yt.spotLightMap.value=Z.state.spotLightMap,Yt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=cp(_.state.lightProbeGridArray),q.currentProgram=Te,q.uniformsList=null,Te}function dx(T,k,Q,q,Z){let Dt=ee.get(T),qt=Dt.currentProgram.id+","+q+","+Z,It=Dt.programVariants.get(qt);return It===void 0?(It=Ka(T,k,Q),Dt.programVariants.set(qt,It)):(Dt.currentProgram=It,Dt.uniformsList=null,Dt.outputColorSpace=q,Dt.toneMapping=Z),It}function hp(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ta.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function up(T,k){let Q=ee.get(T);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function px(T,k,Q,q,Z){k.isScene!==!0&&(k=xe),ce.resetTextureUnits();let Dt=k.fog,qt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,It=J===null?I.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Re.workingColorSpace,kt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Jt=L.get(q.envMap||qt,kt),ue=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Te=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Yt=!!Q.morphAttributes.position,Ae=!!Q.morphAttributes.normal,dn=!!Q.morphAttributes.color,Xe=qi;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xe=I.toneMapping);let Ge=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Nn=Ge!==void 0?Ge.length:0,Zt=ee.get(q),Vn=_.state.lights;if(mt===!0&&(Ct===!0||T!==$)){let je=T===$&&q.id===V;lt.setState(q,T,je)}let Ne=!1,ir=!1;q.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Vn.state.version||Z.isBatchedMesh&&Zt.batching===!1||!Z.isBatchedMesh&&Zt.batching===!0||Z.isBatchedMesh&&Zt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Zt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Zt.instancing===!1||!Z.isInstancedMesh&&Zt.instancing===!0||Z.isSkinnedMesh&&Zt.skinning===!1||!Z.isSkinnedMesh&&Zt.skinning===!0||Z.isInstancedMesh&&Zt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Zt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Zt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Zt.instancingMorph===!1&&Z.morphTexture!==null||Zt.envMap!==Jt||q.fog===!0&&Zt.fog!==Dt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==lt.numPlanes||Zt.numIntersection!==lt.numIntersection)||Zt.vertexAlphas!==ue||Zt.vertexTangents!==Te||Zt.morphTargets!==Yt||Zt.morphNormals!==Ae||Zt.morphColors!==dn||Zt.morphTargetsCount!==Nn||Zt.numLightProbeGrids!==cp(_.state.lightProbeGridArray)?Ne=!0:(Zt.outputColorSpace!==It||Zt.toneMapping!==Xe)&&(ir=!0):(Ne=!0,Zt.__version=q.version);let Un=Zt.currentProgram;(Ne===!0||ir===!0)&&(Un=ir===!0?dx(q,k,Z,It,Xe):Ka(q,k,Z),N&&q.isNodeMaterial&&N.onUpdateProgram(q,Un,Zt));let Il=!1,Cs=!1,sr=!1,Ie=Un.getUniforms(),Cn=Zt.uniforms;if(Pt.useProgram(Un.program)&&(Il=!0,Cs=!0,sr=!0),q.id!==V&&(V=q.id,Cs=!0),Il||$!==T){Pt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ie.setValue(B,"projectionMatrix",T.projectionMatrix),Ie.setValue(B,"viewMatrix",T.matrixWorldInverse);let wn=Ie.map.cameraPosition;wn!==void 0&&wn.setValue(B,oe.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&Ie.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ie.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Cs=!0,sr=!0)}if(Zt.needsLights&&(Vn.state.sunShadowMap.length>0&&Ie.setValue(B,"sunShadowMap",Vn.state.sunShadowMap,ce),Vn.state.directionalShadowMap.length>0&&Ie.setValue(B,"directionalShadowMap",Vn.state.directionalShadowMap,ce),Vn.state.spotShadowMap.length>0&&Ie.setValue(B,"spotShadowMap",Vn.state.spotShadowMap,ce),Vn.state.pointShadowMap.length>0&&Ie.setValue(B,"pointShadowMap",Vn.state.pointShadowMap,ce)),Z.isSkinnedMesh){Ie.setOptional(B,Z,"bindMatrix"),Ie.setOptional(B,Z,"bindMatrixInverse");let je=Z.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ie.setValue(B,"boneTexture",je.boneTexture,ce))}Z.isBatchedMesh&&(Ie.setOptional(B,Z,"batchingTexture"),Ie.setValue(B,"batchingTexture",Z._matricesTexture,ce),Ie.setOptional(B,Z,"batchingIdTexture"),Ie.setValue(B,"batchingIdTexture",Z._indirectTexture,ce),Ie.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ie.setValue(B,"batchingColorTexture",Z._colorsTexture,ce));let Si=Q.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&ct.update(Z,Q,Un),(Cs||Zt.receiveShadow!==Z.receiveShadow)&&(Zt.receiveShadow=Z.receiveShadow,Ie.setValue(B,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Cn.envMapIntensity.value=k.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=Rb()),Cs){if(Ie.setValue(B,"toneMappingExposure",I.toneMappingExposure),Zt.needsLights&&mx(Cn,sr),Dt&&q.fog===!0&&Et.refreshFogUniforms(Cn,Dt),Et.refreshMaterialUniforms(Cn,q,tt,dt,_.state.transmissionRenderTarget[T.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let je=S,wn=0;for(let cs of _.state.lightProbeGridArray)cs.texture!==null&&(je.textures[wn]=cs.texture,je.min[wn]=cs.boundingBox.min,je.max[wn]=cs.boundingBox.max,je.resolution[wn]=cs.resolution,wn++);for(let cs in je)je[cs].length=wn;Cn.probesSH.value=je.textures,Cn.probesMin.value=je.min,Cn.probesMax.value=je.max,Cn.probesResolution.value=je.resolution}Ta.upload(B,hp(Zt),Cn,ce)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ta.upload(B,hp(Zt),Cn,ce),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ie.setValue(B,"center",Z.center),Ie.setValue(B,"modelViewMatrix",Z.modelViewMatrix),Ie.setValue(B,"normalMatrix",Z.normalMatrix),Ie.setValue(B,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let je=q.uniformsGroups;for(let wn=0,cs=je.length;wn<cs;wn++){let dp=je[wn];Kt.update(dp,Un),Kt.bind(dp,Un)}}return Un}function mx(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function gx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,k,Q){let q=ee.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ee.get(T.texture).__webglTexture=k,ee.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Q=ee.get(T);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Q=0){J=T,X=k,H=Q;let q=null,Z=!1,Dt=!1;if(T){let It=ee.get(T);if(It.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(B.FRAMEBUFFER,It.__webglFramebuffer),it.copy(T.viewport),Ut.copy(T.scissor),G=T.scissorTest,Pt.viewport(it),Pt.scissor(Ut),Pt.setScissorTest(G),V=-1;return}else if(It.__webglFramebuffer===void 0)ce.setupRenderTarget(T);else if(It.__hasExternalTextures)ce.rebindTextures(T,ee.get(T.texture).__webglTexture,ee.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ue=T.depthTexture;if(It.__boundDepthTexture!==ue){if(ue!==null&&ee.has(ue)&&(T.width!==ue.image.width||T.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(T)}}let kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Dt=!0);let Jt=ee.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[k])?q=Jt[k][Q]:q=Jt[k],Z=!0):T.samples>0&&ce.useMultisampledRTT(T)===!1?q=ee.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?q=Jt[Q]:q=Jt,it.copy(T.viewport),Ut.copy(T.scissor),G=T.scissorTest}else it.copy(pt).multiplyScalar(tt).floor(),Ut.copy(Vt).multiplyScalar(tt).floor(),G=Wt;if(Q!==0&&(q=z),Pt.bindFramebuffer(B.FRAMEBUFFER,q)&&Pt.drawBuffers(T,q),Pt.viewport(it),Pt.scissor(Ut),Pt.setScissorTest(G),Z){let It=ee.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,It.__webglTexture,Q)}else if(Dt){let It=k;for(let kt=0;kt<T.textures.length;kt++){let Jt=ee.get(T.textures[kt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+kt,Jt.__webglTexture,Q,It)}}else if(T!==null&&Q!==0){let It=ee.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,It.__webglTexture,Q)}V=-1};function fp(T){let k=ee.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=De.textureFormatReadable(T.format),k.__typeReadable=De.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,Q,q,Z,Dt,qt,It=0){if(!(T&&T.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qt!==void 0&&(kt=kt[qt],Array.isArray(kt)&&(kt=kt[0])),kt){Pt.bindFramebuffer(B.FRAMEBUFFER,kt);try{let Jt=T.textures[It],ue=Jt.format,Te=Jt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+It);let Yt=fp(Jt);if(Yt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&Q>=0&&Q<=T.height-Z&&B.readPixels(k,Q,q,Z,St.convert(ue),St.convert(Te),Dt)}finally{let Jt=J!==null?ee.get(J).__webglFramebuffer:null;Pt.bindFramebuffer(B.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(T,k,Q,q,Z,Dt,qt,It=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qt!==void 0&&(kt=kt[qt],Array.isArray(kt)&&(kt=kt[0])),kt)if(k>=0&&k<=T.width-q&&Q>=0&&Q<=T.height-Z){Pt.bindFramebuffer(B.FRAMEBUFFER,kt);let Jt=T.textures[It],ue=Jt.format,Te=Jt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+It);let Yt=fp(Jt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.bufferData(B.PIXEL_PACK_BUFFER,Dt.byteLength,B.STREAM_READ),B.readPixels(k,Q,q,Z,St.convert(ue),St.convert(Te),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let dn=J!==null?ee.get(J).__webglFramebuffer:null;Pt.bindFramebuffer(B.FRAMEBUFFER,dn);let Xe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await D0(B,Xe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Dt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ae),B.deleteSync(Xe),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Q=0){let q=Math.pow(2,-Q),Z=Math.floor(T.image.width*q),Dt=Math.floor(T.image.height*q),qt=k!==null?k.x:0,It=k!==null?k.y:0;ce.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,qt,It,Z,Dt),Pt.unbindTexture()},this.copyTextureToTexture=function(T,k,Q=null,q=null,Z=0,Dt=0){let qt,It,kt,Jt,ue,Te,Yt,Ae,dn,Xe=T.isCompressedTexture?T.mipmaps[Dt]:T.image;if(Q!==null)qt=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,kt=Q.isBox3?Q.max.z-Q.min.z:1,Jt=Q.min.x,ue=Q.min.y,Te=Q.isBox3?Q.min.z:0;else{let Ie=Math.pow(2,-Z);qt=Math.floor(Xe.width*Ie),It=Math.floor(Xe.height*Ie),T.isDataArrayTexture?kt=Xe.depth:T.isData3DTexture?kt=Math.floor(Xe.depth*Ie):kt=1,Jt=0,ue=0,Te=0}q!==null?(Yt=q.x,Ae=q.y,dn=q.z):(Yt=0,Ae=0,dn=0);let Ge=St.convert(k.format),Nn=St.convert(k.type),Zt;k.isData3DTexture?(ce.setTexture3D(k,0),Zt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ce.setTexture2DArray(k,0),Zt=B.TEXTURE_2D_ARRAY):(ce.setTexture2D(k,0),Zt=B.TEXTURE_2D),Pt.activeTexture(B.TEXTURE0),Pt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),Pt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Pt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Vn=Pt.getParameter(B.UNPACK_ROW_LENGTH),Ne=Pt.getParameter(B.UNPACK_IMAGE_HEIGHT),ir=Pt.getParameter(B.UNPACK_SKIP_PIXELS),Un=Pt.getParameter(B.UNPACK_SKIP_ROWS),Il=Pt.getParameter(B.UNPACK_SKIP_IMAGES);Pt.pixelStorei(B.UNPACK_ROW_LENGTH,Xe.width),Pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xe.height),Pt.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),Pt.pixelStorei(B.UNPACK_SKIP_ROWS,ue),Pt.pixelStorei(B.UNPACK_SKIP_IMAGES,Te);let Cs=T.isDataArrayTexture||T.isData3DTexture,sr=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Ie=ee.get(T),Cn=ee.get(k),Si=ee.get(Ie.__renderTarget),je=ee.get(Cn.__renderTarget);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,Si.__webglFramebuffer),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let wn=0;wn<kt;wn++)Cs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.get(T).__webglTexture,Z,Te+wn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.get(k).__webglTexture,Dt,dn+wn)),B.blitFramebuffer(Jt,ue,Jt+qt,ue+It,Yt,Ae,Yt+qt,Ae+It,B.DEPTH_BUFFER_BIT,B.NEAREST);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||ee.has(T)){let Ie=ee.get(T),Cn=ee.get(k);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,P),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let Si=0;Si<kt;Si++)Cs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.__webglTexture,Z,Te+Si):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ie.__webglTexture,Z),sr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Cn.__webglTexture,Dt,dn+Si):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Cn.__webglTexture,Dt),Z!==0?B.blitFramebuffer(Jt,ue,Jt+qt,ue+It,Yt,Ae,Yt+qt,Ae+It,B.COLOR_BUFFER_BIT,B.NEAREST):sr?B.copyTexSubImage3D(Zt,Dt,Yt,Ae,dn+Si,Jt,ue,qt,It):B.copyTexSubImage2D(Zt,Dt,Yt,Ae,Jt,ue,qt,It);Pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else sr?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Zt,Dt,Yt,Ae,dn,qt,It,kt,Ge,Nn,Xe.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Zt,Dt,Yt,Ae,dn,qt,It,kt,Ge,Xe.data):B.texSubImage3D(Zt,Dt,Yt,Ae,dn,qt,It,kt,Ge,Nn,Xe):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Dt,Yt,Ae,qt,It,Ge,Nn,Xe.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Dt,Yt,Ae,Xe.width,Xe.height,Ge,Xe.data):B.texSubImage2D(B.TEXTURE_2D,Dt,Yt,Ae,qt,It,Ge,Nn,Xe);Pt.pixelStorei(B.UNPACK_ROW_LENGTH,Vn),Pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ne),Pt.pixelStorei(B.UNPACK_SKIP_PIXELS,ir),Pt.pixelStorei(B.UNPACK_SKIP_ROWS,Un),Pt.pixelStorei(B.UNPACK_SKIP_IMAGES,Il),Dt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Zt),Pt.unbindTexture()},this.initRenderTarget=function(T){ee.get(T).__webglFramebuffer===void 0&&ce.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ce.setTextureCube(T,0):T.isData3DTexture?ce.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ce.setTexture2DArray(T,0):ce.setTexture2D(T,0),Pt.unbindTexture()},this.resetState=function(){X=0,H=0,J=null,Pt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};function ol(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Je;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let f=n[u],h=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,f=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=bm(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][h]);let m=bm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function bm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new mn(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<e;m++){let v=u.getComponent(h,m);o.setComponent(h+f,m,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var ll=new O;function yi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ll.copy(t),ll[i]=0,ll.normalize();let c=.5*a/(a+o),u=1-ll.angleTo(n)/l;return Math.sign(ll[e])===1?u*c:o/(a+o)+c+c*(1-u)}var zh=class n extends Fe{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,u=new O(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,v=new O,x=.5/a;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*r,f[g+1]=u.y*Math.sign(l.y)+c.y*r,f[g+2]=u.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:v.set(1,0,0),d[y+0]=yi(v,c,"z","y",r,i),d[y+1]=1-yi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-yi(v,c,"z","y",r,i),d[y+1]=1-yi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-yi(v,c,"x","z",r,t),d[y+1]=yi(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[y+0]=1-yi(v,c,"x","z",r,t),d[y+1]=1-yi(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[y+0]=1-yi(v,c,"x","y",r,t),d[y+1]=1-yi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=yi(v,c,"x","y",r,t),d[y+1]=1-yi(v,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Bh=class extends Us{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Fe;t.deleteAttribute("uv");let e=new ys({side:Ln}),i=new ys,s=new Ci(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ft(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Pn(t,i,6),o=new Ve;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ft(t,Ca(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ft(t,Ca(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ft(t,Ca(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Ft(t,Ca(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Ft(t,Ca(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Ft(t,Ca(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ca(n){return new en({color:0,emissive:16777215,emissiveIntensity:n})}var ji=7,Bt=()=>{ji|=0,ji=ji+1831565813|0;let n=Math.imul(ji^ji>>>15,1|ji);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},R=(n,t)=>n+Bt()*(t-n),hn=n=>n[Math.floor(Bt()*n.length)],ke=(n,t,e)=>Math.max(t,Math.min(e,n)),un=(n,t,e)=>{let i=ke((e-n)/(t-n),0,1);return i*i*(3-2*i)},Ir=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),Bn=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),ae=O;function Ni(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new ga(s);return r.magFilter=r.minFilter=on,r.generateMipmaps=!1,r.colorSpace=Xn,i&&(r.wrapS=r.wrapT=ra,r.repeat.set(i[0],i[1])),r}var Ib=(n,t,e,i,s,r)=>{n.fillStyle=i,n.fillRect(0,0,t,e);for(let a=0;a<r;a++)n.fillStyle=hn(s),n.fillRect(Math.floor(R(0,t)),Math.floor(R(0,e)),1,1)},Nt=(n,t={})=>new en({color:n,flatShading:!0,...t}),gt=(n,t,e,i)=>{let s=Math.min(n,t,e);return new Ft(s<.07?new Fe(n,t,e):new zh(n,t,e,2,Math.min(s*.24,.14)),i)},jt=new Ve,vi=new bt,Ys=new yn,Pr=new ae(0,1,0),is=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Er(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=is(e,i),c=is(e+1,i),u=is(e,i+1),f=is(e+1,i+1);return l+(c-l)*a+(u-l)*o+(l-c-u+f)*a*o}var Wh=(n,t)=>Er(n,t)*.55+Er(n*2.1+5,t*2.1-3)*.3+Er(n*4.3-7,t*4.3+1)*.15,Ba={t:{value:0},car:{value:new ae(0,-99,0)},k:{value:1}};function Sm(n,t,e=1){return n.onBeforeCompile=i=>{i.uniforms.wT=Ba.t,i.uniforms.wCar=Ba.car,i.uniforms.wK=Ba.k,i.uniforms.wAmp={value:e},i.vertexShader=`uniform float wT, wK, wAmp; uniform vec3 wCar;
`+i.vertexShader.replace("#include <project_vertex>",`
      vec4 wp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp; vec3 org = (modelMatrix * instanceMatrix[3]).xyz;
      #else
        vec3 org = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      #endif
      wp = modelMatrix * wp;
      float gust = 0.55 + 0.45 * sin(dot(org.xz, vec2(0.11, 0.07)) - wT * 1.7) + 0.15 * sin(org.x * 1.7 + wT * 3.1);
      ${t==="grass"?`
      float h = max(wp.y - org.y, 0.0);
      wp.xz += vec2(0.9, 0.45) * gust * h * h * 0.55 * wK * wAmp;
      vec2 dc = wp.xz - wCar.xz; float dd = length(dc), push = (1.0 - smoothstep(0.9, 2.8, dd)) * step(abs(wp.y - wCar.y), 2.5);
      wp.xz += dc / max(dd, 0.001) * push * h * 1.3; wp.y -= push * h * 0.7;`:`
      float h = clamp((wp.y - org.y) * 0.5 + 0.5, 0.0, 1.5);
      wp.xz += vec2(0.9, 0.45) * gust * 0.06 * wAmp * wK * h + vec2(sin(wT * 2.3 + org.x), cos(wT * 1.9 + org.z)) * 0.02 * wAmp;`}
      vec4 mvPosition = viewMatrix * wp;
      gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>"wind-"+t,n}var hi={off:{value:new _t},tex:null,k:{value:.3}};function Pb(n){return n.onBeforeCompile=t=>{t.uniforms.cTex={value:hi.tex},t.uniforms.cOff=hi.off,t.uniforms.cK=hi.k,t.vertexShader=`varying vec2 vCw;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vCw = (modelMatrix * vec4(transformed, 1.0)).xz;`),t.fragmentShader=`uniform sampler2D cTex; uniform vec2 cOff; uniform float cK; varying vec2 vCw;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float cl = texture2D(cTex, vCw / 90.0 + cOff).r; diffuseColor.rgb *= 1.0 - cK * smoothstep(0.5, 0.72, cl);`)},n.customProgramCacheKey=()=>"cloud",n}var ka={moss:{value:new bt("#4a5a2a")},mud:{value:new bt("#5a4630")},carInv:{value:new ve}};function fg(n,t=!1,e=1){return!n||!n.userData||n.userData.grime||n.isMeshBasicMaterial||n.transparent||(n.userData.grime=!0,n.onBeforeCompile=i=>{i.uniforms.cTex={value:hi.tex},i.uniforms.cOff=hi.off,i.uniforms.cK=hi.k,i.uniforms.mossC=ka.moss,i.uniforms.mudC=ka.mud,i.uniforms.carInv=ka.carInv,i.vertexShader=`uniform mat4 carInv; varying vec3 vGp; varying vec3 vGn;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+(t?" vGp = (carInv * modelMatrix * vec4(transformed, 1.0)).xyz; vGn = normalize(mat3(carInv) * mat3(modelMatrix) * objectNormal);":" vGp = (modelMatrix * vec4(transformed, 1.0)).xyz; vGn = normalize(mat3(modelMatrix) * objectNormal);")),i.fragmentShader=`uniform sampler2D cTex; uniform vec2 cOff; uniform float cK; uniform vec3 mossC; uniform vec3 mudC; varying vec3 vGp; varying vec3 vGn;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 { vec3 n = normalize(vGn); float side = 1.0 - abs(n.y);
   float n1 = texture2D(cTex, vGp.xz * ${t?"0.9":"0.13"} + vGp.y * 0.21).r;
   float n2 = texture2D(cTex, vec2(vGp.x + vGp.z, vGp.y) * ${t?"1.7":"0.31"} + 0.37).r;
   float drip = texture2D(cTex, vec2((vGp.x - vGp.z) * ${t?"2.4":"0.55"}, vGp.y * 0.06)).r;
   float K = ${e.toFixed(2)};
   diffuseColor.rgb *= 1.0 - K * (smoothstep(0.5, 0.78, n2) * 0.32 + side * smoothstep(0.52, 0.8, drip) * 0.28);
   ${t?"float low = smoothstep(1.05, 0.35, vGp.y) * smoothstep(0.42, 0.62, n1 + (1.0 - vGp.y) * 0.25); diffuseColor.rgb = mix(diffuseColor.rgb, mudC * (0.8 + 0.4 * n2), low * 0.75 * K);":`float m = smoothstep(0.52, 0.72, n1) * max(smoothstep(0.35, 0.8, n.y), side * 0.35); diffuseColor.rgb = mix(diffuseColor.rgb, mossC * (0.75 + 0.5 * n2), m * 0.7 * K);
   float cl = texture2D(cTex, vGp.xz / 90.0 + cOff).r; diffuseColor.rgb *= 1.0 - cK * smoothstep(0.5, 0.72, cl);`}
 }`)},n.customProgramCacheKey=()=>"grime"+(t?"L":"W")+e),n}var bl=document.getElementById("game"),ss=new Uh({canvas:bl,antialias:!1});ss.shadowMap.enabled=!0;ss.shadowMap.type=Ws;var ze=new Us;ze.background=new bt("#5f9440");var kn=new Vs(-1,1,1,-1,.1,300),Lb=2,Js=22,Lr=Math.PI/4,dg=Lr,Zf=Lh.degToRad(50);{let n=new Aa(ss);ze.environment=n.fromScene(new Bh,.04).texture,ze.environmentIntensity=.55,n.dispose()}var Tr=new qo(16777215,4473924,1.2);ze.add(Tr);var Mi=new Zo(16777215,2.4);Mi.castShadow=!0;Mi.shadow.mapSize.set(2048,2048);Object.assign(Mi.shadow.camera,{left:-28,right:28,top:28,bottom:-28,near:1,far:110});Mi.shadow.bias=-8e-4;ze.add(Mi,Mi.target);var Pd={wasteland:{bg:"#8d8a6a",sky:"#aab4c6",gnd:"#4a4436",hemiI:.8,sun:"#ffcf96",sunI:2.5,sunDir:[-19,14,11],grass:"#8c8a5c",dirt:"#8f7a5c",rut:"#6a5640",ramp:"#ad9574",dust:"#a8957a",skid:"#3a2e22",grip:.9,powder:!0,trees:{dead:.5,pine:.3,round:.2},leaf:["#45553a","#3c4b33","#4f5a3c"],leaf2:["#6a6a3a","#5a5f36","#7a6a3a"],birchLeaf:["#7a7a42"],bush:["#6a6a40","#5a5a38","#7a6e44"],rock:"#8a8580",tuft:"#7a7a48",tufts:.7,flowers:0,water:"#5a6a58",sand:"#9a8a6a",wheat:["#a89a5a","#988a4a","#b0a060"],roof:"#5a4a42",wall:"#b8ad98",stone:"#7a7670",barn:"#5a3a30",fog:"#aaa58c"},normal:{bg:"#5f9440",sky:"#b4c8e6",gnd:"#4d6b30",hemiI:.8,sun:"#ffdcaa",sunI:2.8,sunDir:[-17,15,10],grass:"#6aa646",dirt:"#b48d5c",rut:"#94703f",ramp:"#dcbb86",dust:"#d8c49a",skid:"#4a3420",grip:1,powder:!1,trees:{pine:.45,round:.4,birch:.15},leaf:["#2f6b3a","#3a7d43","#285e33"],leaf2:["#3f8a3c","#4f9a40","#5aa04a"],birchLeaf:["#8fbf4a","#a6c95a"],bush:["#3f8a3c","#4c9a44"],rock:"#a3a3ae",tuft:"#4f8a35",tufts:1,flowers:1,water:"#4d8fb4",sand:"#cdbb8a",wheat:["#e3c25c","#d4ac44","#efd373","#c99b3a"],roof:"#b8683b",wall:"#eee2c6",stone:"#8d8e96",barn:"#9c3b2b"},snow:{bg:"#dfe8ef",sky:"#9fb4dc",gnd:"#8a9bb4",hemiI:.9,sun:"#ffe4c4",sunI:2.3,sunDir:[-17,14,10],grass:"#eef3f7",dirt:"#c9d3dc",rut:"#a4b1be",ramp:"#ffffff",dust:"#ffffff",skid:"#8d9cab",grip:.55,powder:!0,trees:{pine:.8,dead:.2},leaf:["#2c5a40","#335f47","#264f38"],leaf2:["#2c5a40"],birchLeaf:["#2c5a40"],bush:["#e4ebf0","#d5dee6"],rock:"#8e98a8",tuft:"#ffffff",tufts:0,flowers:0,water:"#bfe3f2",sand:"#dde6ec",wheat:["#d9d2bd","#e8e2d0","#cfc6ab"],roof:"#7a4a32",wall:"#e6dcc6",stone:"#8a909c",barn:"#8e3626",snowCap:!0,ice:!0,weather:"snow",fog:"#e9f0f5"},desert:{bg:"#e6c88f",sky:"#c9cce0",gnd:"#b08a50",hemiI:.85,sun:"#ffd8a0",sunI:3,sunDir:[-15,17,9],grass:"#e2c387",dirt:"#c99a5e",rut:"#a87a45",ramp:"#f0d9a8",dust:"#e8cf98",skid:"#9a7040",grip:.85,powder:!0,trees:{cactus:.7,dead:.3},leaf:["#5f8f4a"],leaf2:["#5f8f4a"],birchLeaf:["#5f8f4a"],cactus:["#5f8f4a","#6a9a52","#567f42"],bush:["#a88a52","#9a7a45"],rock:"#c98b5a",tuft:"#b59a5a",tufts:.5,flowers:0,water:"#3f9ab0",sand:"#f0dcae",wheat:["#c9a86a","#b8955a"],roof:"#c27a4a",wall:"#e2c49a",stone:"#c49a6c",barn:"#b5653d"},rain:{bg:"#53654f",sky:"#98a8bc",gnd:"#3a4a34",hemiI:1,sun:"#c8d4e0",sunI:.95,sunDir:[-10,20,11],grass:"#557f40",dirt:"#77583a",rut:"#523b26",ramp:"#94775a",dust:"#6b5134",skid:"#2e2014",grip:.7,powder:!1,trees:{pine:.5,round:.5},leaf:["#25553a","#2d5f3f"],leaf2:["#2f6e30","#386f34"],birchLeaf:["#6f9a3a"],bush:["#2f6e30","#386f34"],rock:"#80848c",tuft:"#3f6e2c",tufts:1,flowers:.3,water:"#456f88",sand:"#8f8466",wheat:["#b89b48","#a88a3e"],roof:"#8a4e30",wall:"#d6ccb4",stone:"#74767e",barn:"#7e2f24",weather:"rain",fog:"#6a7a72",puddles:!0},sunset:{bg:"#c98a5a",sky:"#9a8cc0",gnd:"#4a3a40",hemiI:.75,sun:"#ff9a52",sunI:3,sunDir:[-26,10,13],grass:"#7f9a42",dirt:"#b8875a",rut:"#8e6440",ramp:"#e0b383",dust:"#e0b88a",skid:"#5a3a22",grip:1,powder:!1,trees:{round:.45,pine:.35,birch:.2},leaf:["#3d5e34","#46663a"],leaf2:["#d9822b","#c4532a","#e0a030","#b8452a"],birchLeaf:["#f0c040","#e8a830"],bush:["#b8692e","#8a7a35"],rock:"#a89a9a",tuft:"#8a8a3a",tufts:1,flowers:1,water:"#5a7fa0",sand:"#d8b88a",wheat:["#e8b850","#d89a40"],roof:"#a85a35",wall:"#f0dcc0",stone:"#8a8088",barn:"#a03a28"}},zi="wasteland";try{let n=localStorage.getItem("zombie-theme");Pd[n]&&(zi=n)}catch{}var ht=Pd[zi],me={x0:6,x1:13,z0:-3,z1:4},Qe={x:-9,z:-6,r:3},Qt=115,An=n=>62+12*Math.sin(2*n)+7*Math.cos(3*n+.5)+3*Math.sin(5*n+1),Ha=[.35,1.35,2.3,3.05,-2.05,-1],ud=1.8,pg=n=>n>-7&&n<0?ud*Math.pow((n+7)/7,1.4):n>=0&&n<1.6?ud*(1-n/1.6):0,Db=(n,t)=>2.2*Math.sin(n*.045+1)*Math.cos(t*.04-.5)+.9*Math.sin(n*.11+t*.09)+.35*Math.sin(n*.27-t*.23)+.15*Math.sin(n*.6+t*.5);function Zs(n,t){let e=Math.atan2(t,n);return{th:e,w:un(4.8,2.8,Math.abs(Math.hypot(n,t)-An(e)))}}function fd(n,t){let e=Math.max(me.x0-n,0,n-me.x1),i=Math.max(me.z0-t,0,t-me.z1);return un(6,9.5,Math.hypot(n,t))*un(2.5,6,Math.hypot(e,i))*un(Qe.r+.8,Qe.r+3.5,Math.hypot(n-Qe.x,t-Qe.z))}var Ga={rz:n=>34+22*Math.sin(n*.024+.4)+6*Math.sin(n*.061),rzp:n=>22*.024*Math.cos(n*.024+.4)+6*.061*Math.cos(n*.061)},rs=(n,t)=>Math.abs(t-Ga.rz(n))/Math.hypot(1,Ga.rzp(n)),mg=(n,t)=>1.6*(.3+.7*(1-Zs(n,t).w)),Sl=-.75,wm=An(Sl)+28,He=[-Math.cos(Sl),-Math.sin(Sl)],js=[-He[1],He[0]],Ts={x:Math.cos(Sl)*wm,z:Math.sin(Sl)*wm,GA:11,GW:7.6},ls={x:Ts.x-He[0]*5,z:Ts.z-He[1]*5},tr=(n,t)=>{let e=n-Ts.x,i=t-Ts.z;return[e*He[0]+i*He[1],e*js[0]+i*js[1]]},cn=(n,t)=>[Ts.x+He[0]*n+js[0]*t,Ts.z+He[1]*n+js[1]*t];function Va(n,t){let e=n-ls.x,i=t-ls.z,s=e*He[0]+i*He[1],r=e*js[0]+i*js[1],a=Math.hypot(s/24,r/21);if(a>1.05)return 0;let[o,l]=tr(n,t),c=un(8.6,6.4,Math.abs(l))*un(-10.5,-8,o);return(17+3*Math.sin(n*.3)*Math.cos(t*.27))*un(1,.6,a)*(1-c)}var ui={x:Math.cos(2)*(An(2)+30),z:Math.sin(2)*(An(2)+30),h:9,r:16},Nb=(n,t)=>ui.h*Math.exp(-((n-ui.x)**2+(t-ui.z)**2)/(ui.r*ui.r)),Xa={x:Math.cos(3)*96,z:Math.sin(3)*96};function gg(n,t){let{th:e,w:i}=Zs(n,t),s=An(e),r=Db(n,t)*(1-.7*i)+i*.09*(1+Math.sin(e*80));for(let l of Ha)r+=i*pg(Ir(e,l)*s);let a=Math.max(Math.abs(n),Math.abs(t));r+=un(88,128,a)*7*(.65+.35*Math.sin(n*.07)*Math.cos(t*.06)),r+=Va(n,t)+Nb(n,t);let o=rs(n,t);return o<6&&(r-=mg(n,t)*un(5.2,2.4,o)),r*fd(n,t)}var xg=[];function $t(n,t){let e=gg(n,t);for(let i of xg){let s=n-i.x,r=t-i.z;s*s+r*r<(i.r+3.5)**2&&(e=i.h+(e-i.h)*un(i.r,i.r+3.5,Math.hypot(s,r)))}return e}var fi=[{type:"massif",x:ls.x,z:ls.z,size:25},{type:"hill",x:ui.x,z:ui.z,size:15},{type:"palms",x:Xa.x,z:Xa.z,size:13},{type:"house",x:0,z:0,size:4.5,rot:0},{type:"cabin",x:-15,z:9,size:3.5,rot:0},{type:"cabin",x:4,z:-16,size:3.5,rot:Math.PI/2},{type:"barn",x:19,z:13,size:5,rot:0},{type:"mbg",x:-26,z:-15,size:5,rot:.5},{type:"kopdes",x:23,z:-21,size:5,rot:-.7},{type:"field",x:9.5,z:.5,size:5},{type:"pond",x:Qe.x,z:Qe.z,size:4}];ji=101;var _g=(n,t,e)=>Math.abs(Math.hypot(n,t)-An(Math.atan2(t,n)))>e+6;function Fr(n,t,e,i,s){for(let r=0,a=0;r<600&&a<s;r++){let o=R(-Math.PI,Math.PI),l=R(e,i),c=l*Math.cos(o),u=l*Math.sin(o);Math.max(Math.abs(c),Math.abs(u))>Qt-10||!_g(c,u,t)||fi.some(f=>Math.hypot(f.x-c,f.z-u)<f.size+t+6)||rs(c,u)<t+5||(fi.push({type:n,x:c,z:u,size:t,rot:Bt()<.5?0:Math.PI/2}),a++)}}Fr("ruins",4.5,24,31,2);Fr("watch",2.5,24,31,2);Fr("tower",2.5,82,108,3);Fr("ruins",4.5,82,108,3);Fr("watch",2.5,82,108,3);Fr("barn",5,82,108,2);Fr("cabin",3.5,82,108,4);var Ks=[];{let n=new ae(-108,0,-78),t=new ae(108,0,52),e=Math.floor(n.distanceTo(t)/24),i=Math.atan2(t.x-n.x,t.z-n.z);for(let s=0;s<=e;s++){let r=n.x+(t.x-n.x)*s/e,a=n.z+(t.z-n.z)*s/e;if(!_g(r,a,2)||fi.some(l=>Math.hypot(l.x-r,l.z-a)<l.size+5)||Math.hypot(r,a)<22||rs(r,a)<6)continue;let o={type:"pylon",x:r,z:a,size:2,rot:i};fi.push(o),Ks.push(o)}}for(let n of fi)["field","pond","massif","hill","palms"].includes(n.type)||xg.push({x:n.x,z:n.z,r:n.size+.6,h:gg(n.x,n.z)});var Ee=new re;ze.add(Ee);var Ld=[],dd=[],Zh=null,Ss=[],Ui=[],ei=[],Gn=[],Dr=[],$h={},Ua=null,Xh=[],Jh=null,de={};function ci(n,t,e,i){Ee.add(n),Gn.push({o:n,r:t,m:e,c:i,vx:0,vy:0,vz:0,w:new ae,fly:!1,cd:0})}function ws(n,t,e,i,s){let r=new ae().subVectors(t,n),a=r.length(),o=gt(e,a,e,i);return o.position.copy(n).addScaledVector(r,.5),o.quaternion.setFromUnitVectors(Pr,r.normalize()),s.add(o),o}function As(n){n.updateMatrixWorld(!0);let t=new Map;n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);s.clearGroups(),s.applyMatrix4(i.matrixWorld),(t.get(i.material)||t.set(i.material,[]).get(i.material)).push(s),i.geometry.dispose()});let e=new re;for(let[i,s]of t){i!==de.glass&&i!==de.snow&&fg(i);let r=new Ft(ol(s,!1),i);r.castShadow=r.receiveShadow=!0,e.add(r),s.forEach(a=>a.dispose())}return Ee.add(e),e}var yg=(n,t,e,i,s,r,a)=>{Math.abs(Math.sin(s))>.5&&([e,i]=[i,e]),Ui.push({x0:n-e,x1:n+e,z0:t-i,z1:t+i,h:r+a})};var Em={cabin:1.5,house:2,ruins:2,watch:1.2,barn:3,mbg:3,kopdes:3,tower:4.5},vg={tower:"#8a8682",watch:"#6a4a30",barn:"#7a3a2a",mbg:"#dfe4ea",kopdes:"#e8e0d4"};function pd(n,t,e,i,s,r){if(n.dead||n.cd>0||ft.over)return!1;n.cd=.4;let a=ft.own,o=a.spike||a.saw?.7:0;n.hp-=.6+(t-7)/5+o,ft.hp-=(3+t*.5)*(a.armor?.5:1)*(Hn==="truck"?.6:1),ft.hurtT=.45;let l=vg[n.L.type]||ht.stone;Se(s,A.y+1,r,1.6,8,1.2,l,1.2),Ja(s,A.y+1,r,8,6,1);for(let c=0;c<3;c++)Mg(s+R(-1,1),r+R(-1,1),e,i,t*.5,l);return A.shake=Math.min(1,.4+t/30),ne.building(t),$a(s,A.y+.4,r,"#ffd9a0",1.4),n.hint||(n.hint=1,pd.told||(pd.told=1,Oe("\u{1F3DA} Bangunan bisa ditabrak sampai runtuh \u2014 tapi mobil ikut rusak & melambat"))),n.hp>0?!1:(Ub(n,e,i,t),A.vx*=.5,A.vz*=.5,!0)}function Mg(n,t,e,i,s,r){let a=R(.25,.6),o=gt(a,a*.7,a*1.2,Nt(r));o.position.set(n,$t(n,t)+R(.5,2.5),t),o.rotation.set(R(0,3),R(0,3),0),ci(o,a*.8,.6,r);let l=Gn[Gn.length-1];l.fly=!0,l.cd=.5,l.vx=e*R(.3,.8)*s+R(-2,2),l.vz=i*R(.3,.8)*s+R(-2,2),l.vy=R(3,8),l.w.set(R(-6,6),R(-6,6),R(-6,6))}function Ub(n,t,e,i){n.dead=!0;let s=n.L,r=$t(s.x,s.z),a=vg[s.type]||ht.stone,o=s.type==="tower"||s.type==="watch"?2.4:s.type==="barn"||s.type==="mbg"||s.type==="kopdes"?4:2.8;Ui=Ui.filter(u=>u.bld!==n),ei=ei.filter(u=>u.bld!==n);for(let u of n.objs)Ee.remove(u),u.traverse(f=>f.geometry?.dispose());let l=new re,c=[Nt(a),de.ruin,Nt("#2e2a28"),de.darkWood];for(let u=0;u<16;u++){let f=R(0,6.28),h=Math.sqrt(Bt())*o,d=s.x+Math.cos(f)*h,m=s.z+Math.sin(f)*h,v=R(.5,1.5),x=gt(v,R(.15,.55)*(1-h/o*.6),v*R(.5,1.2),c[u%4]);x.position.set(d,$t(d,m)+.1,m),x.rotation.set(R(-.3,.3),R(0,3),R(-.3,.3)),l.add(x)}As(l);for(let u=0;u<16;u++)Mg(s.x+R(-o,o)*.7,s.z+R(-o,o)*.7,t,e,4+i*.4,u%3?a:"#3a3634");for(let u=0;u<9;u++){let f=R(0,6.28),h=R(0,o);Se(s.x+Math.cos(f)*h,r+R(.5,2.5),s.z+Math.sin(f)*h,2,6,R(1,1.8),u%2?a:"#6a6460",R(1.4,2.2))}for(let u of fn)u.on&&(u.st===0||u.st===3)&&Math.hypot(u.x-s.x,u.z-s.z)<o+1.2&&Ur(u,(u.x-s.x)/o,(u.z-s.z)/o,4);A.shake=1,ne.collapse(),$a(s.x,r+.3,s.z,"#d8c8b0",3.2),Oe("\u{1F4A5} Bangunan runtuh!")}function Fb(n){for(let t of dd)t.cd>0&&(t.cd-=n)}function Ob(n,t){let e=$t(n.x,n.z),i=new re;i.position.set(n.x,e,n.z),i.rotation.y=n.rot||0;let{w:s,d:r}=t,a=t.wall,o=Nt("#2e2a28"),l=de.darkWood,c=[[-s/2,-r/2,s/2,-r/2],[s/2,-r/2,s/2,r/2],[s/2,r/2,-s/2,r/2],[-s/2,r/2,-s/2,-r/2]];for(let[h,d,m,v]of c)for(let x=0;x<4;x++){if(Bt()<.2)continue;let g=d===v,y=Math.abs(g?m-h:v-d)/4,M=R(.7,2.9),S=h+(m-h)*(x+.5)/4,w=d+(v-d)*(x+.5)/4,_=gt(g?y-.05:.3,M,g?.3:y-.05,Bt()<.3?o:a);_.position.set(S,M/2,w),i.add(_)}for(let h=0;h<3;h++){let d=gt(.18,.18,r*R(.6,1.1),l);d.position.set(R(-s/3,s/3),R(.3,1.6),R(-.4,.4)),d.rotation.set(R(-.5,.5),R(-.3,.3),R(-.6,.6)),i.add(d)}let u=gt(s*.7,.15,r*.6,de.roof||o);u.position.set(R(-.5,.5),.5,R(-.4,.4)),u.rotation.set(R(.2,.45),0,R(-.3,.3)),i.add(u);let f=gt(s,.06,r,o);f.position.y=.03,i.add(f),As(i),yg(n.x,n.z,s/2+.2,r/2+.2,n.rot||0,e,3);for(let h=0;h<6;h++){let d=R(0,6.28),m=R(s*.6,s*.9),v=n.x+Math.cos(d)*m,x=n.z+Math.sin(d)*m,g=R(.25,.5),y=gt(g,g*.7,g*1.2,Bt()<.5?o:a);y.position.set(v,$t(v,x)+g*.3,x),y.rotation.y=R(0,6),ci(y,g*.8,.6,"#6a6460")}}function zb(n){return Ni(64,32,t=>{n==="mbg"?(t.fillStyle="#f4f1e6",t.fillRect(0,0,64,32),t.fillStyle="#1f5fa8",t.fillRect(0,0,64,5),t.fillRect(0,27,64,5),t.fillStyle="#1f5fa8",t.beginPath(),t.arc(13,16,9,0,7),t.fill(),t.fillStyle="#f4f1e6",t.beginPath(),t.arc(13,15,6,0,Math.PI),t.fill(),t.fillStyle="#e0a020",t.fillRect(11,9,4,4),t.fillStyle="#1f2a44",t.font="bold 13px monospace",t.fillText("MBG",25,17),t.font="bold 6px monospace",t.fillText("DAPUR GIZI",25,25)):(t.fillStyle="#f4f1e6",t.fillRect(0,0,64,32),t.fillStyle="#c62828",t.fillRect(0,0,64,16),t.fillStyle="#ffffff",t.font="bold 11px monospace",t.fillText("KOPDES",6,12),t.fillStyle="#c62828",t.font="bold 6px monospace",t.fillText("MERAH PUTIH",8,25),t.fillStyle="#e0a020",t.fillRect(52,19,8,8),t.fillStyle="#c62828",t.fillRect(54,21,4,4)),t.fillStyle="rgba(60,40,30,.45)";for(let e=0;e<26;e++)t.fillRect(e*37%64,e*23%32,1+e%3,1);t.fillStyle="rgba(30,20,15,.6)",t.fillRect(44,0,3,9),t.fillRect(4,22,7,2)})}function Tm(n,t){let e=$t(n.x,n.z),i=new re;i.position.set(n.x,e,n.z),i.rotation.y=n.rot;let s=Nt(t==="mbg"?"#dfe4ea":"#e8e0d4"),r=Nt(t==="mbg"?"#1f5fa8":"#c62828"),a=Nt("#2e2a28"),o=8,l=5.5;for(let d=0;d<6;d++){let m=[3.2,2.4,1.2,3,.8,2.6][d],v=-o/2+(d+.5)*o/6;Gt(i,gt(o/6-.05,m,.35,d===2?a:s),v,m/2,l/2),m>2&&Gt(i,gt(o/6-.05,.3,.4,r),v,Math.min(m,2.4)-.2,l/2+.02)}for(let d of[-1,1])for(let m=0;m<3;m++){let v=R(.8,3),x=-l/2+(m+.5)*l/3;Gt(i,gt(.35,v,l/3-.05,Bt()<.3?a:s),d*o/2,v/2,x)}for(let d=0;d<4;d++){let m=R(.5,1.8),v=-o/2+(d+.5)*o/4;d!==1&&Gt(i,gt(o/4-.05,m,.35,s),v,m/2,-l/2)}Gt(i,gt(o*.8,.2,l*.7,Nt("#7a7f86")),.4,.7,0,.35,0,.15),Gt(i,gt(o,.06,l,a),0,.03,0);let c=new en({map:zb(t)}),u=Nt("#3a3c40"),f=Nt("#5a5f66"),h=new re;h.position.copy(i.position),h.rotation.copy(i.rotation),h.userData.keep=1,Ee.add(h);for(let[d,m,v,x]of[[-o/2-1.2,l/2+1.6,0,t==="mbg"?.08:-.12],[o/2+1.6,l/2-1.2,Math.PI/2,t==="mbg"?-.1:.06]]){let g=new re;g.position.set(d,0,m),g.rotation.set(0,v,x),h.add(g);for(let y of[-1.5,1.5])Gt(g,gt(.14,3.8,.14,f),y,1.9,0);Gt(g,new Ft(new Fe(3.8,1.9,.1),[u,u,u,u,c,c]),0,3.2,.1)}for(let d of[i,h])d.traverse(m=>{m.isMesh&&(m.castShadow=m.receiveShadow=!0)});Ee.add(i),yg(n.x,n.z,o/2+.3,l/2+.3,Math.abs(Math.sin(n.rot))>.5?Math.PI/2:0,e,3.2);for(let d=0;d<8;d++){let m=R(0,6.28),v=R(5,7),x=n.x+Math.cos(m)*v,g=n.z+Math.sin(m)*v,y=R(.25,.55),M=gt(y,y*.7,y*1.2,Bt()<.5?s:a);M.position.set(x,$t(x,g)+y*.3,g),M.rotation.y=R(0,6),ci(M,y*.8,.6,"#8a8682")}}function Bb(n){let t=$t(n.x,n.z),e=new re;e.position.set(n.x,t,n.z);let i=Math.max(5,n.size*1.5),s=Math.max(4,n.size*1.2),r=.55,a=[[-i/2,-s/2,i/2,-s/2],[i/2,-s/2,i/2,s/2],[i/2,s/2,-i/2,s/2],[-i/2,s/2,-i/2,-s/2]];for(let[o,l,c,u]of a)for(let f=0;f<3;f++){if(Bt()<.25)continue;let h=R(.6,3.4),d=o+(c-o)*(f+.5)/3,m=l+(u-l)*(f+.5)/3,v=l===u,x=v?Math.abs(c-o)/3-.1:r,g=v?r:Math.abs(u-l)/3-.1,y=gt(x,h+1,g,de.ruin);if(y.position.set(d,(h-1)/2,m),e.add(y),Bt()<.5){let M=gt(x*.5,.35,g,de.ruin);M.position.set(d+(v?x*.25:0),h+.17,m+(v?0:g*.25)),e.add(M)}if(ht.snowCap){let M=gt(x+.05,.1,g+.05,de.snow);M.position.set(d,h+.05,m),e.add(M)}Ui.push({x0:n.x+d-x/2,x1:n.x+d+x/2,z0:n.z+m-g/2,z1:n.z+m+g/2,h:t+h})}As(e);for(let o=0;o<9;o++){let l=R(0,6.28),c=R(3,5.5),u=n.x+Math.cos(l)*c,f=n.z+Math.sin(l)*c,h=R(.25,.5),d=gt(h,h*.7,h*1.2,de.ruin);d.position.set(u,$t(u,f)+h*.3,f),d.rotation.y=R(0,6),ci(d,h*.8,.6,ht.stone)}}function kb(n){let t=$t(n.x,n.z),e=new re;e.position.set(n.x,t,n.z),e.rotation.y=n.rot+.4;let i=6.2,s=1.15;for(let[o,l]of[[1,1],[1,-1],[-1,1],[-1,-1]])ws(new ae(o*s*1.1,-.5,l*s*1.1),new ae(o*s*.9,i+1.2,l*s*.9),.24,de.wood,e);for(let o of[[.3,3.1],[3.1,i]])for(let[l,c]of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]])ws(new ae(l[0]*s,o[0],l[1]*s),new ae(c[0]*s,o[1],c[1]*s),.1,de.darkWood,e),ws(new ae(c[0]*s,o[0],c[1]*s),new ae(l[0]*s,o[1],l[1]*s),.1,de.darkWood,e);let r=gt(3.2,.22,3.2,de.wood);r.position.y=i,e.add(r);for(let[o,l]of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]])ws(new ae(o[0]*1.5,i+.9,o[1]*1.5),new ae(l[0]*1.5,i+.9,l[1]*1.5),.08,de.wood,e);let a=new Ft(new gn(2.5,1.7,4),de.roof);if(a.position.y=i+2.1,a.rotation.y=Math.PI/4,e.add(a),ht.snowCap){let o=new Ft(new gn(1.6,1,4),de.snow);o.position.y=i+2.55,o.rotation.y=Math.PI/4,e.add(o)}for(let o=0;o<10;o++)ws(new ae(1.35,o*.62,-.3),new ae(1.35,o*.62,.3),.07,de.wood,e);As(e),ei.push({x:n.x,z:n.z,r:1.7,h:t+9})}function Hb(n){let t=$t(n.x,n.z),e=new re;e.position.set(n.x,t,n.z);let i=new Ft(new vn(1.75,2,10,10),de.ruin);i.position.y=4,e.add(i);let s=new Ft(new vn(2,1.8,.5,10),de.ruin);s.position.y=9.1,e.add(s);for(let a=0;a<10;a++){let o=a/10*Math.PI*2,l=gt(.55,.6,.4,de.ruin);l.position.set(Math.cos(o)*1.8,9.65,Math.sin(o)*1.8),l.rotation.y=-o,e.add(l)}if(ht.snowCap){let a=new Ft(new vn(1.7,1.7,.12,10),de.snow);a.position.y=9.4,e.add(a)}let r=gt(.95,1.7,.3,de.darkWood);r.position.set(0,.85,1.95),e.add(r);for(let[a,o]of[[.5,3.5],[2.6,5.4],[4.4,7.3],[1.4,7.6]]){let l=gt(.2,.7,.3,de.dark);l.position.set(Math.sin(a)*1.82,o,Math.cos(a)*1.82),l.rotation.y=a,e.add(l)}As(e),ei.push({x:n.x,z:n.z,r:2.05,h:t+11})}function Gb(n){n.dmg||(n.dmg=Bt()<.45?2:1);let t=$t(n.x,n.z),e=new re;e.position.set(n.x,t,n.z),e.rotation.y=n.rot;let i=11,s=(y,M,S)=>{let w=1.3+-.9500000000000001*y;return new ae(M*w,-.4+(i+.4)*y,S*w)},r=[[1,1],[1,-1],[-1,-1],[-1,1]],a=[.04,.24,.45,.66,.86,1],o=de.steel,l=Nt("#7a4a2e"),c=n.dmg===2,u=c?R(.36,.52):1,f=-.4+(i+.4)*u,h=new re;h.position.y=f,e.add(h);let d=y=>y.clone().sub(new ae(0,f,0)),m=(y,M,S,w)=>{let _=c&&Math.min(y.y,M.y)>=f-.001;ws(_?d(y):y,_?d(M):M,S,w,_?h:e)};for(let[y,M]of r)c?(ws(s(0,y,M),s(u,y,M).add(new ae(R(-.2,.2),R(-.5,0),R(-.2,.2))),.16,o,e),ws(d(s(u,y,M)),d(s(1,y,M)),.16,o,h)):ws(s(0,y,M),s(1,y,M),.16,o,e);for(let y=0;y<a.length-1;y++)for(let M=0;M<4;M++){if(c&&a[y]<u&&a[y+1]>u||Bt()<.22)continue;let[S,w]=r[M],[_,p]=r[(M+1)%4],b=Bt()<.3?l:o;m(s(a[y],S,w),s(a[y],_,p),.08,b),m(s(a[y],S,w),s(a[y+1],_,p),.06,b)}let v=c?-1:Bt()*4|0;[[-3.4,i,-.35,i-.9],[3.4,i,.35,i-.9],[-2.4,i+1.6,-.35,i+.6],[2.4,i+1.6,.35,i+.6]].forEach(([y,M,S,w],_)=>{if(_===v){m(new ae(S,w,0),new ae(y*.45,M-.9,.3),.08,l);return}m(new ae(0,M,0),new ae(y,M,0),.14,o),m(new ae(S,w,0),new ae(y,M,0),.08,o)}),m(new ae(.35,i,0),new ae(0,i+2.4,0),.1,o),m(new ae(-.35,i,0),new ae(0,i+2.4,0),.1,o);let g=[[-3.2,i],[3.2,i],[-2.2,i+1.6],[2.2,i+1.6]];if(g.forEach(([y,M],S)=>{if(S===v)return;let w=new Ft(new vn(.09,.09,.6,6),de.insul);w.position.set(y,M-.35-(c?f:0),0),(c?h:e).add(w)}),c){let y=i+2.4-f,M=Bt()<.5?1:-1;h.rotation.set(R(-.25,.25),0,M*Math.acos(ke(-(f-.4)/y,-1,1)));for(let S=0;S<5;S++){let w=gt(R(.6,1.4),.08,.08,Bt()<.5?l:o);w.position.set(R(-2.5,2.5),.1,R(-2.5,2.5)),w.rotation.y=R(0,3),e.add(w)}}else e.rotation.set(R(-.12,.12),n.rot,(Bt()<.5?1:-1)*R(.08,.2));e.updateMatrixWorld(!0),n.tips=c?[null,null,null,null]:g.map(([y,M],S)=>S===v?null:new ae(y,M-.65,0).applyMatrix4(e.matrixWorld)),As(e),ei.push({x:n.x,z:n.z,r:1.6,h:t+14})}function Vb(){let n=new pa({color:ht.snowCap?"#3a3f46":"#2b2d31"}),t=i=>Ee.add(new Ao(new Je().setFromPoints(i),n)),e=(i,s)=>{let r=[],a=R(.25,.42),o=i.x+(s.x-i.x)*a,l=i.z+(s.z-i.z)*a,c=$t(o,l)+.05;for(let u=0;u<=12;u++){let f=u/12,h=i.x+(o-i.x)*f,d=i.z+(l-i.z)*f;r.push(new ae(h,Math.max($t(h,d)+.05,i.y+(c-i.y)*Math.pow(f,.55)),d))}for(let u=1;u<=4;u++){let f=a+u*.03,h=i.x+(s.x-i.x)*f+R(-.3,.3),d=i.z+(s.z-i.z)*f+R(-.3,.3);r.push(new ae(h,$t(h,d)+.05,d))}t(r),Ld.push(r[12])};for(let i=0;i<Ks.length-1;i++)for(let s=0;s<4;s++){let r=Ks[i].tips[s],a=Ks[i+1],o=Ks[i],l=a.tips[s];if(r&&l&&Bt()>.2){let c=[],u=r.distanceTo(l)*.06;for(let f=0;f<=16;f++){let h=f/16;c.push(new ae().lerpVectors(r,l,h).add(new ae(0,-4*u*h*(1-h),0)))}t(c)}else r&&e(r,new ae(a.x,0,a.z)),l&&Bt()<.6&&e(l,new ae(o.x,0,o.z))}}function Wb(n){for(let t of Ld)Bt()<n*.9&&Math.abs(t.x-A.x)<40&&Math.abs(t.z-A.z)<40&&(Ja(t.x,t.y+.1,t.z,2+Bt()*5|0,4,1),Bt()<.25&&Se(t.x,t.y,t.z,.3,1,.6,"#5a5654",.4))}function Dd(n,t,e=1.3){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=is(Math.round(r*50)+Math.round(o*31)*.37,Math.round(a*43)+e);i.setXYZ(s,r*(1+(l-.5)*t),a*(1+(is(l*91,3.3)-.5)*t),o*(1+(is(l*57,7.1)-.5)*t))}return n.computeVertexNormals(),n}function kh(n,t=1){return ol(n.map(([e,i,s,r,a=1],o)=>Dd(new Bs(r,a),.42,o*7.3+t).translate(e,i,s)),!1)}function $f(n,t=1){return ol(n.map(([e,i,s,r],a)=>Dd(new gn(i,s,8,2).toNonIndexed(),.34,a*5.1+t).rotateY(r).translate(R(-.08,.08),e,R(-.08,.08))),!1)}function Xb(){let n=(s,r,a,o=6)=>new vn(s,r,a,o),t=(s,r,a=7)=>new gn(s,r,a),e=s=>new Bs(s,0),i={pine:{r:.55,parts:[{g:n(.14,.22,1.2),p:[0,.6,0],c:"trunk"},{g:$f([[1.25,1.4,1.25,0],[1.95,1.12,1.15,.4],[2.6,.84,1.05,.9],[3.22,.52,.95,.2]],1),p:[0,0,0],c:"leaf"},{g:$f([[1.05,1.32,.5,.2],[1.75,1.05,.45,.7],[2.42,.78,.4,1.3]],9),p:[0,0,0],c:"leafB"}]},round:{r:.5,parts:[{g:n(.17,.27,1.9),p:[0,.95,0],c:"trunk"},{g:n(.06,.1,1.1),p:[.35,1.9,.1],r:[.2,0,-.75],c:"trunk"},{g:n(.05,.09,1),p:[-.3,2,-.15],r:[-.3,0,.8],c:"trunk"},{g:kh([[0,2.45,0,.95],[.62,2.25,.25,.72],[-.6,2.35,-.2,.75],[.15,3,-.35,.7],[-.2,2.95,.4,.62],[.55,2.85,-.45,.5]],2),p:[0,0,0],c:"leaf2"},{g:kh([[.85,2.6,-.1,.48],[-.75,2.75,.45,.5],[.1,3.35,.15,.45],[-.25,2.05,.6,.45]],5),p:[0,0,0],c:"leafB"}]},birch:{r:.35,parts:[{g:n(.1,.15,3),p:[0,1.5,0],c:"birch"},{g:kh([[0,2.85,0,.62],[.35,3.35,.15,.5],[-.3,3.1,-.2,.5],[.1,3.8,-.05,.4]],3),p:[0,0,0],c:"birchLeaf"},{g:kh([[.45,2.75,-.25,.36],[-.4,3.55,.25,.34],[.05,2.45,.4,.32]],8),p:[0,0,0],c:"leafB"}]},dead:{r:.3,parts:[{g:n(.1,.2,2.4),p:[0,1.2,0],c:"deadwood"},{g:n(.05,.08,1),p:[.35,1.9,0],r:[0,0,-.8],c:"deadwood"},{g:n(.04,.07,.8),p:[-.3,2.1,.1],r:[.2,0,.9],c:"deadwood"},{g:n(.04,.06,.7),p:[.1,2.5,-.25],r:[-.7,0,0],c:"deadwood"}]},palm:{r:.3,parts:[{g:n(.17,.22,1.6,6),p:[0,.8,0],c:"palmTrunk"},{g:n(.15,.17,1.6,6),p:[.08,2.35,0],r:[0,0,-.1],c:"palmTrunk"},{g:n(.13,.15,1.4,6),p:[.25,3.8,0],r:[0,0,-.18],c:"palmTrunk"},...[0,1,2,3,4,5,6].map(s=>({g:new Fe(.34,.05,1.9).translate(0,0,.95),p:[.38,4.55,0],r:[.45,s*.9,0,"YXZ"],c:"palmLeaf"})),{g:e(.28),p:[.38,4.25,.15],c:"palmFruit"}]},cactus:{r:.4,parts:[{g:n(.28,.32,2.6,8),p:[0,1.3,0],c:"cactus"},{g:n(.3,.3,.12,8),p:[0,2.62,0],c:"cactusTop"},{g:gt(.55,.24,.24).geometry,p:[.4,1.2,0],c:"cactus"},{g:n(.17,.17,.9,8),p:[.62,1.6,0],c:"cactus"},{g:gt(.45,.2,.2).geometry,p:[-.35,1.7,0],c:"cactus"},{g:n(.14,.14,.6,8),p:[-.52,2,0],c:"cactus"}]}};return ht.snowCap&&(i.pine.parts.push({g:$f([[1.62,1,.5,0],[2.3,.78,.48,.4],[2.92,.55,.45,.9],[3.55,.3,.38,.2]],1),p:[0,0,0],c:"snow"}),i.dead.parts.push({g:gt(.22,.06,.22).geometry,p:[0,2.42,0],c:"snow"})),i}var qb=(n,t)=>"#"+new bt(n).multiplyScalar(t).offsetHSL(R(-.02,.02),0,0).getHexString(),Yb=n=>n==="leafB"?qb(hn(Bt()<.5?ht.leaf2:ht.leaf),R(.68,.85)):{trunk:"#5b3b24",birch:"#e8e4da",deadwood:"#6b5440",snow:"#f4f8fb",cactusTop:"#e6d86a",palmTrunk:"#7a6a4a",palmFruit:"#c0501e"}[n]||(n==="palmLeaf"?hn(ht.snowCap?["#4a6a4a","#55705a"]:zi==="wasteland"?["#6a7a3a","#5e6e34","#7a8040"]:["#3f7a2a","#4c8a30","#5a9636"]):null)||hn({leaf:ht.leaf,leaf2:ht.leaf2,birchLeaf:ht.birchLeaf,cactus:ht.cactus||ht.leaf}[n]),bg=n=>new ve().compose(new ae(...n.p),new yn().setFromEuler(new si(...n.r||[0,0,0])),new ae(1,1,1));function Zb(n){let t=new re;return $h[n.type].kind.parts.forEach((e,i)=>{let s=new Ft(e.g,Nt(n.cols[i]));s.applyMatrix4(bg(e)),s.castShadow=!0,t.add(s)}),t.position.set(n.x,n.y,n.z),t.rotation.y=n.rot,t.scale.setScalar(n.s),Ee.add(t),t}var Bi=new ve().makeScale(0,0,0);function $b(n){for(let t of $h[n.type].meshes)t.setMatrixAt(n.idx,Bi),t.instanceMatrix.needsUpdate=!0}function Jb(){let n=new Set,t=new Set;Ee.traverse(e=>{e.geometry&&n.add(e.geometry),e.material&&[].concat(e.material).forEach(i=>t.add(i))}),n.forEach(e=>e.dispose()),t.forEach(e=>{e.map?.dispose(),e.dispose()}),Ee.clear()}function Nd(n){zi=n,ht=Pd[n],Jb(),Ld=[],dd=[],Ss=[],Ui=[],ei=[],Gn=[],Dr=[],$h={},Xh=[],Jh=null,ji=7,Tr.color.set(ht.sky),Tr.groundColor.set(ht.gnd),Tr.intensity=ht.hemiI,Mi.color.set(ht.sun),Mi.intensity=ht.sunI,ze.background.set(ht.bg),ze.fog=ht.fog?new bo(ht.fog,72,128):null;let t=Ni(16,16,_=>{_.fillStyle=ht.stone,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.18)";for(let p=0;p<16;p+=4){_.fillRect(0,p,16,1);for(let b=p/4%2?0:4;b<16;b+=8)_.fillRect(b,p,1,4)}_.fillStyle="rgba(255,255,255,.08)";for(let p=0;p<20;p++)_.fillRect(R(0,16)|0,R(0,16)|0,2,1)},[3,3]),e=Ni(32,32,_=>{_.fillStyle=ht.wall,_.fillRect(0,0,32,32),_.fillStyle="rgba(0,0,0,.05)";for(let p=0;p<40;p++)_.fillRect(R(0,32)|0,R(0,32)|0,1,1);_.fillStyle="#5a3822",_.fillRect(0,0,32,3),_.fillRect(0,29,32,3),_.fillRect(0,0,3,32),_.fillRect(29,0,3,32),_.fillRect(0,14,32,3);for(let p=0;p<12;p++)_.fillRect(3+p,15-p,2,2),_.fillRect(27-p,15-p,2,2)},[2,1]),i=Ni(16,16,_=>{_.fillStyle=ht.roof,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.25)";for(let p=3;p<16;p+=4)_.fillRect(0,p,16,1);for(let p=0;p<16;p+=4)for(let b=p/4%2?2:6;b<16;b+=8)_.fillRect(b,p,1,3)},[6,4]),s=Ni(16,16,_=>{_.fillStyle=ht.barn,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.2)";for(let p=0;p<16;p+=3)_.fillRect(p,0,1,16)},[4,2]);de={wood:Nt("#5a3822"),darkWood:Nt("#3f2717"),stone:new en({map:t}),stoneL:Nt("#9a9aa2"),ruin:new en({map:t}),roof:new en({map:i}),wall:new en({map:e}),gable:Nt(ht.wall,{side:xn}),barn:new en({map:s}),barnGable:Nt(ht.barn,{side:xn}),barnRoof:Nt("#4f4642"),snow:Nt("#f4f8fb"),glass:Nt("#a9d0e0"),trim:Nt("#f2ede2"),dark:Nt("#2a2422"),steel:Nt(ht.snowCap?"#7d8691":"#8a929c"),insul:Nt("#5c7a8c")};let r=250,a=330,o=Ni(32,32,(_,p,b)=>{Ib(_,p,b,"#e4e4e4",["#dadada","#efefef","#d2d2d2","#e9e9e9"],260);for(let C=0;C<46;C++){_.fillStyle=hn(["#c4c4c4","#f6f6f6","#cdcdcd"]);let I=R(0,p)|0,D=R(0,b)|0;_.fillRect(I,D,1,Bt()<.6?2:1)}for(let C=0;C<8;C++)_.fillStyle="#b8b8b8",_.fillRect(R(0,p)|0,R(0,b)|0,2,1),_.fillStyle="#fafafa",_.fillRect(R(0,p)|0,R(0,b)|0,1,1)},[r/3.6,r/3.6]);hi.tex||(hi.tex=Ni(64,64,(_,p,b)=>{let C=_.createImageData(p,b);for(let I=0;I<b;I++)for(let D=0;D<p;D++){let N=Er(D/9,I/9)*.65+Er(D/4.5+9,I/4.5)*.35,z=(I*p+D)*4;C.data[z]=C.data[z+1]=C.data[z+2]=N*255,C.data[z+3]=255}_.putImageData(C,0,0)},[1,1]),hi.tex.magFilter=hi.tex.minFilter=In,hi.tex.colorSpace=Li),ka.moss.value.set(ht.snowCap?"#e8eef4":ht.grass).lerp(new bt(ht.snowCap?"#ffffff":"#3e4a22"),.45),ka.mud.value.set(ht.snowCap?"#6a6458":ht.dirt).multiplyScalar(.62),hi.k.value=ht.weather==="rain"?.12:ht.snowCap?.22:.3;let l=new Ri(r,r,a,a);l.rotateX(-Math.PI/2);{let _=l.attributes.position,p=new Float32Array(_.count*3),b=new bt(ht.dirt).multiplyScalar(.82),C=new bt(ht.grass).multiplyScalar(.62).lerp(new bt(ht.snowCap?"#c8d4e4":"#4a5a2a"),.35),I=new bt(ht.rock).multiplyScalar(.85),D=new bt(ht.sand),N=new bt(ht.grass),z=new bt(ht.dirt),P=new bt(ht.rut),W=new bt(ht.ramp),X=new bt;for(let H=0;H<_.count;H++){let J=_.getX(H),V=_.getZ(H),$=$t(J,V);_.setY(H,$);let{th:it,w:Ut}=Zs(J,V),G=fd(J,V);X.copy(N).multiplyScalar(ke(.92+.035*$,.82,1.05));let U=Wh(J*.09,V*.09),K=Wh(J*.21+40,V*.21-17);X.multiplyScalar(.84+.3*U),K>.6?X.lerp(b,un(.6,.68,K)*.75):K<.33&&X.lerp(C,un(.33,.25,K)*.55);let j=Math.abs(Math.abs(Math.hypot(J,V)-An(it))-1.1)<.28?1:0;X.lerp(j?P:z,Ut*G);let dt=0;for(let Ht of Ha)dt=Math.max(dt,pg(Ir(it,Ht)*An(it))/ud);dt>.02&&X.lerp(W,Ut*G*(.35+.5*dt));let tt=Va(J,V);tt>.3&&X.lerp(I,un(.3,3.5,tt)*(1-.55*un(14,18,tt)));let xt=rs(J,V);xt<6&&X.lerp(D,un(6,3.6,xt)),p.set([X.r,X.g,X.b],H*3)}l.setAttribute("color",new mn(p,3)),l.computeVertexNormals()}let c=new Ft(l,Pb(new en({map:o,vertexColors:!0})));c.receiveShadow=!0,Ee.add(c);for(let _ of fi){if(Ss.push({x:_.x,z:_.z,r:_.size}),_.type==="massif"||_.type==="hill"||_.type==="palms"){Ss.pop(),Ss.push({x:_.x,z:_.z,r:_.type==="massif"||_.type==="palms"?_.size:4});continue}let p=Ee.children.length,b=Ui.length,C=ei.length,I=Gn.length;if(_.type==="house"||_.type==="cabin"||_.type==="barn"?Ob(_,_.type==="barn"?{w:7,d:5,wall:de.barn}:_.type==="house"?{w:5,d:4,wall:de.wall}:{w:4,d:3.4,wall:de.wall}):_.type==="mbg"?Tm(_,"mbg"):_.type==="kopdes"?Tm(_,"kopdes"):_.type==="ruins"?Bb(_):_.type==="watch"?kb(_):_.type==="tower"?Hb(_):_.type==="pylon"&&Gb(_),Em[_.type]){let D=new Set(Gn.slice(I).map(z=>z.o)),N={L:_,hp:Em[_.type],cd:0,dead:!1,objs:Ee.children.slice(p).filter(z=>!D.has(z)&&!z.userData.keep),bl:Ui.slice(b),so:ei.slice(C)};N.bl.forEach(z=>z.bld=N),N.so.forEach(z=>z.bld=N),dd.push(N)}if(_.type==="barn"){for(let D=0;D<3;D++){let N=_.x+R(-3.5,3.5),z=_.z+4.2+R(0,1.5),P=new Ft(new vn(.55,.55,1.1,10),Nt(ht.snowCap?"#d8cfae":"#e0c060"));P.rotation.set(0,R(0,6),Math.PI/2),P.position.set(N,$t(N,z)+.55,z),ci(P,.6,.6,"#e0c060")}for(let D=0;D<2;D++){let N=_.x-4.6,z=_.z+R(-2,2),P=gt(.7,.7,.7,de.wood);P.position.set(N,$t(N,z)+.35,z),ci(P,.45,.5,"#8a5a32")}}if(_.type==="house"||_.type==="cabin")for(let D=0;D<2;D++){let N=_.x-2.2-D*.65,z=_.z+2.5,P=new Ft(new vn(.3,.3,.75,10),Nt("#8a5a32"));P.position.set(N,$t(N,z)+.375,z),ci(P,.36,.8,"#8a5a32")}}Ks.length>1&&Vb();{let p=[],b=new Pn(new Fe(.05,.8,.05).translate(0,.4,0),new en,2400);for(let D=0;D<2400;D++){let N={x:R(me.x0+.3,me.x1-.3),z:R(me.z0+.3,me.z1-.3),s:R(.7,1.25),f:0,dx:0,dz:0};p.push(N),b.setColorAt(D,vi.set(hn(ht.wheat))),jt.position.set(N.x,0,N.z),jt.rotation.set(0,0,0),jt.scale.set(1,N.s,1),jt.updateMatrix(),b.setMatrixAt(D,jt.matrix)}jt.scale.set(1,1,1),b.castShadow=b.receiveShadow=!0,Ee.add(b),Ua={mesh:b,base:p};let C=new Ft(new Ri(me.x1-me.x0,me.z1-me.z0),Nt(ht.snowCap?"#cfd6dc":"#7b5a35"));C.rotation.x=-Math.PI/2,C.position.set((me.x0+me.x1)/2,.01,(me.z0+me.z1)/2),C.receiveShadow=!0,Ee.add(C);let I=(D,N,z,P)=>{let W=Math.hypot(z-D,P-N),X=Math.round(W/1.2),H=Math.atan2(P-N,z-D);for(let J=0;J<=X;J++){let V=gt(.12,.8,.12,de.wood);V.position.set(D+(z-D)*J/X,.4,N+(P-N)*J/X),ci(V,.3,.35,"#8a5a32")}for(let J=0;J<X;J++)for(let V of[.35,.65]){let $=gt(W/X,.07,.06,de.wood);$.position.set(D+(z-D)*(J+.5)/X,V,N+(P-N)*(J+.5)/X),$.rotation.y=-H,ci($,.45,.25,"#8a5a32")}};I(me.x0-.2,me.z0-.2,me.x1+.2,me.z0-.2),I(me.x1+.2,me.z0-.2,me.x1+.2,me.z1+.2),I(me.x0-.2,me.z1+.2,me.x1+.2,me.z1+.2),I(me.x0-.2,me.z0-.2,me.x0-.2,me.z1+.2)}{let _=[],p=[],b=[],I=0;for(let P=-Qt-12;P<=Qt+12;P+=1.2,I++){let W=Ga.rz(P),X=1/Math.hypot(1,Ga.rzp(P)),H=-Ga.rzp(P)*X,J=X,V=$t(P,W)+mg(P,W)*.45;if(_.push(P-H*3.3,V,W-J*3.3,P+H*3.3,V,W+J*3.3),b.push(P/6,0,P/6,1),I){let $=(I-1)*2;p.push($,$+1,$+2,$+1,$+3,$+2)}}let D=new Je;D.setAttribute("position",new we(_,3)),D.setAttribute("uv",new we(b,2)),D.setIndex(p),D.computeVertexNormals();let N=Ni(16,16,P=>{P.fillStyle="#ffffff",P.fillRect(0,0,16,16),P.fillStyle="rgba(255,255,255,.0)",P.fillStyle="#d8e8ee";for(let W=0;W<9;W++)P.fillRect(W*7%16,W*5%16,3+W%3,1)},[1,1]);Zh=new en({color:ht.ice?"#cfe6f0":ht.water,map:N,transparent:!0,opacity:ht.ice?.95:.86});let z=new Ft(D,Zh);z.receiveShadow=!0,Ee.add(z)}{let _=new Ft(new Os(Qe.r+.45,18),Nt(ht.sand));_.rotation.x=-Math.PI/2,_.position.set(Qe.x,.015,Qe.z),Ee.add(_);let p=new Ft(new Os(Qe.r,18),Nt(ht.water));p.rotation.x=-Math.PI/2,p.position.set(Qe.x,.03,Qe.z),p.receiveShadow=!0,Ee.add(p)}if(ht.puddles)for(let _=0;_<60&&Xh.length<22;_++){let p=R(-Math.PI,Math.PI);if(Ha.some(P=>Math.abs(Ir(p,P))<.2))continue;let b=An(p)+R(-1.6,1.6),C=b*Math.cos(p),I=b*Math.sin(p),D=R(1,1.9),N=-9;for(let[P,W]of[[0,0],[D,0],[-D,0],[0,D],[0,-D]])N=Math.max(N,$t(C+P,I+W));let z=new Ft(new Os(D,12),Nt("#56707d"));z.rotation.x=-Math.PI/2,z.position.set(C,N+.03,I),z.receiveShadow=!0,Ee.add(z),Xh.push({x:C,z:I,r:D})}for(let _ of Ha){let p=_-.06,b=An(p);for(let C of[-1,1]){let I=b+C*4.6,D=I*Math.cos(p),N=I*Math.sin(p),z=$t(D,N),P=new re;P.position.set(D,z+.7,N),P.add(gt(.12,1.4,.12,Nt("#f2f2ee")));let W=gt(.04,.35,.5,Nt("#e0412f"));W.position.set(0,.55,.25),P.add(W),ci(P,.35,.3,"#f2f2ee")}}let u=(_,p,b)=>Zs(_,p).w>.02||fd(_,p)<.98||Math.max(Math.abs(_),Math.abs(p))>Qt||rs(_,p)<4+b||Ss.some(C=>Math.hypot(_-C.x,p-C.z)<C.r+b),f=Xb(),h=[...new Set([...Object.keys(ht.trees),"palm","pine"])],d=()=>{let _=Bt();for(let p of h)if(_-=ht.trees[p],_<=0)return p;return h[0]},m=[];for(let _=0;_<9e3&&m.length<820;_++){let p=R(-Qt,Qt),b=R(-Qt,Qt);if(u(p,b,1.8)||Math.sin(p*.05+2)*Math.cos(b*.045)<-.35&&Bt()<.7)continue;let C=d(),I=R(.8,1.45);m.push({type:C,x:p,z:b,s:I,rot:R(0,6.28)}),Ss.push({x:p,z:b,r:f[C].r*I+.6})}for(let _=-3;_<=3;_++)for(let p=-3;p<=3;p++){let b=Xa.x+_*3.8+p%2*1.9+R(-.3,.3),C=Xa.z+p*3.4+R(-.3,.3);Zs(b,C).w>.02||rs(b,C)<5||Math.max(Math.abs(b),Math.abs(C))>Qt-2||m.push({type:"palm",x:b,z:C,s:R(.9,1.2),rot:R(0,6.28)})}for(let _=0;_<14;_++){let p=R(0,6.28),b=R(5,15),C=ui.x+Math.cos(p)*b,I=ui.z+Math.sin(p)*b;(!u(C,I,.5)||Math.hypot(C-ui.x,I-ui.z)>4.5)&&m.push({type:_%3?"palm":"pine",x:C,z:I,s:R(.9,1.25),rot:R(0,6.28)})}for(let _=0,p=0;_<300&&p<26;_++){let b=ls.x+R(-22,22),C=ls.z+R(-22,22);Va(b,C)>12&&(m.push({type:Bt()<.7?"pine":"palm",x:b,z:C,s:R(.9,1.4),rot:R(0,6.28)}),p++)}for(let _ of h){let p=m.filter(N=>N.type===_),b=f[_],C=b.parts.map(N=>{let z=/leaf|Leaf|snow/.test(N.c),P=new en({flatShading:!0});z&&Sm(P,"tree",N.c==="palmLeaf"?1.6:1);let W=new Pn(N.g,P,Math.max(1,p.length));return W.castShadow=W.receiveShadow=!0,W.count=p.length,Ee.add(W),W});$h[_]={kind:b,meshes:C};let I=new ve,D=b.parts.map(bg);p.forEach((N,z)=>{let P=$t(N.x,N.z)-.1;I.compose(new ae(N.x,P,N.z),new yn().setFromAxisAngle(Pr,N.rot),new ae(N.s,N.s,N.s));let W=b.parts.map(X=>Yb(X.c));b.parts.forEach((X,H)=>{C[H].setMatrixAt(z,new ve().multiplyMatrices(I,D[H])),C[H].setColorAt(z,vi.set(W[H]))}),Dr.push({type:_,idx:z,x:N.x,y:P,z:N.z,s:N.s,rot:N.rot,r:b.r*N.s,cols:W,st:0,ang:0,av:0,axis:new ae,g:null,q0:null})})}let v=new Bs(.55,0),x=new Do(.35,0),g=ht.bush.map(_=>Nt(_)),y=Nt(ht.rock),M=de.snow;for(let _=0;_<700&&Gn.length<600;_++){let p=R(-Qt,Qt),b=R(-Qt,Qt);if(u(p,b,.6))continue;let C=Bt()<(ht.trees.cactus?.65:.5),I=C?R(.6,ht.trees.cactus?2:1.4):R(.7,1.4),D=new Ft(C?x:v,C?y:hn(g));if(D.scale.set(I,I*(C?.6:.8),I),D.position.set(p,$t(p,b)+(C?.08:.3*I),b),D.rotation.y=R(0,6),C&&ht.snowCap){let N=new Ft(x,M);N.scale.set(.85,.35,.85),N.position.y=.22,D.add(N)}ci(D,(C?.3:.45)*I,C?.9*I:.4*I,C?ht.rock:ht.bush[0])}let S=Math.round(42e3*(matchMedia("(pointer: coarse)").matches?.6:1)*Math.max(ht.tufts,ht.snowCap?.25:0));if(S){let _=[],p=[];for(let H=0;H<11;H++){let J=R(0,6.28),V=R(0,.3),$=Math.cos(J)*V,it=Math.sin(J)*V,Ut=R(.3,.72),G=R(-.2,.2),U=.07,K=R(0,3.14),j=Math.cos(K)*U,dt=Math.sin(K)*U,tt=$+G,xt=it+G*.5,Ht=.9+Bt()*.35;_.push($-j,0,it-dt,$+j,0,it+dt,tt,Ut,xt,$+j,0,it+dt,$-j,0,it-dt,tt,Ut,xt);for(let pt=0;pt<2;pt++)p.push(.55,.55,.55,.55,.55,.55,Ht,Ht,Ht)}let b=new Je;b.setAttribute("position",new we(_,3)),b.setAttribute("color",new we(p,3)),b.setAttribute("normal",new we(new Array(_.length).fill(0).map((H,J)=>J%3===1?1:0),3));let C=Sm(new en({vertexColors:!0}),"grass"),I=8,D=(2*Qt+2)/I,N=Array.from({length:I*I},()=>[]),z=new bt(ht.tuft),P=new bt(ht.snowCap?"#a89a7a":zi==="desert"?"#c8a868":"#b8a860"),W=new bt(ht.grass).lerp(z,.5),X=0;for(let H=0;X<S&&H<S*6;H++){let J=R(-Qt,Qt),V=R(-Qt,Qt),$=Wh(J*.07+3,V*.07+8);if(Bt()>($>.52?1:$>.42?.45:.1)||Zs(J,V).w>.22||J>me.x0&&J<me.x1&&V>me.z0&&V<me.z1||Math.hypot(J-Qe.x,V-Qe.z)<Qe.r+.5||rs(J,V)<3.2||Va(J,V)>6||Ui.some(G=>J>G.x0&&J<G.x1&&V>G.z0&&V<G.z1))continue;let it=$>.52?R(1,1.7):R(.6,1.1);jt.position.set(J,$t(J,V)-.02,V),jt.rotation.set(0,R(0,6.28),0),jt.scale.set(it,it*R(.8,1.25),it),jt.updateMatrix();let Ut=ke(Math.floor((J+Qt+1)/D),0,I-1)+ke(Math.floor((V+Qt+1)/D),0,I-1)*I;N[Ut].push([jt.matrix.clone(),vi.copy(z).lerp(Bt()<.3?P:W,R(0,.7)).multiplyScalar(R(.85,1.12)).clone()]),X++}jt.scale.set(1,1,1);for(let H of N){if(!H.length)continue;let J=new Pn(b,C,H.length);J.receiveShadow=!0,H.forEach(([V,$],it)=>{J.setMatrixAt(it,V),J.setColorAt(it,$)}),J.computeBoundingSphere(),J.boundingSphere.radius+=1.5,Ee.add(J)}}let w=Math.round(1600*ht.flowers);if(w){let _=new Pn(new Fe(.1,.1,.1),new en,w);for(let p=0;p<w;p++){let b,C;do b=R(-Qt,Qt),C=R(-Qt,Qt);while(Zs(b,C).w>.3);jt.position.set(b,$t(b,C)+.1,C),jt.rotation.set(0,0,0),jt.updateMatrix(),_.setMatrixAt(p,jt.matrix),_.setColorAt(p,vi.set(hn(["#f4f1e8","#f2a5c0","#f7d64a","#c9a7f0"])))}Ee.add(_)}if(ht.weather){let _=ht.weather==="rain",p=_?1500:1700,b=_?new Fe(.03,.9,.03):new Fe(.1,.1,.1),C=new Pn(b,new qe({color:_?"#c9d8e6":"#ffffff",transparent:_,opacity:_?.7:1}),p);C.frustumCulled=!1,Ee.add(C);let I=Array.from({length:p},()=>({x:R(-36,36),y:R(0,24),z:R(-36,36),ph:R(0,6.28)}));Jh={mesh:C,d:I,rain:_}}Ee.traverse(_=>{_.isMesh&&_!==c&&!_.isInstancedMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),Kb()}var Ud=document.getElementById("mini"),Ke=Ud.getContext("2d"),au=document.createElement("canvas"),Qs=150;Ud.width=au.width=Qs*2;Ud.height=au.height=Qs*2;var jn=(n,t)=>[(n/(Qt+12)*.5+.5)*Qs*2,(t/(Qt+12)*.5+.5)*Qs*2];function Kb(){let n=au.getContext("2d"),t=Qs*2;n.clearRect(0,0,t,t),n.fillStyle=ht.grass,n.beginPath(),n.arc(t/2,t/2,t/2,0,7),n.fill(),n.strokeStyle=ht.dirt,n.lineWidth=9,n.beginPath();for(let e=0;e<=160;e++){let i=e/160*Math.PI*2-Math.PI,[s,r]=jn(An(i)*Math.cos(i),An(i)*Math.sin(i));e?n.lineTo(s,r):n.moveTo(s,r)}n.stroke(),n.fillStyle="#e0412f";for(let e of Ha){let[i,s]=jn(An(e)*Math.cos(e),An(e)*Math.sin(e));n.fillRect(i-4,s-4,8,8)}n.strokeStyle="rgba(40,40,46,.55)",n.lineWidth=2,n.beginPath(),Ks.forEach((e,i)=>{let[s,r]=jn(e.x,e.z);i?n.lineTo(s,r):n.moveTo(s,r)}),n.stroke(),n.strokeStyle=ht.water,n.lineWidth=6,n.beginPath();for(let e=-Qt-12;e<=Qt+12;e+=4){let[i,s]=jn(e,Ga.rz(e));e>-Qt-12?n.lineTo(i,s):n.moveTo(i,s)}n.stroke();{let[e,i]=jn(ls.x,ls.z);n.fillStyle="#7a746c",n.beginPath(),n.arc(e,i,24/(Qt+12)*Qs,0,7),n.fill()}{let[e,i]=jn(ui.x,ui.z);n.fillStyle="rgba(70,90,40,.6)",n.beginPath(),n.arc(e,i,14/(Qt+12)*Qs,0,7),n.fill()}{let[e,i]=jn(Xa.x,Xa.z);n.fillStyle="rgba(50,110,40,.7)",n.fillRect(e-12,i-12,24,24)}for(let e of fi){if(e.type==="massif"||e.type==="hill"||e.type==="palms")continue;let[i,s]=jn(e.x,e.z);n.fillStyle=e.type==="mbg"?"#1f5fa8":e.type==="kopdes"?"#c62828":e.type==="pond"?ht.water:e.type==="field"?"#e3c25c":e.type==="pylon"?"#3a3a40":"#5a3822";let r=e.type==="pylon"?4:e.type==="tower"||e.type==="watch"?7:9;n.fillRect(i-r/2,s-r/2,r,r)}}function Qb(){let n=Qs*2;Ke.clearRect(0,0,n,n),Ke.save(),Ke.translate(n/2,n/2);let t=-Math.sin(Lr),e=-Math.cos(Lr);Ke.rotate(-Math.PI/2-Math.atan2(e,t)),Ke.translate(-n/2,-n/2),Ke.beginPath(),Ke.arc(n/2,n/2,n/2-1,0,7),Ke.clip(),Ke.drawImage(au,0,0),zS(Ke);let[i,s]=jn(A.x,A.z);Ke.translate(i,s),Ke.rotate(Math.atan2(Math.cos(A.hd),Math.sin(A.hd))),Ke.fillStyle="#ffffff",Ke.strokeStyle="#1a1a1a",Ke.lineWidth=3,Ke.beginPath(),Ke.moveTo(11,0),Ke.lineTo(-7,7),Ke.lineTo(-3,0),Ke.lineTo(-7,-7),Ke.closePath(),Ke.stroke(),Ke.fill(),Ke.restore()}var ln=(n,t=.36,e=.25)=>new ys({color:n,roughness:t,metalness:e,flatShading:!0}),st={black:ln("#26282c",.5,.15),trim:ln("#3c4046",.45,.3),glass:ln("#2e4c60",.06,.55),chrome:ln("#c9ccd1",.18,.9),tire:Nt("#1d1e20"),rim:ln("#8f949b",.3,.75),jerry:Nt("#4f6b3a"),bag:Nt("#a48a5f"),rust:Nt("#8a4a26"),plate:ln("#5b605c",.55,.5),pipe:ln("#2f3235",.45,.6),blade:ln("#e3e7e9",.15,.95),redCan:Nt("#a3301f"),wood:Nt("#6b4429"),drumB:Nt("#3d5a78"),drumR:Nt("#8e3a26"),sand:Nt("#a89870"),head:new qe({color:"#fff4b8"}),tail:new qe({color:"#e0302b"}),amber:new qe({color:"#ffb23a"})},Rn=new re;ze.add(Rn);Rn.rotation.order="YXZ";var qa=new re;Rn.add(qa);var Dn=new re;qa.add(Dn);var ot=(n,t,e,i,s,r,a,o=0)=>{let l=gt(n,t,e,i);return l.position.set(s,r,a),l.rotation.x=o,Dn.add(l),l},Gt=(n,t,e,i,s,r=0,a=0,o=0)=>(t.position.set(e,i,s),t.rotation.set(r,a,o),n.add(t),t),bi=(n,t,e,i,s)=>new Ft(new vn(n,t,e,i),s),$s=.47,Fa=[[.96,1.26],[-.96,1.26],[.96,-1.26],[-.96,-1.26]],Oa=Fa.map(([n,t],e)=>{let i=new re;i.position.set(n,$s,t),Rn.add(i);let s=new re;i.add(s);let r=bi($s-.04,$s-.04,.38,14,st.tire);r.rotation.z=Math.PI/2,s.add(r);for(let l=0;l<14;l++){let c=l/14*Math.PI*2,u=gt(.4,.09,.13,st.tire);u.position.set(0,Math.cos(c)*($s-.03),Math.sin(c)*($s-.03)),u.rotation.x=-c,s.add(u)}let a=ln("#8f949b",.3,.75),o=bi(.26,.26,.4,8,a);return o.rotation.z=Math.PI/2,s.add(o),s.add(gt(.42,.08,.08,st.trim)),{piv:i,spin:s,x:n,z:t,front:e<2,off:0,rimM:a}}),_n={spike:null,saw:null,blade:null,armor:null,wheel:[],saws:[]},Sg={spike:0,saw:0,blade:0,wheel:0,armor:0};for(let n of Oa){let t=Math.sign(n.x),e=new re;e.visible=!1,n.spin.add(e),_n.wheel.push(e),Gt(e,new Ft(new gn(.07,.6,4),st.blade),t*.5,0,0,0,0,-t*Math.PI/2);for(let i=0;i<3;i++){let s=i/3*Math.PI*2;Gt(e,gt(.04,.5,.1,st.blade),t*.24,Math.cos(s)*.36,Math.sin(s)*.36,-s)}}var _r={paint:ln("#e2672e"),paintD:ln("#b9501f"),stripe:ln("#f3ead2",.4,.1)};function jb(){ot(1.5,.18,3.4,st.black,0,.58,0),ot(1.8,.52,3.7,_r.paint,0,.95,0),ot(1.82,.08,3,_r.stripe,0,1.06,-.1),ot(1.25,.07,1.1,_r.paintD,0,1.24,1.25),ot(1.7,.62,1.95,_r.paint,0,1.52,-.38),ot(1.74,.06,2,_r.paintD,0,1.86,-.38),ot(1.72,.36,1.55,st.glass,0,1.56,-.38);for(let e of[-1.3,-.45,.5])ot(1.74,.4,.09,_r.paint,0,1.56,e);ot(1.52,.44,.05,st.glass,0,1.56,.6,-.28),ot(1.5,.36,.05,st.glass,0,1.56,-1.37);for(let e of[1,-1]){for(let i of[1.25,-1.25])ot(.14,.24,1.15,st.black,e*.93,.98,i),ot(.28,.07,1.15,st.black,e*.85,1.19,i);ot(.12,.08,1.4,st.black,e*.96,.62,-.05),ot(.05,.42,.03,_r.paintD,e*.905,.98,-.15),ot(.05,.04,.16,st.chrome,e*.91,1.12,-.35),ot(.14,.11,.07,st.black,e*.97,1.42,.5),ot(.26,.18,.05,st.head,e*.62,1.04,1.87),ot(.1,.07,.05,st.amber,e*.84,.9,1.87),ot(.14,.26,.04,st.tail,e*.8,1.04,-1.87),ot(.07,.47,.07,st.black,e*.52,.98,2.02),ot(.2,.22,.04,st.black,e*.75,.6,-1.6),ot(.05,.05,1.85,st.black,e*.76,1.95,-.38),ot(.02,.14,.38,st.rust,e*.905,.82,-1.3),ot(.02,.1,.25,st.rust,e*.905,1.12,1.4),ot(.05,.3,1,st.plate,e*.925,.98,0)}ot(1,.28,.04,st.trim,0,1,1.86);for(let e of[-.3,-.1,.1,.3])ot(.04,.24,.05,st.chrome,e,1,1.875);ot(1.95,.22,.26,st.black,0,.74,1.92),ot(1.15,.07,.07,st.black,0,1.21,2.02),ot(1.2,.08,.5,st.trim,0,.5,1.5),ot(1.95,.2,.2,st.black,0,.74,-1.92);for(let e of[.3,-.38,-1.05])ot(1.55,.04,.05,st.black,0,1.97,e);ot(1.3,.13,.13,st.black,0,2.03,.5),Od([-.45,-.15,.15,.45],2.05,.56),ot(.34,.27,.5,st.jerry,.4,2.12,-.75),ot(.34,.27,.3,st.redCan,.4,2.12,-1.2),ot(.6,.22,.45,st.bag,-.3,2.1,-.6),ot(.1,.78,.1,st.black,.92,1.55,.62),ot(.14,.1,.22,st.black,.92,1.95,.66),ot(.4,.04,.3,st.rust,.35,1.25,1.5);for(let e of[-.6,-.3,0,.3,.6])ot(.04,.48,.04,st.pipe,e,1.56,.66,-.28);ot(1.55,.04,.04,st.pipe,0,1.6,.67);let n=bi(.4,.4,.22,14,st.tire);n.rotation.x=Math.PI/2,n.position.set(0,1.25,-2.05),Dn.add(n);let t=bi(.23,.23,.24,10,st.rim);return t.rotation.x=Math.PI/2,t.position.copy(n.position),Dn.add(t),{wheels:[.95,1.25],f:2.05,r:-2,hw:.97,by:.78,win:{x:.88,y:1.5,z:-.38,l:1.7},hood:{y:1.3,z:1.25,w:1.4,l:1.1},rim:"#8f949b",roof:2.1}}var $i={paint:ln("#5f8a86"),paintD:ln("#4a6f6b"),cream:ln("#e8dfc8",.4,.1)};function tS(){ot(1.5,.18,4.4,st.black,0,.58,-.05),ot(1.78,.5,1.55,$i.paint,0,.95,1.4),ot(1.3,.05,1.3,$i.paintD,0,1.22,1.4),ot(1.8,.55,1.35,$i.paint,0,.97,-.02),ot(1.66,.58,1.15,$i.cream,0,1.52,-.08),ot(1.7,.07,1.22,$i.cream,0,1.83,-.08),ot(1.68,.34,.9,st.glass,0,1.55,-.08),ot(1.5,.46,.05,st.glass,0,1.52,.55,-.3),ot(1.45,.3,.05,st.glass,0,1.56,-.67),ot(1.7,.1,1.85,$i.paintD,0,.82,-1.6);for(let t of[1,-1])ot(.08,.45,1.85,$i.paint,t*.86,1.1,-1.6),ot(.1,.05,1.85,$i.cream,t*.86,1.34,-1.6),ot(.16,.28,1,st.black,t*.9,.98,1.4),ot(.16,.28,1,st.black,t*.9,.98,-1.4),ot(.24,.16,.05,st.head,t*.6,1.02,2.18),ot(.12,.24,.04,st.tail,t*.78,1.1,-2.54),ot(.14,.11,.07,st.chrome,t*.95,1.42,.45),ot(.02,.18,.5,st.rust,t*.905,.85,1.6),ot(.02,.15,.6,st.rust,t*.905,1,-1.9),ot(.05,.32,1.1,st.plate,t*.925,.98,-.02),ot(.06,.95,.06,st.pipe,t*.72,1.85,-.78);ot(1.5,.06,.06,st.pipe,0,2.3,-.78),Od([-.45,-.15,.15,.45],2.38,-.72),ot(1.7,.45,.08,$i.paint,0,1.1,-2.5),ot(1.7,.45,.06,$i.paint,0,1.1,-.7),ot(1.25,.32,.04,st.chrome,0,1,2.16);for(let t of[.9,1,1.1])ot(1.2,.03,.05,st.trim,0,t,2.18);ot(1.95,.18,.18,st.chrome,0,.72,2.24),ot(1.85,.16,.16,st.chrome,0,.72,-2.58);for(let t of[-.6,-.3,0,.3,.6])ot(.04,.5,.04,st.pipe,t,1.52,.6,-.3);for(let[t,e,i]of[[-.4,-1.2,st.drumR],[.4,-1.25,st.drumB]]){let s=bi(.3,.3,.75,10,i);s.position.set(t,1.25,e),Dn.add(s),ot(.62,.04,.62,st.trim,t,1.45,e)}ot(.55,.22,.35,st.sand,-.35,.98,-2.05),ot(.55,.22,.35,st.sand,.3,.98,-2.1),ot(.5,.2,.32,st.sand,0,1.18,-2.08);let n=bi(.4,.4,.22,14,st.tire);return n.rotation.z=Math.PI/2,n.position.set(.66,1.3,-1.95),n.rotation.y=.2,Dn.add(n),{wheels:[.97,1.42],f:2.3,r:-2.6,hw:.97,by:.78,win:{x:.86,y:1.5,z:-.08,l:1},hood:{y:1.27,z:1.45,w:1.4,l:1.2},rim:"#d2c7a8",roof:1.86}}var Ia={steel:ln("#a2a69f",.32,.7),steelD:ln("#868b85",.38,.7),glassDS:new ys({color:"#1f262d",roughness:.06,metalness:.6,flatShading:!0,side:xn}),glass:ln("#1f262d",.06,.6)};function eS(){let n=[2.12,1],t=[.05,1.95],e=[-2.12,1.22],i=1.86,s=c=>c>=t[0]?t[1]+(n[1]-t[1])*(c-t[0])/(n[0]-t[0]):t[1]+(e[1]-t[1])*(c-t[0])/(e[0]-t[0]),r=new zs;r.moveTo(2.02,.62),r.lineTo(n[0],.8),r.lineTo(...n),r.lineTo(...t),r.lineTo(...e),r.lineTo(-2.12,.62),r.closePath();let a=new Go(r,{depth:i,bevelEnabled:!1});a.translate(0,0,-i/2),a.rotateY(-Math.PI/2),Dn.add(new Ft(a,Ia.steel));let o=(c,u,f,h,d=.012,m=.03,v=0)=>{let x=s(c),g=s(u),y=Math.hypot(u-c,g-x),[M,S,w,_]=c>u?[c,x,u,g]:[u,g,c,x],p=gt(f,m,y,h);return p.position.set(v,(x+g)/2+d,(c+u)/2),p.rotation.x=Math.atan2(_-S,M-w),Dn.add(p),p};o(1.3,.12,1.7,Ia.glass),o(-.05,-.85,1.6,Ia.glass),o(-.95,-2.05,1.7,Ia.steelD,.01,.02);for(let c of[1,-1]){let u=new zs;u.moveTo(1.22,1.3),u.lineTo(1.22,s(1.22)-.07),u.lineTo(t[0],t[1]-.08),u.lineTo(-.85,s(-.85)-.07),u.lineTo(-.85,1.3),u.closePath();let f=new Ft(new Wo(u),Ia.glassDS);f.rotation.y=-Math.PI/2,f.position.x=c*(i/2+.006),Dn.add(f),ot(.02,.025,2.6,Ia.steelD,c*(i/2+.008),1.28,.2);for(let h of[1.3,-1.3])ot(.12,.16,1.3,st.black,c*(i/2+.03),1,h),ot(.12,.3,.16,st.black,c*(i/2+.03),.84,h+.62),ot(.12,.3,.16,st.black,c*(i/2+.03),.84,h-.62);ot(.02,.16,.42,st.rust,c*(i/2+.012),.8,-1.75),ot(.05,.34,1.75,st.plate,c*(i/2+.035),1.02,.15);for(let h of[-.6,-.1,.4,.9])for(let d of[.9,1.14])ot(.03,.05,.05,st.pipe,c*(i/2+.065),d,h);ot(.08,.62,.08,st.pipe,c*.6,.78,2.28)}ot(i+.06,.16,4.15,st.trim,0,.66,0),ot(i+.02,.04,.04,st.head,0,.99,n[0]+.01),ot(i+.02,.06,.04,st.tail,0,1.18,e[0]-.01),ot(1.3,.18,.05,st.trim,0,.72,2.1),ot(i,.14,.05,st.trim,0,.72,-2.13),ot(1.2,.08,.6,st.trim,0,.55,1.6),o(1.98,1.62,.38,st.rust,.016,.02,.45),o(1.85,1.5,.22,st.rust,.016,.02,-.5);for(let c of[-.66,-.33,0,.33,.66])o(1.28,.16,.05,st.pipe,.08,.05,c);o(.78,.7,1.62,st.pipe,.08,.05),ot(1.5,.1,.18,st.pipe,0,2.03,.02),Od([-.55,-.18,.18,.55],2.09,.14),ot(1.5,.08,.08,st.pipe,0,1.07,2.3),ot(1.7,.09,.09,st.pipe,0,.6,2.32);let l=new re;return l.position.set(0,s(-1.5)+.03,-1.5),l.rotation.x=-Math.atan2(t[1]-e[1],t[0]-e[0]),Dn.add(l),Gt(l,bi(.4,.4,.22,12,st.tire),.35,.11,-.05),Gt(l,bi(.2,.2,.24,6,st.rim),.35,.12,-.05),Gt(l,gt(.18,.42,.3,st.redCan),-.52,.21,.3),Gt(l,gt(.18,.42,.3,st.jerry),-.52,.21,-.05),Gt(l,gt(.5,.3,.38,st.wood),-.42,.15,-.5),{wheels:[1,1.3],f:2.3,r:-2.15,hw:1,by:.72,win:{x:i/2+.04,y:1.46,z:.2,l:1.75},hood:{y:1.2,z:1.7,w:1.55,l:.75,rx:Math.atan2(t[1]-n[1],n[0]-t[0])},rim:"#d2d5d9",roof:2.1}}var $n={white:ln("#eef0ee",.3,.15),black:ln("#1f2226",.3,.3),blackD:ln("#16181b",.28,.35),gold:ln("#e2b23a",.25,.9),red:new qe({color:"#ff2a2a"}),blue:new qe({color:"#2a6bff"})},Ji={on:!1,t:0,red:$n.red,blue:$n.blue};function nS(){ot(1.5,.18,4.1,st.black,0,.56,0),ot(1.84,.5,4.3,$n.white,0,.92,0),ot(1.86,.5,1.25,$n.black,0,.92,1.55),ot(1.86,.5,.95,$n.black,0,.92,-1.7),ot(1.6,.06,1.2,$n.blackD,0,1.2,1.5),ot(1.6,.06,.85,$n.blackD,0,1.2,-1.68),ot(1.66,.52,1.95,$n.white,0,1.42,-.2),ot(1.7,.06,1.6,$n.white,0,1.71,-.25),ot(1.68,.34,1.75,st.glass,0,1.43,-.2),ot(1.5,.42,.05,st.glass,0,1.42,.82,-.55),ot(1.5,.38,.05,st.glass,0,1.42,-1.2,.5);for(let n of[.25,-.65])ot(1.7,.36,.08,$n.white,0,1.43,n);for(let n of[1,-1]){ot(.04,.2,.2,$n.gold,n*.925,.98,.15),ot(.02,.06,2.2,$n.black,n*.93,.78,-.1);for(let t of[1.38,-1.38])ot(.14,.2,1.05,st.black,n*.92,.9,t);ot(.3,.14,.05,st.head,n*.6,1,2.16),ot(.1,.06,.05,st.amber,n*.82,.88,2.16),ot(.24,.18,.04,st.tail,n*.7,1.02,-2.16),ot(.14,.1,.07,st.black,n*.95,1.34,.6),ot(.02,.12,.4,st.rust,n*.925,.82,-1.5),ot(.05,.28,1.2,st.plate,n*.94,1.08,-.1)}ot(1.35,.08,.32,$n.black,0,1.78,-.15),ot(.55,.16,.28,$n.red,.36,1.89,-.15),ot(.55,.16,.28,$n.blue,-.36,1.89,-.15),ot(.14,.12,.26,st.chrome,0,1.88,-.15);for(let n of[-.6,.6])ot(.13,.1,.05,st.head,n,1.86,.03);ot(1.4,.1,.1,st.pipe,0,.7,2.32),ot(1.4,.1,.1,st.pipe,0,1.06,2.32);for(let n of[-.6,.6])ot(.1,.5,.1,st.pipe,n,.88,2.32);for(let n of[-.25,.25])ot(.08,.36,.08,st.pipe,n,.88,2.33);ot(1.1,.24,.04,st.trim,0,.98,2.16),ot(1.9,.18,.16,st.black,0,.7,-2.2),ot(.08,.7,.08,st.pipe,.75,1.4,-1.9);for(let n of[-.55,-.27,0,.27,.55])ot(.04,.38,.04,st.pipe,n,1.42,.86,-.55);return ot(.6,.22,.4,st.bag,-.35,1.32,-1.65),ot(.3,.26,.45,st.jerry,.4,1.36,-1.65),{wheels:[.95,1.35],f:2.3,r:-2.25,hw:.95,by:.76,win:{x:.86,y:1.42,z:-.2,l:1.8},hood:{y:1.24,z:1.5,w:1.5,l:1.1},rim:"#b8bcc2",police:!0,roof:1.95}}function iS(n){_n.saws=[];for(let i of["spike","saw","blade","armor"])_n[i]=new re,_n[i].visible=!!Sg[i],Dn.add(_n[i]);let t=n.f,e=n.hw;Gt(_n.spike,gt(1.75,.46,.08,st.plate),0,.8,t+.08),[-.75,-.5,-.25,0,.25,.5,.75].forEach((i,s)=>Gt(_n.spike,new Ft(new gn(.07,.5,4),st.blade),i,s%2?.68:.92,t+.34,Math.PI/2));for(let i of[1,-1]){Gt(_n.saw,gt(.08,.08,.6,st.pipe),i*.62,.55,t+.15);let s=new re;s.position.set(i*.62,.5,t+.48),_n.saw.add(s),_n.saws.push(s),s.add(bi(.4,.4,.035,16,st.blade)),s.add(bi(.1,.1,.09,6,st.pipe));for(let r=0;r<12;r++){let a=r/12*Math.PI*2;Gt(s,gt(.12,.03,.07,st.blade),Math.cos(a)*.43,0,Math.sin(a)*.43,0,-a+.5)}for(let r of[-.9,.1,1])Gt(_n.blade,gt(.36,.05,.06,st.pipe),i*(e+.13),n.by,r);Gt(_n.blade,gt(.035,.14,2.6,st.blade),i*(e+.3),n.by,.05);for(let r=-1.1;r<=1.25;r+=.39)Gt(_n.blade,new Ft(new gn(.05,.34,4),st.blade),i*(e+.45),n.by,r,0,0,-i*Math.PI/2);Gt(_n.armor,gt(.04,.3,n.win.l,st.plate),i*(n.win.x+.03),n.win.y,n.win.z);for(let r of[-.45,0,.45])Gt(_n.armor,gt(.03,.05,.05,st.pipe),i*(n.win.x+.06),n.win.y+.05,n.win.z+r*n.win.l/1.2)}Gt(_n.armor,gt(n.hood.w,.05,n.hood.l,st.plate),0,n.hood.y+.04,n.hood.z,n.hood.rx||0),Gt(_n.armor,gt(1.7,.42,.06,st.plate),0,.95,n.r-.06)}var Fd={jeep:{n:"Jip",build:jb},pickup:{n:"Pikap",build:tS},truck:{n:"Truk Baja",build:eS},police:{n:"Polisi",build:nS}},Hn="jeep";try{let n=localStorage.getItem("zombie-car");Fd[n]&&(Hn=n)}catch{}var Ze=null,wg=new qe({color:"#6f6d66"});function Od(n,t,e){for(let i of n){let s=bi(.12,.12,.14,12,st.trim);s.rotation.x=Math.PI/2,s.position.set(i,t,e),Dn.add(s);let r=bi(.09,.09,.02,12,wg);r.rotation.x=Math.PI/2,r.position.set(i,t,e+.075),Dn.add(r)}}function Eg(n){Hn=n,qa.remove(Dn),Dn.traverse(i=>{i.geometry&&i.geometry!==void 0&&i.geometry.dispose()}),Dn=new re,qa.add(Dn),Ze=Fd[n].build(),Ze.police||(Ji.on=!1),iS(Ze);let[t,e]=Ze.wheels;Fa.forEach((i,s)=>{i[0]=s%2?-t:t,i[1]=s<2?e:-e,Oa[s].x=i[0],Oa[s].z=i[1],Oa[s].piv.position.set(i[0],$s,i[1]),Oa[s].rimM.color.set(Ze.rim)}),Rn.traverse(i=>{i.isMesh&&!i.userData.ns&&(i.castShadow=!0,i.receiveShadow=!0)}),Rn.traverse(i=>{if(i.isMesh)for(let s of[].concat(i.material))s.roughness<.1||fg(s,!0,.9)})}function sS(n,t){Sg[n]=t?1:0,n==="wheel"?_n.wheel.forEach(e=>e.visible=!!t):_n[n].visible=!!t}Eg(Hn);var ou=900,er=new Pn(new Fe(1,1,1),Nt("#ffffff",{transparent:!0,opacity:.42,depthWrite:!1}),ou);for(let n=0;n<ou;n++)er.setColorAt(n,vi.set("#d8c49a"));var Tg=Array.from({length:ou},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:1,max:1,s:.3})),Jf=0;er.frustumCulled=!1;er.renderOrder=3;ze.add(er);function Se(n,t,e,i,s,r=1,a=ht.dust,o=1){for(let l=0;l<s;l++){let c=Tg[Jf=(Jf+1)%ou];er.setColorAt(Jf,vi.set(a).multiplyScalar(R(.9,1.05))),er.instanceColor.needsUpdate=!0,Object.assign(c,{x:n+R(-.3,.3),y:t+.1,z:e+R(-.3,.3),vx:R(-i,i),vy:R(.4,1.4)*r,vz:R(-i,i),life:0,max:R(.8,1.7),s:R(.3,.65)*o})}}var zd=1200,Ar=new Pn(new Ri(.3,.42).rotateX(-Math.PI/2),new qe({color:"#4a3420",transparent:!0,opacity:.35,depthWrite:!1}),zd);Ar.frustumCulled=!1;ze.add(Ar);var Am=0;function Bd(){for(let n=0;n<zd;n++)Ar.setMatrixAt(n,Bi);Ar.instanceMatrix.needsUpdate=!0,Ar.material.color.set(ht.skid)}function rS(n,t,e){jt.position.set(n,$t(n,t)+.05,t),jt.rotation.set(0,e,0),jt.scale.set(1,1,1),jt.updateMatrix(),Ar.setMatrixAt(Am=(Am+1)%zd,jt.matrix),Ar.instanceMatrix.needsUpdate=!0}var A={x:0,y:0,z:0,vx:0,vz:0,vy:0,hd:0,yawRate:0,steer:0,grounded:!0,air:0,prevG:0,pitch:0,roll:0,susp:0,suspV:0,bodyP:0,bodyR:0,lastVf:0,skidX:[0,0],skidZ:[0,0],wheelRot:0,shake:0};function Tl(n){n===void 0&&(n=Math.atan2(A.z,A.x));let t=An(n);A.x=t*Math.cos(n),A.z=t*Math.sin(n),A.hd=Math.atan2(-Math.sin(n),Math.cos(n)),A.vx=A.vz=A.vy=A.yawRate=0,A.y=$t(A.x,A.z),A.prevG=A.y,A.grounded=!0,A.pitch=A.roll=0}Nd(zi);Bd();Tl(-.6);window.__car=A;window.__L=fi;window.__dbg=()=>({fallen:Dr.filter(n=>n.st).length,trees:Dr.length,debs:Gn.length,flying:Gn.filter(n=>n.fly).length,buildings:fi.length,pylons:Ks.length});var aS=matchMedia("(pointer: coarse)").matches,Le={gas:0,brake:0,left:0,right:0,hb:0,joy:0,fire:0,boost:0,horn:0},os=aS,_l={arrowup:"gas",w:"gas",arrowdown:"brake",s:"brake",arrowleft:"left",a:"left",arrowright:"right",d:"right"," ":"hb",f:"fire",h:"horn",shift:"boost"};window.__keys=Le;var Ag=n=>{n==="fire"&&(Le.fireQ=1),n==="horn"&&(Le.hornQ=1)};addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input"))return;let t=n.key.toLowerCase();_l[t]&&(Le[_l[t]]=1,n.preventDefault(),n.repeat||Ag(_l[t])),t==="q"&&Kh(-1),t==="e"&&Kh(1),t==="r"&&Tl()});addEventListener("keyup",n=>{let t=n.key.toLowerCase();_l[t]&&(Le[_l[t]]=0)});addEventListener("blur",()=>{for(let n in Le)Le[n]=0});var Rm=!1;async function Rg(){if(!Rm){Rm=!0;try{await document.documentElement.requestFullscreen?.(),await screen.orientation?.lock?.("landscape")}catch{}}}document.querySelectorAll("[data-k]").forEach(n=>{let t=n.dataset.k,e=new Set,i=r=>{r.preventDefault(),Rg(),e.add(r.pointerId);try{n.setPointerCapture(r.pointerId)}catch{}Le[t]=1,Ag(t),n.setAttribute("aria-pressed","true")},s=r=>{e.delete(r.pointerId),!e.size&&(Le[t]=0,n.setAttribute("aria-pressed","false"))};n.addEventListener("pointerdown",i),n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),n.addEventListener("lostpointercapture",s),n.addEventListener("contextmenu",r=>r.preventDefault())});var Cg=document.getElementById("autobtn"),kd=()=>{Cg?.setAttribute("aria-pressed",os?"true":"false");let n=document.getElementById("autogas");n&&(n.checked=os)};Cg?.addEventListener("pointerdown",n=>{n.preventDefault(),Rg(),os=!os,kd(),Oe(os?"\u{1F170} Gas otomatis NYALA":"\u{1F170} Gas otomatis mati \u2014 tahan \u25B2 untuk gas")});document.getElementById("playanyway").onclick=()=>document.body.classList.add("portrait-ok");bl.addEventListener("wheel",n=>{n.preventDefault(),Hd(n.deltaY>0?1:-1)},{passive:!1});function Kh(n){dg+=n*Math.PI/2}function Hd(n){Js=ke(Js+n*2.5,8,44),lu()}document.getElementById("rl").onclick=()=>Kh(-1);document.getElementById("rr").onclick=()=>Kh(1);document.getElementById("zi").onclick=()=>Hd(-1);document.getElementById("zo").onclick=()=>Hd(1);document.getElementById("rs").onclick=()=>Tl();var md=document.getElementById("fs"),Kf=document.getElementById("toast"),Cm=0,Oe=n=>{Kf.textContent=n,Kf.hidden=!1,clearTimeout(Cm),Cm=setTimeout(()=>Kf.hidden=!0,4e3)},Ig=()=>document.fullscreenElement||document.webkitFullscreenElement;md.onclick=async()=>{try{if(Ig()){await(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;if(!t)throw new Error("unsupported");await t.call(n,{navigationUI:"hide"});try{await screen.orientation?.lock?.("landscape")}catch{}}catch{Oe('Layar penuh ditolak oleh browser di sini. Coba buka artifact ini di tab sendiri, atau di iPhone pakai "Tambah ke Layar Utama".')}};var Pg=()=>{let n=!!Ig();md.textContent=n?"\u2715":"\u26F6",md.setAttribute("aria-label",n?"Keluar layar penuh":"Layar penuh")};document.addEventListener("fullscreenchange",Pg);document.addEventListener("webkitfullscreenchange",Pg);var Lg=document.getElementById("gear"),Dg=document.getElementById("settings"),ul=!1,Gd=n=>{if(Dg.hidden=!n,Lg.setAttribute("aria-expanded",n),ul=n,document.body.classList.toggle("paused",n),n)for(let t in Le)Le[t]=0;document.querySelectorAll("[data-k]").forEach(t=>t.setAttribute("aria-pressed","false"))};Lg.onclick=()=>Gd(Dg.hidden);document.getElementById("closeset").onclick=()=>Gd(!1);addEventListener("keydown",n=>{n.key==="Escape"&&Gd(!1)});var gd=document.getElementById("autogas");gd.checked=os;gd.onchange=()=>{os=gd.checked,kd()};kd();var fl=1,dl=1,Vd=new Zn(1,1,{minFilter:on,magFilter:on,type:oi});function lu(){let n=bl.clientWidth,t=bl.clientHeight,e=window.devicePixelRatio||1,i=n*e,s=t*e,r=Math.max(2,Math.round(Math.max(i,s*1.25)/640));Lb=r/e,dl=Math.ceil(i/r),fl=Math.ceil(s/r),ss.setPixelRatio(1),ss.setSize(dl,fl,!1),Vd.setSize(dl,fl),yl.uniforms.texel.value.set(1/dl,1/fl);let a=n/t;kn.top=Js/2,kn.bottom=-Js/2,kn.left=-Js*a/2,kn.right=Js*a/2,kn.updateProjectionMatrix()}ss.shadowMap.type=Ws;var yl=new xi({uniforms:{tScene:{value:Vd.texture},texel:{value:new _t(1,1)},night:{value:0},dusk:{value:0},tilt:{value:0},wet:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
    uniform sampler2D tScene; uniform vec2 texel; uniform float night, dusk, tilt, wet; varying vec2 vUv;
    vec3 srgb(vec3 c){ c = clamp(c, 0.0, 1.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    vec3 filmic(vec3 x){ x *= 0.92; return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    vec3 tap(vec2 o){ return texture2D(tScene, vUv + o * texel).rgb; }
    void main(){
      vec3 c = tap(vec2(0.0));
      // tilt-shift: tepi atas & bawah sedikit kabur \u2192 kesan diorama miniatur
      float ty = smoothstep(0.30, 0.5, abs(vUv.y - 0.5)) * tilt;
      if (ty > 0.01) {
        vec3 b = (tap(vec2(1.5, 0.0)) + tap(vec2(-1.5, 0.0)) + tap(vec2(0.0, 1.5)) + tap(vec2(0.0, -1.5))
                + tap(vec2(1.1, 1.1)) + tap(vec2(-1.1, 1.1)) + tap(vec2(1.1, -1.1)) + tap(vec2(-1.1, -1.1))) * 0.125;
        c = mix(c, b, ty);
      }
      // bloom kecil: hanya bagian sangat terang (lampu, api, jendela)
      vec3 bl = vec3(0.0);
      // ambang tinggi di siang hari (tanah terang tidak ikut berpendar), malam: pendar lebar & lembut
      float th = mix(1.35, 0.7, night);
      for (int i = 0; i < 8; i++) { float a = float(i) * 0.785 + 0.39; vec2 d = vec2(cos(a), sin(a));
        bl += max(tap(d * 3.0) - th, 0.0) * 0.5 + max(tap(d * 7.0) - th, 0.0) * 0.35 + max(tap(d * 13.0) - th, 0.0) * 0.25; }
      c = c / (1.0 + max(c - 1.6, 0.0) * 0.5) + bl * (0.06 + night * 0.12);
      c = filmic(c);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      // split toning: bayangan biru-ungu, highlight hangat (lebih kuat saat senja)
      vec3 cool = mix(vec3(0.10, 0.14, 0.32), vec3(0.06, 0.10, 0.30), night), warm = mix(vec3(1.0, 0.72, 0.42), vec3(1.0, 0.55, 0.25), dusk);
      c += cool * pow(1.0 - l, 3.0) * (0.13 + night * 0.10);
      c = mix(c, c * warm * 1.25, smoothstep(0.45, 1.0, l) * (0.18 + dusk * 0.25) * (1.0 - night));
      c = mix(vec3(l), c, 0.86 - night * 0.18 - wet * 0.1);     // saturasi sedikit diredam
      c = (c - 0.5) * 1.12 + 0.5;
      vec2 v = vUv - 0.5; c *= 1.0 - dot(v, v) * (0.75 + night * 0.6); // vignette
      gl_FragColor = vec4(srgb(c), 1.0);
    }`,depthTest:!1,depthWrite:!1}),Ng=new Us,oS=new Vs(-1,1,1,-1,0,1);Ng.add(new Ft(new Ri(2,2),yl));var lS=new ResizeObserver(lu);lS.observe(bl);window.__zoom=n=>{Js=n,lu()};var Qi=new O(A.x,A.y,A.z),Di=new O,Qf=new O,jf=new O,Im=new O;function cS(n){Qi.x=Bn(Qi.x,A.x+A.vx*.3,4,n),Qi.z=Bn(Qi.z,A.z+A.vz*.3,4,n),Qi.y=Bn(Qi.y,A.y,3,n),Di.copy(Qi),A.shake>0&&(Di.x+=R(-1,1)*A.shake*.15,Di.z+=R(-1,1)*A.shake*.15),Im.set(Math.sin(Lr)*Math.cos(Zf),Math.sin(Zf),Math.cos(Lr)*Math.cos(Zf)),kn.position.copy(Di).addScaledVector(Im,80),kn.lookAt(Di),kn.updateMatrixWorld();{let t=Js/fl,e=(kn.right-kn.left)/dl;Qf.setFromMatrixColumn(kn.matrixWorld,0),jf.setFromMatrixColumn(kn.matrixWorld,1);let i=Di.dot(Qf),s=Di.dot(jf);kn.position.addScaledVector(Qf,Math.round(i/e)*e-i).addScaledVector(jf,Math.round(s/t)*t-s),kn.updateMatrixWorld()}Mi.position.set(Di.x+ht.sunDir[0],Di.y+ht.sunDir[1],Di.z+ht.sunDir[2]),Mi.target.position.copy(Di)}function hS(){typeof We<"u"&&(yl.uniforms.night.value=We.night,yl.uniforms.dusk.value=Math.max(0,1-Math.abs(We.night-.4)*3)+(zi==="sunset"?.6:0)),yl.uniforms.wet.value=ht.weather==="rain"?1:0,ss.setRenderTarget(Vd),ss.render(ze,kn),ss.setRenderTarget(null),ss.render(Ng,oS)}var Pm={jeep:{t1:"sawtooth",t2:"square",det:8,base:44,span:1.5,lp:420,vol:.09,burble:.35,gears:!0,pops:!0,horn:[440,554]},pickup:{t1:"square",t2:"sawtooth",det:0,base:32,span:1.35,lp:300,vol:.11,burble:.6,gears:!0,pops:!0,horn:[311,392]},police:{t1:"sawtooth",t2:"square",det:4,base:52,span:1.6,lp:520,vol:.08,burble:.2,gears:!0,pops:!0,horn:[370,466]},truck:{t1:"sine",t2:"triangle",det:0,base:150,span:4.5,lp:2600,vol:.05,burble:0,gears:!1,pops:!1,horn:[523,659,784]}},ne=(()=>{let n=0,t=null,e=null,i=null,s=!0,r=.7,a=null,o=null,l=null,c=1,u=!1,f=null,h=null,d=null,m=null,v=null,x=null,g=null,y=null,M={};try{let G=JSON.parse(localStorage.getItem("zombie-sound")||"null");G&&(s=!!G.on,r=+G.vol)}catch{}let S=()=>{try{localStorage.setItem("zombie-sound",JSON.stringify({on:s,vol:r}))}catch{}},w=(G,U)=>G+Math.random()*(U-G),_=(G,U)=>{let K=performance.now();return K-(M[G]||0)<U*1e3?!1:(M[G]=K,!0)};function p(){let G=t.createBufferSource();return G.buffer=i,G.loop=!0,G.loopStart=Math.random(),G}function b(G,U,K=1){let j=t.createBiquadFilter();return j.type=G,j.frequency.value=U,j.Q.value=K,j}function C(G=0){let U=t.createGain();return U.gain.value=G,U}function I(G,U){let K=C(0);return G.connect(U),U.connect(K),K.connect(e),G.start(),{src:G,f:U,g:K}}function D(){if(t){t.state==="suspended"&&t.resume();return}let G=window.AudioContext||window.webkitAudioContext;if(!G)return;t=new G,e=C(s?r:0);let U=t.createDynamicsCompressor();U.threshold.value=-14,U.ratio.value=4,e.connect(U),U.connect(t.destination),a=t.createConvolver();{let le=t.sampleRate*1.6,_e=t.createBuffer(2,le,t.sampleRate);for(let B=0;B<2;B++){let rn=_e.getChannelData(B);for(let fe=0;fe<le;fe++){let De=fe/le;rn[fe]=(Math.random()*2-1)*Math.pow(1-De,3.2)*(De<.01?De*100:1)}}a.buffer=_e}o=C(.32);let K=b("lowpass",2800,.5);o.connect(a),a.connect(K),K.connect(e),l=t.createWaveShaper();{let le=new Float32Array(1024);for(let _e=0;_e<1024;_e++){let B=_e/511.5-1;le[_e]=Math.tanh(B*3.2)*.8}l.curve=le}l.connect(e),l.connect(o),i=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let j=i.getChannelData(0);for(let le=0;le<j.length;le++)j[le]=Math.random()*2-1;let dt=t.createOscillator(),tt=t.createOscillator();dt.type="sawtooth",tt.type="square",tt.detune.value=-1192;let xt=b("lowpass",300,2),Ht=C(0),pt=C(1);dt.connect(xt),tt.connect(xt),xt.connect(pt),pt.connect(Ht),Ht.connect(e),dt.start(),tt.start();let Vt=t.createOscillator(),Wt=C(0);Vt.frequency.value=20,Vt.connect(Wt),Wt.connect(pt.gain),Vt.start(),h={o1:dt,o2:tt,f:xt,g:Ht,lfo:Vt,ld:Wt,prof:""},f=I(p(),b("bandpass",380,2.5));let rt=t.createOscillator(),vt=C(0);rt.frequency.value=3.3,rt.connect(vt),vt.connect(f.f.frequency),vt.gain.value=120,rt.start(),d=I(p(),b("lowpass",160,.7)),m=I(p(),b("bandpass",900,1.2));let mt=t.createOscillator();mt.type="sawtooth",mt.frequency.value=700,v=I(mt,b("bandpass",2200,3)),x=I(p(),b("lowpass",420,.5)),g=I(p(),b("highpass",2600,.3));let Ct=t.createOscillator();Ct.type="square",Ct.frequency.value=900,y=I(Ct,b("lowpass",2400,.8));let wt=t.createOscillator(),oe=C(320);wt.type="triangle",wt.frequency.value=.55,wt.connect(oe),oe.connect(Ct.frequency),wt.start();let Xt=t.createOscillator();Xt.type="sawtooth",Xt.frequency.value=903,oe.connect(Xt.frequency);let xe=C(.4);Xt.connect(xe),xe.connect(y.f),Xt.start(),y.lfo=wt}["pointerdown","keydown","touchstart"].forEach(G=>addEventListener(G,D,{capture:!0,passive:!0}));let N=(G,U,K=.05)=>G.setTargetAtTime(U,t.currentTime,K);function z(G,U,K,j="sine",dt=.3,tt=0){if(!t||!s)return;let xt=t.currentTime+tt,Ht=t.createOscillator(),pt=C(0);Ht.type=j,Ht.frequency.setValueAtTime(G,xt),Ht.frequency.exponentialRampToValueAtTime(Math.max(20,U),xt+K),pt.gain.setValueAtTime(0,xt),pt.gain.linearRampToValueAtTime(dt,xt+.008),pt.gain.exponentialRampToValueAtTime(8e-4,xt+K),Ht.connect(pt),pt.connect(e),Ht.start(xt),Ht.stop(xt+K+.05)}function P(G,U,K,j=.3,dt=1,tt=0,xt=0){if(!t||!s)return;let Ht=t.currentTime+xt,pt=p(),Vt=b(U,K,dt),Wt=C(0);tt&&Vt.frequency.exponentialRampToValueAtTime(tt,Ht+G),Wt.gain.setValueAtTime(0,Ht),Wt.gain.linearRampToValueAtTime(j,Ht+.005),Wt.gain.exponentialRampToValueAtTime(8e-4,Ht+G),pt.connect(Vt),Vt.connect(Wt),Wt.connect(e),pt.start(Ht,Math.random()),pt.stop(Ht+G+.05)}function W(G,U,K=1){if(!t||!s)return;let j=t.currentTime,dt=U||w(.6,1.1),tt=t.createOscillator(),xt=b("bandpass",w(450,750),6),Ht=b("bandpass",w(1e3,1400),8),pt=C(0);tt.type="sawtooth";let Vt=w(55,90)*K;tt.frequency.setValueAtTime(Vt*1.15,j),tt.frequency.linearRampToValueAtTime(Vt*.8,j+dt),pt.gain.setValueAtTime(0,j),pt.gain.linearRampToValueAtTime(G,j+dt*.3),pt.gain.linearRampToValueAtTime(0,j+dt);let Wt=t.createOscillator(),rt=C(w(4,9));Wt.frequency.value=w(9,17),Wt.connect(rt),rt.connect(tt.frequency),Wt.start(j),Wt.stop(j+dt+.05),tt.connect(xt),tt.connect(Ht),xt.connect(pt),Ht.connect(pt),X(pt,.5,!0),tt.start(j),tt.stop(j+dt+.05),H(dt,"bandpass",w(900,1300),G*.35,1.2,500,0,.4,!1,dt*.3)}let X=(G,U=.5,K=!1)=>{if(G.connect(K?l:e),!K&&U>0){let j=C(U);G.connect(j),j.connect(o)}};function H(G,U,K,j,dt=1,tt=0,xt=0,Ht=.5,pt=!1,Vt=.003){if(!t||!s)return;let Wt=t.currentTime+xt,rt=p(),vt=b(U,K,dt),mt=C(0);tt&&vt.frequency.exponentialRampToValueAtTime(Math.max(20,tt),Wt+G),mt.gain.setValueAtTime(0,Wt),mt.gain.linearRampToValueAtTime(j,Wt+Vt),mt.gain.exponentialRampToValueAtTime(5e-4,Wt+G),rt.connect(vt),vt.connect(mt),X(mt,Ht,pt),rt.start(Wt,Math.random()*1.5),rt.stop(Wt+G+.05)}function J(G,U,K,j=18,dt=0,tt=.4){for(let[xt,Ht]of G)H(U*Ht,"bandpass",xt*w(.96,1.04),K*Ht,j,0,dt,tt,!1,.001)}function V(G,U,K,j,dt,tt=0,xt=3,Ht=.4){for(let pt=0;pt<G;pt++)H(w(.012,.04),"bandpass",w(K,j),dt*w(.4,1),xt,0,tt+Math.pow(Math.random(),1.6)*U,Ht)}function $(G,U=110,K=.35,j=0){H(K,"lowpass",U,G,.8,U*.5,j,.25)}function it(G,U=0,K=.22){if(!t||!s)return;let j=t.currentTime+U,dt=p(),tt=b("bandpass",w(700,1100),2.2),xt=C(0),Ht=t.createOscillator(),pt=C(G*.6);tt.frequency.setValueAtTime(w(1300,1800),j),tt.frequency.exponentialRampToValueAtTime(w(380,520),j+K),Ht.frequency.value=w(28,45),Ht.connect(pt),pt.connect(xt.gain),xt.gain.setValueAtTime(0,j),xt.gain.linearRampToValueAtTime(G,j+.006),xt.gain.exponentialRampToValueAtTime(5e-4,j+K),dt.connect(tt),tt.connect(xt),X(xt,.3),dt.start(j,Math.random()),dt.stop(j+K+.05),Ht.start(j),Ht.stop(j+K+.05)}function Ut(G,U,K=1,j=0){if(!t||!s)return;let dt=t.currentTime+j,tt=t.createOscillator(),xt=b("bandpass",w(380,560)*K,5),Ht=C(0),pt=t.createOscillator(),Vt=C(w(8,16));tt.type="sawtooth",tt.frequency.setValueAtTime(w(55,80)*K,dt),tt.frequency.linearRampToValueAtTime(w(38,52)*K,dt+U),pt.frequency.value=w(14,24),pt.connect(Vt),Vt.connect(tt.frequency),Ht.gain.setValueAtTime(0,dt),Ht.gain.linearRampToValueAtTime(G,dt+.03),Ht.gain.linearRampToValueAtTime(0,dt+U),tt.connect(xt),xt.connect(Ht),X(Ht,.45,!0),tt.start(dt),pt.start(dt),tt.stop(dt+U+.05),pt.stop(dt+U+.05),H(U*.9,"bandpass",1500,G*.5,1.5,700,j,.3)}return{get on(){return s},get vol(){return r},setOn(G){s=G,S(),e&&N(e.gain,s?r:0)},setVol(G){r=G,S(),e&&s&&N(e.gain,r)},update(G,U,K,j,dt,tt){if(!t)return;let xt=tt?0:1,Ht=U/26,pt=Pm[Hn];h.prof!==Hn&&(h.prof=Hn,h.o1.type=pt.t1,h.o2.type=pt.t2,h.o2.detune.value=pt.det,N(h.ld.gain,pt.burble,.1));let Vt;if(pt.gears){let mt=[0,6,11,16,21,99],Ct=1;for(;Ct<5&&U>mt[Ct];)Ct++;Ct>c&&j&&(z(pt.base*2,pt.base,.09,"square",.05),P(.06,"bandpass",700,.12,2)),c=Ct,Vt=(U-mt[Ct-1])/(Math.min(mt[Ct],26)-mt[Ct-1]||1)}else Vt=Ht;Vt=Math.max(0,Math.min(1.1,Vt))+(dt>.1&&j?.35:0)+(j?.12:0);let Wt=pt.base*(1+pt.span*Vt)*(pt.gears?1+c*.05:1);if(N(h.o1.frequency,Wt,.06),pt.gears?N(h.o2.frequency,Wt*.5,.06):N(h.o2.frequency,Wt*1.5,.06),N(h.lfo.frequency,Wt*.25,.06),N(h.f.frequency,pt.lp*(.8+Vt*1.6+(j?.5:0)),.08),N(h.g.gain,xt*pt.vol*(.55+Vt*.35+(j?.3:0)),.08),pt.pops&&u&&!j&&U>9&&!tt)for(let mt=0;mt<3;mt++)P(.05,"lowpass",600,.35,1,0,.05+mt*w(.07,.12));u=j,ft.hp<40&&U>3&&!tt&&_("rattle",w(.35,.9))&&(P(.05,"bandpass",w(1600,2600),.12,6),z(w(500,800),300,.06,"square",.03));let rt=dt>.1?0:Math.min(1,Math.max(0,Math.abs(K)-2)/6);N(m.g.gain,xt*rt*.3,.05),N(d.g.gain,xt*(dt>.1?0:Math.min(.35,U*.016))*(Hn==="truck"?.7:1),.08),N(m.f.frequency,ht.powder?600:1100,.2),N(v.g.gain,ft.own.saw&&!tt?.035:0,.1),N(v.src.frequency,650+U*22,.1);let vt=ht.weather==="rain"?.04:.09;N(x.g.gain,vt*(.6+.4*Math.sin(performance.now()/2300)),.6),N(g.g.gain,ht.weather==="rain"?.07:0,.5),N(f.g.gain,tt?0:Math.min(.16,n*.012),.4),N(y.g.gain,0,.06)},kill(G,U){if(!_("kill",.05))return;let K=Math.min(1,.55+G/30);$(.9*K,w(95,130),.3),H(.09,"bandpass",w(280,420),.7*K,1.4,0,0,.3),V(w(3,6)|0,.05,1800,4200,.45*K,.005,6,.2),it(.5*K,.02),Math.random()<.5&&it(.25*K,w(.12,.2),.16),V(5,.5,600,1400,.12,.15,2.5,.2),Math.random()<.55&&Ut(.09,w(.35,.6),w(.9,1.2),.06),U&&(H(.18,"bandpass",w(2600,3600),.3,4,1800,0,.2,!0),V(4,.08,3e3,6e3,.25,.01,8)),G>15&&H(.5,"lowpass",220,.35,.7,70,.03,.5)},combo(G){let U=Math.min(G,12);$(.25+U*.02,60,.35),H(.35,"bandpass",180+U*10,.12,4,90,0,.6)},crate(){$(.5,140,.2),J([[w(300,360),1],[w(700,800),.5]],.2,.4,10),V(14,.35,800,3200,.25,.01,3)},pick(G){(G==="repair"?[392,523,659]:[523,659,784,1047]).forEach((K,j)=>z(K,K*1.01,.16,"triangle",.16,j*.07)),G!=="repair"&&(P(.25,"highpass",2500,.12,.7,0,.25),z(180,120,.15,"square",.1,.26))},claw(){_("claw",.22)&&(H(w(.12,.22),"bandpass",w(2400,3400),.18,7,w(1500,2e3),0,.3,!0),H(.05,"lowpass",400,.2,1,0,0,.2),Math.random()<.35&&Ut(.07,.3,1.1))},hordeSet(G){n=G},snarl(G){if(!_("snarl",.3))return;let U=.22*Math.max(.3,1-G/20),K=t&&t.currentTime;if(!t||!s)return;let j=t.createOscillator(),dt=b("bandpass",900,3),tt=C(0);j.type="sawtooth",j.frequency.setValueAtTime(w(170,220),K),j.frequency.linearRampToValueAtTime(w(100,130),K+.4),tt.gain.setValueAtTime(0,K),tt.gain.linearRampToValueAtTime(U,K+.04),tt.gain.linearRampToValueAtTime(0,K+.45),j.connect(dt),dt.connect(tt),tt.connect(e),j.start(K),j.stop(K+.5),P(.3,"highpass",2500,U*.4,.7)},shriek(G){if(!_("shriek",1.2)||!t||!s)return;let U=t.currentTime,K=.16*Math.max(.25,1-G/30),j=t.createOscillator(),dt=b("bandpass",1800,4),tt=C(0);j.type="sawtooth",j.frequency.setValueAtTime(w(380,460),U),j.frequency.linearRampToValueAtTime(w(600,700),U+.25),j.frequency.linearRampToValueAtTime(w(300,360),U+.7),tt.gain.setValueAtTime(0,U),tt.gain.linearRampToValueAtTime(K,U+.08),tt.gain.linearRampToValueAtTime(0,U+.75),j.connect(dt),dt.connect(tt),tt.connect(e),j.start(U),j.stop(U+.8)},horn(){if(!_("horn",.35))return;Pm[Hn].horn.forEach(U=>{z(U,U,.42,"square",.07),z(U*1.005,U,.42,"sawtooth",.04)})},groan(G){_("groan",.55)&&W(.13*Math.max(.15,1-G/26))},boom(){P(1.4,"lowpass",900,.9,.7,80),z(90,28,1.2,"sine",.7),P(.3,"highpass",1500,.3,.5,0,.05)},land(G){if(!_("land",.15))return;let U=Math.min(1,G/10);$(.6*U+.15,85,.35),H(.2,"bandpass",600,.25*U,1,200,.01,.3,!0),V(6,.3,1200,3500,.15*U,.05,5),H(.5,"lowpass",900,.15*U,.6,200,.02,.3)},crash(G){if(!_("crash",.2))return;let U=Math.min(1,G/14);$(.7*U+.1,100,.3),H(.25,"bandpass",w(700,1100),.5*U,1.2,300,0,.3,!0),J([[w(330,420),1],[w(910,1050),.6],[w(1750,2050),.4],[w(2900,3300),.25]],.55,.22*U,30,.005,.5),V(8,.35,1500,5e3,.25*U,.03,5)},building(G){if(!_("bld",.2))return;let U=Math.min(1,G/14);$(1*U+.2,80,.55),H(.5,"lowpass",700,.5*U,.7,120,.01,.6),H(.06,"highpass",2e3,.45*U,.7,0,0,.5,!0),V(24,.9,400,2600,.3*U,.04,2.5,.5),H(1.4,"bandpass",900,.08,.8,400,.2,.7)},knock(G){if(!_("knock",.06))return;let U=Math.min(.55,.15+G*.12);$(U,G>2?90:150,.2),J(G>2?[[w(110,140),1],[w(260,320),.6],[w(600,700),.3]]:[[w(240,300),1],[w(560,680),.6],[w(1200,1400),.3]],.25,U,12),V(3,.12,800,2500,U*.4,.02)},tree(){$(.6,140,.25),J([[190,1],[430,.6],[870,.35]],.35,.5,14),H(.07,"highpass",1800,.55,.7,0,0,.4),V(26,.9,900,3800,.32,.02,4,.5),H(1.1,"bandpass",520,.12,6,260,.15,.5),H(1.2,"highpass",4200,.14,.4,2500,.1,.5)},fire(){P(1.1,"bandpass",300,.7,.8,2400),P(1.8,"lowpass",500,.55,.6,120,.05),z(70,38,1.2,"sawtooth",.18);for(let G=0;G<18;G++)P(.03,"highpass",w(2500,5e3),w(.08,.2),1,0,.2+Math.random()*2.2)},bomb(){z(120,26,1.6,"sine",.9),P(.5,"lowpass",1800,.9,.7,90),P(2.4,"lowpass",420,.6,.6,60,.08),P(.12,"highpass",3e3,.45,.6),z(2400,2350,1.2,"sine",.025,.1);for(let G=0;G<14;G++)P(.04,"bandpass",w(1500,4e3),w(.1,.25),2,0,.3+Math.random()*1.5)},shot(G){if(G>70||!_("shot",.045))return;let U=Math.max(.12,1-G/70);P(.06,"highpass",1800,.35*U,.7),P(.14,"lowpass",700,.3*U,1,200),z(w(150,190),60,.08,"square",.08*U)},alarm(){for(let G=0;G<3;G++)z(660,660,.18,"square",.06,G*.42),z(880,880,.18,"square",.06,G*.42+.2)},deliver(){[523,659,784,1047,1319].forEach((G,U)=>z(G,G,.22,"triangle",.14,U*.09)),P(.4,"highpass",4e3,.08,.5,0,.45)},wood(){for(let G=0;G<3;G++){let U=G*w(.08,.14);$(.35,130,.18,U),J([[w(220,280),1],[w(520,620),.5],[w(1150,1350),.25]],.22,.32,12,U)}V(5,.4,1e3,3e3,.12,.05)},build(){for(let G=0;G<6;G++)P(.05,"bandpass",w(500,900),.4,3,0,G*.2),z(w(140,200),80,.08,"square",.1,G*.2);P(.8,"lowpass",400,.3,.7,100,1.2)},collapse(){$(1.2,60,1.4),H(2.2,"lowpass",600,.7,.6,60,0,.8),H(.12,"highpass",1800,.5,.7,0,0,.5,!0),J([[w(90,120),1],[w(230,280),.5]],1.2,.3,8,.05),V(50,2,300,3e3,.3,.1,2.5,.6);for(let G=0;G<4;G++)$(.4,90,.4,.3+G*w(.2,.45))},boost(){P(.7,"bandpass",900,.45,.9,2600),z(90,220,.6,"sawtooth",.12),P(.15,"lowpass",300,.4,1)},whoop(G){z(G?500:1300,G?1300:450,.35,"square",.06)},ready(){z(880,880,.12,"triangle",.14),z(1320,1320,.2,"triangle",.12,.08),P(.25,"bandpass",1200,.1,1,3e3,.02)},zhit(G){if(!_("zhit",.07))return;let U=G===2;$(U?.8:.6,U?85:120,.26),H(.08,"bandpass",U?260:380,.5,1.5,0,0,.3),it(.22,.01,.12),Math.random()<.4&&V(2,.03,1800,3500,.3,.01,6),Math.random()<.7&&Ut(U?.13:.09,w(.3,.5),U?.7:1.05,.05)},rise(G,U){!_("rise",.35)||U>28||W(.12*Math.max(.2,1-U/28),G===2?.9:.5,G===2?.6:1)},thud(G){_("thud",.15)&&($(.85,90,.5),H(.6,"lowpass",400,.3,.6,90,.02,.6),V(10,.5,300,1500,.15,.05,2))},treeFall(){_("tfall",.2)&&($(1,75,.7),H(.9,"lowpass",500,.45,.6,90,.01,.7),J([[150,1],[340,.5]],.5,.3,10,.01),V(18,.7,500,2800,.18,.04,3),H(1.2,"highpass",3800,.16,.4,2200,.02,.5))}}})();window.__SFX=ne;{let n=document.getElementById("snd"),t=document.getElementById("vol"),e=document.getElementById("volval"),i=()=>{n.checked=ne.on,t.value=ne.vol,t.disabled=!ne.on,e.textContent=Math.round(ne.vol*100)+"%"};n.onchange=()=>{ne.setOn(n.checked),i()},t.oninput=()=>{ne.setVol(+t.value),i()},addEventListener("keydown",s=>{s.key.toLowerCase()==="m"&&!(s.target.closest&&s.target.closest("input"))&&(ne.setOn(!ne.on),i(),Oe(ne.on?"Suara nyala":"Suara mati"))}),i()}Rn.traverse(n=>{n.isMesh&&!n.userData.ns&&(n.castShadow=!0)});var ft={hp:100,kills:0,best:0,combo:0,comboT:0,over:!1,overT:0,time:0,spawnT:0,hurtT:0,own:{spike:0,saw:0,blade:0,wheel:0,armor:0}};try{ft.best=+localStorage.getItem("zombie-best")||0}catch{}var Ya=["spike","saw","blade","wheel","armor"],ti={spike:{n:"Taji depan",d:"tabrak dari depan di kecepatan rendah pun mempan",c:"#e0412f"},saw:{n:"Gergaji putar",d:"zombie di depan langsung tumbang, bahkan saat diam",c:"#f39a2b"},blade:{n:"Pisau samping",d:"zombie yang menempel di sisi langsung tumbang",c:"#3fa3dc"},wheel:{n:"Bilah roda",d:"sabit berputar di keempat roda",c:"#a26ad8"},armor:{n:"Pelat baja",d:"serangan zombie hanya separuh sakitnya",c:"#8a9aa2"},repair:{n:"Perbaikan",d:"+35 nyawa mobil",c:"#43a84a"},bomb:{n:"Bom",d:"langsung meledak, zombie di sekitar hancur",c:"#d8352a"}};function Wd(n,t){ft.own[n]=t?1:0,sS(n,t),fu()}var uS=n=>Ni(16,16,t=>{t.fillStyle=ti[n].c,t.fillRect(0,0,16,16),t.fillStyle="rgba(0,0,0,.35)",t.fillRect(0,14,16,2),t.fillRect(14,0,2,16),t.fillStyle="#ffffff";let e=(i,s,r=1,a=1)=>t.fillRect(i,s,r,a);if(n==="repair")e(6,3,4,10),e(3,6,10,4);else if(n==="spike"){for(let i of[2,7,12])e(i,10,3,2),e(i+1,6,1,4);e(2,12,13,2)}else if(n==="saw"){for(let i=0;i<8;i++)e(7+Math.round(Math.cos(i*.785)*5),7+Math.round(Math.sin(i*.785)*5),2,2);e(6,6,4,4)}else if(n==="blade"){for(let i=0;i<10;i++)e(3+i,12-i,2,2);e(2,12,3,2)}else if(n==="wheel"){for(let i=0;i<12;i++)e(7+Math.round(Math.cos(i*.52)*4),7+Math.round(Math.sin(i*.52)*4),2,2);e(7,1,2,3),e(7,12,2,3),e(1,7,3,2),e(12,7,3,2)}else n==="bomb"?(t.fillStyle="#1a1a1a",e(4,6,8,8),e(3,7,10,6),e(5,5,6,10),t.fillStyle="#ffffff",e(6,7,2,2),t.fillStyle="#c8a060",e(9,3,1,3),e(10,2,2,1),t.fillStyle="#ffe14a",e(12,1,2,2)):n==="armor"&&(e(3,3,10,6),e(4,9,8,2),e(6,11,4,2),t.fillStyle=ti.armor.c,e(7,4,2,7))}),Xd={};for(let n in ti)Xd[n]=new qe({map:uS(n)});var Ug={};for(let n in ti)Ug[n]=new qe({color:ti[n].c,transparent:!0,opacity:.32,depthWrite:!1});var wl=new re;ze.add(wl);var ts=[],fS=new Fe(.72,.72,.72),dS=new Fe(.14,7,.14).translate(0,3.5,0);function Qh(n,t,e,i){let s=new re,r=$t(t,e),a=new Ft(fS,Xd[n]);a.castShadow=!0,s.add(a),s.add(new Ft(dS,Ug[n])),s.position.set(t,r,e),wl.add(s),ts.push({type:n,x:t,z:e,y:r,g:s,ic:a,t:i?0:1,ph:R(0,6)})}function pS(){let n=Ya.filter(t=>!ft.own[t]);return Bt()<.18?"bomb":n.length&&(ft.hp>55||Bt()<.6)?hn(n):"repair"}function mS(n,t){ne.crate(),Qh(pS(),n,t,!0),Se(n,$t(n,t)+.4,t,1.5,6,1.5,"#f3d36b",.7)}var cu=320,as=new Pn(new Os(.5,7).rotateX(-Math.PI/2),new qe({color:"#ffffff",transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),cu);as.frustumCulled=!1;ze.add(as);var td=0;for(let n=0;n<cu;n++)as.setMatrixAt(n,Bi),as.setColorAt(n,vi.set("#6e1710"));function hu(n,t,e,i){jt.position.set(n,$t(n,t)+.06,t),jt.rotation.set(0,R(0,6),0),jt.scale.set(e*R(.8,1.3),1,e*R(.7,1.1)),jt.updateMatrix(),as.setMatrixAt(td=(td+1)%cu,jt.matrix),as.setColorAt(td,vi.set(i||(Bt()<.5?"#6e1710":"#5a1a12"))),as.instanceMatrix.needsUpdate=!0,as.instanceColor.needsUpdate=!0,jt.scale.set(1,1,1)}var xd="#7c1a12",qd=[],_d=(n,t,e,i)=>hu(n,t,e,i),jh=260,tu=(...n)=>{let t=ol(n.map(e=>e.index?e.toNonIndexed():e),!1);return t.computeVertexNormals(),t},El=(n,t,e,i,s=6)=>new vn(n,t,e,s).translate(0,i,0),Mr=(n,t,e,i,s=1,r=1,a=1,o=.3,l=1)=>Dd(new Bs(n,1),o,l).scale(s,r,a).translate(t,e,i),Lm=()=>tu(El(.1,.075,.36,-.17),El(.075,.055,.34,-.5),Mr(.08,0,-.68,.06,.9,.55,1.5,.2,3)),Dm=n=>tu(El(.07,.055,.28,-.13,5),El(.055,.04,.26,-.38,5),Mr(.065,0,-.55,.01,1,1.25,.8,.45,n)),gS=[Lm(),Lm(),tu(Mr(.17,0,.06,0,1.35,.7,1,.25,5),Mr(.24,0,.36,-.02,1.05,1,.62,.28,8),Mr(.13,0,.5,-.1,1.6,.7,.9,.3,11)),tu(El(.06,.07,.12,.03),Mr(.16,0,.2,0,.92,1.05,1,.22,13),Mr(.09,0,.08,.06,1.1,.55,1,.3,17)),Dm(19),Dm(23),new Fe(.2,.04,.03).translate(0,.21,.155)],Nr=gS.map((n,t)=>{let e=new Pn(n,t===6?new qe({color:"#ff5a2a"}):new en({flatShading:!0}),jh);e.castShadow=t!==6,e.receiveShadow=t!==6,e.frustumCulled=!1;for(let i=0;i<jh;i++)e.setMatrixAt(i,Bi),e.setColorAt(i,vi.set("#ffffff"));return ze.add(e),e}),Fg=["#8fa07a","#9aa585","#7f9470","#a3a88a","#8a9a80"],xS=["#5a6a7a","#7a4a3a","#4a5a3a","#8a8070","#3a3a4a","#9a6a4a","#5a4a6a","#a09a8a","#6a2e2a","#c8c2b0"],_S=["#3a3f4a","#4a3f34","#2f3a3a","#5a5048","#2a3548"],fn=Array.from({length:jh},()=>({on:!1,st:0,x:0,y:0,z:0,hd:0,sp:1,s:1,ph:0,vx:0,vy:0,vz:0,q:new yn,w:new ae,t:0,lf:0,ll:0,cd:0,wa:0,wt:0,ground:!1,lie:0,ql:new yn,type:0,hp:2,inv:0,burn:0,down:0,up:0,lunge:0})),yS=[{n:"walker",hp:2,s:[.92,1.1]},{n:"runner",hp:2,s:[.9,1]},{n:"brute",hp:3,s:[1.35,1.5]}];function vS(n,t,e,i){let s=fn.findIndex(f=>!f.on);if(s<0){let f=-1,h=3600;if(fn.forEach((d,m)=>{if(d.st===1)return;let v=(d.x-A.x)**2+(d.z-A.z)**2;v>h&&(h=v,f=m)}),f<0)return;s=f}let r=fn[s],a=i?2:e?1:0,o=yS[a];Object.assign(r,{on:!0,st:0,x:n,z:t,y:$t(n,t),hd:R(-3.14,3.14),sp:a===1?R(3.6,4.4):a===2?R(1.3,1.8):R(1.3,2.3),s:R(o.s[0],o.s[1]),ph:R(0,6),t:0,cd:0,wa:R(-3.14,3.14),wt:R(1,5),ground:!1,lie:0,yell:0,lure:0,sh:0,atk:0,trap:0,type:a,hp:o.hp,inv:0,burn:0,down:0,up:0,lunge:0});let l=hn(a===2?["#6f7f5c","#7a845e","#66735a"]:Fg),c=hn(a===2?["#3a2a22","#4a3a2a","#2e2a26"]:xS),u=hn(_S);[u,u,c,l,l,l].forEach((f,h)=>{Nr[h].setColorAt(s,vi.set(f)),Nr[h].instanceColor.needsUpdate=!0})}var Rr=(n,t)=>Math.max(Math.abs(n),Math.abs(t))<Qt-3&&Math.hypot(n-Qe.x,t-Qe.z)>Qe.r+1&&!Ui.some(e=>n>e.x0-.5&&n<e.x1+.5&&t>e.z0-.5&&t<e.z1+.5)&&!ei.some(e=>Math.hypot(n-e.x,t-e.z)<e.r+.5)&&Va(n,t)<.5&&rs(n,t)>3.5&&!MS(n,t);function MS(n,t){let[e,i]=tr(n,t);return e<Ts.GA+1&&e>-14&&Math.abs(i)<11}function eu(n,t,e){let i=ft.kills>25?.22:ft.kills>8?.12:.04,s=ft.kills>40?.14:ft.kills>12?.09:.05;for(let r=0,a=0;r<e&&a<e*4;a++){let o=n+R(-3.5,3.5),l=t+R(-3.5,3.5);if(Rr(o,l)){let c=Bt();vS(o,l,c<i,c>1-s),r++}}}var qh=new Map,bS=(n,t)=>(Math.floor(n/4)+64)*512+Math.floor(t/4)+64;function SS(){qh=new Map;for(let n of Dr){let t=bS(n.x,n.z);(qh.get(t)||qh.set(t,[]).get(t)).push(n)}}function wS(n){let t=Math.floor(n.x/4),e=Math.floor(n.z/4);for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let r=qh.get((t+i+64)*512+e+s+64);if(r)for(let a of r){if(a.st)continue;let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l),u=a.r+.3;c<u&&c>1e-4&&(n.x=a.x+o/c*u,n.z=a.z+l/c*u)}}for(let i of ei){let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r),o=i.r+.3;a<o&&a>1e-4&&(n.x=i.x+s/a*o,n.z=i.z+r/a*o)}for(let i of Ui){if(n.x<i.x0-.3||n.x>i.x1+.3||n.z<i.z0-.3||n.z>i.z1+.3)continue;let s=n.x-(i.x0-.3),r=i.x1+.3-n.x,a=n.z-(i.z0-.3),o=i.z1+.3-n.z,l=Math.min(s,r,a,o);l===s?n.x=i.x0-.3:l===r?n.x=i.x1+.3:l===a?n.z=i.z0-.3:n.z=i.z1+.3}n.x=ke(n.x,-Qt+1,Qt-1),n.z=ke(n.z,-Qt+1,Qt-1)}var Hh={};function ES(n,t){let e=n+t;if(Hh[e])return Hh[e];let i=Object.keys(Hh).length*17.3;return Hh[e]=Ni(32,32,(s,r,a)=>{let o=new bt(n),l=new bt,c=new bt(t?"#4a2a1a":"#8a4a22"),u=new bt(t?"#2a1c16":"#5e2e16"),f=new bt("#1a120e");for(let h=0;h<a;h++)for(let d=0;d<r;d++){let m=Wh(d/7+i,h/7-i),v=Er(d/2.5+i,h/2.5),x=Er(d/1.5+i,h/14)*(h/a);l.copy(o).multiplyScalar(.78+.22*v+(Bt()-.5)*.08);let g=m+x*.35+(t?.25:0);g>.5&&l.lerp(c,un(.5,.62,g)*.9),g>.66&&l.lerp(u,un(.66,.78,g)),g>.84&&v>.55&&l.copy(f),Bt()<.03&&l.multiplyScalar(1.25),s.fillStyle="#"+l.getHexString(),s.fillRect(d,h,1,1)}},[1,1])}function Gh(n,t,e,i,s=0){let r=new Fe(n,t,e,3,2,5),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=a.getY(o),u=a.getZ(o),f=is(l*13.1+u*7.7,c*11.3+n),h=is(f*31,u*3.1);l*=1-f*i,c*=1-h*i*1.4,u*=1-is(h*7,l)*i*.5,s&&u>e/2-.5&&(u-=s*(.5+f*.6),c-=s*.4*h,l*=1-s*.25*f),a.setXYZ(o,l,c,u)}return r.computeVertexNormals(),r}function TS(n,t,e){let i=new re,s=Bt()<.35,r=s?"#3e3632":hn(["#6a7a7a","#8a6a4a","#5a6a4a","#7a5a5a","#8a8a7a","#4a5a6a","#9a8a5a","#5a4a3a"]),a=new en({map:ES(r,s),flatShading:!0}),o=Nt("#6a3418"),l=Nt("#141416"),c=Nt("#1e1f22"),u=Nt("#3a4a52"),f=Bt()<.6?R(.3,.9):0,h=Bt()<.45?R(.55,.8):1,d=new Ft(Gh(1.7,.55,3.7,.09,f),a);Gt(i,d,0,.6,0);let m=new Ft(Gh(1.5,.5,1.7,.12),a);Gt(i,m,R(-.05,.05),.87+.25*h,-.25,0,0,R(-.08,.08)),m.scale.y=h;for(let[M,S]of[[.62,-.3],[-1.12,.3]])Gt(i,gt(1.5,.3*h,.05,Bt()<.5?l:u),0,.88+.27*h,M,S);for(let M of[1,-1]){if(Gt(i,gt(.04,.26*h,1.3,l),M*.76,.88+.26*h,-.25),Bt()<.35){Gt(i,gt(.06,.5,1,l),M*.86,.62,-.1);let S=new Ft(Gh(.08,.6,1,.15),a);Gt(i,S,M*R(1.5,2.3),.08,R(-.8,.6),Math.PI/2*M*.98,R(-.5,.5),0)}for(let S=0;S<2;S++)Gt(i,gt(.03,R(.12,.25),R(.3,.8),o),M*.87,R(.45,.7),R(-1.4,1.4))}let v=Bt();if(v<.4){let M=new Ft(Gh(1.5,.05,1.1,.2),a);Gt(i,M,0,1.15,1.25-f*.3,R(-.9,-.5),R(-.2,.2))}else v<.7&&Gt(i,gt(1.2,.3,.8,l),0,.85,1.3-f*.4);let x=gt(1.75,.14,.14,s?l:Nt("#5a5e62"));Gt(i,x,R(-.1,.1),Bt()<.5?.25:.4,1.9-f*.9,0,R(-.3,.3),Bt()<.5?R(-.35,.35):0);let g=0,y=0;for(let[M,S]of[[1,1.2],[-1,1.2],[1,-1.2],[-1,-1.2]]){if(Bt()<.3){y+=M*.07,g+=S>0?.06:-.06;continue}let w=Gt(i,new Ft(new vn(.36,.36,.28,8),c),M*.78,.3,S,0,0,Math.PI/2);Bt()<.5&&(w.scale.set(1,1,.75),w.position.y=.24)}i.position.set(n,$t(n,t)+.05,t),i.rotation.set(g+R(-.04,.04),e,y+R(-.06,.06)),i.traverse(M=>{M.isMesh&&(M.castShadow=M.receiveShadow=!0)}),ci(i,1.5,3.2,s?"#3e3632":"#7a4a2a"),(window.__wk||=[]).push([n,t])}var yd=null;function Nm(n,t){let e=new Ft(new Fe(.85,.75,.85),yd);e.position.set(n,$t(n,t)+.37,t),e.rotation.y=R(0,6),e.castShadow=e.receiveShadow=!0,ci(e,.55,.5,"#6a7a42"),Gn[Gn.length-1].loot=1}function Yd(){ji=99,yd=new en({map:Ni(16,16,e=>{e.fillStyle="#5f7040",e.fillRect(0,0,16,16),e.fillStyle="#3f4a2a",e.fillRect(0,0,16,2),e.fillRect(0,14,16,2),e.fillRect(0,0,2,16),e.fillRect(14,0,2,16),e.fillStyle="#e8c84a",e.fillRect(5,7,6,2),e.fillStyle="#f2f0e6",e.fillRect(7,4,2,8),e.fillRect(4,7,8,2)})}),Ee.add(new Ft(new Fe(.001,.001,.001),yd));for(let e=0,i=0;e<300&&i<30;e++){let s,r,a;if(i<18){let o=R(-Math.PI,Math.PI);if(Ha.some(c=>Math.abs(Ir(o,c))<.18))continue;let l=An(o)+hn([-1,1])*R(5.5,8);s=l*Math.cos(o),r=l*Math.sin(o),a=-o+R(-.6,.6)}else{let o=hn(fi),l=R(0,6.28),c=o.size+R(3,7);s=o.x+Math.cos(l)*c,r=o.z+Math.sin(l)*c,a=R(0,6.28)}!Rr(s,r)||Ss.some(o=>Math.hypot(s-o.x,r-o.z)<o.r+1.2)||Math.hypot(s-me.x0-3,r)<8||(TS(s,r,a),Ss.push({x:s,z:r,r:2}),i++)}for(let e of[9,16,23])Nm(A.x+Math.sin(A.hd)*e+R(-.4,.4),A.z+Math.cos(A.hd)*e+R(-.4,.4));for(let e=0,i=0;e<600&&i<45;e++){let s,r;if(Bt()<.6){let a=hn(fi),o=R(0,6.28),l=a.size+R(2.5,6);s=a.x+Math.cos(o)*l,r=a.z+Math.sin(o)*l}else s=R(-Qt+5,Qt-5),r=R(-Qt+5,Qt-5);!Rr(s,r)||Ss.some(a=>Math.hypot(s-a.x,r-a.z)<a.r+.4)||(Nm(s,r),i++)}for(let e of Gn)!e.loot&&e.c==="#8a5a32"&&e.m>=.5&&Bt()<.35&&(e.loot=1);SS(),qd.forEach(e=>e()),ts.forEach(e=>wl.remove(e.g)),ts=[];let n=fi.filter(e=>e.type==="ruins"||e.type==="tower"||e.type==="watch"),t=[...Ya,...Ya,"repair","repair","repair"];for(let e=0,i=0;e<200&&i<10;e++){let s=R(-Qt+8,Qt-8),r=R(-Qt+8,Qt-8);Rr(s,r)&&Math.hypot(s-A.x,r-A.z)>20&&(Qh("bomb",s,r),i++)}n.forEach((e,i)=>{let s=R(0,6.28),r=e.x+Math.cos(s)*(e.size+1.5),a=e.z+Math.sin(s)*(e.size+1.5);Qh(t[i%t.length],r,a)}),fn.forEach(e=>e.on=!1);for(let e=0;e<400&&fn.filter(i=>i.on).length<150;e++){let i=Bt()<.55?hn(fi):null,s=i?i.x+R(-12,12):R(-Qt,Qt),r=i?i.z+R(-12,12):R(-Qt,Qt);Math.hypot(s-A.x,r-A.z)<30&&Math.hypot(s-An(-.6)*Math.cos(-.6),r-An(-.6)*Math.sin(-.6))<30||eu(s,r,Math.round(R(1,5)))}for(let e=0;e<cu;e++)as.setMatrixAt(e,Bi);as.instanceMatrix.needsUpdate=!0,ji=12345}var br=2.2,Ki=.98,Na=2.2,AS=()=>{br=Ze.f-.05,Na=-Ze.r-.05,Ki=Ze.hw},Um="#2a2420";function Ur(n,t,e,i,s,r){let a=Math.hypot(A.vx,A.vz),o=s?0:1;if(n.st=2,n.t=0,n.ground=!1,n.lie=0,n.burn=s?Math.max(n.burn,2.5):n.burn,n.vx=A.vx*R(.6,1)*o+t*(2+i),n.vz=A.vz*R(.6,1)*o+e*(2+i),n.vy=R(3,5)+a*.16*o,n.q.setFromAxisAngle(Pr,n.hd),n.w.set(R(-1,1),R(-1,1),R(-1,1)).multiplyScalar(5+a*.4*o),Og(n,t,e,1.4+a*.05,s),r||($a(n.x,n.y+.3,n.z,s?"#ffb02e":"#ff6a50",n.type===2?1.4:1),Ja(n.x,n.y+1,n.z,6,5)),hu(n.x+t*.8,n.z+e*.8,R(.9,1.6)*(n.type===2?1.4:1),s?Um:0),s){let l=fn.indexOf(n);[3,2,0,1,4,5].forEach(c=>{Nr[c].setColorAt(l,vi.set(Um)),Nr[c].instanceColor.needsUpdate=!0})}if(n.atk=0,ft.kills++,r){ft.kills>ft.best&&(ft.best=ft.kills);return}if(ft.combo=ft.comboT>0?ft.combo+1:1,ft.comboT=1.6,A.shake=Math.max(A.shake,n.type===2?.4:.2),ft.kills>ft.best){ft.best=ft.kills;try{localStorage.setItem("zombie-best",ft.best)}catch{}}FS(),ne.kill(a,ft.own.saw||ft.own.blade||ft.own.spike||ft.own.wheel),n.type===2&&ne.thud(10)}function Og(n,t,e,i,s){let r=n.y+1.1*n.s;if(s){Za(n.x,r-.4,n.z,1.2,10,1.2,1.1),Se(n.x,r,n.z,1,4,1.6,"#3a3432",.9);return}Se(n.x,r,n.z,i,8,1.3,xd,.75),Se(n.x+t*.4,r,n.z+e*.4,i*1.3,4,2,"#a3221a",.45),Se(n.x,r+.2,n.z,i*.8,3,1.8,Fg[n.type===2?2:0],.5)}function vl(n,t,e,i,s,r){return n.inv>0||n.st===2?!1:(n.hp-=s,n.inv=.4,r&&Ja(n.x,n.y+.9*n.s,n.z,10,7),n.hp<=.01?(Ur(n,t,e,i),!0):(zg(n,t,e,i,1),!0))}function zg(n,t,e,i,s){let r=Math.hypot(A.vx,A.vz)*s,a=n.type===2?.55:1;n.st=3,n.t=0,n.ground=!1,n.lie=0,n.up=0,n.down=n.type===2?R(.6,.9):R(.9,1.5),n.vx=(A.vx*s*R(.7,1)+t*(3+i))*a,n.vz=(A.vz*s*R(.7,1)+e*(3+i))*a,n.vy=(R(4,6)+r*.22)*a,n.q.setFromAxisAngle(Pr,n.hd),n.w.set(R(-1,1),R(-.5,.5),R(-1,1)).multiplyScalar((5+r*.35)*a),Og(n,t,e,1+r*.04,!1),hu(n.x,n.z,R(.5,.9)),s&&$a(n.x,n.y+.3,n.z,"#ffe0b0",.6),A.shake=Math.max(A.shake,n.type===2?.3:.14),ne.zhit(n.type)}function Bg(n,t,e){n.burn=3.2,n.inv=0,n.st===1&&(n.st=0),n.hp-=1.2,n.hp<=.01?Ur(n,t,e,5,!0):zg(n,t,e,4,0)}function RS(){if(ft.over)return;AS();let n=Math.sin(A.hd),t=Math.cos(A.hd),e=A.vx*n+A.vz*t,i=A.vx*t-A.vz*n,s=Math.hypot(A.vx,A.vz),r=ft.own;for(let a of fn){if(!a.on||a.st!==0&&a.st!==3)continue;let o=a.x-A.x,l=a.z-A.z;if(o*o+l*l>30)continue;if(a.st===3){if(!a.ground||a.inv>0||s<3||A.y-a.y>1.2)continue;let w=o*n+l*t,_=o*t-l*n;w<br&&w>-Na&&Math.abs(_)<Ki&&(vl(a,0,0,0,1+(s>14?.5:0)),A.suspV+=1.2,ne.thud(4));continue}let c=o*n+l*t,u=o*t-l*n,f=Math.abs(Math.abs(c)-1.3)<.65,h=br+.3+(r.saw?.85:r.spike?.4:0),d=Ki+.3+(r.blade&&Math.abs(c)<1.4?.55:0)+(r.wheel&&f?.5:0);if(c>h||c<-Na-.3||Math.abs(u)>d)continue;let m=o/(Math.hypot(o,l)||1),v=l/(Math.hypot(o,l)||1);if(A.y-a.y>1.4){A.vy<-3&&vl(a,m,v,1,2);continue}let x=c>br-.45&&Math.abs(u)<Ki+.25?"f":c<-Na+.45?"r":"s",g=!1,y=!1,M=.985,S=0;if(x==="f"?(S=Math.max(0,e),g=e>(r.spike?2.2:7)||r.saw&&Math.abs(u)<1.3,y=r.spike||r.saw,y&&(M=.995)):x==="r"?(S=-e,g=e<-5):(S=Math.max(Math.abs(i),s*.6),y=r.blade&&Math.abs(c)<1.5||r.wheel&&f,g=r.blade&&s>1.2&&Math.abs(c)<1.5||r.wheel&&f&&s>2||Math.abs(i)>5||s>13,y&&(M=.997)),g){let w=a.atk||a.trap||Sd(a.x,a.z)?99:1+(y?.5:0)+(S>15?.5:0)+(S>22?.5:0);if(vl(a,m,v,x==="f"?S*.25:2,w,y)){let _=a.type===2&&a.st!==2?.9:M;A.vx*=_,A.vz*=_}continue}a.inv>0||(x==="f"?(a.lf=br+.28,a.ll=ke(u,-Ki,Ki)):x==="r"?(a.lf=-Na-.28,a.ll=ke(u,-Ki,Ki)):(a.lf=ke(c,-Na+.35,br-.35),a.ll=Math.sign(u)*(Ki+.28)),a.x=A.x+a.lf*n+a.ll*t,a.z=A.z+a.lf*t-a.ll*n,a.cd<=0&&s<7&&!Sd(a.x,a.z)&&(a.st=1,a.t=0,ne.snarl(0)))}}var vd=new ve,Fm=new ve,Om=new ve,zm=new yn,Bm=new yn,QT=new yn,km=new si,nu=new ae,ed=new ae,CS=new ae(1,1,1),IS=new ae(1,0,0);function yr(n,t,e,i,s,r,a){km.set(r,0,a),zm.setFromEuler(km),Fm.compose(nu.set(e,i,s),zm,CS),Om.multiplyMatrices(vd,Fm),Nr[t].setMatrixAt(n,Om)}function nd(n,t,e){if(!t.on){for(let d of Nr)d.setMatrixAt(n,Bi);return}ed.set(t.s,t.s,t.s),t.st>=2?vd.compose(nu.set(t.x,t.y,t.z),t.q,ed):(Bm.setFromAxisAngle(Pr,t.hd),vd.compose(nu.set(t.x,t.y,t.z),Bm,ed));let i=.28,s=Math.sin(t.ph),r=-1.35+Math.sin(t.ph*.5)*.15,a=-1.25+Math.cos(t.ph*.5+1)*.15,o=.55,l=Math.sin(t.ph*.5)*.25,c=0,u=0;(t.st===1||t.st===0&&t.atk)&&(i=.45,r=-1.7+Math.sin(e*13+n)*.45,a=-1.7+Math.cos(e*12+n)*.45,s=Math.sin(e*6+n)*.3,l=Math.sin(e*9+n)*.3),t.st===3&&t.up>.6?(i=.6,r=-.6,a=-.9,s=.2):t.st>=2&&(i=0,s=0,r=-.4,a=.3,o=0,c=1.1,u=.35,l=.4);let f=Math.cos(i),h=Math.sin(i);yr(n,0,-.12,.74,0,s*o,-u),yr(n,1,.12,.74,0,-s*o,u),yr(n,2,0,.72,0,i,0),yr(n,3,0,.72+.58*f,.58*h,i*.6,l),yr(n,6,0,.72+.58*f,.58*h,i*.6,l),yr(n,4,-.3,.72+.52*f,.52*h,r,-c),yr(n,5,.3,.72+.52*f,.52*h,a,c)}function PS(n,t){ft.time+=n,ft.comboT-=n,ft.hurtT-=n;let e=Math.sin(A.hd),i=Math.cos(A.hd),s=Math.hypot(A.vx,A.vz),r=ft.own,a=0,o=0,l=0;Le.fireQ&&(Le.fireQ=0,!Yg()&&Ce.cd>0&&!ft.over&&Oe(`\u{1F525} Api belum siap: ${Math.ceil(Ce.cd)} detik lagi`));for(let f=0;f<jh;f++){let h=fn[f];if(!h.on){nd(f,h,t);continue}if(h.cd-=n,h.t+=n,h.inv-=n,h.burn>0&&(h.burn-=n,Bt()<n*26&&Za(h.x+R(-.2,.2),h.y+R(.4,1.3)*h.s,h.z+R(-.2,.2),.35,1,.8,.8),h.st!==2&&(h.hp-=n*.7,h.hp<=.01))){Ur(h,Math.sin(h.hd),Math.cos(h.hd),1,!0),nd(f,h,t);continue}if(h.st===0){let d=A.x-h.x,m=A.z-h.z,v=Math.hypot(d,m);v<45&&a++,v<20&&l++,v<24&&!ft.over&&Math.random()<n*.25&&ne.groan(v),h.sp>3.4&&v<28&&!h.yell&&!ft.over&&(h.yell=1,ne.shriek(v)),h.lure>0&&(h.lure-=n);let x,g;if(h.burn>0?(h.wt-=n*3,h.wt<0&&(h.wa=R(-3.14,3.14),h.wt=R(1,2)),x=h.wa,g=h.sp*1.3+1.5):(v<34||h.lure>0)&&!ft.over?(x=Math.atan2(d,m),g=h.sp*(v<34?1:1.3),v<7&&h.lunge<=0&&Bt()<n*1.5&&(h.lunge=.7,(h.type!==0||Bt()<.3)&&ne.snarl(v)),h.lunge>0?(h.lunge-=n,g*=h.lunge>0?2:1,h.lunge<=0&&(h.lunge=-R(1.5,3))):h.lunge<0&&(h.lunge+=n)):(h.wt-=n,h.wt<0&&(h.wa=R(-3.14,3.14),h.wt=R(2,6)),x=h.wa,g=h.sp*.3),h.atk=0,h.trap=0,!ft.over&&h.burn<=0&&h.lure<=0&&(h.sh||Math.hypot(h.x-Or,h.z-zr)<16)){let y=fw(h.x,h.z);(h.sh||y.d<14&&y.d<v)&&(y.a>Pe-.5?(x=Math.atan2(y.tx-h.x,y.tz-h.z),g=h.sp*(h.sh&&y.d>30?1.2:1),y.inTrap&&(h.trap=1,g*=.5),y.atWall&&(h.atk=1,g=0,h.hd=Math.atan2(-He[0],-He[1]),Bt()<n*.4&&ne.knock(h.type===2?3:1))):h.sh=0)}if(rs(h.x,h.z)<3&&(g*=.55),h.cd>0&&(g=0),h.hd+=ke(Ir(x,h.hd),-2.6*n,2.6*n),h.x+=Math.sin(h.hd)*g*n,h.z+=Math.cos(h.hd)*g*n,h.ph+=g*n*4.2+n*.5,v<60&&wS(h),h.burn>0&&Bt()<n*3)for(let y of fn)y!==h&&y.on&&y.st===0&&y.burn<=0&&Math.abs(y.x-h.x)<.9&&Math.abs(y.z-h.z)<.9&&(y.burn=2);h.y=$t(h.x,h.z)}else if(h.st===1){o++,h.x=A.x+h.lf*e+h.ll*i,h.z=A.z+h.lf*i-h.ll*e,h.y=$t(h.x,h.z),h.hd=Math.atan2(A.x-h.x,A.z-h.z),ft.over||(ft.hp-=n*(r.armor?2.2:4.5)*(h.type===2?1.8:1),ft.hurtT=.25,ne.claw());let d=Math.abs(h.ll)>Ki,m=h.lf>br,v=d&&(r.blade||r.wheel)&&s>.5||m&&(r.saw||r.spike&&s>1.5),x=(h.x-A.x)/(Math.hypot(h.x-A.x,h.z-A.z)||1),g=(h.z-A.z)/(Math.hypot(h.x-A.x,h.z-A.z)||1),y=h.type===2?1.4:1;v?(h.st=0,h.inv=0,vl(h,x,g,3+s*.2,1.5,!0)):s>9*y||Math.abs(A.yawRate)>1.7*y&&s>3.5||A.air>.25||s>5&&Bt()<n*.8/y?(h.st=0,h.inv=0,vl(h,x,g,3+s*.2,1)):ft.over&&h.t>1&&(h.st=0,h.cd=1)}else{let d=$t(h.x,h.z);if(h.ground)h.st===2?(h.lie=Math.min(1,h.lie+n*5),h.q.slerp(h.ql,h.lie),h.y=d+.15-Math.max(0,h.t-7)*.3,h.t>9&&(h.on=!1)):(h.y=d+.15,h.lie<1?(h.lie=Math.min(1,h.lie+n*5),h.q.slerp(h.ql,h.lie)):(h.down-=n)<0&&(h.up===0&&(ne.rise(h.type,Math.hypot(A.x-h.x,A.z-h.z)),h.hd=Math.atan2(A.x-h.x,A.z-h.z)),h.up=Math.min(1,h.up+n*(h.type===1?2.6:1.7)),Ys.setFromAxisAngle(Pr,h.hd),h.q.slerp(Ys,h.up*.6+.1),h.y=d+.15*(1-h.up),h.up>=1&&(h.st=0,h.cd=.2,h.y=d,h.lunge=0)));else{h.vy-=20*n,h.x+=h.vx*n,h.y+=h.vy*n,h.z+=h.vz*n;let m=h.w.length();m>.001&&(Ys.setFromAxisAngle(nu.copy(h.w).divideScalar(m),m*n),h.q.premultiply(Ys)),h.y<d+.15&&(h.y=d+.15,h.vy<-3?(h.vy*=-.3,h.vx*=.5,h.vz*=.5,h.w.multiplyScalar(.5),Se(h.x,d,h.z,.8,2,.8,ht.dust),hu(h.x,h.z,R(.6,1))):(h.ground=!0,h.hd=Math.atan2(h.vx,h.vz)+R(-.5,.5),h.ql.setFromAxisAngle(Pr,h.hd).multiply(Ys.setFromAxisAngle(IS,Bt()<.5?-Math.PI/2:Math.PI/2))))}}nd(f,h,t)}for(let f of Nr)f.instanceMatrix.needsUpdate=!0;ne.hordeSet(l);let c=fn.filter(f=>f.on&&f.st===0&&Math.abs(f.x-A.x)<40&&Math.abs(f.z-A.z)<40);for(let f=0;f<c.length;f++)for(let h=f+1;h<c.length;h++){let d=c[f],m=c[h],v=m.x-d.x,x=m.z-d.z,g=v*v+x*x;if(g<.42&&g>1e-6){let y=Math.sqrt(g),M=(.65-y)/2/y;d.x-=v*M,d.z-=x*M,m.x+=v*M,m.z+=x*M}}let u=Math.min(190,70+ft.time*.4+ft.kills*.4);if(ft.spawnT-=n,!ft.over&&a<u&&ft.spawnT<=0){ft.spawnT=R(.6,1.6);for(let f=0;f<6;f++){let h=s>4&&Bt()<.7,d=h?Math.atan2(A.vx,A.vz)+R(-.7,.7):R(-3.14,3.14),m=R(30,46),v=A.x+Math.sin(d)*m,x=A.z+Math.cos(d)*m;if(!(Math.max(Math.abs(v),Math.abs(x))>Qt-4)){eu(v,x,Math.round(R(5,9+Math.min(8,ft.kills/12))));break}}}for(let f of _n.saws)f.rotation.y+=n*(18+s);for(let f=ts.length-1;f>=0;f--){let h=ts[f];if(h.t=Math.min(1,h.t+n*2),h.ic.position.y=.9+Math.sin(t*2.5+h.ph)*.15+(1-h.t)*1.2,h.ic.rotation.y=t*1.6+h.ph,h.ic.scale.setScalar(.3+.7*h.t),!ft.over&&Math.hypot(A.x-h.x,A.z-h.z)<2.3&&A.y-h.y<2.5){let d=h.type;if(d==="bomb"){wl.remove(h.g),ts.splice(f,1),Qg(h.x,h.z);continue}d!=="repair"&&ft.own[d]&&(d="repair"),d==="repair"?(ft.hp=Math.min(100,ft.hp+35),Oe(`\u{1F527} ${ti.repair.n}: ${ti.repair.d}`)):(Wd(d,1),Oe(`Dapat ${ti[d].n}: ${ti[d].d}`)),Se(h.x,h.y+1,h.z,2,10,1.5,ti[h.type].c,.6),ne.pick(d),wl.remove(h.g),ts.splice(f,1)}}if(ft.bombT=(ft.bombT||20)-n,ft.bombT<=0&&!ft.over&&(ft.bombT=R(18,32),ts.filter(f=>f.type==="bomb").length<8))for(let f=0;f<10;f++){let h=R(-3.14,3.14),d=R(25,50),m=A.x+Math.sin(h)*d,v=A.z+Math.cos(h)*d;if(Rr(m,v)){Qh("bomb",m,v,!0);break}}if(ft.hp<40&&Bt()<(ft.over?.9:.25)){let[f,h]=Cr(0,1.7);Se(f,A.y+1.3,h,.4,1,1.6,ft.hp<15?"#2a2826":"#6a6864",.9)}if(!ft.over&&ft.hp<=0)if(ft.hp=0,ft.over=!0,ft.overT=0,A.shake=1,ne.boom(),ft.lost==="shelter")for(let f=0;f<6;f++)Se(nt.x+R(-6,6),nt.y+1.5,nt.z+R(-6,6),2.5,8,1.4,"#3a3634",1.6);else for(let f=0;f<4;f++)Se(A.x,A.y+1,A.z,2.5,8,1.4,"#3a3634",1.3);ft.over&&(ft.overT+=n,ft.overT>1.3&&uu.hidden&&OS()),fu(o)}var Hm=document.getElementById("hpbar"),LS=document.getElementById("hptx"),DS=document.getElementById("kills"),NS=document.getElementById("bestk"),Vh=document.getElementById("killpop"),uu=document.getElementById("over"),Zd=document.getElementById("slots"),US=document.getElementById("grab");Zd.innerHTML=Ya.map(n=>`<span class="slot" data-w="${n}" title="${ti[n].n}" aria-label="${ti[n].n}: belum punya"><canvas width="16" height="16"></canvas></span>`).join("");Zd.querySelectorAll(".slot").forEach(n=>n.querySelector("canvas").getContext("2d").drawImage(Xd[n.dataset.w].map.image,0,0));var Md="";function fu(n=0){let t=Math.ceil(ft.hp),e=`${t}|${ft.kills}|${ft.best}|${Ya.map(i=>ft.own[i]).join("")}|${n>0}|${ft.hurtT>0}`;e!==Md&&(Md=e,Hm.style.width=t+"%",Hm.style.background=t>50?"#7bc043":t>25?"#f3c13a":"#e0412f",LS.textContent=t,DS.textContent=ft.kills,NS.textContent=ft.best,Zd.querySelectorAll(".slot").forEach(i=>{let s=!!ft.own[i.dataset.w];i.classList.toggle("on",s),i.setAttribute("aria-label",`${ti[i.dataset.w].n}: ${s?"terpasang":"belum punya"}`)}),US.hidden=!(n>0&&!ft.over),document.body.classList.toggle("hurt",ft.hurtT>0&&!ft.over))}var Gm=0;function FS(){Vh.textContent=ft.combo>=3?`COMBO \xD7${ft.combo}!`:"+1 zombie",Vh.classList.toggle("big",ft.combo>=3),ft.combo>=3&&ne.combo(ft.combo),Vh.hidden=!1,clearTimeout(Gm),Gm=setTimeout(()=>Vh.hidden=!0,900)}function OS(){document.getElementById("overh").textContent=ft.lost==="shelter"?"Shelter jatuh!":"Mobil hancur!",document.getElementById("overk").textContent=ft.kills,document.getElementById("overb").textContent=ft.best,uu.hidden=!1,document.getElementById("again").focus()}function kg(){uu.hidden=!0,Object.assign(ft,{hp:100,kills:0,combo:0,comboT:0,over:!1,overT:0,time:0,spawnT:0,lost:null}),Ce.cd=0,Ce.t=-1,Ce.ready=!0,Ya.forEach(n=>Wd(n,0)),Nd(zi),Bd(),Tl(-.6),Yd(),Md="",fu()}document.getElementById("again").onclick=kg;addEventListener("keydown",n=>{ft.over&&!uu.hidden&&n.key==="Enter"&&kg()});function zS(n){Cw(n);for(let t of fn){if(!t.on||t.st===2||Math.abs(t.x-A.x)>50||Math.abs(t.z-A.z)>50)continue;let[e,i]=jn(t.x,t.z);n.fillStyle="#c8261b",n.fillRect(e-2.5,i-2.5,5,5)}for(let t of ts){let[e,i]=jn(t.x,t.z);n.fillStyle="#1a1a1a",n.fillRect(e-5,i-5,10,10),n.fillStyle=ti[t.type].c,n.fillRect(e-4,i-4,8,8)}for(let t of Gn)if(t.loot){let e=t.o.position,[i,s]=jn(e.x,e.z);n.fillStyle="#f3d36b",n.fillRect(i-2,s-2,4,4)}}var Hg=document.querySelectorAll("[data-car]"),Gg=()=>Hg.forEach(n=>n.setAttribute("aria-pressed",n.dataset.car===Hn));Hg.forEach(n=>n.onclick=()=>{if(n.dataset.car!==Hn){Eg(n.dataset.car),Gg(),ne.horn(),qg(),Rl(),ns.visible&&ru(!0);try{localStorage.setItem("zombie-car",Hn)}catch{}Oe(`Mobil: ${Fd[Hn].n}`)}});Gg();Yd();fu();window.__G=ft;window.__equip=Wd;window.__crates=()=>Gn.filter(n=>n.c==="#6a7a42").slice(0,3).map(n=>[n.loot,n.o.position.x.toFixed(1),n.o.position.z.toFixed(1)].join(","));window.__Z=fn;window.__items=()=>ts.map(n=>({type:n.type,x:n.x,z:n.z}));var Al=1600,es=new Pn(new Fe(1,1,1),new qe({color:"#ffffff",transparent:!0,blending:Kn,depthWrite:!1,fog:!1}),Al);es.frustumCulled=!1;es.renderOrder=5;ze.add(es);for(let n=0;n<Al;n++)es.setMatrixAt(n,Bi),es.setColorAt(n,vi.set("#000000"));var Vg=Array.from({length:Al},()=>({life:1,max:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:.3,k:0})),Vm=0;function di(n,t,e,i,s,r,a,o,l){let c=Vg[Vm=(Vm+1)%Al];c.x=n,c.y=t,c.z=e,c.vx=i,c.vy=s,c.vz=r,c.s=a,c.life=0,c.max=o,c.k=l}function Za(n,t,e,i,s,r=1,a=1){for(let o=0;o<s;o++)di(n+R(-.25,.25),t+R(0,.3),e+R(-.25,.25),R(-i,i),R(1.6,3.6)*r,R(-i,i),R(.25,.55)*a,R(.35,.8),0)}function Ja(n,t,e,i,s=7,r=1){for(let a=0;a<i;a++){let o=R(0,6.28),l=R(.4,1)*s;di(n,t,e,Math.cos(o)*l,R(1,5),Math.sin(o)*l,R(.07,.13),R(.25,.55),r)}}var Wm=[new bt("#fff4b0"),new bt("#ffb02e"),new bt("#ff5418"),new bt("#5a1606")],BS=new bt("#fff0a0"),kS=new bt("#ff8a2a"),cl=new bt;function HS(n){let t=.62+.38*We.night;for(let e=0;e<Al;e++){let i=Vg[e];if(i.life>=i.max){i.y>-90&&(i.y=-99,es.setMatrixAt(e,Bi));continue}i.life+=n;let s=Math.min(1,i.life/i.max);i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n;let r;if(i.k===0){i.vx*=.9,i.vz*=.9,i.vy*=.97,r=i.s*(.7+s*.9)*(1-s*s);let a=s*3,o=Math.min(2,Math.floor(a));cl.copy(Wm[o]).lerp(Wm[o+1],a-o)}else i.k===1?(i.vy-=16*n,r=i.s*(1-s*.5),cl.copy(BS).multiplyScalar(1-s*.7)):(i.vy+=.6*n,i.vx*=.98,i.vz*=.98,r=i.s*(1-s),cl.copy(kS).multiplyScalar(1-s*.5));cl.multiplyScalar(t),jt.position.set(i.x,i.y,i.z),jt.rotation.set(s*2,s*1.4,0),jt.scale.setScalar(Math.max(1e-4,r)),jt.updateMatrix(),es.setMatrixAt(e,jt.matrix),es.setColorAt(e,cl)}jt.scale.set(1,1,1),jt.rotation.set(0,0,0),es.instanceMatrix.needsUpdate=!0,es.instanceColor.needsUpdate=!0}var Oi=new va("#ffe8c0",0,64,.9,1,.8);Oi.castShadow=!0;Oi.shadow.mapSize.set(1024,1024);Oi.shadow.bias=-.0015;Oi.shadow.camera.near=.5;Oi.shadow.camera.far=48;var du=new Ve;Rn.add(Oi,du);du.position.set(0,-1.2,14);Oi.target=du;var $d=new Ci("#ff2a1a",0,7,2);Rn.add($d);var pu=new va("#fff0d4",0,44,.62,.9,.8),Jd=new Ve;Rn.add(pu,Jd);pu.target=Jd;var pl=new Ci("#ffc070",0,40,1.1);ze.add(pl);var ml=new Ci("#ff7a2a",0,40,.9);ze.add(ml);var Ml=new Ci("#ff2a2a",0,16,1.4);Rn.add(Ml);Ml.position.set(0,2.6,-.15);var Wg=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new ga(n)})(),iu=new hr({map:Wg,color:"#fff2c8",transparent:!0,opacity:0,blending:Kn,depthWrite:!1,fog:!1}),GS=new bt("#ffe7b0"),su=iu.clone();su.color.set("#ff3a2a");var VS=[0,1,2,3].map(n=>{let t=new ua(n<2?iu:su);return t.scale.setScalar(n<2?.6:.5),Rn.add(t),t}),bd=new gn(2.6,12,18,6,!0).translate(0,-6,0).rotateX(-Math.PI/2);{let n=bd.attributes.position,t=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=Math.max(0,1-Math.hypot(n.getX(e),n.getY(e),n.getZ(e))/12.3)**1.3;t[e*3]=t[e*3+1]=t[e*3+2]=i}bd.setAttribute("color",new mn(t,3))}var Xg=new qe({color:"#fff2c0",vertexColors:!0,transparent:!0,opacity:0,blending:Kn,depthWrite:!1,side:xn,fog:!1}),WS=[-.6,.6].map(n=>{let t=new Ft(bd,Xg);return t.rotation.x=.13,t.position.x=n,t.userData.ns=1,t.castShadow=t.receiveShadow=!1,Rn.add(t),t});function qg(){Oi.position.set(0,1.15,Ze.f-.1),du.position.set(0,-1.5,Ze.f+13),$d.position.set(0,1,Ze.r-.4),WS.forEach(n=>{n.position.y=1,n.position.z=Ze.f+.05}),pu.position.set(0,(Ze.roof||2.1)+.15,Ze.win.z+Ze.win.l*.5),Jd.position.set(0,-2.5,18)}qg();var We={mode:"cycle",t:40,len:300,night:0};try{let n=localStorage.getItem("zombie-time");["cycle","day","night"].includes(n)&&(We.mode=n)}catch{}var hl={sky:new bt("#33406a"),gnd:new bt("#1a1f30"),sun:new bt("#8aa0e8"),bg:new bt("#141a2a"),fog:new bt("#1a2032")},XS=new bt("#ff9452"),jT=new bt,tA=new bt;function qS(){if(We.mode==="day")return 0;if(We.mode==="night")return 1;let n=We.t%We.len/We.len;return n<.42?0:n<.52?un(.42,.52,n):n<.9?1:1-un(.9,1,n)}function YS(n){We.t+=n;let t=We.night=Bn(We.night,qS(),We.mode==="cycle"?3:1.5,n),e=Math.max(0,1-Math.abs(t-.45)*3.2)*(ht.sunI>2.5?.6:1);Tr.color.set(ht.sky).lerp(hl.sky,t),Tr.groundColor.set(ht.gnd).lerp(hl.gnd,t),Tr.intensity=ht.hemiI*(1-t)+.95*t,Mi.color.set(ht.sun).lerp(XS,e*.7).lerp(hl.sun,t),Mi.intensity=ht.sunI*(1-t)+.45*t,ze.background.set(ht.bg).lerp(hl.bg,t*.9),ze.fog&&ze.fog.color.set(ht.fog||ht.bg).lerp(hl.fog,t);let i=un(.2,.55,t),s=typeof ft<"u"&&ft.over;Oi.intensity=s?0:i*75,$d.intensity=s?0:i*6,pu.intensity=s||Ze.police?0:i*32,wg.color.set("#6f6d66").lerp(GS,i),Xg.opacity=s?0:i*.16;let r=i>.08;Oi.castShadow!==r&&(Oi.castShadow=r),ze.environmentIntensity=.55*(1-t*.75),iu.opacity=s?0:i*.5,VS.forEach((a,o)=>{a.position.set(o<2?o?.62:-.62:o===2?.75:-.75,(o<2,1.02),o<2?Ze.f+.08:Ze.r-.06),a.material=o<2?iu:su}),su.opacity=s?0:i*.5,de.glass&&de.glass.emissive.set("#ffc860").multiplyScalar(i*.85),document.body.style.setProperty("--night",t.toFixed(3))}var Ce={cd:0,CD:15,t:-1,R:9,hit:new Set,ready:!0};function Yg(){if(Ce.cd>0||Ce.t>=0||ft.over)return!1;Ce.CD=Sd(A.x,A.z)?8:15,Ce.cd=Ce.CD,Ce.t=0,Ce.hit=new Set,Ce.ready=!1,Ce.marked=!1,A.shake=Math.max(A.shake,.6),ne.fire();for(let n=0;n<40;n++){let t=R(0,6.28);di(A.x+Math.cos(t)*1.4,A.y+.9,A.z+Math.sin(t)*1.4,Math.cos(t)*R(10,14),R(.5,2),Math.sin(t)*R(10,14),R(.4,.7),R(.5,.75),0)}return!0}function ZS(n){if(Ce.cd>0&&(Ce.cd=Math.max(0,Ce.cd-n),Ce.cd===0&&!Ce.ready&&(Ce.ready=!0,ne.ready())),Ce.t<0){ml.intensity=Bn(ml.intensity,0,6,n);return}let t=Ce.t+=n,e=Math.min(1,t/.75),i=1.6+(Ce.R-1.6)*(1-(1-e)**3),s=A.x,r=A.z;if(t<.75)for(let o=0;o<14;o++){let l=R(0,6.28),c=R(10,13);di(s+Math.cos(l)*1.5,A.y+R(.6,1.2),r+Math.sin(l)*1.5,Math.cos(l)*c,R(.3,1.8),Math.sin(l)*c,R(.35,.65),R(.45,.7),0)}if(t<2.4){let o=t<.75?24:Math.round(16*(1-(t-.75)/1.65))+4;for(let l=0;l<o;l++){let c=R(0,6.28),u=i*R(.86,1.03),f=s+Math.cos(c)*u,h=r+Math.sin(c)*u;Za(f,$t(f,h),h,.5,1,R(.8,1.4),R(.9,1.5))}if(Bt()<.5){let l=R(0,6.28);Se(s+Math.cos(l)*i,$t(s+Math.cos(l)*i,r+Math.sin(l)*i)+1.5,r+Math.sin(l)*i,.6,1,1.4,"#3a3432",1.1)}for(let l=0;l<3;l++){let c=R(0,6.28);di(s+Math.cos(c)*i,A.y+R(.5,2),r+Math.sin(c)*i,R(-1,1),R(1,3),R(-1,1),R(.06,.1),R(1,2),2)}}if(!Ce.marked&&t>.7){Ce.marked=!0;for(let o=0;o<30;o++){let l=o/30*6.28;_d(s+Math.cos(l)*Ce.R*R(.85,1),r+Math.sin(l)*Ce.R*R(.85,1),R(.9,1.5),"#2a2320")}}for(let o of fn){if(!o.on||o.st===2||Ce.hit.has(o))continue;let l=Math.hypot(o.x-s,o.z-r);l<i+.6&&t<2.2&&(Ce.hit.add(o),Bg(o,(o.x-s)/(l||1),(o.z-r)/(l||1)))}let a=(t<.25?t/.25:1)*(t>1.9?Math.max(0,1-(t-1.9)/.9):1);ml.position.set(s,A.y+2.6,r),ml.intensity=a*(110+50*Math.random())*(.55+We.night*.25),t>2.9&&(Ce.t=-1)}var Pa=document.getElementById("firebtn"),$S=document.getElementById("firecd"),JS=document.getElementById("firehud"),KS=document.getElementById("firefill"),QS=document.getElementById("firetx"),Xm="";function jS(){let n=Math.ceil(Ce.cd),t=n+"|"+(Ce.t>=0);if(KS.style.width=((1-Ce.cd/Ce.CD)*100).toFixed(1)+"%",t===Xm)return;let e=Pa.classList.contains("cool");Xm=t,Pa.classList.toggle("cool",n>0),JS.classList.toggle("cool",n>0),$S.textContent=n>0?n+"s":"",QS.textContent=n>0?`\u{1F525} ${n} dtk`:"\u{1F525} SIAP [F]",Pa.setAttribute("aria-label",n>0?`Semburan api: siap dalam ${n} detik`:"Semburan api melingkar: siap"),e&&n===0&&(Pa.classList.remove("ready"),Pa.offsetWidth,Pa.classList.add("ready"),Oe("\u{1F525} Semburan api siap!"))}var id=0;function tw(n){if(id-=n,id>0||ft.over)return;let t=Math.hypot(A.vx,A.vz),e=Le.gas||os;id=e?.05:.18;let[i,s]=Cr(Ze.hw*.55,Ze.r-.1);Se(i,A.y+.55,s,.25,1,.9+(e?.5:0),e&&t<8?"#4a4644":"#8a8682",e?.55:.4)}var Zg=document.querySelectorAll("[data-time]"),$g=()=>Zg.forEach(n=>n.setAttribute("aria-pressed",n.dataset.time===We.mode));Zg.forEach(n=>n.onclick=()=>{We.mode=n.dataset.time,$g(),We.mode==="cycle"&&(We.t=We.night>.5?We.len*.6:We.len*.1);try{localStorage.setItem("zombie-time",We.mode)}catch{}Oe(`Waktu: ${n.textContent}`)});$g();function ew(n){ow(n),aw(n),nw(n),sw(n),rw(n),YS(n),ZS(n),HS(n),tw(n),jS()}window.__fire=Ce;window.__time=We;window.__fireSkill=Yg;var sd=new bt("#ff2a2a"),rd=new bt("#2a6bff"),qm=new bt("#4a3434"),Ym=new bt("#343a4a");function nw(n){if(Ji.on=!!Ze.police&&!ft.over,!Ji.on){Ji.red.color.copy(Ze.police?qm:sd),Ji.blue.color.copy(Ze.police?Ym:rd),Ml.intensity=0;return}Ji.t+=n;let t=Ji.t*2.2%1,e=t<.5&&t*8%2<1.3,i=t>=.5&&(t-.5)*8%2<1.3;Ji.red.color.copy(e?sd:qm),Ji.blue.color.copy(i?rd:Ym),Ml.color.copy(e?sd:rd),Ml.intensity=(e||i?1:.15)*(14+26*We.night)}window.__siren=Ji;var za={cd:0};function iw(){if(ft.over||za.cd>0)return;za.cd=.8,ne.horn();let n=0;for(let t of fn)t.on&&(t.st===0||t.st===3)&&Math.hypot(t.x-A.x,t.z-A.z)<45&&(t.lure=5,t.sh=0,t.atk=0,n++);$a(A.x,A.y+.4,A.z,"#ffe7a8",3),$a(A.x,A.y+.4,A.z,"#ffd23a",1.6),n&&!za.said&&(za.said=1,Oe(`\u{1F4EF} Klakson! ${n} zombie mengejarmu \u2014 tarik mereka menjauhi pagar`))}function sw(n){za.cd=Math.max(0,za.cd-n),Le.hornQ&&(Le.hornQ=0,iw())}var Tn={v:1,on:!1,t:0},Zm=document.getElementById("nitrofill"),$m=document.getElementById("boostbtn"),Jm=document.getElementById("dnitro");function rw(n){let t=Le.boost&&!ft.over&&Tn.v>.02&&A.grounded;if(t&&!Tn.on&&(ne.boost(),Tn.t=0),Tn.on=t&&(Tn.on||Tn.v>.12),Tn.v=ke(Tn.v+(Tn.on?-.35:.12)*n,0,1),Tn.on&&(Tn.t-=n,Tn.t<=0)){Tn.t=.03;for(let i of[-1,1]){let[s,r]=Cr(Ze.hw*.45*i,Ze.r-.15),a=-Math.sin(A.hd)*6,o=-Math.cos(A.hd)*6;di(s,A.y+.55,r,a+R(-.6,.6),R(.2,1),o+R(-.6,.6),R(.22,.4),R(.15,.3),0),Bt()<.3&&di(s,A.y+.55,r,a*.6,.5,o*.6,.18,.25,1)}}let e=(Tn.v*100).toFixed(0)+"%";Zm&&(Zm.style.height=e),Jm&&(Jm.style.width=e),$m&&$m.classList.toggle("on",Tn.on)}window.__nitro=Tn;var Jg=new Vo(.85,1,40).rotateX(-Math.PI/2),Kg=new qe({color:"#ffd9a0",transparent:!0,opacity:0,blending:Kn,depthWrite:!1,side:xn,fog:!1}),Sr=new Ft(Jg,Kg);Sr.visible=!1;Sr.userData.ns=1;ze.add(Sr);var li={t:-1,x:0,z:0,y:0},gl=12;function Qg(n,t){let e=$t(n,t);Object.assign(li,{t:0,x:n,z:t,y:e}),A.shake=1,ne.bomb();let i=0;for(let s of fn){if(!s.on||s.st===2)continue;let r=s.x-n,a=s.z-t,o=Math.hypot(r,a);if(o>gl*1.4)continue;let l=r/(o||1),c=a/(o||1);o<gl?(s.st===1&&(s.st=0),Ur(s,l,c,10*(1-o/gl)+4,!0),s.vy+=6*(1-o/gl),i++):Bg(s,l,c)}for(let s=0;s<90;s++){let r=R(0,6.28),a=R(-.2,1),o=R(4,13);di(n,e+.8,t,Math.cos(r)*o*Math.cos(a),R(2,9),Math.sin(r)*o*Math.cos(a),R(.5,1.1),R(.5,1.1),0)}Ja(n,e+1,t,50,16);for(let s=0;s<30;s++)di(n+R(-2,2),e+R(.5,3),t+R(-2,2),R(-3,3),R(2,6),R(-3,3),R(.07,.12),R(1.5,3),2);for(let s=0;s<6;s++)Se(n+R(-2,2),e+1.5,t+R(-2,2),3,6,2.2,s<3?"#2a2624":"#4a4642",1.6);Se(n,e+.3,t,6,16,.5,ht.dust,1.4),_d(n,t,5,"#1e1a18");for(let s=0;s<10;s++){let r=R(0,6.28),a=R(2,6);_d(n+Math.cos(r)*a,t+Math.sin(r)*a,R(.8,1.6),"#2a2320")}Oe(i?`\u{1F4A3} BOOM! ${i} zombie hancur`:"\u{1F4A3} BOOM!")}function aw(n){if(li.t<0){pl.intensity>0&&(pl.intensity=0);return}let t=li.t+=n;pl.position.set(li.x,li.y+3,li.z),pl.intensity=t<.08?600:600*Math.exp(-(t-.08)*4.5)*(.85+Math.random()*.3),Sr.visible=t<.7;let e=1+(1-(1-Math.min(1,t/.7))**3)*gl*1.3;Sr.position.set(li.x,li.y+.25,li.z),Sr.scale.setScalar(e),Kg.opacity=Math.max(0,.85*(1-t/.7)),t<1.2&&Bt()<.6&&Za(li.x+R(-1.5,1.5),li.y+R(.3,2),li.z+R(-1.5,1.5),.8,2,1.4,1.3),t>1.6&&(li.t=-1,Sr.visible=!1)}window.__explode=Qg;var jg=8,Kd=[];for(let n=0;n<jg;n++){let t=new Ft(Jg,new qe({color:"#ffffff",transparent:!0,opacity:0,blending:Kn,depthWrite:!1,side:xn,fog:!1}));t.visible=!1,ze.add(t),Kd.push({m:t,t:1,s:1})}var Km=0;function $a(n,t,e,i,s=1){let r=Kd[Km=(Km+1)%jg];r.t=0,r.s=s,r.m.material.color.set(i),r.m.position.set(n,t,e),r.m.visible=!0}function ow(n){for(let t of Kd)if(t.m.visible){if(t.t+=n*3.2,t.t>=1){t.m.visible=!1;continue}t.m.scale.setScalar(.3+t.s*2.6*(1-(1-t.t)**2)),t.m.material.opacity=.8*(1-t.t)}}var Yh=220,ad=(()=>{let n=new Je,t=new Float32Array(Yh*3),e=new Float32Array(Yh*3);n.setAttribute("position",new mn(t,3)),n.setAttribute("color",new mn(e,3));let i=new ma({size:2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Kn,fog:!1}),s=new Ro(n,i);s.frustumCulled=!1,s.renderOrder=4,ze.add(s);let r=Array.from({length:Yh},()=>({x:R(-30,30),y:R(.3,4),z:R(-30,30),ph:R(0,6.28),sp:R(.4,1.2)}));return{g:n,pos:t,cl:e,P:r,m:i}})(),lw=new bt("#fff0c0"),od=new bt("#c8ff6a"),cw=new bt("#ffffff");function hw(n,t){let e=We.night,i=ht.weather==="rain"?.3:1,{pos:s,cl:r,P:a}=ad;for(let o=0;o<Yh;o++){let l=a[o];l.x+=(Math.sin(t*.3*l.sp+l.ph)*.6+.35)*n,l.z+=Math.cos(t*.23*l.sp+l.ph*2)*.5*n,l.y+=Math.sin(t*l.sp+l.ph)*.25*n;let c=l.x-A.x,u=l.z-A.z;c>30?l.x-=60:c<-30&&(l.x+=60),u>30?l.z-=60:u<-30&&(l.z+=60);let f=$t(l.x,l.z);(l.y<f+.3||l.y>f+5)&&(l.y=f+R(.5,3.5)),s[o*3]=l.x,s[o*3+1]=l.y,s[o*3+2]=l.z;let h=Math.max(0,Math.sin(t*1.7*l.sp+l.ph*3))**3,d=o%3===0?e*h:0,m=(1-e)*(.18+.12*Math.sin(t*2*l.sp+l.ph))*(o%2?1:0),v=ht.snowCap?cw:lw;r[o*3]=(v.r*m+od.r*d*.9)*i,r[o*3+1]=(v.g*m+od.g*d*.9)*i,r[o*3+2]=(v.b*m+od.b*d*.9)*i}ad.g.attributes.position.needsUpdate=!0,ad.g.attributes.color.needsUpdate=!0}var Pe=Ts.GA,nn=Ts.GW,[Or,zr]=cn(Pe,0),Fi=cn(Pe+3.5,0),nt={x:Or,z:zr,y:0,hp:100,max:100,ammo:100,ammoMax:200,shooters:[],waveT:45,alarmT:0,kills:0,calm:0,wood:0,towers:[],wallLv:1,trapLv:1,flag:null,fire:null,torches:[],lights:[]},ge={st:0,t:12,x:0,z:0,mark:null,n:0},uw=[0,.35,.8,1.4];function fw(n,t){let[e,i]=tr(n,t),s=ke(i,-nn+.6,nn-.6),[r,a]=cn(Pe+1.3,s);return{a:e,b:i,tx:r,tz:a,d:Math.hypot(n-r,t-a),atWall:e>Pe&&e<Pe+2&&Math.abs(i)<nn+.3,inTrap:e>Pe+.4&&e<Pe+3&&Math.abs(i)<nn+.4}}var Sd=(n,t)=>Math.hypot(n-Or,t-zr)<16,Qm=["#3f5f8a","#7a3a2a","#4f6a3a","#8a7a4a","#5a4a6a"];function wd(n,t,e,i){let s=new re,r=Nt(hn(["#e0b48a","#c98f62","#8a5a3a","#f0c8a0"])),a=Nt(Qm[i%Qm.length]),o=Nt("#2a2c30");Gt(s,gt(.18,.7,.2,o),-.11,.35,0),Gt(s,gt(.18,.7,.2,o),.11,.35,0),Gt(s,gt(.48,.6,.3,a),0,1,0),Gt(s,gt(.3,.3,.3,r),0,1.47,0),Gt(s,gt(.34,.08,.34,Nt(hn(["#4a5a3a","#2a2a2a","#8a6a3a"]))),0,1.64,0);let l=new re;return l.position.set(0,1.18,0),s.add(l),Gt(l,gt(.12,.12,.55,a),-.2,0,.22),Gt(l,gt(.12,.12,.55,a),.2,0,.22),Gt(l,gt(.08,.12,.85,Nt("#1e1f22")),.02,.05,.55),s.position.set(n,t,e),s.rotation.y=Math.atan2(He[0],He[1]),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),Ee.add(s),{g:s,arms:l,cd:R(.3,1),recoil:0,tgt:null}}var xl=null;function tx(n){xl&&(Ee.remove(xl),xl.traverse(o=>o.geometry?.dispose()));let t=new re,e=de.wood,i=de.darkWood,s=Nt(n>=2?"#c9ccd1":"#d8b07a"),r=Math.atan2(He[0],He[1]),a=n>=3?[1.5,2.4]:[1.9];for(let o of a)for(let l=-nn+.6;l<=nn-.5;l+=n>=2?.75:1.1){let[c,u]=cn(o+R(-.1,.1),l),f=$t(c,u),h=new re;h.position.set(c,f,u),h.rotation.y=r,t.add(h);for(let d of[1,-1])Gt(h,gt(.09,.09,1.3,d>0?e:i),0,.42,.1,d*.75-.35,0,0);Gt(h,new Ft(new gn(.06,.32,4),s),0,.68,.62,Math.PI/2-.4),n>=2&&Gt(h,gt(.05,.05,.9,Nt("#4a4c50")),0,.3,.2,0,Math.PI/2,0)}xl=As(t)}function ex(){nt.y=$t(Or,zr),Object.assign(nt,{max:100,hp:100,wood:0,towers:[],wallLv:1,trapLv:1,ammo:100,waveT:45,alarmT:0,kills:0,calm:0,shooters:[],torches:[]}),Object.assign(ge,{st:0,t:10,n:0}),ge.mark&&(Ee.remove(ge.mark),ge.mark=null),ru(!1),xl=null;let n=new re,t=de.wood,e=de.darkWood,i=Nt("#6a7078"),s=Nt("#8a4a26"),r=Nt("#c8b890"),a=Nt("#7a8a5a"),o=Nt("#a89870"),l=Math.atan2(He[0],He[1]),c=(M,S,w,_=0,p=0)=>{let[b,C]=cn(S,w);return M.position.set(b,$t(b,C)+_,C),M.rotation.y=l+p,n.add(M),M};for(let M=-nn-.8;M<=nn+.8;M+=.42){if(Math.abs(M)<2.1)continue;let S=2.6+(Math.round(M*7)%4+4)%4*.1,w=Math.round(M*3)%3?t:e;c(new Ft(new vn(.2,.22,S,6),w),Pe,M,S/2-.3),c(new Ft(new gn(.2,.45,6),w),Pe,M,S-.08)}for(let M of[.7,1.9])c(gt(.2,.16,nn*2+1.6,e),Pe-.25,0,M,Math.PI/2);let u=gt(4.1,2.7,.22,i);c(u,Pe,0,1.35);for(let M of[-1,0,1])c(gt(.08,2.4,.26,s),Pe,M,1.25);c(gt(4.2,.16,.3,e),Pe,0,2),c(gt(4.2,.16,.3,e),Pe,0,.6);for(let M of[-2.25,2.25])c(gt(.5,3.8,.5,e),Pe,M,1.9);c(gt(nn*2,.14,1.3,t),Pe-1.1,0,1.55);for(let M=-nn+.5;M<=nn-.4;M+=2.4)for(let S of[Pe-.6,Pe-1.6])c(gt(.14,1.55,.14,e),S,M,.77);let f=[];for(let M of[-1,1]){let S=M*(nn-.6),w=Pe-1.8,_=4.2;for(let[C,I]of[[.8,.8],[.8,-.8],[-.8,.8],[-.8,-.8]])c(gt(.24,_+1.4,.24,e),w+C,S+I,(_+1.4)/2);c(gt(2,.18,2,t),w,S,_);for(let[C,I,D]of[[.95,0,1],[-.95,0,1],[0,.95,0],[0,-.95,0]])c(gt(D?.1:2,.55,D?2:.1,t),w+C,S+I,_+.4,Math.PI/2);c(new Ft(new gn(1.7,.9,4),a),w,S,_+1.9,Math.PI/4);let[p,b]=cn(w,S);f.push([p,$t(p,b)+_+.09,b])}let h=(M,S,w,_)=>{let p=new Ft(new vn(.01,1.6,1.7,3,1),_);p.scale.set(1,1.5,1);let[b,C]=cn(M,S);p.position.set(b,$t(b,C)+.75,C),p.rotation.set(0,l+w,Math.PI/2),n.add(p)};h(-4,-3.8,.2,r),h(-5.5,3.6,-.3,a),h(1,-4.6,1.4,a),h(-8,.2,0,r);for(let M=0;M<12;M++)c(gt(.7,.3,.4,o),Pe-2.6,-nn+1.2+M%6*.75+(M<6?0:7.2),.15+M%2*.3,R(-.2,.2));for(let M=0;M<6;M++)c(gt(.6,.45,.5,M%2?Nt("#4f6b3a"):s),R(-7,4),R(-5,5),.22,R(0,3));c(gt(1.2,.9,.8,Nt("#5a6a4a")),-2,5.2,.45);let[d,m]=cn(-1.5,2.5),v=$t(d,m);Gt(n,gt(.1,7,.1,i),d,v+3.5,m),As(n),nt.flag=new Ft(new Ri(1.5,1,4,1),new en({color:"#e0412f",side:xn,flatShading:!0})),nt.flag.position.set(d+.75,v+6.4,m),nt.flag.castShadow=!0,Ee.add(nt.flag);let[x,g]=cn(-2,0),y=$t(x,g);nt.fire=[x,y,g];for(let M=0;M<8;M++){let S=M/8*6.28;Gt(Ee,gt(.9,.16,.16,e),x+Math.cos(S)*.35,y+.15,g+Math.sin(S)*.35,.3,S)}for(let M=0;M<10;M++){let S=M/10*6.28;Gt(Ee,gt(.3,.25,.3,de.stoneL||i),x+Math.cos(S)*1.1,y+.12,g+Math.sin(S)*1.1,0,S)}for(let M of[-nn+.2,-4.5,-2.6,2.6,4.5,nn-.2]){let[S,w]=cn(Pe+.35,M),_=$t(S,w);Gt(Ee,gt(.1,3.4,.1,e),S,_+1.7,w),Gt(Ee,gt(.22,.25,.22,i),S,_+3.4,w);let p=new ua(nx);p.position.set(S,_+3.75,w),p.scale.setScalar(2.2),Ee.add(p),nt.torches.push([S,_+3.6,w])}for(let M=-nn-.9;M<=nn+.9;M+=.9){let[S,w]=cn(Pe,M);ei.push({x:S,z:w,r:.75,h:nt.y+4,soft:1})}for(let M=Pe-1;M<=21;M+=1.5)for(let S of[-1,1]){let[w,_]=cn(M,S*9.1);ei.push({x:w,z:_,r:1.3,h:nt.y+30,soft:1})}for(let M=0;M<6.28;M+=.045){let S=23.04*Math.cos(M),w=21*.96*Math.sin(M),_=ls.x+He[0]*S+js[0]*w,p=ls.z+He[1]*S+js[1]*w,[b,C]=tr(_,p);Math.abs(C)<10&&b>4||ei.push({x:_,z:p,r:1.5,h:99,soft:1})}f.forEach(([M,S,w],_)=>nt.shooters.push(wd(M,S,w,_)));for(let M of[-4,0,4]){let[S,w]=cn(Pe-1.1,M);nt.shooters.push(wd(S,$t(S,w)+1.62,w,nt.shooters.length))}tx(1);for(let M of fn)if(M.on){let[S,w]=tr(M.x,M.z);(S<Pe+1&&Math.abs(w)<11&&S>-14||Va(M.x,M.z)>.8)&&(M.on=!1)}}var nx=new hr({map:Wg,color:"#ffb050",transparent:!0,opacity:.6,blending:Kn,depthWrite:!1,fog:!1}),Ed=new Ci("#ff9a40",0,38,.85);ze.add(Ed);var ix=new qe({color:"#fff6d0",vertexColors:!0,transparent:!0,opacity:0,blending:Kn,depthWrite:!1,side:xn,fog:!1}),Td=new gn(3.2,22,18,6,!0).translate(0,-11,0).rotateX(-Math.PI/2);{let n=Td.attributes.position,t=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=(1-Math.hypot(n.getX(e),n.getY(e),n.getZ(e))/22.3)**1.6;t[e*3]=t[e*3+1]=t[e*3+2]=Math.max(0,i)}Td.setAttribute("color",new mn(t,3))}var dw=[0,1].map(()=>{let n=new Ft(Td,ix);return n.userData.ns=1,ze.add(n),n}),ns=new re;Rn.add(ns);ns.visible=!1;{let n=Nt("#4f6b3a"),t=Nt("#2f3a22"),e=Nt("#f2f0e6");Gt(ns,gt(.9,.42,.6,n),-.25,0,0),Gt(ns,gt(.9,.42,.6,n),.3,0,.1,0,.2),Gt(ns,gt(.7,.36,.5,t),0,.4,.05),Gt(ns,gt(.2,.04,.5,e),0,.59,.05),ns.traverse(i=>{i.isMesh&&(i.castShadow=!0)})}var pw={jeep:[2.3,0],pickup:[2.12,-.1],truck:[2.28,-.05],police:[1.47,-1.72]};function ru(n){let[t,e]=pw[Hn]||[2.3,0];ns.visible=n,ns.position.set(0,t,e)}function mw(n,t){let e=new re,i=$t(n,t),s=Nt("#4f6b3a"),r=Nt("#8a6a3a");Gt(e,gt(1.6,.16,1.3,r),0,.08,0);for(let[o,l,c]of[[-.4,-.3,.37],[.4,-.3,.37],[-.4,.3,.37],[.4,.3,.37],[0,0,.8]])Gt(e,gt(.7,.42,.5,s),o,c,l);Gt(e,gt(.5,.06,.06,Nt("#f2f0e6")),0,1.03,0);let a=new Ft(new vn(.5,.5,30,10,1,!0),new qe({color:"#ffd23a",transparent:!0,opacity:.22,blending:Kn,depthWrite:!1,side:xn}));return a.position.y=15,a.userData.ns=1,e.add(a),e.traverse(o=>{o.isMesh&&!o.userData.ns&&(o.castShadow=!0)}),e.position.set(n,i,t),Ee.add(e),e}var wr=new re;ze.add(wr);{let n=new qe({color:"#ffd23a",fog:!1}),t=new Ft(new gn(.42,.8,4).rotateX(Math.PI/2),n);t.position.z=.9,wr.add(t);let e=new Ft(new Fe(.22,.12,.9),n);e.position.z=.15,wr.add(e)}var Wa=44,Es=new Pn(new Fe(.28,.05,.9),new qe({color:"#ffd23a",transparent:!0,opacity:.85,depthWrite:!1,fog:!1}),Wa);Es.frustumCulled=!1;Es.renderOrder=4;ze.add(Es);for(let n=0;n<Wa;n++)Es.setMatrixAt(n,Bi);var ld=0;function gw(n,t,e){ld=(ld+e*3)%1.8;let i=[[A.x,A.z]];if(n===Fi[0]){let[a,o]=tr(A.x,A.z);(a<Pe+14||Math.abs(o)>12)&&i.push(cn(Pe+24,0))}i.push([n,t]);let s=0,r=0;for(let a=0;a<i.length-1&&s<Wa;a++){let[o,l]=i[a],[c,u]=i[a+1],f=Math.hypot(c-o,u-l),h=Math.atan2(c-o,u-l);for(let d=(a?0:3)+(a?0:ld);d<f&&s<Wa&&r<70;d+=1.8,r+=1.8){let m=o+(c-o)*d/f,v=l+(u-l)*d/f;jt.position.set(m,$t(m,v)+.12,v),jt.rotation.set(0,h,0),jt.updateMatrix(),Es.setMatrixAt(s++,jt.matrix)}}for(let a=s;a<Wa;a++)Es.setMatrixAt(a,Bi);Es.instanceMatrix.needsUpdate=!0}function jm(){for(let n=0;n<Wa;n++)Es.setMatrixAt(n,Bi);Es.instanceMatrix.needsUpdate=!0}var sx=12,Qd=[],xw=new qe({color:"#ffe48a",transparent:!0,blending:Kn,depthWrite:!1,fog:!1});for(let n=0;n<sx;n++){let t=new Ft(new Fe(.06,.06,1),xw);t.visible=!1,ze.add(t),Qd.push({m:t,t:0})}var tg=0,eg=new ae,La=new ae;function _w(n,t){let e=Qd[tg=(tg+1)%sx];e.t=.06,e.m.visible=!0,e.m.position.copy(n).lerp(t,.5),e.m.scale.z=n.distanceTo(t),e.m.lookAt(t)}var yw=document.getElementById("shwood"),vw=document.getElementById("shstock"),ng=document.getElementById("shhp"),Mw=document.getElementById("shhptx"),bw=document.getElementById("shammo"),Sw=document.getElementById("shmis"),ww=document.getElementById("shpanel"),Ad=document.getElementById("shtag"),ig=document.getElementById("taghp"),Ew=document.getElementById("tagtx"),Tw=document.getElementById("taginfo"),sg="";function Aw(){let n=Math.ceil(nt.hp),t=ge.st===1?Math.hypot(ge.x-A.x,ge.z-A.z):ge.st===2?Math.hypot(Fi[0]-A.x,Fi[1]-A.z):0,e=ge.st===1?`\u{1F4E6} Ambil supply \xB7 ${Math.round(t)} m`:ge.st===2?`\u{1F3E0} Antar ke shelter \xB7 ${Math.round(t)} m`:nt.ammo<50?"\u{1F4E6} Misi supply segera\u2026":"\u2714 Shelter aman",i=`${n}|${nt.max}|${nt.ammo}|${e}|${nt.alarmT>0}|${sn.car}|${nt.wood}|${nt.trapLv}|${nt.wallLv}`;if(i===sg)return;sg=i;let s=n/nt.max*100,r=s>50?"#7bc043":s>25?"#f3c13a":"#e0412f";ng.style.width=s+"%",ng.style.background=r,Mw.textContent=n,yw.textContent=`${sn.car}/${sn.cap}`,vw.textContent=nt.wood,bw.textContent=nt.ammo,Sw.textContent=e,ww.classList.toggle("alarm",nt.alarmT>0),Ad.classList.toggle("alarm",nt.alarmT>0),ig.style.width=s+"%",ig.style.background=r,Ew.textContent=`${n}/${nt.max}`,Tw.textContent=`\u{1F52B} ${nt.ammo} \xB7 \u{1FAB5} ${nt.wood} \xB7 \u{1F9F1} Lv${nt.wallLv} \xB7 \u{1FAA4} Lv${nt.trapLv}`}var vr=new ae;function rx(){let[n,t]=cn(Pe-1,0);vr.set(n,nt.y+7.5,t).project(kn);let e=(1-vr.y)/2*innerHeight,i=vr.z<1&&Math.abs(vr.x)<1.1&&Math.abs(vr.y)<1.1&&e>Math.min(190,innerHeight*.36);Ad.hidden=!i,i&&(Ad.style.transform=`translate(${((vr.x+1)/2*innerWidth).toFixed(0)}px, ${((1-vr.y)/2*innerHeight).toFixed(0)}px) translate(-50%, -100%)`)}function Rw(n,t){let e=We.night;if(nt.flag){let l=nt.flag.geometry.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c)+.75;l.setZ(c,Math.sin(t*6-u*3)*.12*u)}l.needsUpdate=!0,nt.flag.geometry.computeVertexNormals()}if(nt.fire){for(let l=0;l<2;l++)Bt()<n*30&&Za(nt.fire[0]+R(-.4,.4),nt.fire[1]+.2,nt.fire[2]+R(-.4,.4),.3,1,1.1,1.2);Bt()<n*6&&Se(nt.fire[0]+R(-.3,.3),nt.fire[1]+2.4,nt.fire[2]+R(-.3,.3),.3,1,1.6,e>.5?"#3c3a40":"#8a8580",1.5),Bt()<n*4&&di(nt.fire[0],nt.fire[1]+1.5,nt.fire[2],R(-.5,.5),R(1.5,3),R(-.5,.5),R(.05,.09),R(1.5,3),2),Ed.position.set(nt.fire[0],nt.fire[1]+2.2,nt.fire[2]),Ed.intensity=(6+30*e)*(.8+Math.random()*.35)}for(let[l,c,u]of nt.torches)Bt()<n*12&&Za(l+R(-.08,.08),c,u+R(-.08,.08),.12,1,.6,.45);nx.opacity=.25+.6*e,ix.opacity=.11*un(.3,.8,e),dw.forEach((l,c)=>{let u=c?1:-1,[f,h]=cn(Pe-1.8,u*(nn-.6));l.position.set(f,$t(f,h)+5.4,h),l.rotation.set(-.45,Math.atan2(He[0],He[1])+u*.3+Math.sin(t*.5+c*2)*.7,0),l.visible=e>.2});for(let l of Qd)l.t>0&&(l.t-=n)<=0&&(l.m.visible=!1);if(rx(),ft.over){wr.visible=!1,jm();return}nt.alarmT-=n;let i=0,s=0;for(let l of fn)if(!(!l.on||l.st!==0)&&(l.atk&&(i++,s+=l.type===2?.55:.22),l.trap&&(l.hp-=n*uw[nt.trapLv],Bt()<n*2&&Se(l.x,l.y+.5,l.z,.5,1,.8,xd,.35),l.hp<=.01))){let[,c]=tr(l.x,l.z);Ur(l,He[0],He[1],1,!1,!0),nt.kills++}for(let l of nt.shooters){l.recoil=Math.max(0,l.recoil-n*6),l.arms.position.z=-l.recoil*.15,l.cd-=n;let c=l.g.position;if(!l.tgt||!l.tgt.on||l.tgt.st===2||Math.hypot(l.tgt.x-c.x,l.tgt.z-c.z)>32){l.tgt=null;let u=1024;for(let f of fn){if(!f.on||f.st===2)continue;let h=(f.x-c.x)**2+(f.z-c.z)**2-(f.atk?400:0);h<u&&(u=h,l.tgt=f)}}if(l.tgt){let u=Math.atan2(l.tgt.x-c.x,l.tgt.z-c.z);if(l.g.rotation.y+=Ir(u,l.g.rotation.y)*Math.min(1,n*8),l.cd<=0&&nt.ammo>0&&Math.abs(Ir(u,l.g.rotation.y))<.3){l.cd=R(.4,.7),nt.ammo--,l.recoil=1;let f=l.tgt,h=Bt()<.8,d=c.x+Math.sin(l.g.rotation.y)*1,m=c.z+Math.cos(l.g.rotation.y)*1,v=c.y+1.25;if(eg.set(d,v,m),La.set(f.x+(h?0:R(-1.5,1.5)),f.y+(h?1*f.s:R(.2,2)),f.z+(h?0:R(-1.5,1.5))),_w(eg,La),di(d,v,m,0,.5,0,.35,.06,1),Ja(d,v,m,2,2),ne.shot(Math.hypot(d-A.x,m-A.z)),h){let x=Math.hypot(f.x-c.x,f.z-c.z)||1,g=(f.x-c.x)/x,y=(f.z-c.z)/x;Se(f.x,f.y+1.1*f.s,f.z,.8,3,1.2,xd,.4),f.hp-=.8,f.hp<=.01?(f.st===1&&(f.st=0),Ur(f,g,y,1,!1,!0),nt.kills++):f.st===0&&(f.cd=.25,f.x+=g*.25,f.z+=y*.25)}else Se(La.x,$t(La.x,La.z)+.1,La.z,.6,2,.8,ht.dust,.5)}}}if(i?(nt.calm=0,nt.hp-=n*s*(1.2-.2*nt.wallLv),nt.alarmT<-6&&(nt.alarmT=3,ne.alarm(),Oe("\u26A0 Gerbang shelter diserang! Tabrak zombie di depan pagar"))):(nt.calm+=n,nt.calm>3&&nt.hp<nt.max&&(nt.hp=Math.min(nt.max,nt.hp+n*1.2))),nt.waveT-=n,nt.waveT<=0){nt.waveT=R(50,75);let l=Math.round(R(6,10)+Math.min(10,ft.time/60));for(let c=0;c<10;c++){let[u,f]=cn(R(34,46),R(-22,22));if(Math.max(Math.abs(u),Math.abs(f))>Qt-4||!Rr(u,f))continue;let h=new Set(fn.filter(d=>d.on));eu(u,f,l);for(let d of fn)d.on&&!h.has(d)&&(d.sh=1);nt.alarmT=3,ne.alarm(),Oe("\u26A0 Gerombolan zombie menuju gerbang shelter!");break}}if(ge.st===0){if(ge.t-=n,ge.t<=0&&(nt.ammo<120||ge.n===0))for(let l=0;l<80;l++){let c=R(-3.14,3.14),u=R(55,100),f=Or+Math.cos(c)*u,h=zr+Math.sin(c)*u;if(!(!Rr(f,h)||Math.max(Math.abs(f),Math.abs(h))>Qt-10)){Object.assign(ge,{st:1,x:f,z:h}),ge.mark=mw(f,h),ge.n++,Oe("\u{1F4E6} Misi: ambil supply amunisi (ikuti garis kuning)"),ne.ready(),eu(f+R(-6,6),h+R(-6,6),Math.round(R(4,8)));break}}}else if(ge.st===1)Math.hypot(ge.x-A.x,ge.z-A.z)<3&&A.y-$t(ge.x,ge.z)<2.5&&(ge.st=2,Ee.remove(ge.mark),ge.mark=null,ru(!0),ne.pick("saw"),Se(ge.x,$t(ge.x,ge.z)+.5,ge.z,2,10,1.5,"#f3d36b",.7),Oe("\u{1F4E6} Supply diangkut! Bawa ke gerbang shelter"));else if(ge.st===2&&Math.hypot(Fi[0]-A.x,Fi[1]-A.z)<7){ge.st=0,ge.t=R(20,35),ru(!1),nt.ammo=Math.min(nt.ammoMax,nt.ammo+80),nt.hp=Math.min(nt.max,nt.hp+25),ne.deliver();for(let l of nt.shooters)di(l.g.position.x,l.g.position.y+2,l.g.position.z,0,2,0,.3,.8,2);Oe("\u2714 Supply terkirim! +80 amunisi, gerbang diperbaiki")}let r=ge.st===1?ge.x:ge.st===2?Fi[0]:null,a=ge.st===1?ge.z:Fi[1],o=r!==null&&Math.hypot(r-A.x,a-A.z)>6;wr.visible=o,o?(wr.position.set(A.x,A.y+3.6+Math.sin(t*4)*.15,A.z),wr.rotation.y=Math.atan2(r-A.x,a-A.z),gw(r,a,n)):jm(),nt.hp<=0&&(nt.hp=0,ft.hp=0,ft.lost="shelter"),Aw()}function Cw(n){let[t,e]=jn(Or,zr);if(n.fillStyle="#1a1a1a",n.fillRect(t-7,e-7,14,14),n.fillStyle=nt.alarmT>0?"#e0412f":"#7bc043",n.fillRect(t-5,e-5,10,10),ge.st===1){let[i,s]=jn(ge.x,ge.z);n.fillStyle="#1a1a1a",n.beginPath(),n.arc(i,s,7,0,7),n.fill(),n.fillStyle="#ffd23a",n.beginPath(),n.arc(i,s,5,0,7),n.fill()}}qd.push(ex);ex();window.__SH=nt;window.__MIS=ge;window.__shLocal=tr;window.__shWorld=cn;var sn={car:0,cap:60,dep:0},Jn={tower:100,wall:100,trap:60},ax={jeep:[2.18,-.95],pickup:[1.02,-1.65],truck:[1.66,-1.45],police:[2.06,-.62]},Iw=Nt("#6b4429"),rg=Nt("#d8b07a"),Pw=Nt("#553420"),mu=new re;Rn.add(mu);var Lw=[[-.3,0],[0,0],[.3,0],[-.15,.27],[.15,.27],[0,.54]].map(([n,t],e)=>{let i=new Ft(new vn(.15,.15,1.55+e%2*.12,7),[e%2?Pw:Iw,rg,rg]);return i.rotation.z=Math.PI/2,i.position.set((e%3-1)*.05,t,n),i.castShadow=!0,i.visible=!1,mu.add(i),i}),jd=new Ft(new Fe(.06,.04,.9),Nt("#2a2c30"));jd.position.y=.17;mu.add(jd);function Rl(){let[n,t]=ax[Hn]||[2.1,-.8],e=sn.car>0?Math.min(6,Math.ceil(sn.car/10)):0;mu.position.set(0,n+.15,t),Lw.forEach((i,s)=>i.visible=s<e),jd.visible=e>0}Rl();function Dw(n){if(ft.over)return;let t=n.type==="cactus"||n.s<1?5:n.s<1.25?10:15;if(sn.car>=sn.cap){Nw("full",3)&&Oe(`\u{1FAB5} Bak kayu penuh (${sn.cap}) \u2014 bawa ke shelter`);return}let e=Math.min(t,sn.cap-sn.car);sn.car+=e,ne.wood(),Rl();for(let i=0;i<8;i++)Se(n.x,n.y+R(.3,1.4),n.z,1.8,1,1.2,i%2?"#8a5a32":"#d8b07a",.35);Uw(`+${e} \u{1FAB5}`)}var ag={},Nw=(n,t)=>{let e=performance.now();return e-(ag[n]||0)<t*1e3?!1:(ag[n]=e,!0)},cd=document.getElementById("woodpop"),og=0;function Uw(n){cd.textContent=`${n}  (${sn.car}/${sn.cap})`,cd.hidden=!1,clearTimeout(og),og=setTimeout(()=>cd.hidden=!0,1300)}var tp=[-5.2,5.2,-2,2];function Fw(n){let[t,e]=cn(Pe-3.4,tp[n]),i=$t(t,e),s=4.8,r=new re,a=de.wood,o=de.darkWood,l=Nt("#7a8a5a"),c=Nt("#6a7078");for(let[u,f]of[[.85,.85],[.85,-.85],[-.85,.85],[-.85,-.85]])Gt(r,gt(.26,s+1.6,.26,o),u,(s+1.6)/2-.3,f);for(let u of[1.2,2.6,3.9])for(let f of[0,Math.PI/2]){let h=new re;h.rotation.y=f,h.position.y=u,r.add(h),Gt(h,gt(1.9,.12,.12,a),0,0,.86),Gt(h,gt(1.9,.12,.12,a),0,0,-.86)}Gt(r,gt(2.3,.2,2.3,a),0,s,0);for(let u of[0,Math.PI/2,Math.PI,-Math.PI/2]){let f=new re;f.rotation.y=u,r.add(f),Gt(f,gt(2.3,.6,.1,c),0,s+.4,1.12)}return Gt(r,new Ft(new gn(1.9,1,4),l),0,s+2.3,0,0,Math.PI/4),r.position.set(t,i,e),r.rotation.y=Math.atan2(He[0],He[1]),r.traverse(u=>{u.isMesh&&(u.castShadow=u.receiveShadow=!0)}),Ee.add(r),{g:r,x:t,y:i,z:e,H:s,t:0,done:!1}}function Ow(n){let t=new re,e=Nt("#7a8088"),i=Nt("#8a4a26"),s=Nt("#c9ccd1"),r=Math.atan2(He[0],He[1]);for(let a=-nn-.4;a<=nn+.4;a+=n===2?1.4:.9){let[o,l]=cn(Pe+.32,a),c=$t(o,l),u=new re;u.position.set(o,c,l),u.rotation.y=r,t.add(u),n===2?(Gt(u,gt(1.36,1.6,.08,Math.round(a*3)%3?e:i),0,1,0),Gt(u,gt(.06,.06,.06,Nt("#2f3235")),.5,1.7,.06),Gt(u,gt(.06,.06,.06,Nt("#2f3235")),-.5,1.7,.06)):(Gt(u,new Ft(new gn(.09,1.4,4),s),0,1.1,.55,Math.PI/2-.35),Gt(u,new Ft(new gn(.08,1.1,4),s),0,.5,.45,Math.PI/2-.15))}As(t);for(let a=-nn;a<=nn;a+=1.5){let[o,l]=cn(Pe+.8,a);Se(o,nt.y+1,l,1.2,2,1,"#8a8682",.8)}}var ox=document.getElementById("buildpanel"),Rd=document.getElementById("btower"),Cd=document.getElementById("bwall"),Id=document.getElementById("btrap"),zw=document.getElementById("stock");function ep(){if(nt.wood<Jn.tower){Oe(`\u{1FAB5} Kurang kayu: butuh ${Jn.tower}, gudang ${nt.wood}`);return}let n=nt.towers.length;if(n>=tp.length){Oe("\u{1F5FC} Semua slot menara sudah terbangun");return}nt.wood-=Jn.tower,nt.towers.push(Fw(n)),ne.build(),Oe("\u{1F5FC} Membangun menara penembak\u2026"),gu(!0)}function np(){if(nt.wallLv>=3){Oe("\u{1F9F1} Tembok sudah level maksimal");return}if(nt.wood<Jn.wall){Oe(`\u{1FAB5} Kurang kayu: butuh ${Jn.wall}, gudang ${nt.wood}`);return}nt.wood-=Jn.wall,nt.wallLv++,nt.max+=50,nt.hp=Math.min(nt.max,nt.hp+75),Ow(nt.wallLv),ne.build(),A.shake=Math.max(A.shake,.3),Oe(nt.wallLv===2?"\u{1F9F1} Tembok dilapisi pelat baja! Nyawa maks 150":"\u{1F9F1} Duri pertahanan terpasang! Nyawa maks 200"),gu(!0)}function lx(){if(nt.trapLv>=3){Oe("\u{1FAA4} Ranjau sudah level maksimal");return}if(nt.wood<Jn.trap){Oe(`\u{1FAB5} Kurang kayu: butuh ${Jn.trap}, gudang ${nt.wood}`);return}nt.wood-=Jn.trap,nt.trapLv++,tx(nt.trapLv),ne.build(),Oe(nt.trapLv===2?"\u{1FAA4} Ranjau diperkuat: ujung besi & kawat":"\u{1FAA4} Ranjau dua lapis! Zombie di depan pagar cepat tumbang"),gu(!0)}Rd.onclick=ep;Cd.onclick=np;Id.onclick=lx;addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input")||ox.hidden)return;let t=n.key.toLowerCase();t==="b"&&ep(),t==="u"&&np(),t==="t"&&lx()});var lg="";function gu(n){let t=!ft.over&&Math.hypot(Fi[0]-A.x,Fi[1]-A.z)<14,e=`${t}|${nt.wood}|${nt.towers.length}|${nt.wallLv}|${nt.trapLv}`;if(e===lg&&!n)return;lg=e,ox.hidden=!t,zw.textContent=nt.wood;let i=nt.towers.length>=tp.length,s=nt.wallLv>=3;Rd.textContent=i?"\u{1F5FC} Menara penuh":`\u{1F5FC} Menara ${nt.towers.length+1}/4 \xB7 ${Jn.tower}\u{1FAB5} [B]`,Cd.textContent=s?"\u{1F9F1} Tembok maks":`\u{1F9F1} Tembok Lv${nt.wallLv+1} \xB7 ${Jn.wall}\u{1FAB5} [U]`,Rd.disabled=i||nt.wood<Jn.tower,Cd.disabled=s||nt.wood<Jn.wall;let r=nt.trapLv>=3;Id.textContent=r?"\u{1FAA4} Ranjau maks":`\u{1FAA4} Ranjau Lv${nt.trapLv+1} \xB7 ${Jn.trap}\u{1FAB5} [T]`,Id.disabled=r||nt.wood<Jn.trap}function Bw(n){if(!ft.over&&sn.car>0&&Math.hypot(Fi[0]-A.x,Fi[1]-A.z)<7&&(sn.dep+=n,sn.dep>.12)){sn.dep=0;let t=Math.min(5,sn.car);sn.car-=t,nt.wood+=t,Rl(),ne.knock(1.5);let[e,i]=Cr(0,(ax[Hn]||[0,-1])[1]);di(e,A.y+2.2,i,(Or-e)*.6,3,(zr-i)*.6,.12,.6,2),sn.car===0&&Oe(`\u{1FAB5} Kayu disimpan \xB7 gudang ${nt.wood}`)}for(let t of nt.towers){if(t.done)continue;t.t+=n;let e=Math.min(1,t.t/1.4);t.g.scale.set(1,.05+.95*(1-(1-e)**3),1),Bt()<.5&&Se(t.x+R(-1.3,1.3),t.y+.3,t.z+R(-1.3,1.3),1.2,1,1,ht.dust,.8),e>=1&&(t.done=!0,nt.shooters.push(wd(t.x,t.y+t.H+.1,t.z,nt.shooters.length)),Oe("\u{1F5FC} Menara selesai! Penembak baru siap"),ne.deliver())}gu()}qd.push(()=>{sn.car=0,sn.dep=0,Rl()});window.__WOOD=sn;window.__build={buildTower:ep,upgradeWall:np};var cx=document.querySelectorAll("[data-theme]"),hx=()=>cx.forEach(n=>n.setAttribute("aria-pressed",n.dataset.theme===zi));cx.forEach(n=>n.onclick=()=>{if(n.dataset.theme!==zi){Nd(n.dataset.theme),Bd();try{localStorage.setItem("zombie-theme",zi)}catch{}Tl(),Yd(),hx()}});hx();var kw=15,Cr=(n,t)=>{let e=Math.cos(A.hd),i=Math.sin(A.hd);return[A.x+n*e+t*i,A.z-n*i+t*e]};function Hw(){let t=Math.hypot(A.vx,A.vz),e=(i,s,r,a,o)=>{let l=A.vx*i+A.vz*s;if(!(o&&l<-7&&pd(o,-l,-i,-s,A.x-i*1.2,A.z-s*1.2))){if(A.x+=i*r,A.z+=s*r,a){l<0&&(A.vx-=l*i,A.vz-=l*s,l<-9&&(ne.crash(-l*.6),A.shake=Math.min(.5,-l/24)));return}l<0&&(A.vx-=1.25*l*i,A.vz-=1.25*l*s,l<-5&&(ne.crash(-l),A.shake=Math.min(1,-l/14),A.suspV-=1.2))}};for(let i of Dr){if(i.st)continue;let s=A.x-i.x,r=A.z-i.z;if(Math.abs(s)>4||Math.abs(r)>4)continue;let a=Math.hypot(s,r),o=i.r+1.3;if(!(a>=o||a<1e-4||A.y-i.y>2.5))if(t>4.5){i.st=1,i.av=.5+t*.07,ne.tree(),Dw(i),i.axis.set(A.vz,0,-A.vx).normalize(),$b(i),i.g=Zb(i),i.q0=i.g.quaternion.clone(),A.vx*=.82,A.vz*=.82,A.shake=Math.max(A.shake,.45),A.suspV-=1;let l=i.cols[1]||"#3f8a3c";Se(i.x,i.y+2.2*i.s,i.z,2.5,16,.6,l),Se(i.x,i.y+2.8*i.s,i.z,2.5,8,.6,ht.snowCap?"#ffffff":l),Se(i.x,i.y,i.z,1.2,5,1,ht.dust)}else e(s/a,r/a,o-a)}for(let i of Gn){if(i.cd>0)continue;let s=i.o.position,r=s.x-A.x,a=s.z-A.z;if(Math.abs(r)>4||Math.abs(a)>4)continue;let o=Math.hypot(r,a);if(o>i.r+1.3||s.y-A.y>1.6)continue;let l=o>1e-4?r/o:Math.sin(A.hd),c=o>1e-4?a/o:Math.cos(A.hd),u=1/(.6+i.m);i.vx=A.vx*R(.8,1.25)*u+l*R(2,4),i.vz=A.vz*R(.8,1.25)*u+c*R(2,4),i.vy=(i.m>2?R(.3,.9):R(2,3.5))+t*R(.12,.3)*u,i.loot&&t>2&&(i.loot=0,mS(s.x,s.z)),i.w.set(R(-1,1),R(-1,1),R(-1,1)).multiplyScalar((4+t*.6)*u),i.fly=!0,i.cd=.35,ne.knock(i.m);let f=1-Math.min(.12,.05*i.m);A.vx*=f,A.vz*=f,A.suspV-=.4*i.m,i.m>.6&&(A.shake=Math.max(A.shake,.15)),Se(s.x,s.y,s.z,1.5,4,1,i.c)}for(let i of ei){if(i.bld?.dead)continue;let s=A.x-i.x,r=A.z-i.z,a=Math.hypot(s,r),o=i.r+1.3;a<o&&a>1e-4&&A.y<i.h&&e(s/a,r/a,o-a,i.soft,i.bld)}for(let i of Ui){if(i.bld?.dead)continue;let s=ke(A.x,i.x0,i.x1),r=ke(A.z,i.z0,i.z1),a=A.x-s,o=A.z-r,l=Math.hypot(a,o);l<1.3&&A.y<i.h&&(l>1e-4?e(a/l,o/l,1.3-l,0,i.bld):e(-Math.sin(A.hd),-Math.cos(A.hd),1.3,0,i.bld))}Math.abs(A.x)>Qt&&(A.x=Math.sign(A.x)*Qt,A.vx*=-.4),Math.abs(A.z)>Qt&&(A.z=Math.sign(A.z)*Qt,A.vz*=-.4)}function Gw(n,t){Zh&&(Zh.map.offset.x-=n*.35),Wb(n),Fb(n),ka.carInv.value.copy(Rn.matrixWorld).invert(),hw(n,t),Ba.t.value=t,Ba.car.value.set(A.x,A.y,A.z),Ba.k.value=ht.weather==="rain"?1.6:1,hi.off.value.set(t*.006,t*.0035);for(let e of Gn){if(e.cd>0&&(e.cd-=n),!e.fly)continue;let i=e.o.position;e.vy-=22*n,i.x+=e.vx*n,i.y+=e.vy*n,i.z+=e.vz*n;let s=e.w.length();s>.001&&(Ys.setFromAxisAngle(e.w.clone().divideScalar(s),s*n),e.o.quaternion.premultiply(Ys));let r=$t(i.x,i.z)+e.r*.6;i.y<r&&(i.y=r,e.vy<-2.5?(e.vy*=-.35,Se(i.x,r-e.r*.6,i.z,.8,3)):e.vy=0,e.vx*=.62,e.vz*=.62,e.w.multiplyScalar(.6),Math.hypot(e.vx,e.vz)<.4&&Math.abs(e.vy)<.5&&(e.fly=!1,e.w.set(0,0,0))),!ht.ice&&Math.hypot(i.x-Qe.x,i.z-Qe.z)<Qe.r&&i.y<.4&&e.vy<-1&&Se(i.x,.05,i.z,1.4,6,1.3,"#d3ecf6")}for(let e of Dr)if(e.st===1){if(e.av+=3.2/e.s*Math.sin(e.ang+.08)*n,e.ang+=e.av*n,e.ang>=1.5)if(e.ang=1.5,e.av>.8){ne.treeFall(),e.av*=-.22;let i=-e.axis.z,s=e.axis.x;for(let r of[1.5,2.5,3.5])Se(e.x+i*r*e.s,e.y,e.z+s*r*e.s,1.8,5,.8);Se(e.x+i*3*e.s,e.y+.5,e.z+s*3*e.s,2,8,.6,e.cols[1]||ht.dust),A.shake=Math.max(A.shake,.12)}else e.av=0,e.st=2;e.g.quaternion.copy(e.q0).premultiply(Ys.setFromAxisAngle(e.axis,e.ang))}if(Jh){let{mesh:e,d:i,rain:s}=Jh,r=Qi.x,a=Qi.y,o=Qi.z;s?jt.rotation.set(.06,0,-.1):jt.rotation.set(0,0,0),jt.scale.set(1,1,1),i.forEach((l,c)=>{s?(l.x+=2.5*n,l.y-=26*n,l.z+=1.2*n):(l.x+=(Math.sin(t*.9+l.ph)*.7-.4)*n,l.y-=2.3*n,l.z+=Math.cos(t*.7+l.ph)*.5*n),l.y<-2&&(l.y=R(18,26),l.x=R(-36,36),l.z=R(-36,36)),l.x>36&&(l.x-=72),l.x<-36&&(l.x+=72),l.z>36&&(l.z-=72),l.z<-36&&(l.z+=72),jt.position.set(r+l.x,a+l.y,o+l.z),jt.updateMatrix(),e.setMatrixAt(c,jt.matrix)}),e.instanceMatrix.needsUpdate=!0}}function Vw(n){let t=Math.sin(A.hd),e=Math.cos(A.hd),i=A.vx*t+A.vz*e,s=A.vx*e-A.vz*t,r=Zs(A.x,A.z).w>.5,a=!ht.ice&&rs(A.x,A.z)<3.1&&A.y<$t(A.x,A.z)+.6,o=Math.hypot(A.x-Qe.x,A.z-Qe.z)<Qe.r||a,l=Xh.some(w=>Math.hypot(A.x-w.x,A.z-w.z)<w.r+.6);A.steer=Bn(A.steer,ft.over?0:ke(Le.left-Le.right-Le.joy,-1,1),10,n);let c=!ft.over&&(Le.gas||os&&!Le.brake);if(A.grounded){c&&(i+=(i<-.5?26:14*(1-ke(i/26,0,1)*.6))*n),Tn.on&&!Le.brake&&(i+=18*(1-ke(i/34,0,1)*.5)*n),Le.brake&&!ft.over&&(i-=(i>.5?26:9)*n),!c&&!Le.brake&&(i-=Math.sign(i)*Math.min(Math.abs(i),2.5*n)),i-=i*(o&&!ht.ice?1.6:l?.8:r?.32:.45)*n,Le.hb&&(i-=i*.9*n),i=ke(i,-9,Tn.on?34:Math.max(26,i-6*n));let w=(Le.hb?.9:r?4.2:5.8)*ht.grip;o&&(w=ht.ice?.5:2.5),s*=Math.exp(-w*n);let _=A.steer*2.3*ke(i/5,-1,1)*(1-.4*ke(Math.abs(i)/26,0,1))*(Le.hb?1.55:1);A.yawRate=Bn(A.yawRate,_,(Le.hb?6:10)*(.6+.4*ht.grip),n)}else A.yawRate=Bn(A.yawRate,A.yawRate*.6+A.steer*.5,1.2,n);A.vx=i*t+s*e,A.vz=i*e-s*t,A.hd+=A.yawRate*n,A.x+=A.vx*n,A.z+=A.vz*n,Hw(),RS();let u=Fa.map(([w,_])=>{let[p,b]=Cr(w,_);return $t(p,b)}),f=(u[0]+u[1]+u[2]+u[3])/4;if(A.vy-=kw*n,A.y+=A.vy*n,A.y<=f){if(!A.grounded){let w=-A.vy;if(w>2.5){ne.land(w),A.suspV-=w*.13,A.shake=Math.min(.7,w/20);for(let[_,p]of Fa){let[b,C]=Cr(_,p);Se(b,f,C,2.6,Math.round(4+w),1.1,ht.dust,1.2)}}}A.y=f,A.vy=n>0?ke((f-A.prevG)/n,-16,16):0,A.grounded=!0,A.air=0}else A.grounded=A.y-f<.03,A.grounded||(A.air+=n);A.prevG=f;let h=(u[0]+u[1])/2,d=(u[2]+u[3])/2,m=(u[0]+u[2])/2,v=(u[1]+u[3])/2;if(A.grounded)A.pitch=Bn(A.pitch,Math.atan2(d-h,2.6),12,n),A.roll=Bn(A.roll,Math.atan2(m-v,2),12,n);else{let w=Math.atan2(-A.vy,Math.max(5,Math.abs(i)))*.75;A.pitch=Bn(A.pitch,ke(w,-.45,.5),1.6,n),A.roll=Bn(A.roll,0,1.5,n)}A.suspV+=(-55*A.susp-7.5*A.suspV)*n,A.susp+=A.suspV*n,A.susp=ke(A.susp,-.3,.2);let x=n>0?(i-A.lastVf)/n:0;A.lastVf=i,A.bodyP=Bn(A.bodyP,ke(x*.006,-.08,.08),6,n),A.bodyR=Bn(A.bodyR,ke(-A.yawRate*i*.012,-.12,.12),6,n),A.wheelRot+=i*n/$s;let g=(h-d)/2.6,y=(m-v)/2;Oa.forEach((w,_)=>{let p=A.grounded?ke(u[_]-(f+w.z*g+w.x*y),-.2,.2):-.16;w.off=Bn(w.off,p,A.grounded?18:5,n),w.piv.position.y=$s+w.off,w.piv.rotation.y=w.front?A.steer*.45:0,w.spin.rotation.x=A.wheelRot});let M=Math.hypot(A.vx,A.vz),S=ht.powder||r;if(A.grounded)for(let w of[2,3]){let[_,p]=Cr(Fa[w][0],Fa[w][1]-.25);Math.abs(s)>2.2||Le.hb&&M>4?(Se(_,u[w],p,1.4,Bt()<.6?2:1,1,ht.dust,1.1),Math.hypot(_-A.skidX[w-2],p-A.skidZ[w-2])>.32&&(rS(_,p,A.hd),A.skidX[w-2]=_,A.skidZ[w-2]=p)):S&&M>5&&Bt()<M/22&&Se(_,u[w],p,.8,1,.8,ht.dust,.9),(o&&!ht.ice||l)&&M>2&&Bt()<.6&&Se(_,u[w],p,1.2+M*.08,2,1.7,"#d3ecf6")}if(A.x>me.x0-2&&A.x<me.x1+2&&A.z>me.z0-2&&A.z<me.z1+2&&M>1){let w=A.vx/M,_=A.vz/M;for(let p of Ua.base){if(p.f>.95)continue;let b=p.x-A.x,C=p.z-A.z;b*b+C*C<2.4&&(Bt()<.03&&Se(p.x,.4,p.z,1,1,1,ht.wheat[0],.6),p.f=1,p.dx=w,p.dz=_)}}return A.shake=Math.max(0,A.shake-n*2.5),{vf:i,vl:s,sp:M}}var Ww=document.getElementById("spd"),hd=document.getElementById("air"),Xw=document.getElementById("drift"),cg=0,hg=performance.now(),Da=0,qw=matchMedia("(prefers-reduced-motion: reduce)").matches,ug={sp:0,vl:0};function ux(n){let t=Math.max(0,Math.min((n-hg)/1e3,.05));hg=n;let e=ul?0:t;Da+=e,Lr=Bn(Lr,dg,8,t);let i=ug;if(ul)rx?.();else{for(let s=0;s<2;s++)i=Vw(e/2);ug=i,Gw(e,Da),PS(e,Da),ew(e),Rw(e,Da),Bw(e)}ne.update(t,i.sp,i.vl,!ul&&!ft.over&&(Le.gas||os&&!Le.brake),A.air,ft.over||ul),Rn.position.set(A.x,A.y,A.z),Rn.rotation.set(A.pitch,A.hd,A.roll),qa.position.y=A.susp,qa.rotation.set(A.bodyP,0,A.bodyR),Tg.forEach((s,r)=>{s.life<s.max&&(s.life+=e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.vx*=.95,s.vz*=.95,s.vy*=.96);let a=s.life/s.max,o=s.life<s.max?s.s*(.55+1.1*Math.min(1,a*3))*(1-a*a):0;jt.position.set(s.x,s.y,s.z),jt.rotation.set(a,a*.7,0),jt.scale.setScalar(o+1e-4),jt.updateMatrix(),er.setMatrixAt(r,jt.matrix)}),er.instanceMatrix.needsUpdate=!0;for(let s=0;s<Ua.base.length;s++){let r=Ua.base[s],a=qw?0:1-r.f,o=r.f*1.35;jt.position.set(r.x,0,r.z),jt.rotation.set(Math.sin(Da*1.6+r.x*.5)*.12*a+r.dz*o,0,Math.cos(Da*1.3+r.z*.6)*.1*a-r.dx*o),jt.scale.set(1,r.s,1),jt.updateMatrix(),Ua.mesh.setMatrixAt(s,jt.matrix)}jt.scale.set(1,1,1),Ua.mesh.instanceMatrix.needsUpdate=!0,Ww.textContent=Math.round(i.sp*3.6),A.air>.3?(cg=Math.max(cg,A.air),hd.textContent=`Melayang ${A.air.toFixed(1)} dtk`,hd.hidden=!1):hd.hidden=!0,Xw.hidden=!(A.grounded&&Math.abs(i.vl)>3&&i.sp>6),cS(e),hS(),Qb(),requestAnimationFrame(ux)}lu();requestAnimationFrame(ux);document.getElementById("loading")?.remove();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
