(()=>{var Kp=0,nf=1,Qp=2;var ur=1,Wc=2,Ma=3,Vs=0,Ln=1,gn=2,fr=0,Sa=1,Kn=2,sf=3,rf=4,jp=5;var dr=100,t0=101,e0=102,n0=103,i0=104,s0=200,r0=201,a0=202,o0=203,af=204,of=205,l0=206,c0=207,h0=208,u0=209,f0=210,d0=211,p0=212,m0=213,g0=214,cc=0,hc=1,uc=2,ia=3,fc=4,dc=5,pc=6,mc=7,Xc=0,x0=1,_0=2,Wi=0,lf=1,cf=2,hf=3,uf=4,ff=5,df=6,pf=7;var mf=300,pr=301,ba=302,qc=303,Yc=304,sa=1e3,Bi=1001,gc=1002,sn=1003,y0=1004;var Zo=1005;var In=1006,Zc=1007;var ys=1008;var Qn=1009,gf=1010,xf=1011,wa=1012,$c=1013,Ci=1014,_i=1015,oi=1016,Jc=1017,Kc=1018,mr=1020,_f=35902,yf=35899,vf=1021,Mf=1022,Ii=1023,gs=1026,vs=1027,Qc=1028,jc=1029,Ws=1030,th=1031;var eh=1033,$o=33776,Jo=33777,Ko=33778,Qo=33779,nh=35840,ih=35841,sh=35842,rh=35843,ah=36196,oh=37492,lh=37496,ch=37488,hh=37489,jo=37490,uh=37491,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,xh=37813,_h=37814,yh=37815,vh=37816,Mh=37817,Sh=37818,bh=37819,wh=37820,Eh=37821,Th=36492,Ah=36494,Rh=36495,Ch=36283,Ih=36284,tl=36285,Ph=36286;var po=2300,xc=2301,oc=2302,Gu=2303,Vu=2400,Wu=2401,Xu=2402;var v0=3200;var el=0,M0=1,Pi="",Wn="srgb",mo="srgb-linear",go="linear",Ne="srgb";var lc=7680;var S0=519,b0=512,w0=513,E0=514,Sf=515,T0=516,A0=517,bf=518,wf=519,Ef=35044;var Tf="300 es",mi=2e3,ra=2001;function dx(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function px(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function R0(){let n=xo("canvas");return n.style.display="block",n}var fp={},aa=null;function _o(...n){let t="THREE."+n.shift();aa?aa("log",t,...n):console.log(t,...n)}function C0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=C0(n);let t="THREE."+n.shift();if(aa)aa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ee(...n){n=C0(n);let t="THREE."+n.shift();if(aa)aa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function lo(...n){let t=n.join(" ");t in fp||(fp[t]=!0,jt(...n))}function I0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var P0={[cc]:cc,[uc]:pc,[fc]:fc,[ia]:dc,[hc]:hc,[pc]:uc,[mc]:mc,[dc]:ia},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,co=Math.PI/180,or=180/Math.PI;function Ms(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function Af(n,t){return(n%t+t)%t}function mx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function gx(n,t,e){return n!==t?(e-n)/(t-n):0}function ho(n,t,e){return(1-e)*n+e*t}function xx(n,t,e,i){return ho(n,t,1-Math.exp(-e*i))}function _x(n,t=1){return t-Math.abs(Af(n,t*2)-t)}function yx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function vx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Sx(n,t){return n+Math.random()*(t-n)}function bx(n){return n*(.5-Math.random())}function wx(n){n!==void 0&&(dp=n);let t=dp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ex(n){return n*co}function Tx(n){return n*or}function Ax(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Rx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cx(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),f=r((t-i)/2),h=a((t-i)/2),d=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*f,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*d,o*u,o*c);break;default:jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(n,t){if(t.constructor===Float32Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function If(n,t){if(t.constructor===Float32Array)return n;let e=Lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Dh={DEG2RAD:co,RAD2DEG:or,generateUUID:Ms,clamp:xe,euclideanModulo:Af,mapLinear:mx,inverseLerp:gx,lerp:ho,damp:xx,pingpong:_x,smoothstep:yx,smootherstep:vx,randInt:Mx,randFloat:Sx,randFloatSpread:bx,seededRandom:wx,degToRad:Ex,radToDeg:Tx,isPowerOfTwo:Ax,ceilPowerOfTwo:Rx,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:Cx,normalize:If,denormalize:Cf},ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==d||u!==m){let g=l*h+c*d+u*m+f*v;g<0&&(h=-h,d=-d,m=-m,v=-v,g=-g);let x=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);x=Math.sin(x*y)/M,o=Math.sin(o*y)/M,l=l*x+h*o,c=c*x+d*o,u=u*x+m*o,f=f*x+v*o}else{l=l*x+h*o,c=c*x+d*o,u=u*x+m*o,f=f*x+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*d-c*h,t[e+1]=l*m+u*h+c*f-o*d,t[e+2]=c*m+u*d+o*h-l*f,t[e+3]=u*m-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xu.copy(this).projectOnVector(t),this.sub(xu)}reflect(t){return this.sub(xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new B,pp=new _n,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],m=i[8],v=s[0],g=s[3],x=s[6],y=s[1],M=s[4],S=s[7],E=s[2],_=s[5],p=s[8];return r[0]=a*v+o*y+l*E,r[3]=a*g+o*M+l*_,r[6]=a*x+o*S+l*p,r[1]=c*v+u*y+f*E,r[4]=c*g+u*M+f*_,r[7]=c*x+u*S+f*p,r[2]=h*v+d*y+m*E,r[5]=h*g+d*M+m*_,r[8]=h*x+d*S+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=e*f+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return lo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(t,e)),this}rotate(t){return lo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-t)),this}translate(t,e){return lo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_u=new re,mp=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ix(){let n={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mo]:{primaries:t,whitePoint:i,transfer:go,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),n}var Te=Ix();function ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zr,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zr===void 0&&(zr=xo("canvas")),zr.width=t.width,zr.height=t.height;let s=zr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=zr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ms(e[i]/255)*255):e[i]=ms(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Px=0,oa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yu(s[a].image)):r.push(yu(s[a]))}else r=yu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Lx=0,vu=new B,qn=class n extends Hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=In,a=ys,o=Ii,l=Qn,c=n.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Ms(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=mf;qn.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,S=(d+1)/2,E=(x+1)/2,_=(u+h)/4,p=(f+v)/4,b=(m+g)/4;return M>S&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=_/i,r=p/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=_/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=p/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yo=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,f,h,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,v,g)}set(t,e,i,s,r,a,o,l,c,u,f,h,d,m,v,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=m,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Br.setFromMatrixColumn(t,0).length(),r=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,m=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,m=c*u,v=c*f;e[0]=h+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,m=c*u,v=c*f;e[0]=h-v*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,m=o*u,v=o*f;e[0]=l*u,e[4]=m*c-d,e[8]=h*c+v,e[1]=l*f,e[5]=v*c+h,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=v-h*f,e[8]=m*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+m,e[10]=h-v*f}else if(t.order==="XZY"){let h=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+v,e[5]=a*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dx,t,Nx)}lookAt(t,e,i){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Cs.crossVectors(i,ni),Cs.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Cs.crossVectors(i,ni)),Cs.normalize(),Pl.crossVectors(ni,Cs),s[0]=Cs.x,s[4]=Pl.x,s[8]=ni.x,s[1]=Cs.y,s[5]=Pl.y,s[9]=ni.y,s[2]=Cs.z,s[6]=Pl.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],m=i[2],v=i[6],g=i[10],x=i[14],y=i[3],M=i[7],S=i[11],E=i[15],_=s[0],p=s[4],b=s[8],L=s[12],I=s[1],P=s[5],U=s[9],D=s[13],R=s[2],O=s[6],z=s[10],H=s[14],W=s[3],V=s[7],X=s[11],Y=s[15];return r[0]=a*_+o*I+l*R+c*W,r[4]=a*p+o*P+l*O+c*V,r[8]=a*b+o*U+l*z+c*X,r[12]=a*L+o*D+l*H+c*Y,r[1]=u*_+f*I+h*R+d*W,r[5]=u*p+f*P+h*O+d*V,r[9]=u*b+f*U+h*z+d*X,r[13]=u*L+f*D+h*H+d*Y,r[2]=m*_+v*I+g*R+x*W,r[6]=m*p+v*P+g*O+x*V,r[10]=m*b+v*U+g*z+x*X,r[14]=m*L+v*D+g*H+x*Y,r[3]=y*_+M*I+S*R+E*W,r[7]=y*p+M*P+S*O+E*V,r[11]=y*b+M*U+S*z+E*X,r[15]=y*L+M*D+S*H+E*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],m=t[3],v=t[7],g=t[11],x=t[15],y=l*d-c*h,M=o*d-c*f,S=o*h-l*f,E=a*d-c*u,_=a*h-l*u,p=a*f-o*u;return e*(v*y-g*M+x*S)-i*(m*y-g*E+x*_)+s*(m*M-v*E+x*p)-r*(m*S-v*_+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],m=t[12],v=t[13],g=t[14],x=t[15],y=e*o-i*a,M=e*l-s*a,S=e*c-r*a,E=i*l-s*o,_=i*c-r*o,p=s*c-r*l,b=u*v-f*m,L=u*g-h*m,I=u*x-d*m,P=f*g-h*v,U=f*x-d*v,D=h*x-d*g,R=y*D-M*U+S*P+E*I-_*L+p*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/R;return t[0]=(o*D-l*U+c*P)*O,t[1]=(s*U-i*D-r*P)*O,t[2]=(v*p-g*_+x*E)*O,t[3]=(h*_-f*p-d*E)*O,t[4]=(l*I-a*D-c*L)*O,t[5]=(e*D-s*I+r*L)*O,t[6]=(g*S-m*p-x*M)*O,t[7]=(u*p-h*S+d*M)*O,t[8]=(a*U-o*I+c*b)*O,t[9]=(i*I-e*U-r*b)*O,t[10]=(m*_-v*S+x*y)*O,t[11]=(f*S-u*_-d*y)*O,t[12]=(o*L-a*P-l*b)*O,t[13]=(e*P-i*L+s*b)*O,t[14]=(v*M-m*E-g*y)*O,t[15]=(u*E-f*M+h*y)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,v=a*u,g=a*f,x=o*f,y=l*c,M=l*u,S=l*f,E=i.x,_=i.y,p=i.z;return s[0]=(1-(v+x))*E,s[1]=(d+S)*E,s[2]=(m-M)*E,s[3]=0,s[4]=(d-S)*_,s[5]=(1-(h+x))*_,s[6]=(g+y)*_,s[7]=0,s[8]=(m+M)*p,s[9]=(g-y)*p,s[10]=(1-(h+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),l=Br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let c=1/a,u=1/o,f=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=u,bi.elements[5]*=u,bi.elements[6]*=u,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,e.setFromRotationMatrix(bi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===mi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ra)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===mi)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===ra)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Br=new B,bi=new de,Dx=new B(0,0,0),Nx=new B(1,1,1),Cs=new B,Pl=new B,ni=new B,xp=new de,_p=new _n,si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _p.setFromEuler(this),this.setFromQuaternion(_p,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ux=0,yp=new B,kr=new _n,cs=new de,Ll=new B,Ka=new B,Fx=new B,Ox=new _n,vp=new B(1,0,0),Mp=new B(0,1,0),Sp=new B(0,0,1),bp={type:"added"},zx={type:"removed"},Hr={type:"childadded",child:null},Mu={type:"childremoved",child:null},Ve=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new si,i=new _n,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new re}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(vp,t)}rotateY(t){return this.rotateOnAxis(Mp,t)}rotateZ(t){return this.rotateOnAxis(Sp,t)}translateOnAxis(t,e){return yp.copy(t).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vp,t)}translateY(t){return this.translateOnAxis(Mp,t)}translateZ(t){return this.translateOnAxis(Sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ll.copy(t):Ll.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Ka,Ll,this.up):cs.lookAt(Ll,Ka,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(cs),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bp),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zx),Mu.child=t,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bp),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,t,Fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,Ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new B(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ne=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bx={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function Su(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var _t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Te.workingColorSpace){if(t=Af(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Su(a,r,t+1/3),this.g=Su(a,r,t),this.b=Su(a,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=Wn){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){let i=L0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=na(t.r),this.g=na(t.g),this.b=na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return Te.workingToColorSpace(Fn.copy(this),t),Math.round(xe(Fn.r*255,0,255))*65536+Math.round(xe(Fn.g*255,0,255))*256+Math.round(xe(Fn.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Fn.copy(this),e);let i=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Wn){Te.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,i=Fn.g,s=Fn.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Is),this.setHSL(Is.h+t,Is.s+e,Is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Is),t.getHSL(Dl);let i=ho(Is.h,Dl.h,e),s=ho(Is.s,Dl.s,e),r=ho(Is.l,Dl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new _t;_t.NAMES=L0;var Mo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new _t(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ns=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new B,hs=new B,bu=new B,us=new B,Gr=new B,Vr=new B,wp=new B,wu=new B,Eu=new B,Tu=new B,Au=new Ze,Ru=new Ze,Cu=new Ze,ps=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wi.subVectors(s,e),hs.subVectors(i,e),bu.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(hs),l=wi.dot(bu),c=hs.dot(hs),u=hs.dot(bu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(a,us.y),l.addScaledVector(o,us.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Au.setScalar(0),Ru.setScalar(0),Cu.setScalar(0),Au.fromBufferAttribute(t,e),Ru.fromBufferAttribute(t,i),Cu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Au,r.x),a.addScaledVector(Ru,r.y),a.addScaledVector(Cu,r.z),a}static isFrontFacing(t,e,i,s){return wi.subVectors(i,e),hs.subVectors(t,e),wi.cross(hs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),wi.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Gr.subVectors(s,i),Vr.subVectors(r,i),wu.subVectors(t,i);let l=Gr.dot(wu),c=Vr.dot(wu);if(l<=0&&c<=0)return e.copy(i);Eu.subVectors(t,s);let u=Gr.dot(Eu),f=Vr.dot(Eu);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Gr,a);Tu.subVectors(t,r);let d=Gr.dot(Tu),m=Vr.dot(Tu);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Vr,o);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return wp.subVectors(r,s),o=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(wp,o);let x=1/(g+v+h);return a=v*x,o=h*x,e.copy(i).addScaledVector(Gr,a).addScaledVector(Vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nl.copy(i.boundingBox)),Nl.applyMatrix4(t.matrixWorld),this.union(Nl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qa),Ul.subVectors(this.max,Qa),Wr.subVectors(t.a,Qa),Xr.subVectors(t.b,Qa),qr.subVectors(t.c,Qa),Ps.subVectors(Xr,Wr),Ls.subVectors(qr,Xr),ir.subVectors(Wr,qr);let e=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-ir.z,ir.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,ir.z,0,-ir.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-ir.y,ir.x,0];return!Iu(e,Wr,Xr,qr,Ul)||(e=[1,0,0,0,1,0,0,0,1],!Iu(e,Wr,Xr,qr,Ul))?!1:(Fl.crossVectors(Ps,Ls),e=[Fl.x,Fl.y,Fl.z],Iu(e,Wr,Xr,qr,Ul))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new B,new B,new B,new B,new B,new B,new B,new B],Ei=new B,Nl=new Gi,Wr=new B,Xr=new B,qr=new B,Ps=new B,Ls=new B,ir=new B,Qa=new B,Ul=new B,Fl=new B,sr=new B;function Iu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){sr.fromArray(n,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=t.dot(sr),c=e.dot(sr),u=i.dot(sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var dn=new B,Ol=new ht,kx=0,pn=class extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ef,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ol.fromBufferAttribute(this,e),Ol.applyMatrix3(t),this.setXY(e,Ol.x,Ol.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.array)}};var So=class extends pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var bo=class extends pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Me=class extends pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Hx=new Gi,ja=new B,Pu=new B,Vi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ja.subVectors(t,this.center);let e=ja.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ja.copy(t.center).add(Pu)),this.expandByPoint(ja.copy(t.center).sub(Pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gx=0,pi=new de,Lu=new Ve,Yr=new B,ii=new Gi,to=new Gi,En=new B,$e=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dx(t)?bo:So)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,i){return pi.makeTranslation(t,e,i),this.applyMatrix4(pi),this}scale(t,e,i){return pi.makeScale(t,e,i),this.applyMatrix4(pi),this}lookAt(t){return Lu.lookAt(t),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];to.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(ii.min,to.min),ii.expandByPoint(En),En.addVectors(ii.max,to.max),ii.expandByPoint(En)):(ii.expandByPoint(to.min),ii.expandByPoint(to.max))}ii.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)En.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(En));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)En.fromBufferAttribute(o,c),l&&(Yr.fromBufferAttribute(t,c),En.add(Yr)),s=Math.max(s,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new B,l[L]=new B;let u=new B,f=new B,h=new B,d=new ht,m=new ht,v=new ht,g=new B,x=new B;function y(L,I,P){c[L]=c[I]=c[P]=1,u.fromBufferAttribute(i,L),f.fromBufferAttribute(i,I),h.fromBufferAttribute(i,P),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,I),v.fromBufferAttribute(r,P),f.sub(u),h.sub(u),m.sub(d),v.sub(d);let U=1/(m.x*v.y-v.x*m.y);isFinite(U)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(U),x.copy(h).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(U),o[L].add(g),o[I].add(g),o[P].add(g),l[L].add(x),l[I].add(x),l[P].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,I=M.length;L<I;++L){let P=M[L],U=P.start,D=P.count;for(let R=U,O=U+D;R<O;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let S=new B,E=new B,_=new B,p=new B;function b(L){_.fromBufferAttribute(s,L),p.copy(_);let I=o[L];S.copy(I),S.sub(_.multiplyScalar(_.dot(I))).normalize(),E.crossVectors(p,I);let U=E.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,U)}for(let L=0,I=i.count;L<I;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,f=new B;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let x=0;x<u;x++)h[m++]=c[d++]}return new pn(h,u,f)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ef,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ep(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ep(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ep(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ms()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Vn=new B,ca=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Lh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.data.array)}},Du=new B,Vx=new B,Wx=new re,Ti=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Du.subVectors(i,e).cross(Vx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wx.getNormalMatrix(t),s=this.coplanarPoint(Du).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xx=0,gi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Sa,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=af,this.blendDst=of,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lc,this.stencilZFail=lc,this.stencilZPass=lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},lr=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zr,eo=new B,$r=new B,Jr=new B,Kr=new ht,no=new ht,D0=new de,zl=new B,io=new B,Bl=new B,Tp=new ht,Nu=new ht,Ap=new ht,ha=class extends Ve{constructor(t=new lr){if(super(),this.isSprite=!0,this.type="Sprite",Zr===void 0){Zr=new $e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wo(e,5);Zr.setIndex([0,1,2,0,2,3]),Zr.setAttribute("position",new ca(i,3,0,!1)),Zr.setAttribute("uv",new ca(i,2,3,!1))}this.geometry=Zr,this.material=t,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),D0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-Jr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;kl(zl.set(-.5,-.5,0),Jr,a,$r,s,r),kl(io.set(.5,-.5,0),Jr,a,$r,s,r),kl(Bl.set(.5,.5,0),Jr,a,$r,s,r),Tp.set(0,0),Nu.set(1,0),Ap.set(1,1);let o=t.ray.intersectTriangle(zl,io,Bl,!1,eo);if(o===null&&(kl(io.set(-.5,.5,0),Jr,a,$r,s,r),Nu.set(0,1),o=t.ray.intersectTriangle(zl,Bl,io,!1,eo),o===null))return;let l=t.ray.origin.distanceTo(eo);l<t.near||l>t.far||e.push({distance:l,point:eo.clone(),uv:ps.getInterpolation(eo,zl,io,Bl,Tp,Nu,Ap,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function kl(n,t,e,i,s,r){Kr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(no.x=r*Kr.x-s*Kr.y,no.y=s*Kr.x+r*Kr.y):no.copy(Kr),n.copy(t),n.x+=no.x,n.y+=no.y,n.applyMatrix4(D0)}var ds=new B,Uu=new B,Hl=new B,Gl=new B,ua=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Uu.copy(t).add(e).multiplyScalar(.5),Hl.copy(e).sub(t).normalize(),Gl.copy(this.origin).sub(Uu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hl),o=Gl.dot(this.direction),l=-Gl.dot(Hl),c=Gl.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uu).addScaledVector(Hl,h),d}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,x=i.x-a.x,y=i.y-a.y,M=i.z-a.z,S=Math.abs(l),E=Math.abs(c),_=Math.abs(u),p,b,L,I,P,U,D,R,O,z,H,W;if(S>=E&&S>=_?(L=l,U=f,O=m,W=x,l>=0?(p=c,b=u,I=h,P=d,D=v,R=g,z=y,H=M):(p=u,b=c,I=d,P=h,D=g,R=v,z=M,H=y)):E>=_?(L=c,U=h,O=v,W=y,c>=0?(p=u,b=l,I=d,P=f,D=g,R=m,z=M,H=x):(p=l,b=u,I=f,P=d,D=m,R=g,z=x,H=M)):(L=u,U=d,O=g,W=M,u>=0?(p=l,b=c,I=f,P=h,D=m,R=v,z=x,H=y):(p=c,b=l,I=h,P=f,D=v,R=m,z=y,H=x)),L===0)return null;let V=p/L,X=b/L,Y=1/L,ft=I-V*U,It=P-X*U,K=D-V*O,pt=R-X*O,xt=z-V*W,Pt=H-X*W,gt=xt*pt-Pt*K,Bt=ft*Pt-It*xt,Re=K*It-pt*ft;if(s){if(gt<0||Bt<0||Re<0)return null}else if((gt<0||Bt<0||Re<0)&&(gt>0||Bt>0||Re>0))return null;let qt=gt+Bt+Re;if(qt===0)return null;let me=Y*(gt*U+Bt*O+Re*W);return(qt>0?me<0:me>0)?null:this.at(me/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rp=new de,rr=new ua,Vl=new Vi,Cp=new B,Wl=new B,Xl=new B,ql=new B,Fu=new B,Yl=new B,Ip=new B,Zl=new B,Ft=class extends Ve{constructor(t=new $e,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(Fu.fromBufferAttribute(f,t),a?Yl.addScaledVector(Fu,u):Yl.addScaledVector(Fu.sub(e),u))}e.add(Yl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(Vl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Vl,Cp)===null||rr.origin.distanceToSquared(Cp)>(t.far-t.near)**2))&&(Rp.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Rp),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let g=h[m],x=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,E=M;S<E;S+=3){let _=o.getX(S),p=o.getX(S+1),b=o.getX(S+2);s=$l(this,x,t,i,c,u,f,_,p,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let y=o.getX(g),M=o.getX(g+1),S=o.getX(g+2);s=$l(this,a,t,i,c,u,f,y,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let g=h[m],x=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,E=M;S<E;S+=3){let _=S,p=S+1,b=S+2;s=$l(this,x,t,i,c,u,f,_,p,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let y=g,M=g+1,S=g+2;s=$l(this,a,t,i,c,u,f,y,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function qx(n,t,e,i,s,r,a,o){let l;if(t.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Vs,o),l===null)return null;Zl.copy(o),Zl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zl);return c<e.near||c>e.far?null:{distance:c,point:Zl.clone(),object:n}}function $l(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Wl),n.getVertexPosition(l,Xl),n.getVertexPosition(c,ql);let u=qx(n,t,e,i,Wl,Xl,ql,Ip);if(u){let f=new B;ps.getBarycoord(Ip,Wl,Xl,ql,f),s&&(u.uv=ps.getInterpolatedAttribute(s,o,l,c,f,new ht)),r&&(u.uv1=ps.getInterpolatedAttribute(r,o,l,c,f,new ht)),a&&(u.normal=ps.getInterpolatedAttribute(a,o,l,c,f,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new B,materialIndex:0};ps.getNormal(Wl,Xl,ql,h.normal),u.face=h,u.barycoord=f}return u}var Eo=class extends qn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=sn,u=sn,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fa=class extends pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new de,Pp=new de,Jl=[],Lp=new Gi,Yx=new de,so=new Ft,ro=new Vi,Pn=class extends Ft{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),Lp.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),ro.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(i),t.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),Pp.multiplyMatrices(i,Qr),so.matrixWorld=Pp,so.raycast(t,Jl);for(let a=0,o=Jl.length;a<o;a++){let l=Jl[a];l.instanceId=r,l.object=this,e.push(l)}Jl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Eo(new Float32Array(s*this.count),s,this.count,Qc,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new Vi,Zx=new ht(.5,.5),Kl=new B,Us=class{constructor(t=new Ti,e=new Ti,i=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],v=r[9],g=r[10],x=r[11],y=r[12],M=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,d-u,x-m,E-y).normalize(),s[1].setComponents(c+a,d+u,x+m,E+y).normalize(),s[2].setComponents(c+o,d+f,x+v,E+M).normalize(),s[3].setComponents(c-o,d-f,x-v,E-M).normalize(),i)s[4].setComponents(l,h,g,S).normalize(),s[5].setComponents(c-l,d-h,x-g,E-S).normalize();else if(s[4].setComponents(c-l,d-h,x-g,E-S).normalize(),e===mi)s[5].setComponents(c+l,d+h,x+g,E+S).normalize();else if(e===ra)s[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=Zx.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Kl.x=s.normal.x>0?t.max.x:t.min.x,Kl.y=s.normal.y>0?t.max.y:t.min.y,Kl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dp=new de,Mc=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Us),i[s].setFromProjectionMatrix(Dp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Us),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var da=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sc=new B,bc=new B,Np=new de,ao=new ua,Ql=new Vi,Ou=new B,Up=new B,To=class extends Ve{constructor(t=new $e,e=new da){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Sc.fromBufferAttribute(e,s-1),bc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Sc.distanceTo(bc);t.setAttribute("lineDistance",new Me(i,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,t.ray.intersectsSphere(Ql)===!1)return;Np.copy(s).invert(),ao.copy(t.ray).applyMatrix4(Np);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let x=u.getX(v),y=u.getX(v+1),M=jl(this,t,ao,l,x,y,v);M&&e.push(M)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),x=jl(this,t,ao,l,v,g,m-1);x&&e.push(x)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){let x=jl(this,t,ao,l,v,v+1,v);x&&e.push(x)}if(this.isLineLoop){let v=jl(this,t,ao,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Sc.fromBufferAttribute(o,s),bc.fromBufferAttribute(o,r),e.distanceSqToSegment(Sc,bc,Ou,Up)>i)return;Ou.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ou);if(!(c<t.near||c>t.far))return{distance:c,point:Up.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var pa=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fp=new de,qu=new ua,tc=new Vi,ec=new B,Ao=class extends Ve{constructor(t=new $e,e=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;Fp.copy(s).invert(),qu.copy(t.ray).applyMatrix4(Fp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,v=d;m<v;m++){let g=c.getX(m);ec.fromBufferAttribute(f,g),Op(ec,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,v=d;m<v;m++)ec.fromBufferAttribute(f,m),Op(ec,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Op(n,t,e,i,s,r,a){let o=qu.distanceSqToPoint(n);if(o<e){let l=new B;qu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ro=class extends qn{constructor(t=[],e=pr,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends qn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xs=class extends qn{constructor(t,e,i=Ci,s,r,a,o=sn,l=sn,c,u=gs,f=1){if(u!==gs&&u!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Co=class extends xs{constructor(t,e=Ci,i=pr,s,r,a=sn,o=sn,l,c=gs){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Io=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class n extends $e{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2));function m(v,g,x,y,M,S,E,_,p,b,L){let I=S/p,P=E/b,U=S/2,D=E/2,R=_/2,O=p+1,z=b+1,H=0,W=0,V=new B;for(let X=0;X<z;X++){let Y=X*P-D;for(let ft=0;ft<O;ft++){let It=ft*I-U;V[v]=It*y,V[g]=Y*M,V[x]=R,c.push(V.x,V.y,V.z),V[v]=0,V[g]=0,V[x]=_>0?1:-1,u.push(V.x,V.y,V.z),f.push(ft/p),f.push(1-X/b),H+=1}}for(let X=0;X<b;X++)for(let Y=0;Y<p;Y++){let ft=h+Y+O*X,It=h+Y+O*(X+1),K=h+(Y+1)+O*(X+1),pt=h+(Y+1)+O*X;l.push(ft,It,pt),l.push(It,K,pt),W+=6}o.addGroup(d,W,L),d+=W,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fs=class n extends $e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,u=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class n extends $e{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,v=[],g=i/2,x=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(d,2));function y(){let S=new B,E=new B,_=0,p=(e-t)/i;for(let b=0;b<=r;b++){let L=[],I=b/r,P=I*(e-t)+t;for(let U=0;U<=s;U++){let D=U/s,R=D*l+o,O=Math.sin(R),z=Math.cos(R);E.x=P*O,E.y=-I*i+g,E.z=P*z,f.push(E.x,E.y,E.z),S.set(O,p,z).normalize(),h.push(S.x,S.y,S.z),d.push(D,1-I),L.push(m++)}v.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let I=v[L][b],P=v[L+1][b],U=v[L+1][b+1],D=v[L][b+1];(t>0||L!==0)&&(u.push(I,P,D),_+=3),(e>0||L!==r-1)&&(u.push(P,U,D),_+=3)}c.addGroup(x,_,0),x+=_}function M(S){let E=m,_=new ht,p=new B,b=0,L=S===!0?t:e,I=S===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*I,0),h.push(0,I,0),d.push(.5,.5),m++;let P=m;for(let U=0;U<=s;U++){let R=U/s*l+o,O=Math.cos(R),z=Math.sin(R);p.x=L*z,p.y=g*I,p.z=L*O,f.push(p.x,p.y,p.z),h.push(0,I,0),_.x=O*.5+.5,_.y=z*.5*I+.5,d.push(_.x,_.y),m++}for(let U=0;U<s;U++){let D=E+U,R=P+U;S===!0?u.push(R,R+1,D):u.push(R+1,R,D),b+=3}c.addGroup(x,b,S===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mn=class n extends yn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Po=class n extends $e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new B,S=new B,E=new B;for(let _=0;_<e.length;_+=3)d(e[_+0],M),d(e[_+1],S),d(e[_+2],E),l(M,S,E,y)}function l(y,M,S,E){let _=E+1,p=[];for(let b=0;b<=_;b++){p[b]=[];let L=y.clone().lerp(S,b/_),I=M.clone().lerp(S,b/_),P=_-b;for(let U=0;U<=P;U++)U===0&&b===_?p[b][U]=L:p[b][U]=L.clone().lerp(I,U/P)}for(let b=0;b<_;b++)for(let L=0;L<2*(_-b)-1;L++){let I=Math.floor(L/2);L%2===0?(h(p[b][I+1]),h(p[b+1][I]),h(p[b][I])):(h(p[b][I+1]),h(p[b+1][I+1]),h(p[b+1][I]))}}function c(y){let M=new B;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let y=new B;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let S=g(y)/2/Math.PI+.5,E=x(y)/Math.PI+.5;a.push(S,1-E)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){let M=a[y+0],S=a[y+2],E=a[y+4],_=Math.max(M,S,E),p=Math.min(M,S,E);_>.9&&p<.1&&(M<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,M){let S=y*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function m(){let y=new B,M=new B,S=new B,E=new B,_=new ht,p=new ht,b=new ht;for(let L=0,I=0;L<r.length;L+=9,I+=6){y.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),_.set(a[I+0],a[I+1]),p.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),E.copy(y).add(M).add(S).divideScalar(3);let P=g(E);v(_,I+0,y,P),v(p,I+2,M,P),v(b,I+4,S,P)}}function v(y,M,S,E){E<0&&y.x===1&&(a[M]=y.x-1),S.x===0&&S.z===0&&(a[M]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Lo=class n extends Po{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new de;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ga=class extends ri{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wc=class extends ga{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var zp=new B,Bp=new B,zu=new Pf,Bu=new Pf,ku=new Pf,Ec=class extends ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Bp.subVectors(s[0],s[1]).add(s[0]),c=Bp);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(zp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=zp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),zu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,v,g),Bu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,v,g),ku.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Bu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),ku.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(zu.calc(l),Bu.calc(l),ku.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function $x(n,t){let e=1-n;return e*e*t}function Jx(n,t){return 2*(1-n)*n*t}function Kx(n,t){return n*n*t}function uo(n,t,e,i){return $x(n,t)+Jx(n,e)+Kx(n,i)}function Qx(n,t){let e=1-n;return e*e*e*t}function jx(n,t){let e=1-n;return 3*e*e*n*t}function t_(n,t){return 3*(1-n)*n*n*t}function e_(n,t){return n*n*n*t}function fo(n,t,e,i,s){return Qx(n,t)+jx(n,e)+t_(n,i)+e_(n,s)}var Do=class extends ri{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fo(t,s.x,r.x,a.x,o.x),fo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tc=class extends ri{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fo(t,s.x,r.x,a.x,o.x),fo(t,s.y,r.y,a.y,o.y),fo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends ri{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends ri{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends ri{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(uo(t,s.x,r.x,a.x),uo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends ri{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(uo(t,s.x,r.x,a.x),uo(t,s.y,r.y,a.y),uo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(kp(o,l.x,c.x,u.x,f.x),kp(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Yu=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:Ec,CubicBezierCurve:Do,CubicBezierCurve3:Tc,EllipseCurve:ga,LineCurve:No,LineCurve3:Ac,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Rc,SplineCurve:Fo}),Cc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Yu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oo=class extends Cc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new No(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Uo(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Do(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Fo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ga(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Os=class extends Oo{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Oo().fromJSON(s))}return this}};function n_(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=N0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=o_(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=n[h],m=n[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return zo(r,a,e,o,l,c,0),a}function N0(n,t,e,i,s){let r;if(s===__(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Hp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Hp(a/i|0,n[a],n[a+1],r);return r&&xa(r,r.next)&&(ko(r),r=r.next),r}function cr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(xa(e,e.next)||je(e.prev,e,e.next)===0)){if(ko(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function zo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&f_(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?s_(n,i,s,r):i_(n)){t.push(l.i,n.i,c.i),ko(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=r_(cr(n),t),zo(n,t,e,i,s,r,2)):a===2&&a_(n,t,e,i,s,r):zo(cr(n),t,e,i,s,r,1);break}}}function i_(n){let t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&oo(s,o,r,l,a,c,m.x,m.y)&&je(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function s_(n,t,e,i){let s=n.prev,r=n,a=n.next;if(je(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,f,h),v=Math.max(o,l,c),g=Math.max(u,f,h),x=Zu(d,m,t,e,i),y=Zu(v,g,t,e,i),M=n.prevZ,S=n.nextZ;for(;M&&M.z>=x&&S&&S.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&oo(o,u,l,f,c,h,M.x,M.y)&&je(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&oo(o,u,l,f,c,h,S.x,S.y)&&je(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=x;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&oo(o,u,l,f,c,h,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&oo(o,u,l,f,c,h,S.x,S.y)&&je(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function r_(n,t){let e=n;do{let i=e.prev,s=e.next.next;!xa(i,s)&&F0(i,e,e.next,s)&&Bo(i,s)&&Bo(s,i)&&(t.push(i.i,e.i,s.i),ko(e),ko(e.next),e=n=s),e=e.next}while(e!==n);return cr(e)}function a_(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&m_(a,o)){let l=O0(a,o);a=cr(a,a.next),l=cr(l,l.next),zo(a,t,e,i,s,r,0),zo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function o_(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=N0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(p_(c))}s.sort(l_);for(let r=0;r<s.length;r++)e=c_(s[r],e);return e}function l_(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function c_(n,t){let e=h_(n,t);if(!e)return t;let i=O0(e,n);return cr(i,i.next),cr(e,e.next)}function h_(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(xa(n,e))return e;do{if(xa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&U0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Bo(e,n)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&u_(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function u_(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function f_(n,t,e,i){let s=n;do s.z===0&&(s.z=Zu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,d_(s)}function d_(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Zu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function p_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function U0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function oo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&U0(n,t,e,i,s,r,a,o)}function m_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!g_(n,t)&&(Bo(n,t)&&Bo(t,n)&&x_(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||xa(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function xa(n,t){return n.x===t.x&&n.y===t.y}function F0(n,t,e,i){let s=ic(je(n,t,e)),r=ic(je(n,t,i)),a=ic(je(e,i,n)),o=ic(je(e,i,t));return!!(s!==r&&a!==o||s===0&&nc(n,e,t)||r===0&&nc(n,i,t)||a===0&&nc(e,n,i)||o===0&&nc(e,t,i))}function nc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ic(n){return n>0?1:n<0?-1:0}function g_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&F0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Bo(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function x_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function O0(n,t){let e=$u(n.i,n.x,n.y),i=$u(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hp(n,t,e,i){let s=$u(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ko(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $u(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function __(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ju=class{static triangulate(t,e,i=2){return n_(t,e,i)}},ki=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Gp(t),Vp(i,t);let a=t.length;e.forEach(Gp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Vp(i,e[l]);let o=Ju.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Vp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ho=class n extends $e{constructor(t=new Os([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:y_,M,S=!1,E,_,p,b;if(x){M=x.getSpacedPoints(u),S=!0,h=!1;let lt=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(u,lt),_=new B,p=new B,b=new B}h||(g=0,d=0,m=0,v=0);let L=o.extractPoints(c),I=L.shape,P=L.holes;if(!ki.isClockWise(I)){I=I.reverse();for(let lt=0,St=P.length;lt<St;lt++){let yt=P[lt];ki.isClockWise(yt)&&(P[lt]=yt.reverse())}}function D(lt){let yt=10000000000000001e-36,Ot=lt[0];for(let Ct=1;Ct<=lt.length;Ct++){let oe=Ct%lt.length,Yt=lt[oe],ve=Yt.x-Ot.x,be=Yt.y-Ot.y,Pe=ve*ve+be*be,G=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(Ot.x),Math.abs(Ot.y)),un=yt*G*G;if(Pe<=un){lt.splice(oe,1),Ct--;continue}Ot=Yt}}D(I),P.forEach(D);let R=P.length,O=I;for(let lt=0;lt<R;lt++){let St=P[lt];I=I.concat(St)}function z(lt,St,yt){return St||ee("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(St,yt)}let H=I.length;function W(lt,St,yt){let Ot,Ct,oe,Yt=lt.x-St.x,ve=lt.y-St.y,be=yt.x-lt.x,Pe=yt.y-lt.y,G=Yt*Yt+ve*ve,un=Yt*Pe-ve*be;if(Math.abs(un)>Number.EPSILON){let ge=Math.sqrt(G),He=Math.sqrt(be*be+Pe*Pe),Tt=St.x-ve/ge,nn=St.y+Yt/ge,Qt=yt.x-Pe/He,se=yt.y+be/He,N=((Qt-Tt)*Pe-(se-nn)*be)/(Yt*Pe-ve*be);Ot=Tt+Yt*N-lt.x,Ct=nn+ve*N-lt.y;let w=Ot*Ot+Ct*Ct;if(w<=2)return new ht(Ot,Ct);oe=Math.sqrt(w/2)}else{let ge=!1;Yt>Number.EPSILON?be>Number.EPSILON&&(ge=!0):Yt<-Number.EPSILON?be<-Number.EPSILON&&(ge=!0):Math.sign(ve)===Math.sign(Pe)&&(ge=!0),ge?(Ot=-ve,Ct=Yt,oe=Math.sqrt(G)):(Ot=Yt,Ct=ve,oe=Math.sqrt(G/2))}return new ht(Ot/oe,Ct/oe)}let V=[];for(let lt=0,St=O.length,yt=St-1,Ot=lt+1;lt<St;lt++,yt++,Ot++)yt===St&&(yt=0),Ot===St&&(Ot=0),V[lt]=W(O[lt],O[yt],O[Ot]);let X=[],Y,ft=V.concat();for(let lt=0,St=R;lt<St;lt++){let yt=P[lt];Y=[];for(let Ot=0,Ct=yt.length,oe=Ct-1,Yt=Ot+1;Ot<Ct;Ot++,oe++,Yt++)oe===Ct&&(oe=0),Yt===Ct&&(Yt=0),Y[Ot]=W(yt[Ot],yt[oe],yt[Yt]);X.push(Y),ft=ft.concat(Y)}let It;if(g===0)It=ki.triangulateShape(O,P);else{let lt=[],St=[];for(let yt=0;yt<g;yt++){let Ot=yt/g,Ct=d*Math.cos(Ot*Math.PI/2),oe=m*Math.sin(Ot*Math.PI/2)+v;for(let Yt=0,ve=O.length;Yt<ve;Yt++){let be=z(O[Yt],V[Yt],oe);Bt(be.x,be.y,-Ct),Ot===0&&lt.push(be)}for(let Yt=0,ve=R;Yt<ve;Yt++){let be=P[Yt];Y=X[Yt];let Pe=[];for(let G=0,un=be.length;G<un;G++){let ge=z(be[G],Y[G],oe);Bt(ge.x,ge.y,-Ct),Ot===0&&Pe.push(ge)}Ot===0&&St.push(Pe)}}It=ki.triangulateShape(lt,St)}let K=It.length,pt=m+v;for(let lt=0;lt<H;lt++){let St=h?z(I[lt],ft[lt],pt):I[lt];S?(p.copy(E.normals[0]).multiplyScalar(St.x),_.copy(E.binormals[0]).multiplyScalar(St.y),b.copy(M[0]).add(p).add(_),Bt(b.x,b.y,b.z)):Bt(St.x,St.y,0)}for(let lt=1;lt<=u;lt++)for(let St=0;St<H;St++){let yt=h?z(I[St],ft[St],pt):I[St];S?(p.copy(E.normals[lt]).multiplyScalar(yt.x),_.copy(E.binormals[lt]).multiplyScalar(yt.y),b.copy(M[lt]).add(p).add(_),Bt(b.x,b.y,b.z)):Bt(yt.x,yt.y,f/u*lt)}for(let lt=g-1;lt>=0;lt--){let St=lt/g,yt=d*Math.cos(St*Math.PI/2),Ot=m*Math.sin(St*Math.PI/2)+v;for(let Ct=0,oe=O.length;Ct<oe;Ct++){let Yt=z(O[Ct],V[Ct],Ot);Bt(Yt.x,Yt.y,f+yt)}for(let Ct=0,oe=P.length;Ct<oe;Ct++){let Yt=P[Ct];Y=X[Ct];for(let ve=0,be=Yt.length;ve<be;ve++){let Pe=z(Yt[ve],Y[ve],Ot);S?Bt(Pe.x,Pe.y+M[u-1].y,M[u-1].x+yt):Bt(Pe.x,Pe.y,f+yt)}}}xt(),Pt();function xt(){let lt=s.length/3;if(h){let St=0,yt=H*St;for(let Ot=0;Ot<K;Ot++){let Ct=It[Ot];Re(Ct[2]+yt,Ct[1]+yt,Ct[0]+yt)}St=u+g*2,yt=H*St;for(let Ot=0;Ot<K;Ot++){let Ct=It[Ot];Re(Ct[0]+yt,Ct[1]+yt,Ct[2]+yt)}}else{for(let St=0;St<K;St++){let yt=It[St];Re(yt[2],yt[1],yt[0])}for(let St=0;St<K;St++){let yt=It[St];Re(yt[0]+H*u,yt[1]+H*u,yt[2]+H*u)}}i.addGroup(lt,s.length/3-lt,0)}function Pt(){let lt=s.length/3,St=0;gt(O,St),St+=O.length;for(let yt=0,Ot=P.length;yt<Ot;yt++){let Ct=P[yt];gt(Ct,St),St+=Ct.length}i.addGroup(lt,s.length/3-lt,1)}function gt(lt,St){let yt=lt.length;for(;--yt>=0;){let Ot=yt,Ct=yt-1;Ct<0&&(Ct=lt.length-1);for(let oe=0,Yt=u+g*2;oe<Yt;oe++){let ve=H*oe,be=H*(oe+1),Pe=St+Ot+ve,G=St+Ct+ve,un=St+Ct+be,ge=St+Ot+be;qt(Pe,G,un,ge)}}}function Bt(lt,St,yt){l.push(lt),l.push(St),l.push(yt)}function Re(lt,St,yt){me(lt),me(St),me(yt);let Ot=s.length/3,Ct=y.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);ye(Ct[0]),ye(Ct[1]),ye(Ct[2])}function qt(lt,St,yt,Ot){me(lt),me(St),me(Ot),me(St),me(yt),me(Ot);let Ct=s.length/3,oe=y.generateSideWallUV(i,s,Ct-6,Ct-3,Ct-2,Ct-1);ye(oe[0]),ye(oe[1]),ye(oe[3]),ye(oe[1]),ye(oe[2]),ye(oe[3])}function me(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function ye(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return v_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yu[s.type]().fromJSON(s)),new n(i,t.options)}},y_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-f),new ht(h,1-m),new ht(v,1-x)]:[new ht(o,1-l),new ht(u,1-f),new ht(d,1-m),new ht(g,1-x)]}};function v_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zs=class n extends Po{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ai=class n extends $e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],m=[],v=[],g=[];for(let x=0;x<u;x++){let y=x*h-a;for(let M=0;M<c;M++){let S=M*f-r;m.push(S,-y,0),v.push(0,0,1),g.push(M/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let M=y+c*x,S=y+c*(x+1),E=y+1+c*(x+1),_=y+1+c*x;d.push(M,S,_),d.push(S,E,_)}this.setIndex(d),this.setAttribute("position",new Me(m,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Go=class n extends $e{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=t,h=(e-t)/s,d=new B,m=new ht;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let x=r+g/i*a;d.x=f*Math.cos(x),d.y=f*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}f+=h}for(let v=0;v<s;v++){let g=v*(i+1);for(let x=0;x<i;x++){let y=x+g,M=y,S=y+i+1,E=y+i+2,_=y+1;o.push(M,S,_),o.push(S,E,_)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vo=class n extends $e{constructor(t=new Os([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(r,3)),this.setAttribute("uv",new Me(a,2));function c(u){let f=s.length/3,h=u.extractPoints(e),d=h.shape,m=h.holes;ki.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,x=m.length;g<x;g++){let y=m[g];ki.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=ki.triangulateShape(d,m);for(let g=0,x=m.length;g<x;g++){let y=m[g];d=d.concat(y)}for(let g=0,x=d.length;g<x;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,x=v.length;g<x;g++){let y=v[g],M=y[0]+f,S=y[1]+f,E=y[2]+f;i.push(M,S,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return M_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function M_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Wp(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Wp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function On(n){let t={};for(let e=0;e<n.length;e++){let i=gr(n[e]);for(let s in i)t[s]=i[s]}return t}function Wp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function S_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Lf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var z0={clone:gr,merge:On},b_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b_,this.fragmentShader=w_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=S_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new _t().setHex(s.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new de().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ic=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_s=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rn=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pc=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lc=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function jr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vu,endingEnd:Vu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wu:r=t,o=2*e-i;break;case Xu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wu:a=t,l=2*i-e;break;case Xu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,g=v*m,x=-h*g+2*h*v-h*m,y=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,M=(-1-d)*g+(1.5+d)*v+.5*m,S=d*g-d*v;for(let E=0;E!==o;++E)r[E]=x*a[u+E]+y*a[c+E]+M*a[l+E]+S*a[f+E];return r}},Nc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Uc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fc=class extends Bs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let h=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],x=d*h+m*2,y=f[x],M=f[x+1],S=t*h+m*2,E=u[S],_=u[S+1],p=T_(i,e,y,E,s);r[m]=B0(p,v,M,_,g)}return r}};function B0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function E_(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function T_(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=B0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=E_(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),sc(t.settings)&&(i.settings={inTangents:jr(t.settings.inTangents,Array),outTangents:jr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case xc:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break;case Gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;sc(this.settings)&&(Xp(this.settings.inTangents,t),Xp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;sc(this.settings)&&(qp(this.settings.inTangents,t),qp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&px(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let m=0;m!==i;++m){let v=e[f+m];if(v!==e[h+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function qp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=xc;var ks=class extends ai{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=po;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="color";var zc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};zc.prototype.ValueTypeName="number";var Bc=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wo=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}};Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends ai{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=po;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};kc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},k0=new Hc,Gc=class{constructor(t){this.manager=t!==void 0?t:k0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xo=class extends hr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hu=new de,Yp=new B,Zp=new B,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yp),Zp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Hu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ra||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rc=new B,ac=new _n,zi=new B,qo=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rc,ac,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(rc,ac,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new B,$p=new ht,Jp=new ht,Xn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,$p,Jp),e.subVectors(Jp,$p)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ku=class extends _a{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=or*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ya=class extends hr{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ku}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Qu=class extends _a{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}},Ri=class extends hr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Gs=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ju=class extends _a{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yo=class extends hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new ju}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ta=-90,ea=1,va=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(ta,ea,t,e);s.layers=this.layers,this.add(s);let r=new Xn(ta,ea,t,e);r.layers=this.layers,this.add(r);let a=new Xn(ta,ea,t,e);a.layers=this.layers,this.add(a);let o=new Xn(ta,ea,t,e);o.layers=this.layers,this.add(o);let l=new Xn(ta,ea,t,e);l.layers=this.layers,this.add(l);let c=new Xn(ta,ea,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Vc=class extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Df="\\[\\]\\.:\\/",A_=new RegExp("["+Df+"]","g"),Nf="[^"+Df+"]",R_="[^"+Df.replace("\\.","")+"]",C_=/((?:WC+[\/:])*)/.source.replace("WC",Nf),I_=/(WCOD+)?/.source.replace("WCOD",R_),P_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),L_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),D_=new RegExp("^"+C_+I_+P_+L_+"$"),N_=["material","materials","bones","map"],tf=class{constructor(t,e,i){let s=i||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A_,"")}static parseTrackName(t){let e=D_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);N_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=tf;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hw=new Float32Array(1);var ef=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Uf(n,t,e,i){let s=U_(i);switch(e){case vf:return n*t;case Qc:return n*t/s.components*s.byteLength;case jc:return n*t/s.components*s.byteLength;case Ws:return n*t*2/s.components*s.byteLength;case th:return n*t*2/s.components*s.byteLength;case Mf:return n*t*3/s.components*s.byteLength;case Ii:return n*t*4/s.components*s.byteLength;case eh:return n*t*4/s.components*s.byteLength;case $o:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ko:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:case rh:return Math.max(n,16)*Math.max(t,8)/4;case nh:case sh:return Math.max(n,8)*Math.max(t,8)/2;case ah:case oh:case ch:case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case lh:case jo:case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Th:case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ch:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*8;case tl:case Ph:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U_(n){switch(n){case Qn:case gf:return{byteLength:1,components:1};case wa:case xf:case oi:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case Ci:case $c:case _i:return{byteLength:4,components:1};case _f:case yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function k_(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){let m=f[h],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){let v=f[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var H_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G_=`#ifdef USE_ALPHAHASH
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
#endif`,V_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y_=`#ifdef USE_AOMAP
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
#endif`,Z_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$_=`#ifdef USE_BATCHING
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
#endif`,J_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ty=`#ifdef USE_IRIDESCENCE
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
#endif`,ey=`#ifdef USE_BUMPMAP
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hy=`#define PI 3.141592653589793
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
} // validated`,uy=`vec3 transformedNormal = objectNormal;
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
#endif`,fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,py=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,my=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gy="gl_FragColor = linearToOutputTexel( gl_FragColor );",xy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_y=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sy=`#ifdef USE_ENVMAP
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
#endif`,by=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ey=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ty=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ay=`#ifdef USE_GRADIENTMAP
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
}`,Ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Py=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oy=`PhysicalMaterial material;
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
#endif`,zy=`uniform sampler2D dfgLUT;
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
}`,By=`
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jy=`#if defined( USE_POINTS_UV )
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
#endif`,Ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t1=`#if defined( USE_MORPHCOLORS )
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
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`#ifdef USE_MORPHTARGETS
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
#endif`,i1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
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
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,I1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H1=`uniform sampler2D t2D;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform float backgroundBlurriness;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`#include <common>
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
}`,Y1=`#if DEPTH_PACKING == 3200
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
}`,Z1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,av=`#define NORMAL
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
}`,ov=`#define NORMAL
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
}`,lv=`#define PHONG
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
}`,cv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,uv=`#define STANDARD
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
}`,fv=`#define TOON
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
}`,dv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:H_,alphahash_pars_fragment:G_,alphamap_fragment:V_,alphamap_pars_fragment:W_,alphatest_fragment:X_,alphatest_pars_fragment:q_,aomap_fragment:Y_,aomap_pars_fragment:Z_,batching_pars_vertex:$_,batching_vertex:J_,begin_vertex:K_,beginnormal_vertex:Q_,bsdfs:j_,iridescence_fragment:ty,bumpmap_pars_fragment:ey,clipping_planes_fragment:ny,clipping_planes_pars_fragment:iy,clipping_planes_pars_vertex:sy,clipping_planes_vertex:ry,color_fragment:ay,color_pars_fragment:oy,color_pars_vertex:ly,color_vertex:cy,common:hy,defaultnormal_vertex:uy,displacementmap_pars_vertex:fy,displacementmap_vertex:dy,emissivemap_fragment:py,emissivemap_pars_fragment:my,colorspace_fragment:gy,colorspace_pars_fragment:xy,envmap_fragment:_y,envmap_common_pars_fragment:yy,envmap_pars_fragment:vy,envmap_pars_vertex:My,envmap_physical_pars_fragment:Ly,envmap_vertex:Sy,fog_vertex:by,fog_pars_vertex:wy,fog_fragment:Ey,fog_pars_fragment:Ty,gradientmap_pars_fragment:Ay,lightmap_pars_fragment:Ry,lights_lambert_fragment:Cy,lights_lambert_pars_fragment:Iy,lights_pars_begin:Py,lights_toon_fragment:Dy,lights_toon_pars_fragment:Ny,lights_phong_fragment:Uy,lights_phong_pars_fragment:Fy,lights_physical_fragment:Oy,lights_physical_pars_fragment:zy,lights_fragment_begin:By,lights_fragment_maps:ky,lights_fragment_end:Hy,lightprobes_pars_fragment:Gy,logdepthbuf_fragment:Vy,logdepthbuf_pars_fragment:Wy,logdepthbuf_pars_vertex:Xy,logdepthbuf_vertex:qy,map_fragment:Yy,map_pars_fragment:Zy,map_particle_fragment:$y,map_particle_pars_fragment:Jy,metalnessmap_fragment:Ky,metalnessmap_pars_fragment:Qy,morphinstance_vertex:jy,morphcolor_vertex:t1,morphnormal_vertex:e1,morphtarget_pars_vertex:n1,morphtarget_vertex:i1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:a1,normal_pars_vertex:o1,normal_vertex:l1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:f1,iridescence_pars_fragment:d1,opaque_fragment:p1,packing:m1,premultiplied_alpha_fragment:g1,project_vertex:x1,dithering_fragment:_1,dithering_pars_fragment:y1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:S1,shadowmap_pars_vertex:b1,shadowmap_vertex:w1,shadowmask_pars_fragment:E1,skinbase_vertex:T1,skinning_pars_vertex:A1,skinning_vertex:R1,skinnormal_vertex:C1,specularmap_fragment:I1,specularmap_pars_fragment:P1,tonemapping_fragment:L1,tonemapping_pars_fragment:D1,transmission_fragment:N1,transmission_pars_fragment:U1,uv_pars_fragment:F1,uv_pars_vertex:O1,uv_vertex:z1,worldpos_vertex:B1,background_vert:k1,background_frag:H1,backgroundCube_vert:G1,backgroundCube_frag:V1,cube_vert:W1,cube_frag:X1,depth_vert:q1,depth_frag:Y1,distance_vert:Z1,distance_frag:$1,equirect_vert:J1,equirect_frag:K1,linedashed_vert:Q1,linedashed_frag:j1,meshbasic_vert:tv,meshbasic_frag:ev,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:av,meshnormal_frag:ov,meshphong_vert:lv,meshphong_frag:cv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:fv,meshtoon_frag:dv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:xv,sprite_vert:_v,sprite_frag:yv},Nt={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},qi={basic:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:On([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:On([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new _t(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:On([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:On([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:On([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:On([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:On([Nt.common,Nt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:On([Nt.lights,Nt.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};qi.physical={uniforms:On([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Nh={r:0,b:0,g:0},vv=new de,cm=new re;cm.set(-1,0,0,0,1,0,0,0,1);function Mv(n,t,e,i,s,r){let a=new _t(0),o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let S=y.backgroundBlurriness>0;M=t.get(M,S)}return M}function m(y){let M=!1,S=d(y);S===null?g(a,o):S&&S.isColor&&(g(S,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,M){let S=d(M);S&&S.isCubeTexture?(c===void 0&&(c=new Ft(new ze(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:gr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,_,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cm),c.material.toneMapped=Te.getTransfer(S.colorSpace)!==Ne,(u!==S||f!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ft(new Ai(2,2),new xi({name:"BackgroundMaterial",uniforms:gr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Te.getTransfer(S.colorSpace)!==Ne,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(Nh,Lf(n)),e.buffers.color.setClear(Nh.r,Nh.g,Nh.b,M,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:m,addToRenderList:v,dispose:x}}function Sv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(P,U,D,R,O){let z=!1,H=f(P,R,D,U);r!==H&&(r=H,c(r.object)),z=d(P,R,D,O),z&&m(P,R,D,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(P,U,D,R),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function f(P,U,D,R){let O=R.wireframe===!0,z=i[U.id];z===void 0&&(z={},i[U.id]=z);let H=P.isInstancedMesh===!0?P.id:0,W=z[H];W===void 0&&(W={},z[H]=W);let V=W[D.id];V===void 0&&(V={},W[D.id]=V);let X=V[O];return X===void 0&&(X=h(l()),V[O]=X),X}function h(P){let U=[],D=[],R=[];for(let O=0;O<e;O++)U[O]=0,D[O]=0,R[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:R,object:P,attributes:{},index:null}}function d(P,U,D,R){let O=r.attributes,z=U.attributes,H=0,W=D.getAttributes();for(let V in W)if(W[V].location>=0){let Y=O[V],ft=z[V];if(ft===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(ft=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(ft=P.instanceColor)),Y===void 0||Y.attribute!==ft||ft&&Y.data!==ft.data)return!0;H++}return r.attributesNum!==H||r.index!==R}function m(P,U,D,R){let O={},z=U.attributes,H=0,W=D.getAttributes();for(let V in W)if(W[V].location>=0){let Y=z[V];Y===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let ft={};ft.attribute=Y,Y&&Y.data&&(ft.data=Y.data),O[V]=ft,H++}r.attributes=O,r.attributesNum=H,r.index=R}function v(){let P=r.newAttributes;for(let U=0,D=P.length;U<D;U++)P[U]=0}function g(P){x(P,0)}function x(P,U){let D=r.newAttributes,R=r.enabledAttributes,O=r.attributeDivisors;D[P]=1,R[P]===0&&(n.enableVertexAttribArray(P),R[P]=1),O[P]!==U&&(n.vertexAttribDivisor(P,U),O[P]=U)}function y(){let P=r.newAttributes,U=r.enabledAttributes;for(let D=0,R=U.length;D<R;D++)U[D]!==P[D]&&(n.disableVertexAttribArray(D),U[D]=0)}function M(P,U,D,R,O,z,H){H===!0?n.vertexAttribIPointer(P,U,D,O,z):n.vertexAttribPointer(P,U,D,R,O,z)}function S(P,U,D,R){v();let O=R.attributes,z=D.getAttributes(),H=U.defaultAttributeValues;for(let W in z){let V=z[W];if(V.location>=0){let X=O[W];if(X===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){let Y=X.normalized,ft=X.itemSize,It=t.get(X);if(It===void 0)continue;let K=It.buffer,pt=It.type,xt=It.bytesPerElement,Pt=pt===n.INT||pt===n.UNSIGNED_INT||X.gpuType===$c;if(X.isInterleavedBufferAttribute){let gt=X.data,Bt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Re=X.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let qt=0;qt<V.locationSize;qt++)x(V.location+qt,gt.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let qt=0;qt<V.locationSize;qt++)g(V.location+qt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let qt=0;qt<V.locationSize;qt++)M(V.location+qt,ft/V.locationSize,pt,Y,Bt*xt,(Re+ft/V.locationSize*qt)*xt,Pt)}else{if(X.isInstancedBufferAttribute){for(let gt=0;gt<V.locationSize;gt++)x(V.location+gt,X.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let gt=0;gt<V.locationSize;gt++)g(V.location+gt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let gt=0;gt<V.locationSize;gt++)M(V.location+gt,ft/V.locationSize,pt,Y,ft*xt,ft/V.locationSize*gt*xt,Pt)}}else if(H!==void 0){let Y=H[W];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(V.location,Y);break;case 3:n.vertexAttrib3fv(V.location,Y);break;case 4:n.vertexAttrib4fv(V.location,Y);break;default:n.vertexAttrib1fv(V.location,Y)}}}}y()}function E(){L();for(let P in i){let U=i[P];for(let D in U){let R=U[D];for(let O in R){let z=R[O];for(let H in z)u(z[H].object),delete z[H];delete R[O]}}delete i[P]}}function _(P){if(i[P.id]===void 0)return;let U=i[P.id];for(let D in U){let R=U[D];for(let O in R){let z=R[O];for(let H in z)u(z[H].object),delete z[H];delete R[O]}}delete i[P.id]}function p(P){for(let U in i){let D=i[U];for(let R in D){let O=D[R];if(O[P.id]===void 0)continue;let z=O[P.id];for(let H in z)u(z[H].object),delete z[H];delete O[P.id]}}}function b(P){for(let U in i){let D=i[U],R=P.isInstancedMesh===!0?P.id:0,O=D[R];if(O!==void 0){for(let z in O){let H=O[z];for(let W in H)u(H[W].object),delete H[W];delete O[z]}delete D[R],Object.keys(D).length===0&&delete i[U]}}}function L(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function bv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Ii&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Qn&&p!==_i&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(jt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:E,samples:_}}function Ev(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ti,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,M=y*4,S=x.clippingState||null;l.value=S,S=u(m,h,M,d);for(let E=0;E!==M;++E)S[E]=e[E];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,d,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let x=d+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let M=0,S=d;M!==v;++M,S+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var sl=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:fr});r.uniforms.tEquirect.value=e;let a=new Ft(s,r),o=e.minFilter;return e.minFilter===ys&&(e.minFilter=In),new va(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},H0=256,Tv=3,Av=20,hm=256,um=16,Rv=3,Cv=new B,Iv=new _t,Ta=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new va(1,10,null),this._boxMesh=new Ft(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Cv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Iv));let g=new va(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(H0,Rf(t))}_fromTexture(t,e){t.mapping===pr||t.mapping===ba?this._setSize(t.image.length===0?H0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=G0(t,!1,!1),i=Math.log2(t)-Tv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=G0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===pr||t.mapping===ba?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pv(),this._integrationMaterial=Lv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/um);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Rv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function G0(n,t,e){return new sl(n,{minFilter:ys,generateMipmaps:t,type:oi,colorSpace:mo,depthBuffer:e})}function rl(n,t,e){return new xi({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Ln,blending:fr,depthTest:!1,depthWrite:!1})}function Pv(){return rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hm}u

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
	`)}function Lv(){return rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:um}},`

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
	`)}function Dv(){return rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Av}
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
	`)}function V0(){return rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function W0(){return rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===qc||d===Yc)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let v=new sl(m.height);return v.fromEquirectangularTexture(n,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===qc||d===Yc,v=d===pr||d===ba;if(m||v){let g=e.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new Ta(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return m&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Ta(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===qc?h.mapping=pr:d===Yc&&(h.mapping=ba),h}function l(h){let d=0,m=6;for(let v=0;v<m;v++)h[v]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Uv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&lo("WebGLRenderer: "+i+" extension not supported."),s}}}function Fv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(m){let v=m.attributes;for(let g in v)t.update(v[g],n.ARRAY_BUFFER)}function f(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let y=v!==null?v.array.length:g.array.length/3-1,M=g.count>=65535?bo:So,S=new M(Math.ceil(y/3)*6,1),E=S.array;if(v!==null){let p=v.array;x=v.version;for(let b=0,L=0;b<y;b+=3){let I=p[b+0],P=p[b+1],U=p[b+2];E[L++]=I,E[L++]=P,E[L++]=P,E[L++]=U,E[L++]=U,E[L++]=I}}else{x=g.version;for(let p=0,b=0;p<y;p+=3){let L=p+0,I=p+1,P=p+2;E[b++]=L,E[b++]=I,E[b++]=I,E[b++]=P,E[b++]=P,E[b++]=L}}S.version=x;let _=r.get(m);_&&t.remove(_),r.set(m,S)}function h(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Ov(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),e.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),e.update(h,i,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function zv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Bv(n,t,e){let i=new WeakMap,s=new Ze;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let L=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let S=o.attributes.position.count*M,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*E*4*f),p=new yo(_,S,E,f);p.type=_i,p.needsUpdate=!0;let b=M*4;for(let I=0;I<f;I++){let P=g[I],U=x[I],D=y[I],R=S*E*4*I;for(let O=0;O<P.count;O++){let z=O*b;d===!0&&(s.fromBufferAttribute(P,O),_[R+z+0]=s.x,_[R+z+1]=s.y,_[R+z+2]=s.z,_[R+z+3]=0),m===!0&&(s.fromBufferAttribute(U,O),_[R+z+4]=s.x,_[R+z+5]=s.y,_[R+z+6]=s.z,_[R+z+7]=0),v===!0&&(s.fromBufferAttribute(D,O),_[R+z+8]=s.x,_[R+z+9]=s.y,_[R+z+10]=s.z,_[R+z+11]=D.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new ht(S,E)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function kv(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Hv={[lf]:"LINEAR_TONE_MAPPING",[cf]:"REINHARD_TONE_MAPPING",[hf]:"CINEON_TONE_MAPPING",[uf]:"ACES_FILMIC_TONE_MAPPING",[df]:"AGX_TONE_MAPPING",[pf]:"NEUTRAL_TONE_MAPPING",[ff]:"CUSTOM_TONE_MAPPING"};function Gv(n,t,e,i,s,r){let a=new Yn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new $e;u.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Me([0,2,0,0,2,0],2));let f=new Ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ft(u,f),d=new Gs(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,y=null,M=[],S=!1;this.setSize=function(E,_){a.setSize(E,_),o!==null&&o.setSize(E,_),l!==null&&l.setSize(E,_);for(let p=0;p<M.length;p++){let b=M[p];b.setSize&&b.setSize(E,_)}},this.setEffects=function(E){M=E,S=M.length>0&&M[0].isRenderPass===!0;let _=a.width,p=a.height;M.length>0&&o===null&&(o=new Yn(_,p,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(_,p,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new xs(_,p),r===!0&&(c.format=vs,c.type=mr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<M.length;L++){let I=M[L];I.setSize&&I.setSize(_,p),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(E,_){if(g||E.toneMapping===Wi&&M.length===0)return!1;if(y=_,_!==null){let p=_.width,b=_.height;(a.width!==p||a.height!==b)&&this.setSize(p,b)}return S===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=Wi,!0},this.hasRenderPass=function(){return S},this.end=function(E,_){E.toneMapping=x,g=!0;let p=a,b=o;for(let L=0;L<M.length;L++){let I=M[L];I.enabled!==!1&&(I.render(E,b,p,_),I.needsSwap!==!1&&(p=b,b=b===o?l:o))}if(m!==E.outputColorSpace||v!==E.toneMapping){m=E.outputColorSpace,v=E.toneMapping,f.defines={},Te.getTransfer(m)===Ne&&(f.defines.SRGB_TRANSFER="");let L=Hv[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,E.setRenderTarget(y),E.render(h,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var fm=new qn,dm=new xs(1,1),pm=new Co(1),mm=new yo,gm=new vc,xm=new Ro,X0=[],q0=[],Y0=new Float32Array(16),Z0=new Float32Array(9),$0=new Float32Array(4);function Aa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=X0[s];if(r===void 0&&(r=new Float32Array(s),X0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oh(n,t){let e=q0[t];e===void 0&&(e=new Int32Array(t),q0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Vv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),Mn(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),Mn(e,t)}}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),Mn(e,t)}}function Yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;$0.set(i),n.uniformMatrix2fv(this.addr,!1,$0),Mn(e,i)}}function Zv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;Z0.set(i),n.uniformMatrix3fv(this.addr,!1,Z0),Mn(e,i)}}function $v(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;Y0.set(i),n.uniformMatrix4fv(this.addr,!1,Y0),Mn(e,i)}}function Jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),Mn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),Mn(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),Mn(e,t)}}function tM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function eM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),Mn(e,t)}}function nM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),Mn(e,t)}}function iM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),Mn(e,t)}}function zh(n){return n.version===0&&(n.compareFunction=wf,n.needsUpdate=!0),n}function sM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=zh(dm):r=fm,e.setTexture2D(t||r,s)}function rM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gm,s)}function aM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=zh(pm):r=xm,e.setTextureCube(t||r,s)}function oM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||mm,s)}function lM(n){switch(n){case 5126:return Vv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return $v;case 5124:case 35670:return Jv;case 35667:case 35671:return Kv;case 35668:case 35672:return Qv;case 35669:case 35673:return jv;case 5125:return tM;case 36294:return eM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return oM}}function cM(n,t){n.uniform1fv(this.addr,t)}function hM(n,t){let e=Aa(t,this.size,2);n.uniform2fv(this.addr,e)}function uM(n,t){let e=Aa(t,this.size,3);n.uniform3fv(this.addr,e)}function fM(n,t){let e=Aa(t,this.size,4);n.uniform4fv(this.addr,e)}function dM(n,t){let e=Aa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function pM(n,t){let e=Aa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function mM(n,t){let e=Aa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gM(n,t){n.uniform1iv(this.addr,t)}function xM(n,t){n.uniform2iv(this.addr,t)}function _M(n,t){n.uniform3iv(this.addr,t)}function yM(n,t){n.uniform4iv(this.addr,t)}function vM(n,t){n.uniform1uiv(this.addr,t)}function MM(n,t){n.uniform2uiv(this.addr,t)}function SM(n,t){n.uniform3uiv(this.addr,t)}function bM(n,t){n.uniform4uiv(this.addr,t)}function wM(n,t,e){let i=this.cache,s=t.length,r=Oh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=zh(dm):a=fm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function EM(n,t,e){let i=this.cache,s=t.length,r=Oh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gm,r[a])}function TM(n,t,e){let i=this.cache,s=t.length,r=Oh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=zh(pm):a=xm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function AM(n,t,e){let i=this.cache,s=t.length,r=Oh(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mm,r[a])}function RM(n){switch(n){case 5126:return cM;case 35664:return hM;case 35665:return uM;case 35666:return fM;case 35674:return dM;case 35675:return pM;case 35676:return mM;case 5124:case 35670:return gM;case 35667:case 35671:return xM;case 35668:case 35672:return _M;case 35669:case 35673:return yM;case 5125:return vM;case 36294:return MM;case 36295:return SM;case 36296:return bM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return AM}}var zf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=lM(e.type)}},Bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=RM(e.type)}},kf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ff=/(\w+)(\])?(\[|\.)?/g;function J0(n,t){n.seq.push(t),n.map[t.id]=t}function CM(n,t,e){let i=n.name,s=i.length;for(Ff.lastIndex=0;;){let r=Ff.exec(i),a=Ff.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){J0(e,c===void 0?new zf(o,n,t):new Bf(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new kf(o),J0(e,f)),e=f}}}var Ea=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);CM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function K0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var IM=37297,PM=0;function LM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Q0=new re;function DM(n){Te._getMatrix(Q0,Te.workingColorSpace,n);let t=`mat3( ${Q0.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case go:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function j0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+LM(n.getShaderSource(t),o)}else return r}function NM(n,t){let e=DM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var UM={[lf]:"Linear",[cf]:"Reinhard",[hf]:"Cineon",[uf]:"ACESFilmic",[df]:"AgX",[pf]:"Neutral",[ff]:"Custom"};function FM(n,t){let e=UM[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uh=new B;function OM(){Te.getLuminanceCoefficients(Uh);let n=Uh.x.toFixed(4),t=Uh.y.toFixed(4),e=Uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function BM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function il(n){return n!==""}function tm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function em(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var HM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hf(n){return n.replace(HM,GM)}function GM(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hf(e)}var VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nm(n){return n.replace(VM,WM)}function WM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function im(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var XM={[ur]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function qM(n){return XM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var YM={[ba]:"ENVMAP_MODE_REFRACTION"};function ZM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":YM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $M={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[x0]:"ENVMAP_BLENDING_MIX",[_0]:"ENVMAP_BLENDING_ADD"};function JM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$M[n.combine]||"ENVMAP_BLENDING_NONE"}function KM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=qM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ZM(e),f=JM(e),h=zM(e),d=BM(r),m=s.createProgram(),v,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(il).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(il).join(`
`),g.length>0&&(g+=`
`)):(v=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),g=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?pe.tonemapping_pars_fragment:"",e.toneMapping!==Wi?FM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,NM("linearToOutputTexel",e.outputColorSpace),OM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(il).join(`
`)),a=Hf(a),a=tm(a,e),a=em(a,e),o=Hf(o),o=tm(o,e),o=em(o,e),a=nm(a),o=nm(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+v+a,M=x+g+o,S=K0(s,s.VERTEX_SHADER,y),E=K0(s,s.FRAGMENT_SHADER,M);s.attachShader(m,S),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(I){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(E)||"",R=P.trim(),O=U.trim(),z=D.trim(),H=!0,W=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,E);else{let V=j0(s,S,"vertex"),X=j0(s,E,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+V+`
`+X)}else R!==""?jt("WebGLProgram: Program Info Log:",R):(O===""||z==="")&&(W=!1);W&&(I.diagnostics={runnable:H,programLog:R,vertexShader:{log:O,prefix:v},fragmentShader:{log:z,prefix:g}})}s.deleteShader(S),s.deleteShader(E),p=new Ea(s,m),b=kM(s,m)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,IM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=PM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}var QM=0,Gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vf(t),e.set(t,i)),i}},Vf=class{constructor(t){this.id=QM++,this.code=t,this.usedTimes=0}};function jM(n){return n===Ws||n===jo||n===tl}function tS(n,t,e,i,s,r){let a=new vo,o=new Gf,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,L,I,P,U){let D=I.fog,R=P.geometry,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?I.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=t.get(p.envMap||O,z),W=h[p.type],V=i.precision;p.precision!==null&&(V=i.getMaxPrecision(p.precision),V!==p.precision&&jt("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let X=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Y=X!==void 0?X.length:0,ft=0;R.morphAttributes.position!==void 0&&(ft=1),R.morphAttributes.normal!==void 0&&(ft=2),R.morphAttributes.color!==void 0&&(ft=3);let It,K,pt,xt;if(W){let Dt=qi[W];It=Dt.vertexShader,K=Dt.fragmentShader}else{It=p.vertexShader,K=p.fragmentShader;let Dt=o.getVertexShaderStage(p),Oe=o.getFragmentShaderStage(p);o.update(p,Dt,Oe),pt=Dt.id,xt=Oe.id}let Pt=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Bt=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,qt=!!p.map,me=!!p.matcap,ye=!!H,lt=ye&&H.isPMREMTexture===!0,St=!!p.aoMap,yt=!!p.lightMap,Ot=!!p.bumpMap&&p.wireframe===!1,Ct=!!p.normalMap,oe=!!p.displacementMap,Yt=!!p.emissiveMap,ve=!!p.metalnessMap,be=!!p.roughnessMap,Pe=p.anisotropy>0,G=p.clearcoat>0,un=p.diffuseRoughness>0,ge=p.dispersion>0,He=p.retroreflectivity>0,Tt=p.iridescence>0,nn=p.sheen>0,Qt=p.transmission>0,se=Pe&&!!p.anisotropyMap,N=G&&!!p.clearcoatMap,w=G&&!!p.clearcoatNormalMap,Z=G&&!!p.clearcoatRoughnessMap,ut=un&&!!p.diffuseRoughnessMap,at=Tt&&!!p.iridescenceMap,vt=Tt&&!!p.iridescenceThicknessMap,At=nn&&!!p.sheenColorMap,nt=nn&&!!p.sheenRoughnessMap,it=!!p.specularMap,bt=!!p.specularColorMap,F=!!p.specularIntensityMap,st=Qt&&!!p.transmissionMap,Q=Qt&&!!p.thicknessMap,wt=!!p.gradientMap,mt=!!p.alphaMap,Mt=p.alphaTest>0,Zt=!!p.alphaHash,fe=!!p.extensions,dt=Wi;p.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(dt=n.toneMapping);let Kt=lt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ce={shaderID:W,shaderType:p.type,shaderName:p.name,vertexShader:It,fragmentShader:K,defines:p.defines,customVertexShaderID:pt,customFragmentShaderID:xt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&P.instanceColor!==null,instancingMorph:Bt&&P.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:qt,matcap:me,envMap:ye,envMapMode:ye&&H.mapping,envMapPMREM:lt,envMapMaxLod:lt?Kt.length-1:null,envMapSize:lt?Kt[0].width:null,aoMap:St,lightMap:yt,bumpMap:Ot,normalMap:Ct,displacementMap:oe,emissiveMap:Yt,normalMapObjectSpace:Ct&&p.normalMapType===M0,normalMapTangentSpace:Ct&&p.normalMapType===el,packedNormalMap:Ct&&p.normalMapType===el&&jM(p.normalMap.format),metalnessMap:ve,roughnessMap:be,anisotropy:Pe,anisotropyMap:se,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:un,diffuseRoughnessMap:ut,dispersion:ge,retroreflection:He,iridescence:Tt,iridescenceMap:at,iridescenceThicknessMap:vt,sheen:nn,sheenColorMap:At,sheenRoughnessMap:nt,specularMap:it,specularColorMap:bt,specularIntensityMap:F,transmission:Qt,transmissionMap:st,thicknessMap:Q,gradientMap:wt,opaque:p.transparent===!1&&p.blending===Sa&&p.alphaToCoverage===!1,alphaMap:mt,alphaTest:Mt,alphaHash:Zt,combine:p.combine,mapUv:qt&&d(p.map.channel),aoMapUv:St&&d(p.aoMap.channel),lightMapUv:yt&&d(p.lightMap.channel),bumpMapUv:Ot&&d(p.bumpMap.channel),normalMapUv:Ct&&d(p.normalMap.channel),displacementMapUv:oe&&d(p.displacementMap.channel),emissiveMapUv:Yt&&d(p.emissiveMap.channel),metalnessMapUv:ve&&d(p.metalnessMap.channel),roughnessMapUv:be&&d(p.roughnessMap.channel),anisotropyMapUv:se&&d(p.anisotropyMap.channel),clearcoatMapUv:N&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(p.sheenRoughnessMap.channel),specularMapUv:it&&d(p.specularMap.channel),specularColorMapUv:bt&&d(p.specularColorMap.channel),specularIntensityMapUv:F&&d(p.specularIntensityMap.channel),transmissionMapUv:st&&d(p.transmissionMap.channel),thicknessMapUv:Q&&d(p.thicknessMap.channel),alphaMapUv:mt&&d(p.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ct||Pe),vertexNormals:!!R.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(qt||mt),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||R.attributes.normal===void 0&&Ct===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ft,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:qt&&p.map.isVideoTexture===!0&&Te.getTransfer(p.map.colorSpace)===Ne,decodeVideoTextureEmissive:Yt&&p.emissiveMap.isVideoTexture===!0&&Te.getTransfer(p.emissiveMap.colorSpace)===Ne,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===gn,flipSided:p.side===Ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:fe&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&p.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function v(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)b.push(L),b.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(g(b,p),x(b,p),b.push(n.outputColorSpace)),b.push(p.customProgramCacheKey),b.join()}function g(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbes),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function x(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let b=h[p.type],L;if(b){let I=qi[b];L=z0.clone(I.uniforms)}else L=p.uniforms;return L}function M(p,b){let L=u.get(b);return L!==void 0?++L.usedTimes:(L=new KM(n,b,p,s),c.push(L),u.set(b,L)),L}function S(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:_}}function eS(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function nS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function sm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,v,g,x){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:x},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=m,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=g,y.group=x),t++,y}function l(h,d,m,v,g,x,y){y.reversedDepth===!0&&(g=-g);let M=o(h,d,m,v,g,x);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(h,d,m,v,g,x){let y=o(h,d,m,v,g,x);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,d){e.length>1&&e.sort(h||nS),i.length>1&&i.sort(d||sm),s.length>1&&s.sort(d||sm)}function f(){for(let h=t,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function iS(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new rm,n.set(i,[a])):s>=r.length?(a=new rm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function sS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new _t};break;case"SpotLight":e={position:new B,direction:new B,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function rS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var aS=0;function oS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function lS(n){let t=new sS,e=rS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new de,a=new de;function o(c){let u=0,f=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,m=0,v=0,g=0,x=0,y=0,M=0,S=0,E=0,_=0,p=0,b=0,L=0,I=0;c.sort(oS);for(let U=0,D=c.length;U<D;U++){let R=c[U],O=R.color,z=R.intensity,H=R.distance,W=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ws?W=R.shadow.map.texture:W=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=O.r*z,f+=O.g*z,h+=O.b*z;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],z);I++}else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,Y=e.get(R);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=Y,i.sunShadowMap[m]=W;let ft=X.getViewportCount();for(let It=0;It<ft;It++)i.sunShadowMatrix[v+It]=X.getMatrix(It),i.sunShadowCascade[v+It]=X._cascadeData[It];v+=ft,m++}i.sun[d]=V,d++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,Y=e.get(R);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=R.shadow.matrix,E++}i.directional[g]=V,g++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(O).multiplyScalar(z),V.distance=H,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[y]=V;let X=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,X.updateMatrices(R),R.castShadow&&L++),i.spotLightMatrix[y]=X.matrix,R.castShadow){let Y=e.get(R);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=W,p++}y++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(O).multiplyScalar(z),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[M]=V,M++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let X=R.shadow,Y=e.get(R);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,i.pointShadow[x]=Y,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=R.shadow.matrix,_++}i.point[x]=V,x++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(z),V.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[S]=V,S++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let P=i.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==y||P.rectAreaLength!==M||P.hemiLength!==S||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==_||P.numSpotShadows!==p||P.numSpotMaps!==b||P.numLightProbes!==I)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=M,i.point.length=x,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=I,P.sunLength=d,P.directionalLength=g,P.pointLength=x,P.spotLength=y,P.rectAreaLength=M,P.hemiLength=S,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=_,P.numSpotShadows=p,P.numSpotMaps=b,P.numLightProbes=I,i.version=aS++)}function l(c,u){let f=0,h=0,d=0,m=0,v=0,g=0,x=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let S=c[y];if(S.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),f++}else if(S.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),h++}else if(S.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function am(n){let t=new lS(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cS(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new am(n),t.set(s,[o])):r>=a.length?(o=new am(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var hS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uS=`uniform sampler2D shadow_pass;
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
}`,fS=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],dS=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],om=new de,nl=new B,Of=new B;function pS(n,t,e){let i=new Us,s=new ht,r=new ht,a=new Ze,o=new Pc,l=new Lc,c={},u=e.maxTextureSize,f={[Vs]:Ln,[Ln]:Vs,[gn]:gn},h=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:hS,fragmentShader:uS}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new $e;m.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ft(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let x=this.type;this.render=function(_,p,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Wc&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let L=n.getRenderTarget(),I=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),U=n.state;U.setBlending(fr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=x!==this.type;D&&p.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(O=>O.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,O=_.length;R<O;R++){let z=_[R],H=z.shadow;if(H===void 0){jt("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let W=H.getFrameExtents();s.multiply(W),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,H.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ma){if(z.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Yn(s.x,s.y,{format:Ws,type:oi,minFilter:In,magFilter:In,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new xs(s.x,s.y,_i),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=gs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn}else z.isPointLight?(H.map=new sl(s.x),H.map.depthTexture=new Co(s.x,Ci)):(H.map=new Yn(s.x,s.y),H.map.depthTexture=new xs(s.x,s.y,Ci)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=gs,this.type===ur?(H.map.depthTexture.compareFunction=V?bf:Sf,H.map.depthTexture.minFilter=In,H.map.depthTexture.magFilter=In):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let X=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,b);let Y=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let ft=0;ft<X;ft++){let It=H.getCamera(ft);if(z.isPointLight){let K=H.camera,pt=H.matrix,xt=z.distance||K.far;xt!==K.far&&(K.far=xt,K.updateProjectionMatrix()),nl.setFromMatrixPosition(z.matrixWorld),K.position.copy(nl),Of.copy(K.position),Of.add(fS[ft]),K.up.copy(dS[ft]),K.lookAt(Of),K.updateMatrixWorld(),pt.makeTranslation(-nl.x,-nl.y,-nl.z),om.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(om,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ft),n.clear();else{ft===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(ft);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(a)}i=H.getFrustum(ft),S(p,b,It,z,Y,this.type)}H.isPointLightShadow!==!0&&this.type===Ma&&y(H,b),H.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(L,I,P)};function y(_,p){let b=t.update(v);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new Yn(s.x,s.y,{format:Ws,type:oi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(p,null,b,h,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(p,null,b,d,v,null)}function M(_,p,b,L){let I=null,P=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)I=P;else if(I=b.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=I.uuid,D=p.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let O=R[D];O===void 0&&(O=I.clone(),R[D]=O,p.addEventListener("dispose",E)),I=O}if(I.visible=p.visible,I.wireframe=p.wireframe,L===Ma?I.side=p.shadowSide!==null?p.shadowSide:p.side:I.side=p.shadowSide!==null?p.shadowSide:f[p.side],I.alphaMap=p.alphaMap,I.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,I.map=p.map,I.clipShadows=p.clipShadows,I.clippingPlanes=p.clippingPlanes,I.clipIntersection=p.clipIntersection,I.displacementMap=p.displacementMap,I.displacementScale=p.displacementScale,I.displacementBias=p.displacementBias,I.wireframeLinewidth=p.wireframeLinewidth,I.linewidth=p.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=n.properties.get(I);U.light=b}return I}function S(_,p,b,L,I,P){if(_.visible===!1)return;if(_.layers.test(I)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Ma)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let R=t.update(_),O=_.material;if(Array.isArray(O)){let z=R.groups;for(let H=0,W=z.length;H<W;H++){let V=z[H],X=O[V.materialIndex];if(X&&X.visible){let Y=M(_,X,L,P);_.onBeforeShadow(n,_,p,b,R,Y,V),n.renderBufferDirect(b,null,R,Y,_,V),_.onAfterShadow(n,_,p,b,R,Y,V)}}}else if(O.visible){let z=M(_,O,L,P);_.onBeforeShadow(n,_,p,b,R,z,null),n.renderBufferDirect(b,null,R,z,_,null),_.onAfterShadow(n,_,p,b,R,z,null)}}let D=_.children;for(let R=0,O=D.length;R<O;R++)S(D[R],p,b,L,I,P)}function E(_){_.target.removeEventListener("dispose",E);for(let b in c){let L=c[b],I=_.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function mS(n,t){function e(){let F=!1,st=new Ze,Q=null,wt=new Ze(0,0,0,0);return{setMask:function(mt){Q!==mt&&!F&&(n.colorMask(mt,mt,mt,mt),Q=mt)},setLocked:function(mt){F=mt},setClear:function(mt,Mt,Zt,fe,dt){dt===!0&&(mt*=fe,Mt*=fe,Zt*=fe),st.set(mt,Mt,Zt,fe),wt.equals(st)===!1&&(n.clearColor(mt,Mt,Zt,fe),wt.copy(st))},reset:function(){F=!1,Q=null,wt.set(-1,0,0,0)}}}function i(){let F=!1,st=!1,Q=null,wt=null,mt=null;return{setReversed:function(Mt){if(st!==Mt){let Zt=t.get("EXT_clip_control");Mt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),st=Mt;let fe=mt;mt=null,this.setClear(fe)}},getReversed:function(){return st},setTest:function(Mt){Mt?gt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(Mt){Q!==Mt&&!F&&(n.depthMask(Mt),Q=Mt)},setFunc:function(Mt){if(st&&(Mt=P0[Mt]),wt!==Mt){switch(Mt){case cc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case ia:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=Mt}},setLocked:function(Mt){F=Mt},setClear:function(Mt){mt!==Mt&&(mt=Mt,st&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){F=!1,Q=null,wt=null,mt=null,st=!1}}}function s(){let F=!1,st=null,Q=null,wt=null,mt=null,Mt=null,Zt=null,fe=null,dt=null;return{setTest:function(Kt){F||(Kt?gt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(Kt){st!==Kt&&!F&&(n.stencilMask(Kt),st=Kt)},setFunc:function(Kt,ce,Dt){(Q!==Kt||wt!==ce||mt!==Dt)&&(n.stencilFunc(Kt,ce,Dt),Q=Kt,wt=ce,mt=Dt)},setOp:function(Kt,ce,Dt){(Mt!==Kt||Zt!==ce||fe!==Dt)&&(n.stencilOp(Kt,ce,Dt),Mt=Kt,Zt=ce,fe=Dt)},setLocked:function(Kt){F=Kt},setClear:function(Kt){dt!==Kt&&(n.clearStencil(Kt),dt=Kt)},reset:function(){F=!1,st=null,Q=null,wt=null,mt=null,Mt=null,Zt=null,fe=null,dt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],v=null,g=!1,x=null,y=null,M=null,S=null,E=null,_=null,p=null,b=new _t(0,0,0),L=0,I=!1,P=null,U=null,D=null,R=null,O=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,W=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=W>=2);let X=null,Y={},ft=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),K=new Ze().fromArray(ft),pt=new Ze().fromArray(It);function xt(F,st,Q,wt){let mt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(F,Mt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<Q;Zt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(st+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return Mt}let Pt={};Pt[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(n.DEPTH_TEST),a.setFunc(ia),Ot(!1),Ct(nf),gt(n.CULL_FACE),St(fr);function gt(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Bt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Re(F,st){return h[F]!==st?(n.bindFramebuffer(F,st),h[F]=st,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=st),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=st),!0):!1}function qt(F,st){let Q=m,wt=!1;if(F){Q=d.get(st),Q===void 0&&(Q=[],d.set(st,Q));let mt=F.textures;if(Q.length!==mt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Zt=mt.length;Mt<Zt;Mt++)Q[Mt]=n.COLOR_ATTACHMENT0+Mt;Q.length=mt.length,wt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,wt=!0);wt&&n.drawBuffers(Q)}function me(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let ye={[dr]:n.FUNC_ADD,[t0]:n.FUNC_SUBTRACT,[e0]:n.FUNC_REVERSE_SUBTRACT};ye[n0]=n.MIN,ye[i0]=n.MAX;let lt={[s0]:n.ZERO,[r0]:n.ONE,[a0]:n.SRC_COLOR,[af]:n.SRC_ALPHA,[f0]:n.SRC_ALPHA_SATURATE,[h0]:n.DST_COLOR,[l0]:n.DST_ALPHA,[o0]:n.ONE_MINUS_SRC_COLOR,[of]:n.ONE_MINUS_SRC_ALPHA,[u0]:n.ONE_MINUS_DST_COLOR,[c0]:n.ONE_MINUS_DST_ALPHA,[d0]:n.CONSTANT_COLOR,[p0]:n.ONE_MINUS_CONSTANT_COLOR,[m0]:n.CONSTANT_ALPHA,[g0]:n.ONE_MINUS_CONSTANT_ALPHA};function St(F,st,Q,wt,mt,Mt,Zt,fe,dt,Kt){if(F===fr){g===!0&&(Bt(n.BLEND),g=!1);return}if(g===!1&&(gt(n.BLEND),g=!0),F!==jp){if(F!==x||Kt!==I){if((y!==dr||E!==dr)&&(n.blendEquation(n.FUNC_ADD),y=dr,E=dr),Kt)switch(F){case Sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFunc(n.ONE,n.ONE);break;case sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ee("WebGLState: Invalid blending: ",F);break}else switch(F){case Sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sf:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rf:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",F);break}M=null,S=null,_=null,p=null,b.set(0,0,0),L=0,x=F,I=Kt}return}mt=mt||st,Mt=Mt||Q,Zt=Zt||wt,(st!==y||mt!==E)&&(n.blendEquationSeparate(ye[st],ye[mt]),y=st,E=mt),(Q!==M||wt!==S||Mt!==_||Zt!==p)&&(n.blendFuncSeparate(lt[Q],lt[wt],lt[Mt],lt[Zt]),M=Q,S=wt,_=Mt,p=Zt),(fe.equals(b)===!1||dt!==L)&&(n.blendColor(fe.r,fe.g,fe.b,dt),b.copy(fe),L=dt),x=F,I=!1}function yt(F,st){F.side===gn?Bt(n.CULL_FACE):gt(n.CULL_FACE);let Q=F.side===Ln;st&&(Q=!Q),Ot(Q),F.blending===Sa&&F.transparent===!1?St(fr):St(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let wt=F.stencilWrite;o.setTest(wt),wt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Yt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(F){P!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),P=F)}function Ct(F){F!==Kp?(gt(n.CULL_FACE),F!==U&&(F===nf?n.cullFace(n.BACK):F===Qp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),U=F}function oe(F){F!==D&&(H&&n.lineWidth(F),D=F)}function Yt(F,st,Q){F?(gt(n.POLYGON_OFFSET_FILL),(R!==st||O!==Q)&&(R=st,O=Q,a.getReversed()&&(st=-st,Q=-Q),n.polygonOffset(st,Q))):Bt(n.POLYGON_OFFSET_FILL)}function ve(F){F?gt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function be(F){F===void 0&&(F=n.TEXTURE0+z-1),X!==F&&(n.activeTexture(F),X=F)}function Pe(F,st,Q){Q===void 0&&(X===null?Q=n.TEXTURE0+z-1:Q=X);let wt=Y[Q];wt===void 0&&(wt={type:void 0,texture:void 0},Y[Q]=wt),(wt.type!==F||wt.texture!==st)&&(X!==Q&&(n.activeTexture(Q),X=Q),n.bindTexture(F,st||Pt[F]),wt.type=F,wt.texture=st)}function G(){let F=Y[X];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function un(){try{n.compressedTexImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function He(){try{n.texSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function Tt(){try{n.texSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function nn(){try{n.compressedTexSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function Qt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function se(){try{n.texStorage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function N(){try{n.texStorage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function w(){try{n.texImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function Z(){try{n.texImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function ut(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function at(F,st){f[F]!==st&&(n.pixelStorei(F,st),f[F]=st)}function vt(F){K.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function At(F){pt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),pt.copy(F))}function nt(F,st){let Q=c.get(st);Q===void 0&&(Q=new WeakMap,c.set(st,Q));let wt=Q.get(F);wt===void 0&&(wt=n.getUniformBlockIndex(st,F.name),n.uniformBlockBinding(st,wt,wt),Q.set(F,wt))}function it(F,st,Q){let mt=c.get(st).get(F);l[mt]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,Q),l[mt]=Q)}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,Y={},h={},l={},d=new WeakMap,m=[],v=null,g=!1,x=null,y=null,M=null,S=null,E=null,_=null,p=null,b=new _t(0,0,0),L=0,I=!1,P=null,U=null,D=null,R=null,O=null,K.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Bt,bindFramebuffer:Re,drawBuffers:qt,useProgram:me,setBlending:St,setMaterial:yt,setFlipSided:Ot,setCullFace:Ct,setLineWidth:oe,setPolygonOffset:Yt,setScissorTest:ve,activeTexture:be,bindTexture:Pe,unbindTexture:G,compressedTexImage2D:un,compressedTexImage3D:ge,texImage2D:w,texImage3D:Z,pixelStorei:at,getParameter:ut,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:se,texStorage3D:N,texSubImage2D:He,texSubImage3D:Tt,compressedTexSubImage2D:nn,compressedTexSubImage3D:Qt,scissor:vt,viewport:At,reset:bt}}function gS(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,v=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return g?new OffscreenCanvas(N,w):xo("canvas")}function y(N,w,Z){let ut=1,at=se(N);if((at.width>Z||at.height>Z)&&(ut=Z/Math.max(at.width,at.height)),ut<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let vt=Math.floor(ut*at.width),At=Math.floor(ut*at.height);h===void 0&&(h=x(vt,At));let nt=w?x(vt,At):h;return nt.width=vt,nt.height=At,nt.getContext("2d").drawImage(N,0,0,vt,At),jt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+vt+"x"+At+")."),nt}else return"data"in N&&jt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),N;return N}function M(N){return N.generateMipmaps}function S(N){n.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(N,w,Z,ut,at,vt=!1){if(N!==null){if(n[N]!==void 0)return n[N];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let At;ut&&(At=t.get("EXT_texture_norm16"),At||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=w;if(w===n.RED&&(Z===n.FLOAT&&(nt=n.R32F),Z===n.HALF_FLOAT&&(nt=n.R16F),Z===n.UNSIGNED_BYTE&&(nt=n.R8),Z===n.UNSIGNED_SHORT&&At&&(nt=At.R16_EXT),Z===n.SHORT&&At&&(nt=At.R16_SNORM_EXT)),w===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.R8UI),Z===n.UNSIGNED_SHORT&&(nt=n.R16UI),Z===n.UNSIGNED_INT&&(nt=n.R32UI),Z===n.BYTE&&(nt=n.R8I),Z===n.SHORT&&(nt=n.R16I),Z===n.INT&&(nt=n.R32I)),w===n.RG&&(Z===n.FLOAT&&(nt=n.RG32F),Z===n.HALF_FLOAT&&(nt=n.RG16F),Z===n.UNSIGNED_BYTE&&(nt=n.RG8),Z===n.UNSIGNED_SHORT&&At&&(nt=At.RG16_EXT),Z===n.SHORT&&At&&(nt=At.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(nt=n.RG16UI),Z===n.UNSIGNED_INT&&(nt=n.RG32UI),Z===n.BYTE&&(nt=n.RG8I),Z===n.SHORT&&(nt=n.RG16I),Z===n.INT&&(nt=n.RG32I)),w===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),Z===n.UNSIGNED_INT&&(nt=n.RGB32UI),Z===n.BYTE&&(nt=n.RGB8I),Z===n.SHORT&&(nt=n.RGB16I),Z===n.INT&&(nt=n.RGB32I)),w===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(nt=n.RGBA32UI),Z===n.BYTE&&(nt=n.RGBA8I),Z===n.SHORT&&(nt=n.RGBA16I),Z===n.INT&&(nt=n.RGBA32I)),w===n.RGB&&(Z===n.UNSIGNED_SHORT&&At&&(nt=At.RGB16_EXT),Z===n.SHORT&&At&&(nt=At.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),w===n.RGBA){let it=vt?go:Te.getTransfer(at);Z===n.FLOAT&&(nt=n.RGBA32F),Z===n.HALF_FLOAT&&(nt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(nt=it===Ne?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&At&&(nt=At.RGBA16_EXT),Z===n.SHORT&&At&&(nt=At.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function p(N,w){let Z;return N?w===null||w===Ci||w===mr?Z=n.DEPTH24_STENCIL8:w===_i?Z=n.DEPTH32F_STENCIL8:w===wa&&(Z=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ci||w===mr?Z=n.DEPTH_COMPONENT24:w===_i?Z=n.DEPTH_COMPONENT32F:w===wa&&(Z=n.DEPTH_COMPONENT16),Z}function b(N,w){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==sn&&N.minFilter!==In?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function L(N){let w=new WeakRef(N);i.get(N).__ref=w,m.add(w),v.register(N,w,w)}function I(N){let w=i.get(N).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function P(N){D(N.target)}function U(N){R(N.target)}function D(N){N.removeEventListener("dispose",P),I(N),z(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function R(N){N.removeEventListener("dispose",U),I(N),W(N)}function O(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):D(w))}m.clear(),f.clear()}function z(N){let w=i.get(N);if(w.__webglInit===void 0)return;let Z=N.source,ut=d.get(Z);if(ut){let at=ut[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&H(N),Object.keys(ut).length===0&&d.delete(Z)}i.remove(N)}function H(N){let w=i.get(N);n.deleteTexture(w.__webglTexture);let Z=N.source,ut=d.get(Z);delete ut[w.__cacheKey],a.memory.textures--}function W(N){let w=i.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&D(Z),N.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(w.__webglFramebuffer[at]))for(let vt=0;vt<w.__webglFramebuffer[at].length;vt++)n.deleteFramebuffer(w.__webglFramebuffer[at][vt]);else n.deleteFramebuffer(w.__webglFramebuffer[at]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[at])}else{if(Array.isArray(w.__webglFramebuffer))for(let at=0;at<w.__webglFramebuffer.length;at++)n.deleteFramebuffer(w.__webglFramebuffer[at]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let at=0;at<w.__webglColorRenderbuffer.length;at++)w.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[at]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ut=N.textures;for(let at=0,vt=ut.length;at<vt;at++){let At=i.get(ut[at]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),a.memory.textures--),i.remove(ut[at])}i.remove(N)}let V=0;function X(){V=0}function Y(){return V}function ft(N){V=N}function It(){let N=V;return N>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,N}function K(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function pt(N,w){let Z=i.get(N);if(N.isVideoTexture&&nn(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let ut=N.image;if(ut===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(Z,N,w);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+w)}function xt(N,w){let Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){yt(Z,N,w);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+w)}function Pt(N,w){let Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){yt(Z,N,w);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+w)}function gt(N,w){let Z=i.get(N);if(N.version>0&&Z.__version!==N.version){Ot(Z,N,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+w)}let Bt={[sa]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},Re={[sn]:n.NEAREST,[y0]:n.NEAREST_MIPMAP_NEAREST,[Zo]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[Zc]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},qt={[b0]:n.NEVER,[wf]:n.ALWAYS,[w0]:n.LESS,[Sf]:n.LEQUAL,[E0]:n.EQUAL,[bf]:n.GEQUAL,[T0]:n.GREATER,[A0]:n.NOTEQUAL};function me(N,w){if(w.type===_i&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===In||w.magFilter===Zc||w.magFilter===Zo||w.magFilter===ys||w.minFilter===In||w.minFilter===Zc||w.minFilter===Zo||w.minFilter===ys)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Bt[w.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Bt[w.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Bt[w.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Re[w.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Re[w.minFilter]),w.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==Zo&&w.minFilter!==ys||w.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ye(N,w){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",P),L(w));let ut=w.source,at=d.get(ut);at===void 0&&(at={},d.set(ut,at));let vt=K(w);if(vt!==N.__cacheKey){at[vt]===void 0&&(at[vt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),at[vt].usedTimes++;let At=at[N.__cacheKey];At!==void 0&&(at[N.__cacheKey].usedTimes--,At.usedTimes===0&&H(w)),N.__cacheKey=vt,N.__webglTexture=at[vt].texture}return Z}function lt(N,w,Z){return Math.floor(Math.floor(N/Z)/w)}function St(N,w,Z,ut){let vt=N.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Z,ut,w.data);else{vt.sort((F,st)=>F.start-st.start);let At=0;for(let F=1;F<vt.length;F++){let st=vt[At],Q=vt[F],wt=st.start+st.count,mt=lt(Q.start,w.width,4),Mt=lt(st.start,w.width,4);Q.start<=wt+1&&mt===Mt&&lt(Q.start+Q.count-1,w.width,4)===mt?st.count=Math.max(st.count,Q.start+Q.count-st.start):(++At,vt[At]=Q)}vt.length=At+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),bt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let F=0,st=vt.length;F<st;F++){let Q=vt[F],wt=Math.floor(Q.start/4),mt=Math.ceil(Q.count/4),Mt=wt%w.width,Zt=Math.floor(wt/w.width),fe=mt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Zt,fe,dt,Z,ut,w.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function yt(N,w,Z){let ut=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ut=n.TEXTURE_3D);let at=ye(N,w),vt=w.source;e.bindTexture(ut,N.__webglTexture,n.TEXTURE0+Z);let At=i.get(vt);if(vt.version!==At.__version||at===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let dt=Te.getPrimaries(Te.workingColorSpace),Kt=w.colorSpace===Pi?null:Te.getPrimaries(w.colorSpace),ce=w.colorSpace===Pi||dt===Kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let it=y(w.image,!1,s.maxTextureSize);it=Qt(w,it);let bt=r.convert(w.format,w.colorSpace),F=r.convert(w.type),st=_(w.internalFormat,bt,F,w.normalized,w.colorSpace,w.isVideoTexture);me(ut,w);let Q,wt=w.mipmaps,mt=w.isVideoTexture!==!0,Mt=At.__version===void 0||at===!0,Zt=vt.dataReady,fe=b(w,it);if(w.isDepthTexture)st=p(w.format===vs,w.type),Mt&&(mt?e.texStorage2D(n.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,bt,F,null));else if(w.isDataTexture)if(wt.length>0){mt&&Mt&&e.texStorage2D(n.TEXTURE_2D,fe,st,wt[0].width,wt[0].height);for(let dt=0,Kt=wt.length;dt<Kt;dt++)Q=wt[dt],mt?Zt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Q.width,Q.height,bt,F,Q.data):e.texImage2D(n.TEXTURE_2D,dt,st,Q.width,Q.height,0,bt,F,Q.data);w.generateMipmaps=!1}else mt?(Mt&&e.texStorage2D(n.TEXTURE_2D,fe,st,it.width,it.height),Zt&&St(w,it,bt,F)):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,bt,F,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){mt&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,fe,st,wt[0].width,wt[0].height,it.depth);for(let dt=0,Kt=wt.length;dt<Kt;dt++)if(Q=wt[dt],w.format!==Ii)if(bt!==null)if(mt){if(Zt)if(w.layerUpdates.size>0){let ce=Uf(Q.width,Q.height,w.format,w.type);for(let Dt of w.layerUpdates){let Oe=Q.data.subarray(Dt*ce/Q.data.BYTES_PER_ELEMENT,(Dt+1)*ce/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,Dt,Q.width,Q.height,1,bt,Oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Q.width,Q.height,it.depth,bt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,st,Q.width,Q.height,it.depth,0,Q.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Zt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Q.width,Q.height,it.depth,bt,F,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,st,Q.width,Q.height,it.depth,0,bt,F,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{mt&&Mt&&e.texStorage2D(n.TEXTURE_2D,fe,st,wt[0].width,wt[0].height);for(let dt=0,Kt=wt.length;dt<Kt;dt++)Q=wt[dt],w.format!==Ii?bt!==null?mt?Zt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,Q.width,Q.height,bt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,st,Q.width,Q.height,0,Q.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Zt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Q.width,Q.height,bt,F,Q.data):e.texImage2D(n.TEXTURE_2D,dt,st,Q.width,Q.height,0,bt,F,Q.data)}else if(w.isDataArrayTexture)if(mt){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,fe,st,it.width,it.height,it.depth),Zt)if(w.layerUpdates.size>0){let dt=Uf(it.width,it.height,w.format,w.type);for(let Kt of w.layerUpdates){let ce=it.data.subarray(Kt*dt/it.data.BYTES_PER_ELEMENT,(Kt+1)*dt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Kt,it.width,it.height,1,bt,F,ce)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,bt,F,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,bt,F,it.data);else if(w.isData3DTexture)mt?(Mt&&e.texStorage3D(n.TEXTURE_3D,fe,st,it.width,it.height,it.depth),Zt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,bt,F,it.data)):e.texImage3D(n.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,bt,F,it.data);else if(w.isFramebufferTexture){if(Mt)if(mt)e.texStorage2D(n.TEXTURE_2D,fe,st,it.width,it.height);else{let dt=it.width,Kt=it.height;for(let ce=0;ce<fe;ce++)e.texImage2D(n.TEXTURE_2D,ce,st,dt,Kt,0,bt,F,null),dt>>=1,Kt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let dt=n.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),it.parentNode!==dt){dt.appendChild(it),f.add(w),dt.onpaint=Kt=>{let ce=Kt.changedElements;for(let Dt of f)ce.includes(Dt.image)&&(Dt.needsUpdate=!0)},dt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{let ce=n.RGBA,Dt=n.RGBA,Oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ce,Dt,Oe,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(wt.length>0){if(mt&&Mt){let dt=se(wt[0]);e.texStorage2D(n.TEXTURE_2D,fe,st,dt.width,dt.height)}for(let dt=0,Kt=wt.length;dt<Kt;dt++)Q=wt[dt],mt?Zt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,bt,F,Q):e.texImage2D(n.TEXTURE_2D,dt,st,bt,F,Q);w.generateMipmaps=!1}else if(mt){if(Mt){let dt=se(it);e.texStorage2D(n.TEXTURE_2D,fe,st,dt.width,dt.height)}Zt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,F,it)}else e.texImage2D(n.TEXTURE_2D,0,st,bt,F,it);M(w)&&w.mipmapsAutoUpdate===!0&&S(ut),At.__version=vt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ot(N,w,Z){if(w.image.length!==6)return;let ut=ye(N,w),at=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Z);let vt=i.get(at);if(at.version!==vt.__version||ut===!0){e.activeTexture(n.TEXTURE0+Z);let At=Te.getPrimaries(Te.workingColorSpace),nt=w.colorSpace===Pi?null:Te.getPrimaries(w.colorSpace),it=w.colorSpace===Pi||At===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let bt=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,st=[];for(let Dt=0;Dt<6;Dt++)!bt&&!F?st[Dt]=y(w.image[Dt],!0,s.maxCubemapSize):st[Dt]=F?w.image[Dt].image:w.image[Dt],st[Dt]=Qt(w,st[Dt]);let Q=st[0],wt=r.convert(w.format,w.colorSpace),mt=r.convert(w.type),Mt=_(w.internalFormat,wt,mt,w.normalized,w.colorSpace),Zt=w.isVideoTexture!==!0,fe=vt.__version===void 0||ut===!0,dt=at.dataReady,Kt=b(w,Q);me(n.TEXTURE_CUBE_MAP,w);let ce;if(w.isDepthTexture){if(Mt=p(w.format===vs,w.type),fe)if(Zt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,Q.width,Q.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Mt,Q.width,Q.height,0,wt,mt,null)}else if(bt){Zt&&fe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,Mt,Q.width,Q.height);for(let Dt=0;Dt<6;Dt++){ce=st[Dt].mipmaps;for(let Oe=0;Oe<ce.length;Oe++){let bn=ce[Oe];w.format!==Ii?wt!==null?Zt?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe,0,0,bn.width,bn.height,wt,bn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe,Mt,bn.width,bn.height,0,bn.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe,0,0,bn.width,bn.height,wt,mt,bn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe,Mt,bn.width,bn.height,0,wt,mt,bn.data)}}}else{if(ce=w.mipmaps,Zt&&fe){ce.length>0&&Kt++;let Dt=se(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,Mt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(F){Zt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,st[Dt].width,st[Dt].height,wt,mt,st[Dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Mt,st[Dt].width,st[Dt].height,0,wt,mt,st[Dt].data);for(let Oe=0;Oe<ce.length;Oe++){let As=ce[Oe].image[Dt].image;Zt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe+1,0,0,As.width,As.height,wt,mt,As.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe+1,Mt,As.width,As.height,0,wt,mt,As.data)}}else{Zt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,wt,mt,st[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Mt,wt,mt,st[Dt]);for(let Oe=0;Oe<ce.length;Oe++){let bn=ce[Oe];Zt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe+1,0,0,wt,mt,bn.image[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Oe+1,Mt,wt,mt,bn.image[Dt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),vt.__version=at.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ct(N,w,Z,ut,at,vt){let At=r.convert(Z.format,Z.colorSpace),nt=r.convert(Z.type),it=_(Z.internalFormat,At,nt,Z.normalized,Z.colorSpace),bt=i.get(w),F=i.get(Z);if(F.__renderTarget=w,!bt.__hasExternalTextures){let st=Math.max(1,w.width>>vt),Q=Math.max(1,w.height>>vt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,vt,it,st,Q,w.depth,0,At,nt,null):e.texImage2D(at,vt,it,st,Q,0,At,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Tt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,at,F.__webglTexture,0,He(w)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,at,F.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(N,w,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,N),w.depthBuffer){let ut=w.depthTexture,at=ut&&ut.isDepthTexture?ut.type:null,vt=p(w.stencilBuffer,at),At=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Tt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(w),vt,w.width,w.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(w),vt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,vt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,N)}else{let ut=w.textures;for(let at=0;at<ut.length;at++){let vt=ut[at],At=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),it=_(vt.internalFormat,At,nt,vt.normalized,vt.colorSpace);Tt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(w),it,w.width,w.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(w),it,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,it,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(N,w,Z){let ut=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(w.depthTexture);at.__renderTarget=w;let vt=ut?w.depthTexture.image[0]:w.depthTexture.image;(!at.__webglTexture||vt.width!==w.width||vt.height!==w.height)&&(vt.width=w.width,vt.height=w.height,w.depthTexture.needsUpdate=!0),ut?gt(w.depthTexture,0):pt(w.depthTexture,0);let At=at.__webglTexture,nt=He(w),it=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,bt=w.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===gs)Tt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,it,At,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,bt,it,At,0);else if(w.depthTexture.format===vs)Tt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,it,At,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,bt,it,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(N){let w=i.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ut=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ut){let at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ut.removeEventListener("dispose",at)};ut.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=ut}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let ut=0;ut<6;ut++)Yt(w.__webglFramebuffer[ut],N,ut);else N.texture.mipmaps.length>0?Yt(w.__webglFramebuffer[0],N,0):Yt(w.__webglFramebuffer,N,0);else if(Z){w.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ut]),w.__webglDepthbuffer[ut]===void 0)w.__webglDepthbuffer[ut]=n.createRenderbuffer(),oe(w.__webglDepthbuffer[ut],N,!1);else{let at=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,vt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),oe(w.__webglDepthbuffer,N,!1);else{let at=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,vt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(N,w,Z){let ut=i.get(N);w!==void 0&&Ct(ut.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ve(N)}function Pe(N){let w=N.texture,Z=i.get(N),ut=i.get(w);N.addEventListener("dispose",U),L(N);let at=N.textures,vt=N.isWebGLCubeRenderTarget===!0,At=at.length>1;if(At||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=w.version,a.memory.textures++),vt){Z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0){Z.__webglFramebuffer[nt]=[];for(let it=0;it<w.mipmaps.length;it++)Z.__webglFramebuffer[nt][it]=n.createFramebuffer()}else Z.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let nt=0;nt<w.mipmaps.length;nt++)Z.__webglFramebuffer[nt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(At)for(let nt=0,it=at.length;nt<it;nt++){let bt=i.get(at[nt]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Tt(N)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let it=at[nt];Z.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[nt]);let bt=r.convert(it.format,it.colorSpace),F=r.convert(it.type),st=_(it.internalFormat,bt,F,it.normalized,it.colorSpace,N.isXRRenderTarget===!0),Q=He(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,st,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(Z.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),me(n.TEXTURE_CUBE_MAP,w);for(let nt=0;nt<6;nt++)if(w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)Ct(Z.__webglFramebuffer[nt][it],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Ct(Z.__webglFramebuffer[nt],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);M(w)?S(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(At){for(let nt=0,it=at.length;nt<it;nt++){let bt=at[nt],F=i.get(bt),st=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(st=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,F.__webglTexture),me(st,bt),Ct(Z.__webglFramebuffer,N,bt,n.COLOR_ATTACHMENT0+nt,st,0),M(bt)&&S(st)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,ut.__webglTexture),me(nt,w),w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)Ct(Z.__webglFramebuffer[it],N,w,n.COLOR_ATTACHMENT0,nt,it);else Ct(Z.__webglFramebuffer,N,w,n.COLOR_ATTACHMENT0,nt,0);M(w)?S(nt):w.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ve(N)}function G(N){let w=N.textures;for(let Z=0,ut=w.length;Z<ut;Z++){let at=w[Z];if(M(at)&&at.mipmapsAutoUpdate===!0){let vt=E(N),At=i.get(at).__webglTexture;e.bindTexture(vt,At),S(vt),e.unbindTexture()}}}let un=[];function ge(N){if(N.samples>0){if(Tt(N)===!1){let w=N.textures,Z=N.width,ut=N.height,at=n.COLOR_BUFFER_BIT,vt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(N),nt=w.length>1;if(nt)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);let F=i.get(w[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,Z,ut,0,0,Z,ut,at,n.NEAREST),l===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+bt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&un.push(vt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);let F=i.get(w[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function He(N){return Math.min(s.maxSamples,N.samples)}function Tt(N){let w=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nn(N){let w=a.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function Qt(N,w){let Z=N.colorSpace,ut=N.format,at=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==mo&&Z!==Pi&&(Te.getTransfer(Z)===Ne?(ut!==Ii||at!==Qn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Z)),w}function se(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=X,this.getTextureUnits=Y,this.setTextureUnits=ft,this.setTexture2D=pt,this.setTexture2DArray=xt,this.setTexture3D=Pt,this.setTextureCube=gt,this.rebindTextures=be,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Tt,this.dispose=O}function xS(n,t){function e(i,s=Pi){let r,a=Te.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_f)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gf)return n.BYTE;if(i===xf)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===$c)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===vf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===Ii)return n.RGBA;if(i===gs)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===Qc)return n.RED;if(i===jc)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===th)return n.RG_INTEGER;if(i===eh)return n.RGBA_INTEGER;if(i===$o||i===Jo||i===Ko||i===Qo)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nh||i===ih||i===sh||i===rh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===oh||i===lh||i===ch||i===hh||i===jo||i===uh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ah||i===oh)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ch)return r.COMPRESSED_R11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===jo)return r.COMPRESSED_RG11_EAC;if(i===uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===_h||i===yh||i===vh||i===Mh||i===Sh||i===bh||i===wh||i===Eh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===Ah||i===Rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Th)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Ih||i===tl||i===Ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var _S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yS=`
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

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xi({vertexShader:_S,fragmentShader:yS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xf=class extends Hi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new Wf,x={},y=e.getContextAttributes(),M=null,S=null,E=[],_=[],p=new ht,b=null,L=null,I=new Xn;I.viewport=new Ze;let P=new Xn;P.viewport=new Ze;let U=[I,P],D=new Vc,R=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pt=E[K];return pt===void 0&&(pt=new la,E[K]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(K){let pt=E[K];return pt===void 0&&(pt=new la,E[K]=pt),pt.getGripSpace()},this.getHand=function(K){let pt=E[K];return pt===void 0&&(pt=new la,E[K]=pt),pt.getHandSpace()};function z(K){let pt=_.indexOf(K.inputSource);if(pt===-1)return;let xt=E[pt];xt!==void 0&&(xt.update(K.inputSource,K.frame,c||a),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",W);for(let K=0;K<E.length;K++){let pt=_[K];pt!==null&&(_[K]=null,E[K].disconnect(pt))}R=null,O=null,g.reset();for(let K in x)delete x[K];if(t.setRenderTarget(M),d=null,h=null,f=null,s=null,S=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Pt=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?vs:gs,Pt=y.stencil?mr:Ci);let Bt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Bt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Yn(h.textureWidth,h.textureHeight,{format:Ii,type:Qn,depthTexture:new xs(h.textureWidth,h.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Yn(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(K){for(let pt=0;pt<K.removed.length;pt++){let xt=K.removed[pt],Pt=_.indexOf(xt);Pt>=0&&(_[Pt]=null,E[Pt].disconnect(xt))}for(let pt=0;pt<K.added.length;pt++){let xt=K.added[pt],Pt=_.indexOf(xt);if(Pt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=_.length){_.push(xt),Pt=Bt;break}else if(_[Bt]===null){_[Bt]=xt,Pt=Bt;break}if(Pt===-1)break}let gt=E[Pt];gt&&gt.connect(xt)}}function V(K,pt){pt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let pt=K.near,xt=K.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),D.near=P.near=I.near=pt,D.far=P.far=I.far=xt,(R!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,O=D.far),D.layers.mask=K.layers.mask|6,I.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Pt=K.parent,gt=D.cameras;V(D,Pt);for(let Bt=0;Bt<gt.length;Bt++)V(gt[Bt],Pt);D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),X(K,D,Pt)};function X(K,pt,xt){xt===null?K.matrix.copy(pt.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(pt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pt.projectionMatrix),K.projectionMatrixInverse.copy(pt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=or*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(K){return x[K]};let Y=null;function ft(K,pt){if(u=pt.getViewerPose(c||a),m=pt,u!==null){let xt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Pt=!1;xt.length!==D.cameras.length&&(D.cameras.length=0,Pt=!0);for(let qt=0;qt<xt.length;qt++){let me=xt[qt],ye=null;if(d!==null)ye=d.getViewport(me);else{let St=f.getViewSubImage(h,me);ye=St.viewport,qt===0&&(t.setRenderTargetTextures(S,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(S))}let lt=U[qt];lt===void 0&&(lt=new Xn,lt.layers.enable(qt),lt.viewport=new Ze,U[qt]=lt),lt.matrix.fromArray(me.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(me.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(ye.x,ye.y,ye.width,ye.height),qt===0&&(D.matrix.copy(lt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pt===!0&&D.cameras.push(lt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let qt=f.getDepthInformation(xt[0]);qt&&qt.isValid&&qt.texture&&g.init(qt,s.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let qt=0;qt<xt.length;qt++){let me=xt[qt].camera;if(me){let ye=x[me];ye||(ye=new Io,x[me]=ye);let lt=f.getCameraImage(me);ye.sourceTexture=lt}}}}for(let xt=0;xt<E.length;xt++){let Pt=_[xt],gt=E[xt];Pt!==null&&gt!==void 0&&gt.update(Pt,pt,c||a)}Y&&Y(K,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),m=null}let It=new lm;It.setAnimationLoop(ft),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}},vS=new de,_m=new re;_m.set(-1,0,0,0,1,0,0,0,1);function MS(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Lf(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,M,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),h(g,x),x.isMeshPhysicalMaterial&&d(g,x,S)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,y,M):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Ln&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Ln&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),M=y.envMap,S=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(vS.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_m),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,M){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=M*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ln&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function SS(n,t,e,i){let s={},r={};function a(y,M){let S=M.program;i.uniformBlockBinding(y,S,s[y.id])}function o(y,M){let S=s[y.id];S===void 0&&(m(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",g));let E=M.program;i.updateUBOMapping(y,E);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let M=n.createBuffer(),S=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],S=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let _=0,p=S.length;_<p;_++){let b=S[_];if(Array.isArray(b))for(let L=0,I=b.length;L<I;L++)u(b[L],_,L,E);else u(b,_,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,M,S,E){if(h(y,M,S,E)===!0){let _=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let L=0;L<p.length;L++){let I=p[L],P=v(I,!0);f(I,y.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function f(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function h(y,M,S,E){let _=y.value,p=M+"_"+S;if(Array.isArray(_)){E[p]===void 0&&(E[p]=[]);let b=E[p],L=!1;for(let I=0;I<_.length;I++)d(_[I],b,I)===!0&&(L=!0);return L}return d(_,E,p)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let E=M[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){let M=y.uniforms,S=0,E=16;for(let p=0,b=M.length;p<b;p++){let L=Array.isArray(M[p])?M[p]:[M[p]];for(let I=0,P=L.length;I<P;I++){let U=L[I],D=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(M[p])||Array.isArray(U.value),O=S;for(let H=0,W=D.length;H<W;H++){let V=D[H],X=v(V,R),Y=S%E,ft=Y%X.boundary,It=Y+ft;S+=ft,It!==0&&E-It<X.storage&&(S+=E-It),H===0&&(O=S),S+=X.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((S-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let _=S%E;return _>0&&(S+=E-_),y.__size=S,y.__cache={},this}function v(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let M=y.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var bS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function wS(){return Xi===null&&(Xi=new Eo(bS,16,16,Ws,oi),Xi.name="DFG_LUT",Xi.minFilter=In,Xi.magFilter=In,Xi.wrapS=Bi,Xi.wrapT=Bi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Fh=class{constructor(t={}){let{canvas:e=R0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Qn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=d,g=new Set([eh,th,jc]),x=new Set([Qn,Ci,wa,mr,Jc,Kc]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,_=null,p=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,P=!1,U=null,D=null,R=null,O=null;this._outputColorSpace=Wn;let z=0,H=0,W=null,V=-1,X=null,Y=new Ze,ft=new Ze,It=null,K=new _t(0),pt=0,xt=e.width,Pt=e.height,gt=1,Bt=null,Re=null,qt=new Ze(0,0,xt,Pt),me=new Ze(0,0,xt,Pt),ye=!1,lt=new Us,St=new Mc,yt=!1,Ot=!1,Ct=new de,oe=new B,Yt=new Ze,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Pe(){return W===null?gt:1}let G=i;function un(T,k){return e.getContext(T,k)}let ge,He,Tt,nn,Qt,se,N,w,Z,ut,at,vt,At,nt,it,bt,F,st,Q,wt,mt,Mt,Zt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),G===null){let k="webgl2";if(G=un(k,T),G===null)throw un(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(T){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ee("WebGLRenderer: "+T.message),T}function fe(){ge=new Uv(G),ge.init(),mt=new xS(G,ge),He=new wv(G,ge,t,mt),Tt=new mS(G,ge),He.reversedDepthBuffer&&h&&Tt.buffers.depth.setReversed(!0),D=G.createFramebuffer(),R=G.createFramebuffer(),O=G.createFramebuffer(),nn=new zv(G),Qt=new eS,se=new gS(G,ge,Tt,Qt,He,mt,nn),N=new Nv(I),w=new k_(G),Mt=new Sv(G,w),Z=new Fv(G,w,nn,Mt),ut=new kv(G,Z,w,Mt,nn),st=new Bv(G,He,se),it=new Ev(Qt),at=new tS(I,N,ge,He,Mt,it),vt=new MS(I,Qt),At=new iS,nt=new cS(ge),F=new Mv(I,N,Tt,ut,m,l),bt=new pS(I,ut,He),Zt=new SS(G,nn,He,Tt),Q=new bv(G,ge,nn),wt=new Ov(G,ge,nn),nn.programs=at.programs,I.capabilities=He,I.extensions=ge,I.properties=Qt,I.renderLists=At,I.shadowMap=bt,I.state=Tt,I.info=nn}v!==Qn&&(L=new Gv(v,e.width,e.height,o,s,r));let dt=new Xf(I,G);this.xr=dt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T!==void 0&&(gt=T,this.setSize(xt,Pt,!1))},this.getSize=function(T){return T.set(xt,Pt)},this.setSize=function(T,k,J=!0){if(dt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=T,Pt=k,e.width=Math.floor(T*gt),e.height=Math.floor(k*gt),J===!0&&(e.style.width=T+"px",e.style.height=k+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(xt*gt,Pt*gt).floor()},this.setDrawingBufferSize=function(T,k,J){xt=T,Pt=k,gt=J,e.width=Math.floor(T*J),e.height=Math.floor(k*J),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(v===Qn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(qt)},this.setViewport=function(T,k,J,q){T.isVector4?qt.set(T.x,T.y,T.z,T.w):qt.set(T,k,J,q),Tt.viewport(Y.copy(qt).multiplyScalar(Pe()).round())},this.getScissor=function(T){return T.copy(me)},this.setScissor=function(T,k,J,q){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,k,J,q),Tt.scissor(ft.copy(me).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(T){Tt.setScissorTest(ye=T)},this.setOpaqueSort=function(T){Bt=T},this.setTransparentSort=function(T){Re=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,J=!0){let q=0;if(T){let $=!1;if(W!==null){let Rt=W.texture.format;$=g.has(Rt)}if($){let Rt=W.texture.type,kt=x.has(Rt),Et=F.getClearColor(),Ut=F.getClearAlpha(),Xt=Et.r,ae=Et.g,we=Et.b;kt?(y[0]=Xt,y[1]=ae,y[2]=we,y[3]=Ut,G.clearBufferuiv(G.COLOR,0,y)):(M[0]=Xt,M[1]=ae,M[2]=we,M[3]=Ut,G.clearBufferiv(G.COLOR,0,M))}else q|=G.COLOR_BUFFER_BIT}k&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),F.dispose(),At.dispose(),nt.dispose(),se.dispose(),Qt.dispose(),N.dispose(),ut.dispose(),Z.dispose(),Mt.dispose(),Zt.dispose(),at.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",np),dt.removeEventListener("sessionend",ip),tr.stop()};function Kt(T){T.preventDefault(),_o("WebGLRenderer: Context Lost."),P=!0}function ce(){_o("WebGLRenderer: Context Restored."),P=!1;let T=nn.autoReset,k=bt.enabled,J=bt.autoUpdate,q=bt.needsUpdate,$=bt.type;fe(),nn.autoReset=T,bt.enabled=k,bt.autoUpdate=J,bt.needsUpdate=q,bt.type=$}function Dt(T){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Oe(T){let k=T.target;k.removeEventListener("dispose",Oe),bn(k)}function bn(T){As(T),Qt.remove(T)}function As(T){let k=Qt.get(T).programs;k!==void 0&&(k.forEach(function(J){at.releaseProgram(J)}),T.isShaderMaterial&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,J,q,$,Rt){k===null&&(k=ve);let kt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Et=hx(T,k,J,q,$);Tt.setMaterial(q,kt);let Ut=J.index,Xt=1;if(q.wireframe===!0){if(Ut=Z.getWireframeAttribute(J),Ut===void 0)return;Xt=2}let ae=J.drawRange,we=J.attributes.position,Gt=ae.start*Xt,Ee=(ae.start+ae.count)*Xt;Rt!==null&&(Gt=Math.max(Gt,Rt.start*Xt),Ee=Math.min(Ee,(Rt.start+Rt.count)*Xt)),Ut!==null?(Gt=Math.max(Gt,0),Ee=Math.min(Ee,Ut.count)):we!=null&&(Gt=Math.max(Gt,0),Ee=Math.min(Ee,we.count));let fn=Ee-Gt;if(fn<0||fn===1/0)return;Mt.setup($,q,Et,J,Ut);let Xe,Ge=Q;if(Ut!==null&&(Xe=w.get(Ut),Ge=wt,Ge.setIndex(Xe)),$.isMesh)q.wireframe===!0?(Tt.setLineWidth(q.wireframeLinewidth*Pe()),Ge.setMode(G.LINES)):Ge.setMode(G.TRIANGLES);else if($.isLine){let Dn=q.linewidth;Dn===void 0&&(Dn=1),Tt.setLineWidth(Dn*Pe()),$.isLineSegments?Ge.setMode(G.LINES):$.isLineLoop?Ge.setMode(G.LINE_LOOP):Ge.setMode(G.LINE_STRIP)}else $.isPoints?Ge.setMode(G.POINTS):$.isSprite&&Ge.setMode(G.TRIANGLES);if($.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ge.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Dn=$._multiDrawStarts,Vt=$._multiDrawCounts,Gn=$._multiDrawCount,De=Ut?w.get(Ut).bytesPerElement:1,er=Qt.get(q).currentProgram.getUniforms();for(let Nn=0;Nn<Gn;Nn++)er.setValue(G,"_gl_DrawID",Nn),Ge.render(Dn[Nn]/De,Vt[Nn])}else if($.isInstancedMesh)Ge.renderInstances(Gt,fn,$.count);else if(J.isInstancedBufferGeometry){let Dn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Vt=Math.min(J.instanceCount,Dn);Ge.renderInstances(Gt,fn,Vt)}else Ge.render(Gt,fn)};function ep(T,k,J,q){U!==null&&T.isNodeMaterial&&U.setObject(q,T),yt===!0&&it.setState(T,J,!1),T.transparent===!0&&T.side===gn&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,Ja(T,k,q),T.side=Vs,T.needsUpdate=!0,Ja(T,k,q),T.side=gn):Ja(T,k,q)}this.compile=function(T,k,J=null){J===null&&(J=T),U!==null&&U.renderStart(T,k,J),_=nt.get(J),_.init(k),b.push(_),J.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),T!==J&&T.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights(),U!==null&&U.updateLights(_.state.lightsArray),Ot=this.localClippingEnabled,yt=it.init(this.clippingPlanes,Ot),yt===!0&&it.setGlobalState(this.clippingPlanes,k),U!==null&&bt.render(_.state.shadowsArray,J,k);let q=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let kt=0;kt<Rt.length;kt++){let Et=Rt[kt];ep(Et,J,k,$),q.add(Et)}else ep(Rt,J,k,$),q.add(Rt)}),_=b.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(T,k,J=null){let q=this.compile(T,k,J);return new Promise($=>{function Rt(){if(q.forEach(function(kt){let Ut=Qt.get(kt).currentProgram;(Ut===void 0||Ut.isReady())&&q.delete(kt)}),q.size===0){$(T);return}setTimeout(Rt,10)}ge.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let mu=null;function lx(T){mu&&mu(T)}function np(){tr.stop()}function ip(){tr.start()}let tr=new lm;tr.setAnimationLoop(lx),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(T){mu=T,dt.setAnimationLoop(T),T===null?tr.stop():tr.start()},dt.addEventListener("sessionstart",np),dt.addEventListener("sessionend",ip),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(T,k);let J=dt.enabled===!0&&dt.isPresenting===!0,q=L!==null&&(W===null||J)&&L.begin(I,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(k),k=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,k,W),_=nt.get(T,b.length),_.init(k),_.state.textureUnits=se.getTextureUnits(),b.push(_),Ct.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?St.setFromArrayCamera(k):lt.setFromProjectionMatrix(Ct,mi,k.reversedDepth),Ot=this.localClippingEnabled,yt=it.init(this.clippingPlanes,Ot),E=At.get(T,p.length),E.init(),p.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let kt=I.xr.getDepthSensingMesh();kt!==null&&gu(kt,k,-1/0,I.sortObjects)}gu(T,k,0,I.sortObjects),E.finish(),U!==null&&U.updateLights(_.state.lightsArray),I.sortObjects===!0&&E.sort(Bt,Re),be=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,be&&F.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),yt===!0&&it.beginShadows();let $=_.state.shadowsArray;if(bt.render($,T,k),yt===!0&&it.endShadows(),(q&&L.hasRenderPass())===!1){let kt=E.opaque,Et=E.transmissive;if(_.setupLights(),k.isArrayCamera){let Ut=k.cameras;if(Et.length>0)for(let Xt=0,ae=Ut.length;Xt<ae;Xt++){let we=Ut[Xt];rp(kt,Et,T,we)}be&&F.render(T);for(let Xt=0,ae=Ut.length;Xt<ae;Xt++){let we=Ut[Xt];sp(E,T,we,we.viewport)}}else Et.length>0&&rp(kt,Et,T,k),be&&F.render(T),sp(E,T,k)}W!==null&&H===0&&(se.updateMultisampleRenderTarget(W),se.updateRenderTargetMipmap(W)),q&&L.end(I),T.isScene===!0&&T.onAfterRender(I,T,k),Mt.resetDefaultState(),V=-1,X=null,b.pop(),b.length>0?(_=b[b.length-1],se.setTextureUnits(_.state.textureUnits),yt===!0&&it.setGlobalState(I.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,U!==null&&U.renderEnd()};function gu(T,k,J,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let kt=k.isArrayCamera?St:lt;if(!T.frustumCulled||T.intersectsFrustum(kt)){q&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ct);let Et=ut.update(T),Ut=T.material;Ut.visible&&E.push(T,Et,Ut,J,Yt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let kt=k.isArrayCamera?St:lt;if(!T.frustumCulled||T.intersectsFrustum(kt)){let Et=ut.update(T),Ut=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Yt.copy(Et.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ut)){let Xt=Et.groups;for(let ae=0,we=Xt.length;ae<we;ae++){let Gt=Xt[ae],Ee=Ut[Gt.materialIndex];Ee&&Ee.visible&&E.push(T,Et,Ee,J,Yt.z,Gt,k)}}else Ut.visible&&E.push(T,Et,Ut,J,Yt.z,null,k)}}}let Rt=T.children;for(let kt=0,Et=Rt.length;kt<Et;kt++)gu(Rt[kt],k,J,q)}function sp(T,k,J,q){let{opaque:$,transmissive:Rt,transparent:kt}=T;_.setupLightsView(J),yt===!0&&it.setGlobalState(I.clippingPlanes,J),q&&Tt.viewport(Y.copy(q)),$.length>0&&Cl($,k,J),Rt.length>0&&Cl(Rt,k,J),kt.length>0&&Cl(kt,k,J),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function rp(T,k,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[q.id]===void 0){let Gt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[q.id]=new Yn(1,1,{generateMipmaps:!0,type:Gt?oi:Qn,minFilter:ys,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Rt=_.state.transmissionRenderTarget[q.id],kt=q.viewport||Y;Rt.setSize(kt.z*I.transmissionResolutionScale,kt.w*I.transmissionResolutionScale);let Et=I.getRenderTarget(),Ut=I.getActiveCubeFace(),Xt=I.getActiveMipmapLevel();I.setRenderTarget(Rt),I.getClearColor(K),pt=I.getClearAlpha(),pt<1&&I.setClearColor(16777215,.5),I.clear(),be&&F.render(J);let ae=I.toneMapping;I.toneMapping=Wi;let we=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),_.setupLightsView(q),yt===!0&&it.setGlobalState(I.clippingPlanes,q),Cl(T,J,q),se.updateMultisampleRenderTarget(Rt),se.updateRenderTargetMipmap(Rt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ee=0,fn=k.length;Ee<fn;Ee++){let Xe=k[Ee],{object:Ge,geometry:Dn,material:Vt,group:Gn}=Xe;if(Vt.side===gn&&Ge.layers.test(q.layers)){let De=Vt.side;Vt.side=Ln,Vt.needsUpdate=!0,ap(Ge,J,q,Dn,Vt,Gn),Vt.side=De,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(se.updateMultisampleRenderTarget(Rt),se.updateRenderTargetMipmap(Rt))}I.setRenderTarget(Et,Ut,Xt),I.setClearColor(K,pt),we!==void 0&&(q.viewport=we),I.toneMapping=ae}function Cl(T,k,J){let q=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Rt=T.length;$<Rt;$++){let kt=T[$],{object:Et,geometry:Ut,group:Xt}=kt,ae=kt.material;ae.allowOverride===!0&&q!==null&&(ae=q),Et.layers.test(J.layers)&&ap(Et,k,J,Ut,ae,Xt)}}function ap(T,k,J,q,$,Rt){U!==null&&$.isNodeMaterial&&U.setObject(T,$),T.onBeforeRender(I,k,J,q,$,Rt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(I,k,J,q,T,Rt),$.transparent===!0&&$.side===gn&&$.forceSinglePass===!1?($.side=Ln,$.needsUpdate=!0,I.renderBufferDirect(J,k,q,$,T,Rt),$.side=Vs,$.needsUpdate=!0,I.renderBufferDirect(J,k,q,$,T,Rt),$.side=gn):I.renderBufferDirect(J,k,q,$,T,Rt),T.onAfterRender(I,k,J,q,$,Rt)}function op(T){let k=0;for(let J of T)J.texture!==null&&k++;return k}function Ja(T,k,J){k.isScene!==!0&&(k=ve);let q=Qt.get(T),$=_.state.lights,Rt=_.state.shadowsArray,kt=$.state.version,Et=at.getParameters(T,$.state,Rt,k,J,_.state.lightProbeGridArray),Ut=at.getProgramCacheKey(Et),Xt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let ae=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=N.get(T.envMap||q.environment,ae),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",Oe),Xt=new Map,q.programs=Xt,q.programVariants=new Map);let we=Xt.get(Ut);if(we!==void 0){if(q.currentProgram===we&&q.lightsStateVersion===kt)return cp(T,Et),we}else Et.uniforms=at.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,J,Et),T.onBeforeCompile(Et,I),we=at.acquireProgram(Et,Ut),Xt.set(Ut,we),q.uniforms=Et.uniforms;let Gt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=it.uniform),cp(T,Et),q.needsLights=fx(T),q.lightsStateVersion=kt,q.needsLights&&(Gt.ambientLightColor.value=$.state.ambient,Gt.lightProbe.value=$.state.probe,Gt.sunLights.value=$.state.sun,Gt.sunLightShadows.value=$.state.sunShadow,Gt.directionalLights.value=$.state.directional,Gt.directionalLightShadows.value=$.state.directionalShadow,Gt.spotLights.value=$.state.spot,Gt.spotLightShadows.value=$.state.spotShadow,Gt.rectAreaLights.value=$.state.rectArea,Gt.ltc_1.value=$.state.rectAreaLTC1,Gt.ltc_2.value=$.state.rectAreaLTC2,Gt.pointLights.value=$.state.point,Gt.pointLightShadows.value=$.state.pointShadow,Gt.hemisphereLights.value=$.state.hemi,Gt.sunShadowMatrix.value=$.state.sunShadowMatrix,Gt.sunShadowCascade.value=$.state.sunShadowCascade,Gt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Gt.spotLightMatrix.value=$.state.spotLightMatrix,Gt.spotLightMap.value=$.state.spotLightMap,Gt.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=op(_.state.lightProbeGridArray),q.currentProgram=we,q.uniformsList=null,we}function cx(T,k,J,q,$){let Rt=Qt.get(T),kt=Rt.currentProgram.id+","+q+","+$,Et=Rt.programVariants.get(kt);return Et===void 0?(Et=Ja(T,k,J),Rt.programVariants.set(kt,Et)):(Rt.currentProgram=Et,Rt.uniformsList=null,Rt.outputColorSpace=q,Rt.toneMapping=$),Et}function lp(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ea.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function cp(T,k){let J=Qt.get(T);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function hx(T,k,J,q,$){k.isScene!==!0&&(k=ve),se.resetTextureUnits();let Rt=k.fog,kt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Et=W===null?I.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Te.workingColorSpace,Ut=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xt=N.get(q.envMap||kt,Ut),ae=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,we=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Gt=!!J.morphAttributes.position,Ee=!!J.morphAttributes.normal,fn=!!J.morphAttributes.color,Xe=Wi;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Xe=I.toneMapping);let Ge=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Dn=Ge!==void 0?Ge.length:0,Vt=Qt.get(q),Gn=_.state.lights;if(yt===!0&&(Ot===!0||T!==X)){let Qe=T===X&&q.id===V;it.setState(q,T,Qe)}let De=!1,er=!1;q.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Gn.state.version||$.isBatchedMesh&&Vt.batching===!1||!$.isBatchedMesh&&Vt.batching===!0||$.isBatchedMesh&&Vt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Vt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Vt.instancing===!1||!$.isInstancedMesh&&Vt.instancing===!0||$.isSkinnedMesh&&Vt.skinning===!1||!$.isSkinnedMesh&&Vt.skinning===!0||$.isInstancedMesh&&Vt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Vt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Vt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Vt.instancingMorph===!1&&$.morphTexture!==null||Vt.envMap!==Xt||q.fog===!0&&Vt.fog!==Rt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==it.numPlanes||Vt.numIntersection!==it.numIntersection)||Vt.vertexAlphas!==ae||Vt.vertexTangents!==we||Vt.morphTargets!==Gt||Vt.morphNormals!==Ee||Vt.morphColors!==fn||Vt.morphTargetsCount!==Dn||Vt.numLightProbeGrids!==op(_.state.lightProbeGridArray)?De=!0:(Vt.outputColorSpace!==Et||Vt.toneMapping!==Xe)&&(er=!0):(De=!0,Vt.__version=q.version);let Nn=Vt.currentProgram;(De===!0||er===!0)&&(Nn=er===!0?cx(q,k,$,Et,Xe):Ja(q,k,$),U&&q.isNodeMaterial&&U.onUpdateProgram(q,Nn,Vt));let Il=!1,Rs=!1,nr=!1,Ce=Nn.getUniforms(),Cn=Vt.uniforms;if(Tt.useProgram(Nn.program)&&(Il=!0,Rs=!0,nr=!0),q.id!==V&&(V=q.id,Rs=!0),Il||X!==T){Tt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ce.setValue(G,"projectionMatrix",T.projectionMatrix),Ce.setValue(G,"viewMatrix",T.matrixWorldInverse);let wn=Ce.map.cameraPosition;wn!==void 0&&wn.setValue(G,oe.setFromMatrixPosition(T.matrixWorld)),He.logarithmicDepthBuffer&&Ce.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ce.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,Rs=!0,nr=!0)}if(Vt.needsLights&&(Gn.state.sunShadowMap.length>0&&Ce.setValue(G,"sunShadowMap",Gn.state.sunShadowMap,se),Gn.state.directionalShadowMap.length>0&&Ce.setValue(G,"directionalShadowMap",Gn.state.directionalShadowMap,se),Gn.state.spotShadowMap.length>0&&Ce.setValue(G,"spotShadowMap",Gn.state.spotShadowMap,se),Gn.state.pointShadowMap.length>0&&Ce.setValue(G,"pointShadowMap",Gn.state.pointShadowMap,se)),$.isSkinnedMesh){Ce.setOptional(G,$,"bindMatrix"),Ce.setOptional(G,$,"bindMatrixInverse");let Qe=$.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ce.setValue(G,"boneTexture",Qe.boneTexture,se))}$.isBatchedMesh&&(Ce.setOptional(G,$,"batchingTexture"),Ce.setValue(G,"batchingTexture",$._matricesTexture,se),Ce.setOptional(G,$,"batchingIdTexture"),Ce.setValue(G,"batchingIdTexture",$._indirectTexture,se),Ce.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&Ce.setValue(G,"batchingColorTexture",$._colorsTexture,se));let Si=J.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&st.update($,J,Nn),(Rs||Vt.receiveShadow!==$.receiveShadow)&&(Vt.receiveShadow=$.receiveShadow,Ce.setValue(G,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Cn.envMapIntensity.value=k.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=wS()),Rs){if(Ce.setValue(G,"toneMappingExposure",I.toneMappingExposure),Vt.needsLights&&ux(Cn,nr),Rt&&q.fog===!0&&vt.refreshFogUniforms(Cn,Rt),vt.refreshMaterialUniforms(Cn,q,gt,Pt,_.state.transmissionRenderTarget[T.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Qe=S,wn=0;for(let ls of _.state.lightProbeGridArray)ls.texture!==null&&(Qe.textures[wn]=ls.texture,Qe.min[wn]=ls.boundingBox.min,Qe.max[wn]=ls.boundingBox.max,Qe.resolution[wn]=ls.resolution,wn++);for(let ls in Qe)Qe[ls].length=wn;Cn.probesSH.value=Qe.textures,Cn.probesMin.value=Qe.min,Cn.probesMax.value=Qe.max,Cn.probesResolution.value=Qe.resolution}Ea.upload(G,lp(Vt),Cn,se)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ea.upload(G,lp(Vt),Cn,se),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ce.setValue(G,"center",$.center),Ce.setValue(G,"modelViewMatrix",$.modelViewMatrix),Ce.setValue(G,"normalMatrix",$.normalMatrix),Ce.setValue(G,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let Qe=q.uniformsGroups;for(let wn=0,ls=Qe.length;wn<ls;wn++){let up=Qe[wn];Zt.update(up,Nn),Zt.bind(up,Nn)}}return Nn}function ux(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function fx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,k,J){let q=Qt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Qt.get(T.texture).__webglTexture=k,Qt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let J=Qt.get(T);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,J=0){W=T,z=k,H=J;let q=null,$=!1,Rt=!1;if(T){let Et=Qt.get(T);if(Et.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(G.FRAMEBUFFER,Et.__webglFramebuffer),Y.copy(T.viewport),ft.copy(T.scissor),It=T.scissorTest,Tt.viewport(Y),Tt.scissor(ft),Tt.setScissorTest(It),V=-1;return}else if(Et.__webglFramebuffer===void 0)se.setupRenderTarget(T);else if(Et.__hasExternalTextures)se.rebindTextures(T,Qt.get(T.texture).__webglTexture,Qt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ae=T.depthTexture;if(Et.__boundDepthTexture!==ae){if(ae!==null&&Qt.has(ae)&&(T.width!==ae.image.width||T.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(T)}}let Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Rt=!0);let Xt=Qt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[k])?q=Xt[k][J]:q=Xt[k],$=!0):T.samples>0&&se.useMultisampledRTT(T)===!1?q=Qt.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[J]:q=Xt,Y.copy(T.viewport),ft.copy(T.scissor),It=T.scissorTest}else Y.copy(qt).multiplyScalar(gt).floor(),ft.copy(me).multiplyScalar(gt).floor(),It=ye;if(J!==0&&(q=D),Tt.bindFramebuffer(G.FRAMEBUFFER,q)&&Tt.drawBuffers(T,q),Tt.viewport(Y),Tt.scissor(ft),Tt.setScissorTest(It),$){let Et=Qt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,Et.__webglTexture,J)}else if(Rt){let Et=k;for(let Ut=0;Ut<T.textures.length;Ut++){let Xt=Qt.get(T.textures[Ut]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ut,Xt.__webglTexture,J,Et)}}else if(T!==null&&J!==0){let Et=Qt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Et.__webglTexture,J)}V=-1};function hp(T){let k=Qt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=He.textureFormatReadable(T.format),k.__typeReadable=He.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,J,q,$,Rt,kt,Et=0){if(!(T&&T.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Qt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Ut=Ut[kt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){Tt.bindFramebuffer(G.FRAMEBUFFER,Ut);try{let Xt=T.textures[Et],ae=Xt.format,we=Xt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Et);let Gt=hp(Xt);if(Gt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&J>=0&&J<=T.height-$&&G.readPixels(k,J,q,$,mt.convert(ae),mt.convert(we),Rt)}finally{let Xt=W!==null?Qt.get(W).__webglFramebuffer:null;Tt.bindFramebuffer(G.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,k,J,q,$,Rt,kt,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Qt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Ut=Ut[kt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if(k>=0&&k<=T.width-q&&J>=0&&J<=T.height-$){Tt.bindFramebuffer(G.FRAMEBUFFER,Ut);let Xt=T.textures[Et],ae=Xt.format,we=Xt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Et);let Gt=hp(Xt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ee),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),G.readPixels(k,J,q,$,mt.convert(ae),mt.convert(we),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let fn=W!==null?Qt.get(W).__webglFramebuffer:null;Tt.bindFramebuffer(G.FRAMEBUFFER,fn);let Xe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await I0(G,Xe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ee),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ee),G.deleteSync(Xe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,J=0){let q=Math.pow(2,-J),$=Math.floor(T.image.width*q),Rt=Math.floor(T.image.height*q),kt=k!==null?k.x:0,Et=k!==null?k.y:0;se.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,kt,Et,$,Rt),Tt.unbindTexture()},this.copyTextureToTexture=function(T,k,J=null,q=null,$=0,Rt=0){let kt,Et,Ut,Xt,ae,we,Gt,Ee,fn,Xe=T.isCompressedTexture?T.mipmaps[Rt]:T.image;if(J!==null)kt=J.max.x-J.min.x,Et=J.max.y-J.min.y,Ut=J.isBox3?J.max.z-J.min.z:1,Xt=J.min.x,ae=J.min.y,we=J.isBox3?J.min.z:0;else{let Ce=Math.pow(2,-$);kt=Math.floor(Xe.width*Ce),Et=Math.floor(Xe.height*Ce),T.isDataArrayTexture?Ut=Xe.depth:T.isData3DTexture?Ut=Math.floor(Xe.depth*Ce):Ut=1,Xt=0,ae=0,we=0}q!==null?(Gt=q.x,Ee=q.y,fn=q.z):(Gt=0,Ee=0,fn=0);let Ge=mt.convert(k.format),Dn=mt.convert(k.type),Vt;k.isData3DTexture?(se.setTexture3D(k,0),Vt=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(se.setTexture2DArray(k,0),Vt=G.TEXTURE_2D_ARRAY):(se.setTexture2D(k,0),Vt=G.TEXTURE_2D),Tt.activeTexture(G.TEXTURE0),Tt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),Tt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Tt.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let Gn=Tt.getParameter(G.UNPACK_ROW_LENGTH),De=Tt.getParameter(G.UNPACK_IMAGE_HEIGHT),er=Tt.getParameter(G.UNPACK_SKIP_PIXELS),Nn=Tt.getParameter(G.UNPACK_SKIP_ROWS),Il=Tt.getParameter(G.UNPACK_SKIP_IMAGES);Tt.pixelStorei(G.UNPACK_ROW_LENGTH,Xe.width),Tt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xe.height),Tt.pixelStorei(G.UNPACK_SKIP_PIXELS,Xt),Tt.pixelStorei(G.UNPACK_SKIP_ROWS,ae),Tt.pixelStorei(G.UNPACK_SKIP_IMAGES,we);let Rs=T.isDataArrayTexture||T.isData3DTexture,nr=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Ce=Qt.get(T),Cn=Qt.get(k),Si=Qt.get(Ce.__renderTarget),Qe=Qt.get(Cn.__renderTarget);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,Si.__webglFramebuffer),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let wn=0;wn<Ut;wn++)Rs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qt.get(T).__webglTexture,$,we+wn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qt.get(k).__webglTexture,Rt,fn+wn)),G.blitFramebuffer(Xt,ae,Xt+kt,ae+Et,Gt,Ee,Gt+kt,Ee+Et,G.DEPTH_BUFFER_BIT,G.NEAREST);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||Qt.has(T)){let Ce=Qt.get(T),Cn=Qt.get(k);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,R),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let Si=0;Si<Ut;Si++)Rs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ce.__webglTexture,$,we+Si):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ce.__webglTexture,$),nr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Cn.__webglTexture,Rt,fn+Si):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Cn.__webglTexture,Rt),$!==0?G.blitFramebuffer(Xt,ae,Xt+kt,ae+Et,Gt,Ee,Gt+kt,Ee+Et,G.COLOR_BUFFER_BIT,G.NEAREST):nr?G.copyTexSubImage3D(Vt,Rt,Gt,Ee,fn+Si,Xt,ae,kt,Et):G.copyTexSubImage2D(Vt,Rt,Gt,Ee,Xt,ae,kt,Et);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else nr?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Vt,Rt,Gt,Ee,fn,kt,Et,Ut,Ge,Dn,Xe.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Vt,Rt,Gt,Ee,fn,kt,Et,Ut,Ge,Xe.data):G.texSubImage3D(Vt,Rt,Gt,Ee,fn,kt,Et,Ut,Ge,Dn,Xe):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,Gt,Ee,kt,Et,Ge,Dn,Xe.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,Gt,Ee,Xe.width,Xe.height,Ge,Xe.data):G.texSubImage2D(G.TEXTURE_2D,Rt,Gt,Ee,kt,Et,Ge,Dn,Xe);Tt.pixelStorei(G.UNPACK_ROW_LENGTH,Gn),Tt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,De),Tt.pixelStorei(G.UNPACK_SKIP_PIXELS,er),Tt.pixelStorei(G.UNPACK_SKIP_ROWS,Nn),Tt.pixelStorei(G.UNPACK_SKIP_IMAGES,Il),Rt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Vt),Tt.unbindTexture()},this.initRenderTarget=function(T){Qt.get(T).__webglFramebuffer===void 0&&se.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?se.setTextureCube(T,0):T.isData3DTexture?se.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?se.setTexture2DArray(T,0):se.setTexture2D(T,0),Tt.unbindTexture()},this.resetState=function(){z=0,H=0,W=null,Tt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};function al(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new $e;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let f=n[u],h=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,f=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=ym(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][h]);let m=ym(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function ym(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new pn(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<e;m++){let v=u.getComponent(h,m);o.setComponent(h+f,m,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var ol=new B;function yi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ol.copy(t),ol[i]=0,ol.normalize();let c=.5*a/(a+o),u=1-ol.angleTo(n)/l;return Math.sign(ol[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Bh=class n extends ze{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,u=new B(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,v=new B,g=.5/a;for(let x=0,y=0;x<f.length;x+=3,y+=2)switch(l.fromArray(f,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[x+0]=u.x*Math.sign(l.x)+c.x*r,f[x+1]=u.y*Math.sign(l.y)+c.y*r,f[x+2]=u.z*Math.sign(l.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/m)){case 0:v.set(1,0,0),d[y+0]=yi(v,c,"z","y",r,i),d[y+1]=1-yi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-yi(v,c,"z","y",r,i),d[y+1]=1-yi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-yi(v,c,"x","z",r,t),d[y+1]=yi(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[y+0]=1-yi(v,c,"x","z",r,t),d[y+1]=1-yi(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[y+0]=1-yi(v,c,"x","y",r,t),d[y+1]=1-yi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=yi(v,c,"x","y",r,t),d[y+1]=1-yi(v,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var kh=class extends Ns{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ze;t.deleteAttribute("uv");let e=new _s({side:Ln}),i=new _s,s=new Ri(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ft(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Pn(t,i,6),o=new Ve;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ft(t,Ra(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ft(t,Ra(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ft(t,Ra(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Ft(t,Ra(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Ft(t,Ra(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Ft(t,Ra(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ra(n){return new rn({color:0,emissive:16777215,emissiveIntensity:n})}var Qi=7,Ht=()=>{Qi|=0,Qi=Qi+1831565813|0;let n=Math.imul(Qi^Qi>>>15,1|Qi);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},C=(n,t)=>n+Ht()*(t-n),cn=n=>n[Math.floor(Ht()*n.length)],Be=(n,t,e)=>Math.max(t,Math.min(e,n)),Sn=(n,t,e)=>{let i=Be((e-n)/(t-n),0,1);return i*i*(3-2*i)},Cr=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),zn=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),ie=B;function Ji(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new ma(s);return r.magFilter=r.minFilter=sn,r.generateMipmaps=!1,r.colorSpace=Wn,i&&(r.wrapS=r.wrapT=sa,r.repeat.set(i[0],i[1])),r}var TS=(n,t,e,i,s,r)=>{n.fillStyle=i,n.fillRect(0,0,t,e);for(let a=0;a<r;a++)n.fillStyle=cn(s),n.fillRect(Math.floor(C(0,t)),Math.floor(C(0,e)),1,1)},Lt=(n,t={})=>new rn({color:n,flatShading:!0,...t}),ct=(n,t,e,i)=>{let s=Math.min(n,t,e);return new Ft(s<.07?new ze(n,t,e):new Bh(n,t,e,2,Math.min(s*.24,.14)),i)},Jt=new Ve,vi=new _t,Xs=new _n,Ir=new ie(0,1,0),Sr=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function xl(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Sr(e,i),c=Sr(e+1,i),u=Sr(e,i+1),f=Sr(e+1,i+1);return l+(c-l)*a+(u-l)*o+(l-c-u+f)*a*o}var qf=(n,t)=>xl(n,t)*.55+xl(n*2.1+5,t*2.1-3)*.3+xl(n*4.3-7,t*4.3+1)*.15,za={t:{value:0},car:{value:new ie(0,-99,0)},k:{value:1}};function vm(n,t,e=1){return n.onBeforeCompile=i=>{i.uniforms.wT=za.t,i.uniforms.wCar=za.car,i.uniforms.wK=za.k,i.uniforms.wAmp={value:e},i.vertexShader=`uniform float wT, wK, wAmp; uniform vec3 wCar;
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
      gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>"wind-"+t,n}var hi={off:{value:new ht},tex:null,k:{value:.3}};function AS(n){return n.onBeforeCompile=t=>{t.uniforms.cTex={value:hi.tex},t.uniforms.cOff=hi.off,t.uniforms.cK=hi.k,t.vertexShader=`varying vec2 vCw;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vCw = (modelMatrix * vec4(transformed, 1.0)).xz;`),t.fragmentShader=`uniform sampler2D cTex; uniform vec2 cOff; uniform float cK; varying vec2 vCw;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float cl = texture2D(cTex, vCw / 90.0 + cOff).r; diffuseColor.rgb *= 1.0 - cK * smoothstep(0.5, 0.72, cl);`)},n.customProgramCacheKey=()=>"cloud",n}var Ba={moss:{value:new _t("#4a5a2a")},mud:{value:new _t("#5a4630")},carInv:{value:new de}};function cg(n,t=!1,e=1){return!n||!n.userData||n.userData.grime||n.isMeshBasicMaterial||n.transparent||(n.userData.grime=!0,n.onBeforeCompile=i=>{i.uniforms.cTex={value:hi.tex},i.uniforms.cOff=hi.off,i.uniforms.cK=hi.k,i.uniforms.mossC=Ba.moss,i.uniforms.mudC=Ba.mud,i.uniforms.carInv=Ba.carInv,i.vertexShader=`uniform mat4 carInv; varying vec3 vGp; varying vec3 vGn;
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
 }`)},n.customProgramCacheKey=()=>"grime"+(t?"L":"W")+e),n}var Sl=document.getElementById("game"),ns=new Fh({canvas:Sl,antialias:!1});ns.shadowMap.enabled=!0;ns.shadowMap.type=ur;var Fe=new Ns;Fe.background=new _t("#5f9440");var Bn=new Gs(-1,1,1,-1,.1,300),RS=2,Zs=22,Pr=Math.PI/4,hg=Pr,Yf=Dh.degToRad(50);{let n=new Ta(ns);Fe.environment=n.fromScene(new kh,.04).texture,Fe.environmentIntensity=.55,n.dispose()}var Er=new Xo(16777215,4473924,1.2);Fe.add(Er);var Mi=new Yo(16777215,2.4);Mi.castShadow=!0;Mi.shadow.mapSize.set(2048,2048);Object.assign(Mi.shadow.camera,{left:-28,right:28,top:28,bottom:-28,near:1,far:110});Mi.shadow.bias=-8e-4;Fe.add(Mi,Mi.target);var Id={wasteland:{bg:"#8d8a6a",sky:"#aab4c6",gnd:"#4a4436",hemiI:.8,sun:"#ffcf96",sunI:2.5,sunDir:[-19,14,11],grass:"#8c8a5c",dirt:"#8f7a5c",rut:"#6a5640",ramp:"#ad9574",dust:"#a8957a",skid:"#3a2e22",grip:.9,powder:!0,trees:{dead:.5,pine:.3,round:.2},leaf:["#45553a","#3c4b33","#4f5a3c"],leaf2:["#6a6a3a","#5a5f36","#7a6a3a"],birchLeaf:["#7a7a42"],bush:["#6a6a40","#5a5a38","#7a6e44"],rock:"#8a8580",tuft:"#7a7a48",tufts:.7,flowers:0,water:"#5a6a58",sand:"#9a8a6a",wheat:["#a89a5a","#988a4a","#b0a060"],roof:"#5a4a42",wall:"#b8ad98",stone:"#7a7670",barn:"#5a3a30",fog:"#aaa58c"},normal:{bg:"#5f9440",sky:"#b4c8e6",gnd:"#4d6b30",hemiI:.8,sun:"#ffdcaa",sunI:2.8,sunDir:[-17,15,10],grass:"#6aa646",dirt:"#b48d5c",rut:"#94703f",ramp:"#dcbb86",dust:"#d8c49a",skid:"#4a3420",grip:1,powder:!1,trees:{pine:.45,round:.4,birch:.15},leaf:["#2f6b3a","#3a7d43","#285e33"],leaf2:["#3f8a3c","#4f9a40","#5aa04a"],birchLeaf:["#8fbf4a","#a6c95a"],bush:["#3f8a3c","#4c9a44"],rock:"#a3a3ae",tuft:"#4f8a35",tufts:1,flowers:1,water:"#4d8fb4",sand:"#cdbb8a",wheat:["#e3c25c","#d4ac44","#efd373","#c99b3a"],roof:"#b8683b",wall:"#eee2c6",stone:"#8d8e96",barn:"#9c3b2b"},snow:{bg:"#dfe8ef",sky:"#9fb4dc",gnd:"#8a9bb4",hemiI:.9,sun:"#ffe4c4",sunI:2.3,sunDir:[-17,14,10],grass:"#eef3f7",dirt:"#c9d3dc",rut:"#a4b1be",ramp:"#ffffff",dust:"#ffffff",skid:"#8d9cab",grip:.55,powder:!0,trees:{pine:.8,dead:.2},leaf:["#2c5a40","#335f47","#264f38"],leaf2:["#2c5a40"],birchLeaf:["#2c5a40"],bush:["#e4ebf0","#d5dee6"],rock:"#8e98a8",tuft:"#ffffff",tufts:0,flowers:0,water:"#bfe3f2",sand:"#dde6ec",wheat:["#d9d2bd","#e8e2d0","#cfc6ab"],roof:"#7a4a32",wall:"#e6dcc6",stone:"#8a909c",barn:"#8e3626",snowCap:!0,ice:!0,weather:"snow",fog:"#e9f0f5"},desert:{bg:"#e6c88f",sky:"#c9cce0",gnd:"#b08a50",hemiI:.85,sun:"#ffd8a0",sunI:3,sunDir:[-15,17,9],grass:"#e2c387",dirt:"#c99a5e",rut:"#a87a45",ramp:"#f0d9a8",dust:"#e8cf98",skid:"#9a7040",grip:.85,powder:!0,trees:{cactus:.7,dead:.3},leaf:["#5f8f4a"],leaf2:["#5f8f4a"],birchLeaf:["#5f8f4a"],cactus:["#5f8f4a","#6a9a52","#567f42"],bush:["#a88a52","#9a7a45"],rock:"#c98b5a",tuft:"#b59a5a",tufts:.5,flowers:0,water:"#3f9ab0",sand:"#f0dcae",wheat:["#c9a86a","#b8955a"],roof:"#c27a4a",wall:"#e2c49a",stone:"#c49a6c",barn:"#b5653d"},rain:{bg:"#53654f",sky:"#98a8bc",gnd:"#3a4a34",hemiI:1,sun:"#c8d4e0",sunI:.95,sunDir:[-10,20,11],grass:"#557f40",dirt:"#77583a",rut:"#523b26",ramp:"#94775a",dust:"#6b5134",skid:"#2e2014",grip:.7,powder:!1,trees:{pine:.5,round:.5},leaf:["#25553a","#2d5f3f"],leaf2:["#2f6e30","#386f34"],birchLeaf:["#6f9a3a"],bush:["#2f6e30","#386f34"],rock:"#80848c",tuft:"#3f6e2c",tufts:1,flowers:.3,water:"#456f88",sand:"#8f8466",wheat:["#b89b48","#a88a3e"],roof:"#8a4e30",wall:"#d6ccb4",stone:"#74767e",barn:"#7e2f24",weather:"rain",fog:"#6a7a72",puddles:!0},sunset:{bg:"#c98a5a",sky:"#9a8cc0",gnd:"#4a3a40",hemiI:.75,sun:"#ff9a52",sunI:3,sunDir:[-26,10,13],grass:"#7f9a42",dirt:"#b8875a",rut:"#8e6440",ramp:"#e0b383",dust:"#e0b88a",skid:"#5a3a22",grip:1,powder:!1,trees:{round:.45,pine:.35,birch:.2},leaf:["#3d5e34","#46663a"],leaf2:["#d9822b","#c4532a","#e0a030","#b8452a"],birchLeaf:["#f0c040","#e8a830"],bush:["#b8692e","#8a7a35"],rock:"#a89a9a",tuft:"#8a8a3a",tufts:1,flowers:1,water:"#5a7fa0",sand:"#d8b88a",wheat:["#e8b850","#d89a40"],roof:"#a85a35",wall:"#f0dcc0",stone:"#8a8088",barn:"#a03a28"}},Fi="wasteland";try{let n=localStorage.getItem("zombie-theme");Id[n]&&(Fi=n)}catch{}var rt=Id[Fi],he={x0:6,x1:13,z0:-3,z1:4},Ke={x:-9,z:-6,r:3},$t=115,An=n=>62+12*Math.sin(2*n)+7*Math.cos(3*n+.5)+3*Math.sin(5*n+1),ka=[.35,1.35,2.3,3.05,-2.05,-1],hd=1.8,ug=n=>n>-7&&n<0?hd*Math.pow((n+7)/7,1.4):n>=0&&n<1.6?hd*(1-n/1.6):0,CS=(n,t)=>2.2*Math.sin(n*.045+1)*Math.cos(t*.04-.5)+.9*Math.sin(n*.11+t*.09)+.35*Math.sin(n*.27-t*.23)+.15*Math.sin(n*.6+t*.5);function qs(n,t){let e=Math.atan2(t,n);return{th:e,w:Sn(4.8,2.8,Math.abs(Math.hypot(n,t)-An(e)))}}function ud(n,t){let e=Math.max(he.x0-n,0,n-he.x1),i=Math.max(he.z0-t,0,t-he.z1);return Sn(6,9.5,Math.hypot(n,t))*Sn(2.5,6,Math.hypot(e,i))*Sn(Ke.r+.8,Ke.r+3.5,Math.hypot(n-Ke.x,t-Ke.z))}var Ha={rz:n=>34+22*Math.sin(n*.024+.4)+6*Math.sin(n*.061),rzp:n=>22*.024*Math.cos(n*.024+.4)+6*.061*Math.cos(n*.061)},is=(n,t)=>Math.abs(t-Ha.rz(n))/Math.hypot(1,Ha.rzp(n)),fg=(n,t)=>1.6*(.3+.7*(1-qs(n,t).w)),bl=-.75,Mm=An(bl)+28,ke=[-Math.cos(bl),-Math.sin(bl)],Ks=[-ke[1],ke[0]],Es={x:Math.cos(bl)*Mm,z:Math.sin(bl)*Mm,GA:11,GW:7.6},as={x:Es.x-ke[0]*5,z:Es.z-ke[1]*5},Qs=(n,t)=>{let e=n-Es.x,i=t-Es.z;return[e*ke[0]+i*ke[1],e*Ks[0]+i*Ks[1]]},ln=(n,t)=>[Es.x+ke[0]*n+Ks[0]*t,Es.z+ke[1]*n+Ks[1]*t];function Ga(n,t){let e=n-as.x,i=t-as.z,s=e*ke[0]+i*ke[1],r=e*Ks[0]+i*Ks[1],a=Math.hypot(s/24,r/21);if(a>1.05)return 0;let[o,l]=Qs(n,t),c=Sn(8.6,6.4,Math.abs(l))*Sn(-10.5,-8,o);return(17+3*Math.sin(n*.3)*Math.cos(t*.27))*Sn(1,.6,a)*(1-c)}var ui={x:Math.cos(2)*(An(2)+30),z:Math.sin(2)*(An(2)+30),h:9,r:16},IS=(n,t)=>ui.h*Math.exp(-((n-ui.x)**2+(t-ui.z)**2)/(ui.r*ui.r)),Wa={x:Math.cos(3)*96,z:Math.sin(3)*96};function dg(n,t){let{th:e,w:i}=qs(n,t),s=An(e),r=CS(n,t)*(1-.7*i)+i*.09*(1+Math.sin(e*80));for(let l of ka)r+=i*ug(Cr(e,l)*s);let a=Math.max(Math.abs(n),Math.abs(t));r+=Sn(88,128,a)*7*(.65+.35*Math.sin(n*.07)*Math.cos(t*.06)),r+=Ga(n,t)+IS(n,t);let o=is(n,t);return o<6&&(r-=fg(n,t)*Sn(5.2,2.4,o)),r*ud(n,t)}var pg=[];function Wt(n,t){let e=dg(n,t);for(let i of pg){let s=n-i.x,r=t-i.z;s*s+r*r<(i.r+3.5)**2&&(e=i.h+(e-i.h)*Sn(i.r,i.r+3.5,Math.hypot(s,r)))}return e}var fi=[{type:"massif",x:as.x,z:as.z,size:25},{type:"hill",x:ui.x,z:ui.z,size:15},{type:"palms",x:Wa.x,z:Wa.z,size:13},{type:"house",x:0,z:0,size:4.5,rot:0},{type:"cabin",x:-15,z:9,size:3.5,rot:0},{type:"cabin",x:4,z:-16,size:3.5,rot:Math.PI/2},{type:"barn",x:19,z:13,size:5,rot:0},{type:"mbg",x:-26,z:-15,size:5,rot:.5},{type:"kopdes",x:23,z:-21,size:5,rot:-.7},{type:"field",x:9.5,z:.5,size:5},{type:"pond",x:Ke.x,z:Ke.z,size:4}];Qi=101;var mg=(n,t,e)=>Math.abs(Math.hypot(n,t)-An(Math.atan2(t,n)))>e+6;function Ur(n,t,e,i,s){for(let r=0,a=0;r<600&&a<s;r++){let o=C(-Math.PI,Math.PI),l=C(e,i),c=l*Math.cos(o),u=l*Math.sin(o);Math.max(Math.abs(c),Math.abs(u))>$t-10||!mg(c,u,t)||fi.some(f=>Math.hypot(f.x-c,f.z-u)<f.size+t+6)||is(c,u)<t+5||(fi.push({type:n,x:c,z:u,size:t,rot:Ht()<.5?0:Math.PI/2}),a++)}}Ur("ruins",4.5,24,31,2);Ur("watch",2.5,24,31,2);Ur("tower",2.5,82,108,3);Ur("ruins",4.5,82,108,3);Ur("watch",2.5,82,108,3);Ur("barn",5,82,108,2);Ur("cabin",3.5,82,108,4);var $s=[];{let n=new ie(-108,0,-78),t=new ie(108,0,52),e=Math.floor(n.distanceTo(t)/24),i=Math.atan2(t.x-n.x,t.z-n.z);for(let s=0;s<=e;s++){let r=n.x+(t.x-n.x)*s/e,a=n.z+(t.z-n.z)*s/e;if(!mg(r,a,2)||fi.some(l=>Math.hypot(l.x-r,l.z-a)<l.size+5)||Math.hypot(r,a)<22||is(r,a)<6)continue;let o={type:"pylon",x:r,z:a,size:2,rot:i};fi.push(o),$s.push(o)}}for(let n of fi)["field","pond","massif","hill","palms"].includes(n.type)||pg.push({x:n.x,z:n.z,r:n.size+.6,h:dg(n.x,n.z)});var Se=new ne;Fe.add(Se);var Pd=[],fd=[],qh=null,Ss=[],Di=[],ei=[],Hn=[],Lr=[],Yh={},Na=null,Vh=[],Zh=null,le={};function ci(n,t,e,i){Se.add(n),Hn.push({o:n,r:t,m:e,c:i,vx:0,vy:0,vz:0,w:new ie,fly:!1,cd:0})}function bs(n,t,e,i,s){let r=new ie().subVectors(t,n),a=r.length(),o=ct(e,a,e,i);return o.position.copy(n).addScaledVector(r,.5),o.quaternion.setFromUnitVectors(Ir,r.normalize()),s.add(o),o}function Ts(n){n.updateMatrixWorld(!0);let t=new Map;n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);s.clearGroups(),s.applyMatrix4(i.matrixWorld),(t.get(i.material)||t.set(i.material,[]).get(i.material)).push(s),i.geometry.dispose()});let e=new ne;for(let[i,s]of t){i!==le.glass&&i!==le.snow&&cg(i);let r=new Ft(al(s,!1),i);r.castShadow=r.receiveShadow=!0,e.add(r),s.forEach(a=>a.dispose())}return Se.add(e),e}var gg=(n,t,e,i,s,r,a)=>{Math.abs(Math.sin(s))>.5&&([e,i]=[i,e]),Di.push({x0:n-e,x1:n+e,z0:t-i,z1:t+i,h:r+a})};var Sm={cabin:1.5,house:2,ruins:2,watch:1.2,barn:3,mbg:3,kopdes:3,tower:4.5},xg={tower:"#8a8682",watch:"#6a4a30",barn:"#7a3a2a",mbg:"#dfe4ea",kopdes:"#e8e0d4"};function dd(n,t,e,i,s,r){if(n.dead||n.cd>0||ot.over)return!1;n.cd=.4;let a=ot.own,o=a.spike||a.saw?.7:0;n.hp-=.6+(t-7)/5+o,ot.hp-=(3+t*.5)*(a.armor?.5:1)*(kn==="truck"?.6:1),ot.hurtT=.45;let l=xg[n.L.type]||rt.stone;_e(s,A.y+1,r,1.6,8,1.2,l,1.2),$a(s,A.y+1,r,8,6,1);for(let c=0;c<3;c++)_g(s+C(-1,1),r+C(-1,1),e,i,t*.5,l);return A.shake=Math.min(1,.4+t/30),te.crash(t),Za(s,A.y+.4,r,"#ffd9a0",1.4),n.hint||(n.hint=1,dd.told||(dd.told=1,Ue("\u{1F3DA} Bangunan bisa ditabrak sampai runtuh \u2014 tapi mobil ikut rusak & melambat"))),n.hp>0?!1:(PS(n,e,i,t),A.vx*=.5,A.vz*=.5,!0)}function _g(n,t,e,i,s,r){let a=C(.25,.6),o=ct(a,a*.7,a*1.2,Lt(r));o.position.set(n,Wt(n,t)+C(.5,2.5),t),o.rotation.set(C(0,3),C(0,3),0),ci(o,a*.8,.6,r);let l=Hn[Hn.length-1];l.fly=!0,l.cd=.5,l.vx=e*C(.3,.8)*s+C(-2,2),l.vz=i*C(.3,.8)*s+C(-2,2),l.vy=C(3,8),l.w.set(C(-6,6),C(-6,6),C(-6,6))}function PS(n,t,e,i){n.dead=!0;let s=n.L,r=Wt(s.x,s.z),a=xg[s.type]||rt.stone,o=s.type==="tower"||s.type==="watch"?2.4:s.type==="barn"||s.type==="mbg"||s.type==="kopdes"?4:2.8;Di=Di.filter(u=>u.bld!==n),ei=ei.filter(u=>u.bld!==n);for(let u of n.objs)Se.remove(u),u.traverse(f=>f.geometry?.dispose());let l=new ne,c=[Lt(a),le.ruin,Lt("#2e2a28"),le.darkWood];for(let u=0;u<16;u++){let f=C(0,6.28),h=Math.sqrt(Ht())*o,d=s.x+Math.cos(f)*h,m=s.z+Math.sin(f)*h,v=C(.5,1.5),g=ct(v,C(.15,.55)*(1-h/o*.6),v*C(.5,1.2),c[u%4]);g.position.set(d,Wt(d,m)+.1,m),g.rotation.set(C(-.3,.3),C(0,3),C(-.3,.3)),l.add(g)}Ts(l);for(let u=0;u<16;u++)_g(s.x+C(-o,o)*.7,s.z+C(-o,o)*.7,t,e,4+i*.4,u%3?a:"#3a3634");for(let u=0;u<9;u++){let f=C(0,6.28),h=C(0,o);_e(s.x+Math.cos(f)*h,r+C(.5,2.5),s.z+Math.sin(f)*h,2,6,C(1,1.8),u%2?a:"#6a6460",C(1.4,2.2))}for(let u of hn)u.on&&(u.st===0||u.st===3)&&Math.hypot(u.x-s.x,u.z-s.z)<o+1.2&&Nr(u,(u.x-s.x)/o,(u.z-s.z)/o,4);A.shake=1,te.collapse(),Za(s.x,r+.3,s.z,"#d8c8b0",3.2),Ue("\u{1F4A5} Bangunan runtuh!")}function LS(n){for(let t of fd)t.cd>0&&(t.cd-=n)}function DS(n,t){let e=Wt(n.x,n.z),i=new ne;i.position.set(n.x,e,n.z),i.rotation.y=n.rot||0;let{w:s,d:r}=t,a=t.wall,o=Lt("#2e2a28"),l=le.darkWood,c=[[-s/2,-r/2,s/2,-r/2],[s/2,-r/2,s/2,r/2],[s/2,r/2,-s/2,r/2],[-s/2,r/2,-s/2,-r/2]];for(let[h,d,m,v]of c)for(let g=0;g<4;g++){if(Ht()<.2)continue;let x=d===v,y=Math.abs(x?m-h:v-d)/4,M=C(.7,2.9),S=h+(m-h)*(g+.5)/4,E=d+(v-d)*(g+.5)/4,_=ct(x?y-.05:.3,M,x?.3:y-.05,Ht()<.3?o:a);_.position.set(S,M/2,E),i.add(_)}for(let h=0;h<3;h++){let d=ct(.18,.18,r*C(.6,1.1),l);d.position.set(C(-s/3,s/3),C(.3,1.6),C(-.4,.4)),d.rotation.set(C(-.5,.5),C(-.3,.3),C(-.6,.6)),i.add(d)}let u=ct(s*.7,.15,r*.6,le.roof||o);u.position.set(C(-.5,.5),.5,C(-.4,.4)),u.rotation.set(C(.2,.45),0,C(-.3,.3)),i.add(u);let f=ct(s,.06,r,o);f.position.y=.03,i.add(f),Ts(i),gg(n.x,n.z,s/2+.2,r/2+.2,n.rot||0,e,3);for(let h=0;h<6;h++){let d=C(0,6.28),m=C(s*.6,s*.9),v=n.x+Math.cos(d)*m,g=n.z+Math.sin(d)*m,x=C(.25,.5),y=ct(x,x*.7,x*1.2,Ht()<.5?o:a);y.position.set(v,Wt(v,g)+x*.3,g),y.rotation.y=C(0,6),ci(y,x*.8,.6,"#6a6460")}}function NS(n){return Ji(64,32,t=>{n==="mbg"?(t.fillStyle="#f4f1e6",t.fillRect(0,0,64,32),t.fillStyle="#1f5fa8",t.fillRect(0,0,64,5),t.fillRect(0,27,64,5),t.fillStyle="#1f5fa8",t.beginPath(),t.arc(13,16,9,0,7),t.fill(),t.fillStyle="#f4f1e6",t.beginPath(),t.arc(13,15,6,0,Math.PI),t.fill(),t.fillStyle="#e0a020",t.fillRect(11,9,4,4),t.fillStyle="#1f2a44",t.font="bold 13px monospace",t.fillText("MBG",25,17),t.font="bold 6px monospace",t.fillText("DAPUR GIZI",25,25)):(t.fillStyle="#f4f1e6",t.fillRect(0,0,64,32),t.fillStyle="#c62828",t.fillRect(0,0,64,16),t.fillStyle="#ffffff",t.font="bold 11px monospace",t.fillText("KOPDES",6,12),t.fillStyle="#c62828",t.font="bold 6px monospace",t.fillText("MERAH PUTIH",8,25),t.fillStyle="#e0a020",t.fillRect(52,19,8,8),t.fillStyle="#c62828",t.fillRect(54,21,4,4)),t.fillStyle="rgba(60,40,30,.45)";for(let e=0;e<26;e++)t.fillRect(e*37%64,e*23%32,1+e%3,1);t.fillStyle="rgba(30,20,15,.6)",t.fillRect(44,0,3,9),t.fillRect(4,22,7,2)})}function bm(n,t){let e=Wt(n.x,n.z),i=new ne;i.position.set(n.x,e,n.z),i.rotation.y=n.rot;let s=Lt(t==="mbg"?"#dfe4ea":"#e8e0d4"),r=Lt(t==="mbg"?"#1f5fa8":"#c62828"),a=Lt("#2e2a28"),o=8,l=5.5;for(let d=0;d<6;d++){let m=[3.2,2.4,1.2,3,.8,2.6][d],v=-o/2+(d+.5)*o/6;zt(i,ct(o/6-.05,m,.35,d===2?a:s),v,m/2,l/2),m>2&&zt(i,ct(o/6-.05,.3,.4,r),v,Math.min(m,2.4)-.2,l/2+.02)}for(let d of[-1,1])for(let m=0;m<3;m++){let v=C(.8,3),g=-l/2+(m+.5)*l/3;zt(i,ct(.35,v,l/3-.05,Ht()<.3?a:s),d*o/2,v/2,g)}for(let d=0;d<4;d++){let m=C(.5,1.8),v=-o/2+(d+.5)*o/4;d!==1&&zt(i,ct(o/4-.05,m,.35,s),v,m/2,-l/2)}zt(i,ct(o*.8,.2,l*.7,Lt("#7a7f86")),.4,.7,0,.35,0,.15),zt(i,ct(o,.06,l,a),0,.03,0);let c=new rn({map:NS(t)}),u=Lt("#3a3c40"),f=Lt("#5a5f66"),h=new ne;h.position.copy(i.position),h.rotation.copy(i.rotation),h.userData.keep=1,Se.add(h);for(let[d,m,v,g]of[[-o/2-1.2,l/2+1.6,0,t==="mbg"?.08:-.12],[o/2+1.6,l/2-1.2,Math.PI/2,t==="mbg"?-.1:.06]]){let x=new ne;x.position.set(d,0,m),x.rotation.set(0,v,g),h.add(x);for(let y of[-1.5,1.5])zt(x,ct(.14,3.8,.14,f),y,1.9,0);zt(x,new Ft(new ze(3.8,1.9,.1),[u,u,u,u,c,c]),0,3.2,.1)}for(let d of[i,h])d.traverse(m=>{m.isMesh&&(m.castShadow=m.receiveShadow=!0)});Se.add(i),gg(n.x,n.z,o/2+.3,l/2+.3,Math.abs(Math.sin(n.rot))>.5?Math.PI/2:0,e,3.2);for(let d=0;d<8;d++){let m=C(0,6.28),v=C(5,7),g=n.x+Math.cos(m)*v,x=n.z+Math.sin(m)*v,y=C(.25,.55),M=ct(y,y*.7,y*1.2,Ht()<.5?s:a);M.position.set(g,Wt(g,x)+y*.3,x),M.rotation.y=C(0,6),ci(M,y*.8,.6,"#8a8682")}}function US(n){let t=Wt(n.x,n.z),e=new ne;e.position.set(n.x,t,n.z);let i=Math.max(5,n.size*1.5),s=Math.max(4,n.size*1.2),r=.55,a=[[-i/2,-s/2,i/2,-s/2],[i/2,-s/2,i/2,s/2],[i/2,s/2,-i/2,s/2],[-i/2,s/2,-i/2,-s/2]];for(let[o,l,c,u]of a)for(let f=0;f<3;f++){if(Ht()<.25)continue;let h=C(.6,3.4),d=o+(c-o)*(f+.5)/3,m=l+(u-l)*(f+.5)/3,v=l===u,g=v?Math.abs(c-o)/3-.1:r,x=v?r:Math.abs(u-l)/3-.1,y=ct(g,h+1,x,le.ruin);if(y.position.set(d,(h-1)/2,m),e.add(y),Ht()<.5){let M=ct(g*.5,.35,x,le.ruin);M.position.set(d+(v?g*.25:0),h+.17,m+(v?0:x*.25)),e.add(M)}if(rt.snowCap){let M=ct(g+.05,.1,x+.05,le.snow);M.position.set(d,h+.05,m),e.add(M)}Di.push({x0:n.x+d-g/2,x1:n.x+d+g/2,z0:n.z+m-x/2,z1:n.z+m+x/2,h:t+h})}Ts(e);for(let o=0;o<9;o++){let l=C(0,6.28),c=C(3,5.5),u=n.x+Math.cos(l)*c,f=n.z+Math.sin(l)*c,h=C(.25,.5),d=ct(h,h*.7,h*1.2,le.ruin);d.position.set(u,Wt(u,f)+h*.3,f),d.rotation.y=C(0,6),ci(d,h*.8,.6,rt.stone)}}function FS(n){let t=Wt(n.x,n.z),e=new ne;e.position.set(n.x,t,n.z),e.rotation.y=n.rot+.4;let i=6.2,s=1.15;for(let[o,l]of[[1,1],[1,-1],[-1,1],[-1,-1]])bs(new ie(o*s*1.1,-.5,l*s*1.1),new ie(o*s*.9,i+1.2,l*s*.9),.24,le.wood,e);for(let o of[[.3,3.1],[3.1,i]])for(let[l,c]of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]])bs(new ie(l[0]*s,o[0],l[1]*s),new ie(c[0]*s,o[1],c[1]*s),.1,le.darkWood,e),bs(new ie(c[0]*s,o[0],c[1]*s),new ie(l[0]*s,o[1],l[1]*s),.1,le.darkWood,e);let r=ct(3.2,.22,3.2,le.wood);r.position.y=i,e.add(r);for(let[o,l]of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]])bs(new ie(o[0]*1.5,i+.9,o[1]*1.5),new ie(l[0]*1.5,i+.9,l[1]*1.5),.08,le.wood,e);let a=new Ft(new mn(2.5,1.7,4),le.roof);if(a.position.y=i+2.1,a.rotation.y=Math.PI/4,e.add(a),rt.snowCap){let o=new Ft(new mn(1.6,1,4),le.snow);o.position.y=i+2.55,o.rotation.y=Math.PI/4,e.add(o)}for(let o=0;o<10;o++)bs(new ie(1.35,o*.62,-.3),new ie(1.35,o*.62,.3),.07,le.wood,e);Ts(e),ei.push({x:n.x,z:n.z,r:1.7,h:t+9})}function OS(n){let t=Wt(n.x,n.z),e=new ne;e.position.set(n.x,t,n.z);let i=new Ft(new yn(1.75,2,10,10),le.ruin);i.position.y=4,e.add(i);let s=new Ft(new yn(2,1.8,.5,10),le.ruin);s.position.y=9.1,e.add(s);for(let a=0;a<10;a++){let o=a/10*Math.PI*2,l=ct(.55,.6,.4,le.ruin);l.position.set(Math.cos(o)*1.8,9.65,Math.sin(o)*1.8),l.rotation.y=-o,e.add(l)}if(rt.snowCap){let a=new Ft(new yn(1.7,1.7,.12,10),le.snow);a.position.y=9.4,e.add(a)}let r=ct(.95,1.7,.3,le.darkWood);r.position.set(0,.85,1.95),e.add(r);for(let[a,o]of[[.5,3.5],[2.6,5.4],[4.4,7.3],[1.4,7.6]]){let l=ct(.2,.7,.3,le.dark);l.position.set(Math.sin(a)*1.82,o,Math.cos(a)*1.82),l.rotation.y=a,e.add(l)}Ts(e),ei.push({x:n.x,z:n.z,r:2.05,h:t+11})}function zS(n){n.dmg||(n.dmg=Ht()<.45?2:1);let t=Wt(n.x,n.z),e=new ne;e.position.set(n.x,t,n.z),e.rotation.y=n.rot;let i=11,s=(y,M,S)=>{let E=1.3+-.9500000000000001*y;return new ie(M*E,-.4+(i+.4)*y,S*E)},r=[[1,1],[1,-1],[-1,-1],[-1,1]],a=[.04,.24,.45,.66,.86,1],o=le.steel,l=Lt("#7a4a2e"),c=n.dmg===2,u=c?C(.36,.52):1,f=-.4+(i+.4)*u,h=new ne;h.position.y=f,e.add(h);let d=y=>y.clone().sub(new ie(0,f,0)),m=(y,M,S,E)=>{let _=c&&Math.min(y.y,M.y)>=f-.001;bs(_?d(y):y,_?d(M):M,S,E,_?h:e)};for(let[y,M]of r)c?(bs(s(0,y,M),s(u,y,M).add(new ie(C(-.2,.2),C(-.5,0),C(-.2,.2))),.16,o,e),bs(d(s(u,y,M)),d(s(1,y,M)),.16,o,h)):bs(s(0,y,M),s(1,y,M),.16,o,e);for(let y=0;y<a.length-1;y++)for(let M=0;M<4;M++){if(c&&a[y]<u&&a[y+1]>u||Ht()<.22)continue;let[S,E]=r[M],[_,p]=r[(M+1)%4],b=Ht()<.3?l:o;m(s(a[y],S,E),s(a[y],_,p),.08,b),m(s(a[y],S,E),s(a[y+1],_,p),.06,b)}let v=c?-1:Ht()*4|0;[[-3.4,i,-.35,i-.9],[3.4,i,.35,i-.9],[-2.4,i+1.6,-.35,i+.6],[2.4,i+1.6,.35,i+.6]].forEach(([y,M,S,E],_)=>{if(_===v){m(new ie(S,E,0),new ie(y*.45,M-.9,.3),.08,l);return}m(new ie(0,M,0),new ie(y,M,0),.14,o),m(new ie(S,E,0),new ie(y,M,0),.08,o)}),m(new ie(.35,i,0),new ie(0,i+2.4,0),.1,o),m(new ie(-.35,i,0),new ie(0,i+2.4,0),.1,o);let x=[[-3.2,i],[3.2,i],[-2.2,i+1.6],[2.2,i+1.6]];if(x.forEach(([y,M],S)=>{if(S===v)return;let E=new Ft(new yn(.09,.09,.6,6),le.insul);E.position.set(y,M-.35-(c?f:0),0),(c?h:e).add(E)}),c){let y=i+2.4-f,M=Ht()<.5?1:-1;h.rotation.set(C(-.25,.25),0,M*Math.acos(Be(-(f-.4)/y,-1,1)));for(let S=0;S<5;S++){let E=ct(C(.6,1.4),.08,.08,Ht()<.5?l:o);E.position.set(C(-2.5,2.5),.1,C(-2.5,2.5)),E.rotation.y=C(0,3),e.add(E)}}else e.rotation.set(C(-.12,.12),n.rot,(Ht()<.5?1:-1)*C(.08,.2));e.updateMatrixWorld(!0),n.tips=c?[null,null,null,null]:x.map(([y,M],S)=>S===v?null:new ie(y,M-.65,0).applyMatrix4(e.matrixWorld)),Ts(e),ei.push({x:n.x,z:n.z,r:1.6,h:t+14})}function BS(){let n=new da({color:rt.snowCap?"#3a3f46":"#2b2d31"}),t=i=>Se.add(new To(new $e().setFromPoints(i),n)),e=(i,s)=>{let r=[],a=C(.25,.42),o=i.x+(s.x-i.x)*a,l=i.z+(s.z-i.z)*a,c=Wt(o,l)+.05;for(let u=0;u<=12;u++){let f=u/12,h=i.x+(o-i.x)*f,d=i.z+(l-i.z)*f;r.push(new ie(h,Math.max(Wt(h,d)+.05,i.y+(c-i.y)*Math.pow(f,.55)),d))}for(let u=1;u<=4;u++){let f=a+u*.03,h=i.x+(s.x-i.x)*f+C(-.3,.3),d=i.z+(s.z-i.z)*f+C(-.3,.3);r.push(new ie(h,Wt(h,d)+.05,d))}t(r),Pd.push(r[12])};for(let i=0;i<$s.length-1;i++)for(let s=0;s<4;s++){let r=$s[i].tips[s],a=$s[i+1],o=$s[i],l=a.tips[s];if(r&&l&&Ht()>.2){let c=[],u=r.distanceTo(l)*.06;for(let f=0;f<=16;f++){let h=f/16;c.push(new ie().lerpVectors(r,l,h).add(new ie(0,-4*u*h*(1-h),0)))}t(c)}else r&&e(r,new ie(a.x,0,a.z)),l&&Ht()<.6&&e(l,new ie(o.x,0,o.z))}}function kS(n){for(let t of Pd)Ht()<n*.9&&Math.abs(t.x-A.x)<40&&Math.abs(t.z-A.z)<40&&($a(t.x,t.y+.1,t.z,2+Ht()*5|0,4,1),Ht()<.25&&_e(t.x,t.y,t.z,.3,1,.6,"#5a5654",.4))}function Ld(n,t,e=1.3){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=Sr(Math.round(r*50)+Math.round(o*31)*.37,Math.round(a*43)+e);i.setXYZ(s,r*(1+(l-.5)*t),a*(1+(Sr(l*91,3.3)-.5)*t),o*(1+(Sr(l*57,7.1)-.5)*t))}return n.computeVertexNormals(),n}function Hh(n,t=1){return al(n.map(([e,i,s,r,a=1],o)=>Ld(new zs(r,a).toNonIndexed(),.42,o*7.3+t).translate(e,i,s)),!1)}function Zf(n,t=1){return al(n.map(([e,i,s,r],a)=>Ld(new mn(i,s,8,2).toNonIndexed(),.34,a*5.1+t).rotateY(r).translate(C(-.08,.08),e,C(-.08,.08))),!1)}function HS(){let n=(s,r,a,o=6)=>new yn(s,r,a,o),t=(s,r,a=7)=>new mn(s,r,a),e=s=>new zs(s,0),i={pine:{r:.55,parts:[{g:n(.14,.22,1.2),p:[0,.6,0],c:"trunk"},{g:Zf([[1.25,1.4,1.25,0],[1.95,1.12,1.15,.4],[2.6,.84,1.05,.9],[3.22,.52,.95,.2]],1),p:[0,0,0],c:"leaf"},{g:Zf([[1.05,1.32,.5,.2],[1.75,1.05,.45,.7],[2.42,.78,.4,1.3]],9),p:[0,0,0],c:"leafB"}]},round:{r:.5,parts:[{g:n(.17,.27,1.9),p:[0,.95,0],c:"trunk"},{g:n(.06,.1,1.1),p:[.35,1.9,.1],r:[.2,0,-.75],c:"trunk"},{g:n(.05,.09,1),p:[-.3,2,-.15],r:[-.3,0,.8],c:"trunk"},{g:Hh([[0,2.45,0,.95],[.62,2.25,.25,.72],[-.6,2.35,-.2,.75],[.15,3,-.35,.7],[-.2,2.95,.4,.62],[.55,2.85,-.45,.5]],2),p:[0,0,0],c:"leaf2"},{g:Hh([[.85,2.6,-.1,.48],[-.75,2.75,.45,.5],[.1,3.35,.15,.45],[-.25,2.05,.6,.45]],5),p:[0,0,0],c:"leafB"}]},birch:{r:.35,parts:[{g:n(.1,.15,3),p:[0,1.5,0],c:"birch"},{g:Hh([[0,2.85,0,.62],[.35,3.35,.15,.5],[-.3,3.1,-.2,.5],[.1,3.8,-.05,.4]],3),p:[0,0,0],c:"birchLeaf"},{g:Hh([[.45,2.75,-.25,.36],[-.4,3.55,.25,.34],[.05,2.45,.4,.32]],8),p:[0,0,0],c:"leafB"}]},dead:{r:.3,parts:[{g:n(.1,.2,2.4),p:[0,1.2,0],c:"deadwood"},{g:n(.05,.08,1),p:[.35,1.9,0],r:[0,0,-.8],c:"deadwood"},{g:n(.04,.07,.8),p:[-.3,2.1,.1],r:[.2,0,.9],c:"deadwood"},{g:n(.04,.06,.7),p:[.1,2.5,-.25],r:[-.7,0,0],c:"deadwood"}]},palm:{r:.3,parts:[{g:n(.17,.22,1.6,6),p:[0,.8,0],c:"palmTrunk"},{g:n(.15,.17,1.6,6),p:[.08,2.35,0],r:[0,0,-.1],c:"palmTrunk"},{g:n(.13,.15,1.4,6),p:[.25,3.8,0],r:[0,0,-.18],c:"palmTrunk"},...[0,1,2,3,4,5,6].map(s=>({g:new ze(.34,.05,1.9).translate(0,0,.95),p:[.38,4.55,0],r:[.45,s*.9,0,"YXZ"],c:"palmLeaf"})),{g:e(.28),p:[.38,4.25,.15],c:"palmFruit"}]},cactus:{r:.4,parts:[{g:n(.28,.32,2.6,8),p:[0,1.3,0],c:"cactus"},{g:n(.3,.3,.12,8),p:[0,2.62,0],c:"cactusTop"},{g:ct(.55,.24,.24).geometry,p:[.4,1.2,0],c:"cactus"},{g:n(.17,.17,.9,8),p:[.62,1.6,0],c:"cactus"},{g:ct(.45,.2,.2).geometry,p:[-.35,1.7,0],c:"cactus"},{g:n(.14,.14,.6,8),p:[-.52,2,0],c:"cactus"}]}};return rt.snowCap&&(i.pine.parts.push({g:Zf([[1.62,1,.5,0],[2.3,.78,.48,.4],[2.92,.55,.45,.9],[3.55,.3,.38,.2]],1),p:[0,0,0],c:"snow"}),i.dead.parts.push({g:ct(.22,.06,.22).geometry,p:[0,2.42,0],c:"snow"})),i}var GS=(n,t)=>"#"+new _t(n).multiplyScalar(t).offsetHSL(C(-.02,.02),0,0).getHexString(),VS=n=>n==="leafB"?GS(cn(Ht()<.5?rt.leaf2:rt.leaf),C(.68,.85)):{trunk:"#5b3b24",birch:"#e8e4da",deadwood:"#6b5440",snow:"#f4f8fb",cactusTop:"#e6d86a",palmTrunk:"#7a6a4a",palmFruit:"#c0501e"}[n]||(n==="palmLeaf"?cn(rt.snowCap?["#4a6a4a","#55705a"]:Fi==="wasteland"?["#6a7a3a","#5e6e34","#7a8040"]:["#3f7a2a","#4c8a30","#5a9636"]):null)||cn({leaf:rt.leaf,leaf2:rt.leaf2,birchLeaf:rt.birchLeaf,cactus:rt.cactus||rt.leaf}[n]),yg=n=>new de().compose(new ie(...n.p),new _n().setFromEuler(new si(...n.r||[0,0,0])),new ie(1,1,1));function WS(n){let t=new ne;return Yh[n.type].kind.parts.forEach((e,i)=>{let s=new Ft(e.g,Lt(n.cols[i]));s.applyMatrix4(yg(e)),s.castShadow=!0,t.add(s)}),t.position.set(n.x,n.y,n.z),t.rotation.y=n.rot,t.scale.setScalar(n.s),Se.add(t),t}var Oi=new de().makeScale(0,0,0);function XS(n){for(let t of Yh[n.type].meshes)t.setMatrixAt(n.idx,Oi),t.instanceMatrix.needsUpdate=!0}function qS(){let n=new Set,t=new Set;Se.traverse(e=>{e.geometry&&n.add(e.geometry),e.material&&[].concat(e.material).forEach(i=>t.add(i))}),n.forEach(e=>e.dispose()),t.forEach(e=>{e.map?.dispose(),e.dispose()}),Se.clear()}function Dd(n){Fi=n,rt=Id[n],qS(),Pd=[],fd=[],Ss=[],Di=[],ei=[],Hn=[],Lr=[],Yh={},Vh=[],Zh=null,Qi=7,Er.color.set(rt.sky),Er.groundColor.set(rt.gnd),Er.intensity=rt.hemiI,Mi.color.set(rt.sun),Mi.intensity=rt.sunI,Fe.background.set(rt.bg),Fe.fog=rt.fog?new Mo(rt.fog,72,128):null;let t=Ji(16,16,_=>{_.fillStyle=rt.stone,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.18)";for(let p=0;p<16;p+=4){_.fillRect(0,p,16,1);for(let b=p/4%2?0:4;b<16;b+=8)_.fillRect(b,p,1,4)}_.fillStyle="rgba(255,255,255,.08)";for(let p=0;p<20;p++)_.fillRect(C(0,16)|0,C(0,16)|0,2,1)},[3,3]),e=Ji(32,32,_=>{_.fillStyle=rt.wall,_.fillRect(0,0,32,32),_.fillStyle="rgba(0,0,0,.05)";for(let p=0;p<40;p++)_.fillRect(C(0,32)|0,C(0,32)|0,1,1);_.fillStyle="#5a3822",_.fillRect(0,0,32,3),_.fillRect(0,29,32,3),_.fillRect(0,0,3,32),_.fillRect(29,0,3,32),_.fillRect(0,14,32,3);for(let p=0;p<12;p++)_.fillRect(3+p,15-p,2,2),_.fillRect(27-p,15-p,2,2)},[2,1]),i=Ji(16,16,_=>{_.fillStyle=rt.roof,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.25)";for(let p=3;p<16;p+=4)_.fillRect(0,p,16,1);for(let p=0;p<16;p+=4)for(let b=p/4%2?2:6;b<16;b+=8)_.fillRect(b,p,1,3)},[6,4]),s=Ji(16,16,_=>{_.fillStyle=rt.barn,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.2)";for(let p=0;p<16;p+=3)_.fillRect(p,0,1,16)},[4,2]);le={wood:Lt("#5a3822"),darkWood:Lt("#3f2717"),stone:new rn({map:t}),stoneL:Lt("#9a9aa2"),ruin:new rn({map:t}),roof:new rn({map:i}),wall:new rn({map:e}),gable:Lt(rt.wall,{side:gn}),barn:new rn({map:s}),barnGable:Lt(rt.barn,{side:gn}),barnRoof:Lt("#4f4642"),snow:Lt("#f4f8fb"),glass:Lt("#a9d0e0"),trim:Lt("#f2ede2"),dark:Lt("#2a2422"),steel:Lt(rt.snowCap?"#7d8691":"#8a929c"),insul:Lt("#5c7a8c")};let r=250,a=330,o=Ji(32,32,(_,p,b)=>{TS(_,p,b,"#e4e4e4",["#dadada","#efefef","#d2d2d2","#e9e9e9"],260);for(let L=0;L<46;L++){_.fillStyle=cn(["#c4c4c4","#f6f6f6","#cdcdcd"]);let I=C(0,p)|0,P=C(0,b)|0;_.fillRect(I,P,1,Ht()<.6?2:1)}for(let L=0;L<8;L++)_.fillStyle="#b8b8b8",_.fillRect(C(0,p)|0,C(0,b)|0,2,1),_.fillStyle="#fafafa",_.fillRect(C(0,p)|0,C(0,b)|0,1,1)},[r/3.6,r/3.6]);hi.tex||(hi.tex=Ji(64,64,(_,p,b)=>{let L=_.createImageData(p,b);for(let I=0;I<b;I++)for(let P=0;P<p;P++){let U=xl(P/9,I/9)*.65+xl(P/4.5+9,I/4.5)*.35,D=(I*p+P)*4;L.data[D]=L.data[D+1]=L.data[D+2]=U*255,L.data[D+3]=255}_.putImageData(L,0,0)},[1,1]),hi.tex.magFilter=hi.tex.minFilter=In,hi.tex.colorSpace=Pi),Ba.moss.value.set(rt.snowCap?"#e8eef4":rt.grass).lerp(new _t(rt.snowCap?"#ffffff":"#3e4a22"),.45),Ba.mud.value.set(rt.snowCap?"#6a6458":rt.dirt).multiplyScalar(.62),hi.k.value=rt.weather==="rain"?.12:rt.snowCap?.22:.3;let l=new Ai(r,r,a,a);l.rotateX(-Math.PI/2);{let _=l.attributes.position,p=new Float32Array(_.count*3),b=new _t(rt.dirt).multiplyScalar(.82),L=new _t(rt.grass).multiplyScalar(.62).lerp(new _t(rt.snowCap?"#c8d4e4":"#4a5a2a"),.35),I=new _t(rt.rock).multiplyScalar(.85),P=new _t(rt.sand),U=new _t(rt.grass),D=new _t(rt.dirt),R=new _t(rt.rut),O=new _t(rt.ramp),z=new _t;for(let H=0;H<_.count;H++){let W=_.getX(H),V=_.getZ(H),X=Wt(W,V);_.setY(H,X);let{th:Y,w:ft}=qs(W,V),It=ud(W,V);z.copy(U).multiplyScalar(Be(.92+.035*X,.82,1.05));let K=qf(W*.09,V*.09),pt=qf(W*.21+40,V*.21-17);z.multiplyScalar(.84+.3*K),pt>.6?z.lerp(b,Sn(.6,.68,pt)*.75):pt<.33&&z.lerp(L,Sn(.33,.25,pt)*.55);let xt=Math.abs(Math.abs(Math.hypot(W,V)-An(Y))-1.1)<.28?1:0;z.lerp(xt?R:D,ft*It);let Pt=0;for(let Re of ka)Pt=Math.max(Pt,ug(Cr(Y,Re)*An(Y))/hd);Pt>.02&&z.lerp(O,ft*It*(.35+.5*Pt));let gt=Ga(W,V);gt>.3&&z.lerp(I,Sn(.3,3.5,gt)*(1-.55*Sn(14,18,gt)));let Bt=is(W,V);Bt<6&&z.lerp(P,Sn(6,3.6,Bt)),p.set([z.r,z.g,z.b],H*3)}l.setAttribute("color",new pn(p,3)),l.computeVertexNormals()}let c=new Ft(l,AS(new rn({map:o,vertexColors:!0})));c.receiveShadow=!0,Se.add(c);for(let _ of fi){if(Ss.push({x:_.x,z:_.z,r:_.size}),_.type==="massif"||_.type==="hill"||_.type==="palms"){Ss.pop(),Ss.push({x:_.x,z:_.z,r:_.type==="massif"||_.type==="palms"?_.size:4});continue}let p=Se.children.length,b=Di.length,L=ei.length,I=Hn.length;if(_.type==="house"||_.type==="cabin"||_.type==="barn"?DS(_,_.type==="barn"?{w:7,d:5,wall:le.barn}:_.type==="house"?{w:5,d:4,wall:le.wall}:{w:4,d:3.4,wall:le.wall}):_.type==="mbg"?bm(_,"mbg"):_.type==="kopdes"?bm(_,"kopdes"):_.type==="ruins"?US(_):_.type==="watch"?FS(_):_.type==="tower"?OS(_):_.type==="pylon"&&zS(_),Sm[_.type]){let P=new Set(Hn.slice(I).map(D=>D.o)),U={L:_,hp:Sm[_.type],cd:0,dead:!1,objs:Se.children.slice(p).filter(D=>!P.has(D)&&!D.userData.keep),bl:Di.slice(b),so:ei.slice(L)};U.bl.forEach(D=>D.bld=U),U.so.forEach(D=>D.bld=U),fd.push(U)}if(_.type==="barn"){for(let P=0;P<3;P++){let U=_.x+C(-3.5,3.5),D=_.z+4.2+C(0,1.5),R=new Ft(new yn(.55,.55,1.1,10),Lt(rt.snowCap?"#d8cfae":"#e0c060"));R.rotation.set(0,C(0,6),Math.PI/2),R.position.set(U,Wt(U,D)+.55,D),ci(R,.6,.6,"#e0c060")}for(let P=0;P<2;P++){let U=_.x-4.6,D=_.z+C(-2,2),R=ct(.7,.7,.7,le.wood);R.position.set(U,Wt(U,D)+.35,D),ci(R,.45,.5,"#8a5a32")}}if(_.type==="house"||_.type==="cabin")for(let P=0;P<2;P++){let U=_.x-2.2-P*.65,D=_.z+2.5,R=new Ft(new yn(.3,.3,.75,10),Lt("#8a5a32"));R.position.set(U,Wt(U,D)+.375,D),ci(R,.36,.8,"#8a5a32")}}$s.length>1&&BS();{let p=[],b=new Pn(new ze(.05,.8,.05).translate(0,.4,0),new rn,2400);for(let P=0;P<2400;P++){let U={x:C(he.x0+.3,he.x1-.3),z:C(he.z0+.3,he.z1-.3),s:C(.7,1.25),f:0,dx:0,dz:0};p.push(U),b.setColorAt(P,vi.set(cn(rt.wheat))),Jt.position.set(U.x,0,U.z),Jt.rotation.set(0,0,0),Jt.scale.set(1,U.s,1),Jt.updateMatrix(),b.setMatrixAt(P,Jt.matrix)}Jt.scale.set(1,1,1),b.castShadow=b.receiveShadow=!0,Se.add(b),Na={mesh:b,base:p};let L=new Ft(new Ai(he.x1-he.x0,he.z1-he.z0),Lt(rt.snowCap?"#cfd6dc":"#7b5a35"));L.rotation.x=-Math.PI/2,L.position.set((he.x0+he.x1)/2,.01,(he.z0+he.z1)/2),L.receiveShadow=!0,Se.add(L);let I=(P,U,D,R)=>{let O=Math.hypot(D-P,R-U),z=Math.round(O/1.2),H=Math.atan2(R-U,D-P);for(let W=0;W<=z;W++){let V=ct(.12,.8,.12,le.wood);V.position.set(P+(D-P)*W/z,.4,U+(R-U)*W/z),ci(V,.3,.35,"#8a5a32")}for(let W=0;W<z;W++)for(let V of[.35,.65]){let X=ct(O/z,.07,.06,le.wood);X.position.set(P+(D-P)*(W+.5)/z,V,U+(R-U)*(W+.5)/z),X.rotation.y=-H,ci(X,.45,.25,"#8a5a32")}};I(he.x0-.2,he.z0-.2,he.x1+.2,he.z0-.2),I(he.x1+.2,he.z0-.2,he.x1+.2,he.z1+.2),I(he.x0-.2,he.z1+.2,he.x1+.2,he.z1+.2),I(he.x0-.2,he.z0-.2,he.x0-.2,he.z1+.2)}{let _=[],p=[],b=[],I=0;for(let R=-$t-12;R<=$t+12;R+=1.2,I++){let O=Ha.rz(R),z=1/Math.hypot(1,Ha.rzp(R)),H=-Ha.rzp(R)*z,W=z,V=Wt(R,O)+fg(R,O)*.45;if(_.push(R-H*3.3,V,O-W*3.3,R+H*3.3,V,O+W*3.3),b.push(R/6,0,R/6,1),I){let X=(I-1)*2;p.push(X,X+1,X+2,X+1,X+3,X+2)}}let P=new $e;P.setAttribute("position",new Me(_,3)),P.setAttribute("uv",new Me(b,2)),P.setIndex(p),P.computeVertexNormals();let U=Ji(16,16,R=>{R.fillStyle="#ffffff",R.fillRect(0,0,16,16),R.fillStyle="rgba(255,255,255,.0)",R.fillStyle="#d8e8ee";for(let O=0;O<9;O++)R.fillRect(O*7%16,O*5%16,3+O%3,1)},[1,1]);qh=new rn({color:rt.ice?"#cfe6f0":rt.water,map:U,transparent:!0,opacity:rt.ice?.95:.86});let D=new Ft(P,qh);D.receiveShadow=!0,Se.add(D)}{let _=new Ft(new Fs(Ke.r+.45,18),Lt(rt.sand));_.rotation.x=-Math.PI/2,_.position.set(Ke.x,.015,Ke.z),Se.add(_);let p=new Ft(new Fs(Ke.r,18),Lt(rt.water));p.rotation.x=-Math.PI/2,p.position.set(Ke.x,.03,Ke.z),p.receiveShadow=!0,Se.add(p)}if(rt.puddles)for(let _=0;_<60&&Vh.length<22;_++){let p=C(-Math.PI,Math.PI);if(ka.some(R=>Math.abs(Cr(p,R))<.2))continue;let b=An(p)+C(-1.6,1.6),L=b*Math.cos(p),I=b*Math.sin(p),P=C(1,1.9),U=-9;for(let[R,O]of[[0,0],[P,0],[-P,0],[0,P],[0,-P]])U=Math.max(U,Wt(L+R,I+O));let D=new Ft(new Fs(P,12),Lt("#56707d"));D.rotation.x=-Math.PI/2,D.position.set(L,U+.03,I),D.receiveShadow=!0,Se.add(D),Vh.push({x:L,z:I,r:P})}for(let _ of ka){let p=_-.06,b=An(p);for(let L of[-1,1]){let I=b+L*4.6,P=I*Math.cos(p),U=I*Math.sin(p),D=Wt(P,U),R=new ne;R.position.set(P,D+.7,U),R.add(ct(.12,1.4,.12,Lt("#f2f2ee")));let O=ct(.04,.35,.5,Lt("#e0412f"));O.position.set(0,.55,.25),R.add(O),ci(R,.35,.3,"#f2f2ee")}}let u=(_,p,b)=>qs(_,p).w>.02||ud(_,p)<.98||Math.max(Math.abs(_),Math.abs(p))>$t||is(_,p)<4+b||Ss.some(L=>Math.hypot(_-L.x,p-L.z)<L.r+b),f=HS(),h=[...new Set([...Object.keys(rt.trees),"palm","pine"])],d=()=>{let _=Ht();for(let p of h)if(_-=rt.trees[p],_<=0)return p;return h[0]},m=[];for(let _=0;_<9e3&&m.length<820;_++){let p=C(-$t,$t),b=C(-$t,$t);if(u(p,b,1.8)||Math.sin(p*.05+2)*Math.cos(b*.045)<-.35&&Ht()<.7)continue;let L=d(),I=C(.8,1.45);m.push({type:L,x:p,z:b,s:I,rot:C(0,6.28)}),Ss.push({x:p,z:b,r:f[L].r*I+.6})}for(let _=-3;_<=3;_++)for(let p=-3;p<=3;p++){let b=Wa.x+_*3.8+p%2*1.9+C(-.3,.3),L=Wa.z+p*3.4+C(-.3,.3);qs(b,L).w>.02||is(b,L)<5||Math.max(Math.abs(b),Math.abs(L))>$t-2||m.push({type:"palm",x:b,z:L,s:C(.9,1.2),rot:C(0,6.28)})}for(let _=0;_<14;_++){let p=C(0,6.28),b=C(5,15),L=ui.x+Math.cos(p)*b,I=ui.z+Math.sin(p)*b;(!u(L,I,.5)||Math.hypot(L-ui.x,I-ui.z)>4.5)&&m.push({type:_%3?"palm":"pine",x:L,z:I,s:C(.9,1.25),rot:C(0,6.28)})}for(let _=0,p=0;_<300&&p<26;_++){let b=as.x+C(-22,22),L=as.z+C(-22,22);Ga(b,L)>12&&(m.push({type:Ht()<.7?"pine":"palm",x:b,z:L,s:C(.9,1.4),rot:C(0,6.28)}),p++)}for(let _ of h){let p=m.filter(U=>U.type===_),b=f[_],L=b.parts.map(U=>{let D=/leaf|Leaf|snow/.test(U.c),R=new rn({flatShading:!0});D&&vm(R,"tree",U.c==="palmLeaf"?1.6:1);let O=new Pn(U.g,R,Math.max(1,p.length));return O.castShadow=O.receiveShadow=!0,O.count=p.length,Se.add(O),O});Yh[_]={kind:b,meshes:L};let I=new de,P=b.parts.map(yg);p.forEach((U,D)=>{let R=Wt(U.x,U.z)-.1;I.compose(new ie(U.x,R,U.z),new _n().setFromAxisAngle(Ir,U.rot),new ie(U.s,U.s,U.s));let O=b.parts.map(z=>VS(z.c));b.parts.forEach((z,H)=>{L[H].setMatrixAt(D,new de().multiplyMatrices(I,P[H])),L[H].setColorAt(D,vi.set(O[H]))}),Lr.push({type:_,idx:D,x:U.x,y:R,z:U.z,s:U.s,rot:U.rot,r:b.r*U.s,cols:O,st:0,ang:0,av:0,axis:new ie,g:null,q0:null})})}let v=new zs(.55,0),g=new Lo(.35,0),x=rt.bush.map(_=>Lt(_)),y=Lt(rt.rock),M=le.snow;for(let _=0;_<700&&Hn.length<600;_++){let p=C(-$t,$t),b=C(-$t,$t);if(u(p,b,.6))continue;let L=Ht()<(rt.trees.cactus?.65:.5),I=L?C(.6,rt.trees.cactus?2:1.4):C(.7,1.4),P=new Ft(L?g:v,L?y:cn(x));if(P.scale.set(I,I*(L?.6:.8),I),P.position.set(p,Wt(p,b)+(L?.08:.3*I),b),P.rotation.y=C(0,6),L&&rt.snowCap){let U=new Ft(g,M);U.scale.set(.85,.35,.85),U.position.y=.22,P.add(U)}ci(P,(L?.3:.45)*I,L?.9*I:.4*I,L?rt.rock:rt.bush[0])}let S=Math.round(42e3*(matchMedia("(pointer: coarse)").matches?.6:1)*Math.max(rt.tufts,rt.snowCap?.25:0));if(S){let _=[],p=[];for(let H=0;H<11;H++){let W=C(0,6.28),V=C(0,.3),X=Math.cos(W)*V,Y=Math.sin(W)*V,ft=C(.3,.72),It=C(-.2,.2),K=.07,pt=C(0,3.14),xt=Math.cos(pt)*K,Pt=Math.sin(pt)*K,gt=X+It,Bt=Y+It*.5,Re=.9+Ht()*.35;_.push(X-xt,0,Y-Pt,X+xt,0,Y+Pt,gt,ft,Bt,X+xt,0,Y+Pt,X-xt,0,Y-Pt,gt,ft,Bt);for(let qt=0;qt<2;qt++)p.push(.55,.55,.55,.55,.55,.55,Re,Re,Re)}let b=new $e;b.setAttribute("position",new Me(_,3)),b.setAttribute("color",new Me(p,3)),b.setAttribute("normal",new Me(new Array(_.length).fill(0).map((H,W)=>W%3===1?1:0),3));let L=vm(new rn({vertexColors:!0}),"grass"),I=8,P=(2*$t+2)/I,U=Array.from({length:I*I},()=>[]),D=new _t(rt.tuft),R=new _t(rt.snowCap?"#a89a7a":Fi==="desert"?"#c8a868":"#b8a860"),O=new _t(rt.grass).lerp(D,.5),z=0;for(let H=0;z<S&&H<S*6;H++){let W=C(-$t,$t),V=C(-$t,$t),X=qf(W*.07+3,V*.07+8);if(Ht()>(X>.52?1:X>.42?.45:.1)||qs(W,V).w>.22||W>he.x0&&W<he.x1&&V>he.z0&&V<he.z1||Math.hypot(W-Ke.x,V-Ke.z)<Ke.r+.5||is(W,V)<3.2||Ga(W,V)>6||Di.some(It=>W>It.x0&&W<It.x1&&V>It.z0&&V<It.z1))continue;let Y=X>.52?C(1,1.7):C(.6,1.1);Jt.position.set(W,Wt(W,V)-.02,V),Jt.rotation.set(0,C(0,6.28),0),Jt.scale.set(Y,Y*C(.8,1.25),Y),Jt.updateMatrix();let ft=Be(Math.floor((W+$t+1)/P),0,I-1)+Be(Math.floor((V+$t+1)/P),0,I-1)*I;U[ft].push([Jt.matrix.clone(),vi.copy(D).lerp(Ht()<.3?R:O,C(0,.7)).multiplyScalar(C(.85,1.12)).clone()]),z++}Jt.scale.set(1,1,1);for(let H of U){if(!H.length)continue;let W=new Pn(b,L,H.length);W.receiveShadow=!0,H.forEach(([V,X],Y)=>{W.setMatrixAt(Y,V),W.setColorAt(Y,X)}),W.computeBoundingSphere(),W.boundingSphere.radius+=1.5,Se.add(W)}}let E=Math.round(1600*rt.flowers);if(E){let _=new Pn(new ze(.1,.1,.1),new rn,E);for(let p=0;p<E;p++){let b,L;do b=C(-$t,$t),L=C(-$t,$t);while(qs(b,L).w>.3);Jt.position.set(b,Wt(b,L)+.1,L),Jt.rotation.set(0,0,0),Jt.updateMatrix(),_.setMatrixAt(p,Jt.matrix),_.setColorAt(p,vi.set(cn(["#f4f1e8","#f2a5c0","#f7d64a","#c9a7f0"])))}Se.add(_)}if(rt.weather){let _=rt.weather==="rain",p=_?1500:1700,b=_?new ze(.03,.9,.03):new ze(.1,.1,.1),L=new Pn(b,new Ye({color:_?"#c9d8e6":"#ffffff",transparent:_,opacity:_?.7:1}),p);L.frustumCulled=!1,Se.add(L);let I=Array.from({length:p},()=>({x:C(-36,36),y:C(0,24),z:C(-36,36),ph:C(0,6.28)}));Zh={mesh:L,d:I,rain:_}}Se.traverse(_=>{_.isMesh&&_!==c&&!_.isInstancedMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),YS()}var Nd=document.getElementById("mini"),Je=Nd.getContext("2d"),su=document.createElement("canvas"),Js=150;Nd.width=su.width=Js*2;Nd.height=su.height=Js*2;var jn=(n,t)=>[(n/($t+12)*.5+.5)*Js*2,(t/($t+12)*.5+.5)*Js*2];function YS(){let n=su.getContext("2d"),t=Js*2;n.clearRect(0,0,t,t),n.fillStyle=rt.grass,n.beginPath(),n.arc(t/2,t/2,t/2,0,7),n.fill(),n.strokeStyle=rt.dirt,n.lineWidth=9,n.beginPath();for(let e=0;e<=160;e++){let i=e/160*Math.PI*2-Math.PI,[s,r]=jn(An(i)*Math.cos(i),An(i)*Math.sin(i));e?n.lineTo(s,r):n.moveTo(s,r)}n.stroke(),n.fillStyle="#e0412f";for(let e of ka){let[i,s]=jn(An(e)*Math.cos(e),An(e)*Math.sin(e));n.fillRect(i-4,s-4,8,8)}n.strokeStyle="rgba(40,40,46,.55)",n.lineWidth=2,n.beginPath(),$s.forEach((e,i)=>{let[s,r]=jn(e.x,e.z);i?n.lineTo(s,r):n.moveTo(s,r)}),n.stroke(),n.strokeStyle=rt.water,n.lineWidth=6,n.beginPath();for(let e=-$t-12;e<=$t+12;e+=4){let[i,s]=jn(e,Ha.rz(e));e>-$t-12?n.lineTo(i,s):n.moveTo(i,s)}n.stroke();{let[e,i]=jn(as.x,as.z);n.fillStyle="#7a746c",n.beginPath(),n.arc(e,i,24/($t+12)*Js,0,7),n.fill()}{let[e,i]=jn(ui.x,ui.z);n.fillStyle="rgba(70,90,40,.6)",n.beginPath(),n.arc(e,i,14/($t+12)*Js,0,7),n.fill()}{let[e,i]=jn(Wa.x,Wa.z);n.fillStyle="rgba(50,110,40,.7)",n.fillRect(e-12,i-12,24,24)}for(let e of fi){if(e.type==="massif"||e.type==="hill"||e.type==="palms")continue;let[i,s]=jn(e.x,e.z);n.fillStyle=e.type==="mbg"?"#1f5fa8":e.type==="kopdes"?"#c62828":e.type==="pond"?rt.water:e.type==="field"?"#e3c25c":e.type==="pylon"?"#3a3a40":"#5a3822";let r=e.type==="pylon"?4:e.type==="tower"||e.type==="watch"?7:9;n.fillRect(i-r/2,s-r/2,r,r)}}function ZS(){let n=Js*2;Je.clearRect(0,0,n,n),Je.save(),Je.translate(n/2,n/2);let t=-Math.sin(Pr),e=-Math.cos(Pr);Je.rotate(-Math.PI/2-Math.atan2(e,t)),Je.translate(-n/2,-n/2),Je.beginPath(),Je.arc(n/2,n/2,n/2-1,0,7),Je.clip(),Je.drawImage(su,0,0),Db(Je);let[i,s]=jn(A.x,A.z);Je.translate(i,s),Je.rotate(Math.atan2(Math.cos(A.hd),Math.sin(A.hd))),Je.fillStyle="#ffffff",Je.strokeStyle="#1a1a1a",Je.lineWidth=3,Je.beginPath(),Je.moveTo(11,0),Je.lineTo(-7,7),Je.lineTo(-3,0),Je.lineTo(-7,-7),Je.closePath(),Je.stroke(),Je.fill(),Je.restore()}var an=(n,t=.36,e=.25)=>new _s({color:n,roughness:t,metalness:e,flatShading:!0}),j={black:an("#26282c",.5,.15),trim:an("#3c4046",.45,.3),glass:an("#2e4c60",.06,.55),chrome:an("#c9ccd1",.18,.9),tire:Lt("#1d1e20"),rim:an("#8f949b",.3,.75),jerry:Lt("#4f6b3a"),bag:Lt("#a48a5f"),rust:Lt("#8a4a26"),plate:an("#5b605c",.55,.5),pipe:an("#2f3235",.45,.6),blade:an("#e3e7e9",.15,.95),redCan:Lt("#a3301f"),wood:Lt("#6b4429"),drumB:Lt("#3d5a78"),drumR:Lt("#8e3a26"),sand:Lt("#a89870"),head:new Ye({color:"#fff4b8"}),tail:new Ye({color:"#e0302b"}),amber:new Ye({color:"#ffb23a"})},Rn=new ne;Fe.add(Rn);Rn.rotation.order="YXZ";var Xa=new ne;Rn.add(Xa);var Jn=new ne;Xa.add(Jn);var et=(n,t,e,i,s,r,a,o=0)=>{let l=ct(n,t,e,i);return l.position.set(s,r,a),l.rotation.x=o,Jn.add(l),l},zt=(n,t,e,i,s,r=0,a=0,o=0)=>(t.position.set(e,i,s),t.rotation.set(r,a,o),n.add(t),t),os=(n,t,e,i,s)=>new Ft(new yn(n,t,e,i),s),Ys=.47,Ua=[[.96,1.26],[-.96,1.26],[.96,-1.26],[-.96,-1.26]],Fa=Ua.map(([n,t],e)=>{let i=new ne;i.position.set(n,Ys,t),Rn.add(i);let s=new ne;i.add(s);let r=os(Ys-.04,Ys-.04,.38,14,j.tire);r.rotation.z=Math.PI/2,s.add(r);for(let l=0;l<14;l++){let c=l/14*Math.PI*2,u=ct(.4,.09,.13,j.tire);u.position.set(0,Math.cos(c)*(Ys-.03),Math.sin(c)*(Ys-.03)),u.rotation.x=-c,s.add(u)}let a=an("#8f949b",.3,.75),o=os(.26,.26,.4,8,a);return o.rotation.z=Math.PI/2,s.add(o),s.add(ct(.42,.08,.08,j.trim)),{piv:i,spin:s,x:n,z:t,front:e<2,off:0,rimM:a}}),xn={spike:null,saw:null,blade:null,armor:null,wheel:[],saws:[]},vg={spike:0,saw:0,blade:0,wheel:0,armor:0};for(let n of Fa){let t=Math.sign(n.x),e=new ne;e.visible=!1,n.spin.add(e),xn.wheel.push(e),zt(e,new Ft(new mn(.07,.6,4),j.blade),t*.5,0,0,0,0,-t*Math.PI/2);for(let i=0;i<3;i++){let s=i/3*Math.PI*2;zt(e,ct(.04,.5,.1,j.blade),t*.24,Math.cos(s)*.36,Math.sin(s)*.36,-s)}}var xr={paint:an("#e2672e"),paintD:an("#b9501f"),stripe:an("#f3ead2",.4,.1)};function $S(){et(1.5,.18,3.4,j.black,0,.58,0),et(1.8,.52,3.7,xr.paint,0,.95,0),et(1.82,.08,3,xr.stripe,0,1.06,-.1),et(1.25,.07,1.1,xr.paintD,0,1.24,1.25),et(1.7,.62,1.95,xr.paint,0,1.52,-.38),et(1.74,.06,2,xr.paintD,0,1.86,-.38),et(1.72,.36,1.55,j.glass,0,1.56,-.38);for(let e of[-1.3,-.45,.5])et(1.74,.4,.09,xr.paint,0,1.56,e);et(1.52,.44,.05,j.glass,0,1.56,.6,-.28),et(1.5,.36,.05,j.glass,0,1.56,-1.37);for(let e of[1,-1]){for(let i of[1.25,-1.25])et(.14,.24,1.15,j.black,e*.93,.98,i),et(.28,.07,1.15,j.black,e*.85,1.19,i);et(.12,.08,1.4,j.black,e*.96,.62,-.05),et(.05,.42,.03,xr.paintD,e*.905,.98,-.15),et(.05,.04,.16,j.chrome,e*.91,1.12,-.35),et(.14,.11,.07,j.black,e*.97,1.42,.5),et(.26,.18,.05,j.head,e*.62,1.04,1.87),et(.1,.07,.05,j.amber,e*.84,.9,1.87),et(.14,.26,.04,j.tail,e*.8,1.04,-1.87),et(.07,.47,.07,j.black,e*.52,.98,2.02),et(.2,.22,.04,j.black,e*.75,.6,-1.6),et(.05,.05,1.85,j.black,e*.76,1.95,-.38),et(.02,.14,.38,j.rust,e*.905,.82,-1.3),et(.02,.1,.25,j.rust,e*.905,1.12,1.4),et(.05,.3,1,j.plate,e*.925,.98,0)}et(1,.28,.04,j.trim,0,1,1.86);for(let e of[-.3,-.1,.1,.3])et(.04,.24,.05,j.chrome,e,1,1.875);et(1.95,.22,.26,j.black,0,.74,1.92),et(1.15,.07,.07,j.black,0,1.21,2.02),et(1.2,.08,.5,j.trim,0,.5,1.5),et(1.95,.2,.2,j.black,0,.74,-1.92);for(let e of[.3,-.38,-1.05])et(1.55,.04,.05,j.black,0,1.97,e);et(1.3,.13,.13,j.black,0,2.03,.5);for(let e of[-.45,-.15,.15,.45])et(.2,.09,.04,j.head,e,2.03,.58);et(.34,.27,.5,j.jerry,.4,2.12,-.75),et(.34,.27,.3,j.redCan,.4,2.12,-1.2),et(.6,.22,.45,j.bag,-.3,2.1,-.6),et(.1,.78,.1,j.black,.92,1.55,.62),et(.14,.1,.22,j.black,.92,1.95,.66),et(.4,.04,.3,j.rust,.35,1.25,1.5);for(let e of[-.6,-.3,0,.3,.6])et(.04,.48,.04,j.pipe,e,1.56,.66,-.28);et(1.55,.04,.04,j.pipe,0,1.6,.67);let n=os(.4,.4,.22,14,j.tire);n.rotation.x=Math.PI/2,n.position.set(0,1.25,-2.05),Jn.add(n);let t=os(.23,.23,.24,10,j.rim);return t.rotation.x=Math.PI/2,t.position.copy(n.position),Jn.add(t),{wheels:[.95,1.25],f:2.05,r:-2,hw:.97,by:.78,win:{x:.88,y:1.5,z:-.38,l:1.7},hood:{y:1.3,z:1.25,w:1.4,l:1.1},rim:"#8f949b",roof:2.1}}var Yi={paint:an("#5f8a86"),paintD:an("#4a6f6b"),cream:an("#e8dfc8",.4,.1)};function JS(){et(1.5,.18,4.4,j.black,0,.58,-.05),et(1.78,.5,1.55,Yi.paint,0,.95,1.4),et(1.3,.05,1.3,Yi.paintD,0,1.22,1.4),et(1.8,.55,1.35,Yi.paint,0,.97,-.02),et(1.66,.58,1.15,Yi.cream,0,1.52,-.08),et(1.7,.07,1.22,Yi.cream,0,1.83,-.08),et(1.68,.34,.9,j.glass,0,1.55,-.08),et(1.5,.46,.05,j.glass,0,1.52,.55,-.3),et(1.45,.3,.05,j.glass,0,1.56,-.67),et(1.7,.1,1.85,Yi.paintD,0,.82,-1.6);for(let t of[1,-1])et(.08,.45,1.85,Yi.paint,t*.86,1.1,-1.6),et(.1,.05,1.85,Yi.cream,t*.86,1.34,-1.6),et(.16,.28,1,j.black,t*.9,.98,1.4),et(.16,.28,1,j.black,t*.9,.98,-1.4),et(.24,.16,.05,j.head,t*.6,1.02,2.18),et(.12,.24,.04,j.tail,t*.78,1.1,-2.54),et(.14,.11,.07,j.chrome,t*.95,1.42,.45),et(.02,.18,.5,j.rust,t*.905,.85,1.6),et(.02,.15,.6,j.rust,t*.905,1,-1.9),et(.05,.32,1.1,j.plate,t*.925,.98,-.02),et(.06,.95,.06,j.pipe,t*.72,1.85,-.78);et(1.5,.06,.06,j.pipe,0,2.3,-.78);for(let t of[-.45,-.15,.15,.45])et(.2,.12,.05,j.head,t,2.36,-.74);et(1.7,.45,.08,Yi.paint,0,1.1,-2.5),et(1.7,.45,.06,Yi.paint,0,1.1,-.7),et(1.25,.32,.04,j.chrome,0,1,2.16);for(let t of[.9,1,1.1])et(1.2,.03,.05,j.trim,0,t,2.18);et(1.95,.18,.18,j.chrome,0,.72,2.24),et(1.85,.16,.16,j.chrome,0,.72,-2.58);for(let t of[-.6,-.3,0,.3,.6])et(.04,.5,.04,j.pipe,t,1.52,.6,-.3);for(let[t,e,i]of[[-.4,-1.2,j.drumR],[.4,-1.25,j.drumB]]){let s=os(.3,.3,.75,10,i);s.position.set(t,1.25,e),Jn.add(s),et(.62,.04,.62,j.trim,t,1.45,e)}et(.55,.22,.35,j.sand,-.35,.98,-2.05),et(.55,.22,.35,j.sand,.3,.98,-2.1),et(.5,.2,.32,j.sand,0,1.18,-2.08);let n=os(.4,.4,.22,14,j.tire);return n.rotation.z=Math.PI/2,n.position.set(.66,1.3,-1.95),n.rotation.y=.2,Jn.add(n),{wheels:[.97,1.42],f:2.3,r:-2.6,hw:.97,by:.78,win:{x:.86,y:1.5,z:-.08,l:1},hood:{y:1.27,z:1.45,w:1.4,l:1.2},rim:"#d2c7a8",roof:1.86}}var Ca={steel:an("#a2a69f",.32,.7),steelD:an("#868b85",.38,.7),glassDS:new _s({color:"#1f262d",roughness:.06,metalness:.6,flatShading:!0,side:gn}),glass:an("#1f262d",.06,.6)};function KS(){let n=[2.12,1],t=[.05,1.95],e=[-2.12,1.22],i=1.86,s=c=>c>=t[0]?t[1]+(n[1]-t[1])*(c-t[0])/(n[0]-t[0]):t[1]+(e[1]-t[1])*(c-t[0])/(e[0]-t[0]),r=new Os;r.moveTo(2.02,.62),r.lineTo(n[0],.8),r.lineTo(...n),r.lineTo(...t),r.lineTo(...e),r.lineTo(-2.12,.62),r.closePath();let a=new Ho(r,{depth:i,bevelEnabled:!1});a.translate(0,0,-i/2),a.rotateY(-Math.PI/2),Jn.add(new Ft(a,Ca.steel));let o=(c,u,f,h,d=.012,m=.03,v=0)=>{let g=s(c),x=s(u),y=Math.hypot(u-c,x-g),[M,S,E,_]=c>u?[c,g,u,x]:[u,x,c,g],p=ct(f,m,y,h);return p.position.set(v,(g+x)/2+d,(c+u)/2),p.rotation.x=Math.atan2(_-S,M-E),Jn.add(p),p};o(1.3,.12,1.7,Ca.glass),o(-.05,-.85,1.6,Ca.glass),o(-.95,-2.05,1.7,Ca.steelD,.01,.02);for(let c of[1,-1]){let u=new Os;u.moveTo(1.22,1.3),u.lineTo(1.22,s(1.22)-.07),u.lineTo(t[0],t[1]-.08),u.lineTo(-.85,s(-.85)-.07),u.lineTo(-.85,1.3),u.closePath();let f=new Ft(new Vo(u),Ca.glassDS);f.rotation.y=-Math.PI/2,f.position.x=c*(i/2+.006),Jn.add(f),et(.02,.025,2.6,Ca.steelD,c*(i/2+.008),1.28,.2);for(let h of[1.3,-1.3])et(.12,.16,1.3,j.black,c*(i/2+.03),1,h),et(.12,.3,.16,j.black,c*(i/2+.03),.84,h+.62),et(.12,.3,.16,j.black,c*(i/2+.03),.84,h-.62);et(.02,.16,.42,j.rust,c*(i/2+.012),.8,-1.75),et(.05,.34,1.75,j.plate,c*(i/2+.035),1.02,.15);for(let h of[-.6,-.1,.4,.9])for(let d of[.9,1.14])et(.03,.05,.05,j.pipe,c*(i/2+.065),d,h);et(.08,.62,.08,j.pipe,c*.6,.78,2.28)}et(i+.06,.16,4.15,j.trim,0,.66,0),et(i+.02,.04,.04,j.head,0,.99,n[0]+.01),et(i+.02,.06,.04,j.tail,0,1.18,e[0]-.01),et(1.3,.18,.05,j.trim,0,.72,2.1),et(i,.14,.05,j.trim,0,.72,-2.13),et(1.2,.08,.6,j.trim,0,.55,1.6),o(1.98,1.62,.38,j.rust,.016,.02,.45),o(1.85,1.5,.22,j.rust,.016,.02,-.5);for(let c of[-.66,-.33,0,.33,.66])o(1.28,.16,.05,j.pipe,.08,.05,c);o(.78,.7,1.62,j.pipe,.08,.05),et(1.5,.1,.18,j.pipe,0,2.03,.02);for(let c of[-.55,-.18,.18,.55])et(.24,.14,.06,j.head,c,2.06,.12);et(1.5,.08,.08,j.pipe,0,1.07,2.3),et(1.7,.09,.09,j.pipe,0,.6,2.32);let l=new ne;return l.position.set(0,s(-1.5)+.03,-1.5),l.rotation.x=-Math.atan2(t[1]-e[1],t[0]-e[0]),Jn.add(l),zt(l,os(.4,.4,.22,12,j.tire),.35,.11,-.05),zt(l,os(.2,.2,.24,6,j.rim),.35,.12,-.05),zt(l,ct(.18,.42,.3,j.redCan),-.52,.21,.3),zt(l,ct(.18,.42,.3,j.jerry),-.52,.21,-.05),zt(l,ct(.5,.3,.38,j.wood),-.42,.15,-.5),{wheels:[1,1.3],f:2.3,r:-2.15,hw:1,by:.72,win:{x:i/2+.04,y:1.46,z:.2,l:1.75},hood:{y:1.2,z:1.7,w:1.55,l:.75,rx:Math.atan2(t[1]-n[1],n[0]-t[0])},rim:"#d2d5d9",roof:2.1}}var Zn={white:an("#eef0ee",.3,.15),black:an("#1f2226",.3,.3),blackD:an("#16181b",.28,.35),gold:an("#e2b23a",.25,.9),red:new Ye({color:"#ff2a2a"}),blue:new Ye({color:"#2a6bff"})},Zi={on:!1,t:0,red:Zn.red,blue:Zn.blue};function QS(){et(1.5,.18,4.1,j.black,0,.56,0),et(1.84,.5,4.3,Zn.white,0,.92,0),et(1.86,.5,1.25,Zn.black,0,.92,1.55),et(1.86,.5,.95,Zn.black,0,.92,-1.7),et(1.6,.06,1.2,Zn.blackD,0,1.2,1.5),et(1.6,.06,.85,Zn.blackD,0,1.2,-1.68),et(1.66,.52,1.95,Zn.white,0,1.42,-.2),et(1.7,.06,1.6,Zn.white,0,1.71,-.25),et(1.68,.34,1.75,j.glass,0,1.43,-.2),et(1.5,.42,.05,j.glass,0,1.42,.82,-.55),et(1.5,.38,.05,j.glass,0,1.42,-1.2,.5);for(let n of[.25,-.65])et(1.7,.36,.08,Zn.white,0,1.43,n);for(let n of[1,-1]){et(.04,.2,.2,Zn.gold,n*.925,.98,.15),et(.02,.06,2.2,Zn.black,n*.93,.78,-.1);for(let t of[1.38,-1.38])et(.14,.2,1.05,j.black,n*.92,.9,t);et(.3,.14,.05,j.head,n*.6,1,2.16),et(.1,.06,.05,j.amber,n*.82,.88,2.16),et(.24,.18,.04,j.tail,n*.7,1.02,-2.16),et(.14,.1,.07,j.black,n*.95,1.34,.6),et(.02,.12,.4,j.rust,n*.925,.82,-1.5),et(.05,.28,1.2,j.plate,n*.94,1.08,-.1)}et(1.35,.08,.32,Zn.black,0,1.78,-.15),et(.55,.16,.28,Zn.red,.36,1.89,-.15),et(.55,.16,.28,Zn.blue,-.36,1.89,-.15),et(.14,.12,.26,j.chrome,0,1.88,-.15);for(let n of[-.6,.6])et(.13,.1,.05,j.head,n,1.86,.03);et(1.4,.1,.1,j.pipe,0,.7,2.32),et(1.4,.1,.1,j.pipe,0,1.06,2.32);for(let n of[-.6,.6])et(.1,.5,.1,j.pipe,n,.88,2.32);for(let n of[-.25,.25])et(.08,.36,.08,j.pipe,n,.88,2.33);et(1.1,.24,.04,j.trim,0,.98,2.16),et(1.9,.18,.16,j.black,0,.7,-2.2),et(.08,.7,.08,j.pipe,.75,1.4,-1.9);for(let n of[-.55,-.27,0,.27,.55])et(.04,.38,.04,j.pipe,n,1.42,.86,-.55);return et(.6,.22,.4,j.bag,-.35,1.32,-1.65),et(.3,.26,.45,j.jerry,.4,1.36,-1.65),{wheels:[.95,1.35],f:2.3,r:-2.25,hw:.95,by:.76,win:{x:.86,y:1.42,z:-.2,l:1.8},hood:{y:1.24,z:1.5,w:1.5,l:1.1},rim:"#b8bcc2",police:!0,roof:1.95}}function jS(n){xn.saws=[];for(let i of["spike","saw","blade","armor"])xn[i]=new ne,xn[i].visible=!!vg[i],Jn.add(xn[i]);let t=n.f,e=n.hw;zt(xn.spike,ct(1.75,.46,.08,j.plate),0,.8,t+.08),[-.75,-.5,-.25,0,.25,.5,.75].forEach((i,s)=>zt(xn.spike,new Ft(new mn(.07,.5,4),j.blade),i,s%2?.68:.92,t+.34,Math.PI/2));for(let i of[1,-1]){zt(xn.saw,ct(.08,.08,.6,j.pipe),i*.62,.55,t+.15);let s=new ne;s.position.set(i*.62,.5,t+.48),xn.saw.add(s),xn.saws.push(s),s.add(os(.4,.4,.035,16,j.blade)),s.add(os(.1,.1,.09,6,j.pipe));for(let r=0;r<12;r++){let a=r/12*Math.PI*2;zt(s,ct(.12,.03,.07,j.blade),Math.cos(a)*.43,0,Math.sin(a)*.43,0,-a+.5)}for(let r of[-.9,.1,1])zt(xn.blade,ct(.36,.05,.06,j.pipe),i*(e+.13),n.by,r);zt(xn.blade,ct(.035,.14,2.6,j.blade),i*(e+.3),n.by,.05);for(let r=-1.1;r<=1.25;r+=.39)zt(xn.blade,new Ft(new mn(.05,.34,4),j.blade),i*(e+.45),n.by,r,0,0,-i*Math.PI/2);zt(xn.armor,ct(.04,.3,n.win.l,j.plate),i*(n.win.x+.03),n.win.y,n.win.z);for(let r of[-.45,0,.45])zt(xn.armor,ct(.03,.05,.05,j.pipe),i*(n.win.x+.06),n.win.y+.05,n.win.z+r*n.win.l/1.2)}zt(xn.armor,ct(n.hood.w,.05,n.hood.l,j.plate),0,n.hood.y+.04,n.hood.z,n.hood.rx||0),zt(xn.armor,ct(1.7,.42,.06,j.plate),0,.95,n.r-.06)}var Ud={jeep:{n:"Jip",build:$S},pickup:{n:"Pikap",build:JS},truck:{n:"Truk Baja",build:KS},police:{n:"Polisi",build:QS}},kn="jeep";try{let n=localStorage.getItem("zombie-car");Ud[n]&&(kn=n)}catch{}var on=null;function Mg(n){kn=n,Xa.remove(Jn),Jn.traverse(i=>{i.geometry&&i.geometry!==void 0&&i.geometry.dispose()}),Jn=new ne,Xa.add(Jn),on=Ud[n].build(),on.police||(Zi.on=!1),jS(on);let[t,e]=on.wheels;Ua.forEach((i,s)=>{i[0]=s%2?-t:t,i[1]=s<2?e:-e,Fa[s].x=i[0],Fa[s].z=i[1],Fa[s].piv.position.set(i[0],Ys,i[1]),Fa[s].rimM.color.set(on.rim)}),Rn.traverse(i=>{i.isMesh&&!i.userData.ns&&(i.castShadow=!0,i.receiveShadow=!0)}),Rn.traverse(i=>{if(i.isMesh)for(let s of[].concat(i.material))s.roughness<.1||cg(s,!0,.9)})}function tb(n,t){vg[n]=t?1:0,n==="wheel"?xn.wheel.forEach(e=>e.visible=!!t):xn[n].visible=!!t}Mg(kn);var ru=900,js=new Pn(new ze(1,1,1),Lt("#ffffff",{transparent:!0,opacity:.42,depthWrite:!1}),ru);for(let n=0;n<ru;n++)js.setColorAt(n,vi.set("#d8c49a"));var Sg=Array.from({length:ru},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:1,max:1,s:.3})),$f=0;js.frustumCulled=!1;js.renderOrder=3;Fe.add(js);function _e(n,t,e,i,s,r=1,a=rt.dust,o=1){for(let l=0;l<s;l++){let c=Sg[$f=($f+1)%ru];js.setColorAt($f,vi.set(a).multiplyScalar(C(.9,1.05))),js.instanceColor.needsUpdate=!0,Object.assign(c,{x:n+C(-.3,.3),y:t+.1,z:e+C(-.3,.3),vx:C(-i,i),vy:C(.4,1.4)*r,vz:C(-i,i),life:0,max:C(.8,1.7),s:C(.3,.65)*o})}}var Fd=1200,Tr=new Pn(new Ai(.3,.42).rotateX(-Math.PI/2),new Ye({color:"#4a3420",transparent:!0,opacity:.35,depthWrite:!1}),Fd);Tr.frustumCulled=!1;Fe.add(Tr);var wm=0;function Od(){for(let n=0;n<Fd;n++)Tr.setMatrixAt(n,Oi);Tr.instanceMatrix.needsUpdate=!0,Tr.material.color.set(rt.skid)}function eb(n,t,e){Jt.position.set(n,Wt(n,t)+.05,t),Jt.rotation.set(0,e,0),Jt.scale.set(1,1,1),Jt.updateMatrix(),Tr.setMatrixAt(wm=(wm+1)%Fd,Jt.matrix),Tr.instanceMatrix.needsUpdate=!0}var A={x:0,y:0,z:0,vx:0,vz:0,vy:0,hd:0,yawRate:0,steer:0,grounded:!0,air:0,prevG:0,pitch:0,roll:0,susp:0,suspV:0,bodyP:0,bodyR:0,lastVf:0,skidX:[0,0],skidZ:[0,0],wheelRot:0,shake:0};function Tl(n){n===void 0&&(n=Math.atan2(A.z,A.x));let t=An(n);A.x=t*Math.cos(n),A.z=t*Math.sin(n),A.hd=Math.atan2(-Math.sin(n),Math.cos(n)),A.vx=A.vz=A.vy=A.yawRate=0,A.y=Wt(A.x,A.z),A.prevG=A.y,A.grounded=!0,A.pitch=A.roll=0}Dd(Fi);Od();Tl(-.6);window.__car=A;window.__L=fi;window.__dbg=()=>({fallen:Lr.filter(n=>n.st).length,trees:Lr.length,debs:Hn.length,flying:Hn.filter(n=>n.fly).length,buildings:fi.length,pylons:$s.length});var nb=matchMedia("(pointer: coarse)").matches,Le={gas:0,brake:0,left:0,right:0,hb:0,joy:0,fire:0,boost:0,horn:0},rs=nb,_l={arrowup:"gas",w:"gas",arrowdown:"brake",s:"brake",arrowleft:"left",a:"left",arrowright:"right",d:"right"," ":"hb",f:"fire",h:"horn",shift:"boost"};window.__keys=Le;var bg=n=>{n==="fire"&&(Le.fireQ=1),n==="horn"&&(Le.hornQ=1)};addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input"))return;let t=n.key.toLowerCase();_l[t]&&(Le[_l[t]]=1,n.preventDefault(),n.repeat||bg(_l[t])),t==="q"&&$h(-1),t==="e"&&$h(1),t==="r"&&Tl()});addEventListener("keyup",n=>{let t=n.key.toLowerCase();_l[t]&&(Le[_l[t]]=0)});addEventListener("blur",()=>{for(let n in Le)Le[n]=0});var Em=!1;async function wg(){if(!Em){Em=!0;try{await document.documentElement.requestFullscreen?.(),await screen.orientation?.lock?.("landscape")}catch{}}}document.querySelectorAll("[data-k]").forEach(n=>{let t=n.dataset.k,e=new Set,i=r=>{r.preventDefault(),wg(),e.add(r.pointerId);try{n.setPointerCapture(r.pointerId)}catch{}Le[t]=1,bg(t),n.setAttribute("aria-pressed","true")},s=r=>{e.delete(r.pointerId),!e.size&&(Le[t]=0,n.setAttribute("aria-pressed","false"))};n.addEventListener("pointerdown",i),n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),n.addEventListener("lostpointercapture",s),n.addEventListener("contextmenu",r=>r.preventDefault())});var Eg=document.getElementById("autobtn"),zd=()=>{Eg?.setAttribute("aria-pressed",rs?"true":"false");let n=document.getElementById("autogas");n&&(n.checked=rs)};Eg?.addEventListener("pointerdown",n=>{n.preventDefault(),wg(),rs=!rs,zd(),Ue(rs?"\u{1F170} Gas otomatis NYALA":"\u{1F170} Gas otomatis mati \u2014 tahan \u25B2 untuk gas")});document.getElementById("playanyway").onclick=()=>document.body.classList.add("portrait-ok");Sl.addEventListener("wheel",n=>{n.preventDefault(),Bd(n.deltaY>0?1:-1)},{passive:!1});function $h(n){hg+=n*Math.PI/2}function Bd(n){Zs=Be(Zs+n*2.5,8,44),au()}document.getElementById("rl").onclick=()=>$h(-1);document.getElementById("rr").onclick=()=>$h(1);document.getElementById("zi").onclick=()=>Bd(-1);document.getElementById("zo").onclick=()=>Bd(1);document.getElementById("rs").onclick=()=>Tl();var pd=document.getElementById("fs"),Jf=document.getElementById("toast"),Tm=0,Ue=n=>{Jf.textContent=n,Jf.hidden=!1,clearTimeout(Tm),Tm=setTimeout(()=>Jf.hidden=!0,4e3)},Tg=()=>document.fullscreenElement||document.webkitFullscreenElement;pd.onclick=async()=>{try{if(Tg()){await(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;if(!t)throw new Error("unsupported");await t.call(n,{navigationUI:"hide"});try{await screen.orientation?.lock?.("landscape")}catch{}}catch{Ue('Layar penuh ditolak oleh browser di sini. Coba buka artifact ini di tab sendiri, atau di iPhone pakai "Tambah ke Layar Utama".')}};var Ag=()=>{let n=!!Tg();pd.textContent=n?"\u2715":"\u26F6",pd.setAttribute("aria-label",n?"Keluar layar penuh":"Layar penuh")};document.addEventListener("fullscreenchange",Ag);document.addEventListener("webkitfullscreenchange",Ag);var Rg=document.getElementById("gear"),Cg=document.getElementById("settings"),hl=!1,kd=n=>{if(Cg.hidden=!n,Rg.setAttribute("aria-expanded",n),hl=n,document.body.classList.toggle("paused",n),n)for(let t in Le)Le[t]=0;document.querySelectorAll("[data-k]").forEach(t=>t.setAttribute("aria-pressed","false"))};Rg.onclick=()=>kd(Cg.hidden);document.getElementById("closeset").onclick=()=>kd(!1);addEventListener("keydown",n=>{n.key==="Escape"&&kd(!1)});var md=document.getElementById("autogas");md.checked=rs;md.onchange=()=>{rs=md.checked,zd()};zd();var ul=1,fl=1,Hd=new Yn(1,1,{minFilter:sn,magFilter:sn,type:oi});function au(){let n=Sl.clientWidth,t=Sl.clientHeight,e=window.devicePixelRatio||1,i=n*e,s=t*e,r=Math.max(2,Math.round(Math.max(i,s*1.25)/640));RS=r/e,fl=Math.ceil(i/r),ul=Math.ceil(s/r),ns.setPixelRatio(1),ns.setSize(fl,ul,!1),Hd.setSize(fl,ul),yl.uniforms.texel.value.set(1/fl,1/ul);let a=n/t;Bn.top=Zs/2,Bn.bottom=-Zs/2,Bn.left=-Zs*a/2,Bn.right=Zs*a/2,Bn.updateProjectionMatrix()}ns.shadowMap.type=Wc;var yl=new xi({uniforms:{tScene:{value:Hd.texture},texel:{value:new ht(1,1)},night:{value:0},dusk:{value:0},tilt:{value:0},wet:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),Ig=new Ns,ib=new Gs(-1,1,1,-1,0,1);Ig.add(new Ft(new Ai(2,2),yl));var sb=new ResizeObserver(au);sb.observe(Sl);window.__zoom=n=>{Zs=n,au()};var Ki=new B(A.x,A.y,A.z),Li=new B,Kf=new B,Qf=new B,Am=new B;function rb(n){Ki.x=zn(Ki.x,A.x+A.vx*.3,4,n),Ki.z=zn(Ki.z,A.z+A.vz*.3,4,n),Ki.y=zn(Ki.y,A.y,3,n),Li.copy(Ki),A.shake>0&&(Li.x+=C(-1,1)*A.shake*.15,Li.z+=C(-1,1)*A.shake*.15),Am.set(Math.sin(Pr)*Math.cos(Yf),Math.sin(Yf),Math.cos(Pr)*Math.cos(Yf)),Bn.position.copy(Li).addScaledVector(Am,80),Bn.lookAt(Li),Bn.updateMatrixWorld();{let t=Zs/ul,e=(Bn.right-Bn.left)/fl;Kf.setFromMatrixColumn(Bn.matrixWorld,0),Qf.setFromMatrixColumn(Bn.matrixWorld,1);let i=Li.dot(Kf),s=Li.dot(Qf);Bn.position.addScaledVector(Kf,Math.round(i/e)*e-i).addScaledVector(Qf,Math.round(s/t)*t-s),Bn.updateMatrixWorld()}Mi.position.set(Li.x+rt.sunDir[0],Li.y+rt.sunDir[1],Li.z+rt.sunDir[2]),Mi.target.position.copy(Li)}function ab(){typeof We<"u"&&(yl.uniforms.night.value=We.night,yl.uniforms.dusk.value=Math.max(0,1-Math.abs(We.night-.4)*3)+(Fi==="sunset"?.6:0)),yl.uniforms.wet.value=rt.weather==="rain"?1:0,ns.setRenderTarget(Hd),ns.render(Fe,Bn),ns.setRenderTarget(null),ns.render(Ig,ib)}var Rm={jeep:{t1:"sawtooth",t2:"square",det:8,base:44,span:1.5,lp:420,vol:.09,burble:.35,gears:!0,pops:!0,horn:[440,554]},pickup:{t1:"square",t2:"sawtooth",det:0,base:32,span:1.35,lp:300,vol:.11,burble:.6,gears:!0,pops:!0,horn:[311,392]},police:{t1:"sawtooth",t2:"square",det:4,base:52,span:1.6,lp:520,vol:.08,burble:.2,gears:!0,pops:!0,horn:[370,466]},truck:{t1:"sine",t2:"triangle",det:0,base:150,span:4.5,lp:2600,vol:.05,burble:0,gears:!1,pops:!1,horn:[523,659,784]}},te=(()=>{let n=0,t=null,e=null,i=null,s=!0,r=.7,a=1,o=!1,l=null,c=null,u=null,f=null,h=null,d=null,m=null,v=null,g={};try{let D=JSON.parse(localStorage.getItem("zombie-sound")||"null");D&&(s=!!D.on,r=+D.vol)}catch{}let x=()=>{try{localStorage.setItem("zombie-sound",JSON.stringify({on:s,vol:r}))}catch{}},y=(D,R)=>D+Math.random()*(R-D),M=(D,R)=>{let O=performance.now();return O-(g[D]||0)<R*1e3?!1:(g[D]=O,!0)};function S(){let D=t.createBufferSource();return D.buffer=i,D.loop=!0,D.loopStart=Math.random(),D}function E(D,R,O=1){let z=t.createBiquadFilter();return z.type=D,z.frequency.value=R,z.Q.value=O,z}function _(D=0){let R=t.createGain();return R.gain.value=D,R}function p(D,R){let O=_(0);return D.connect(R),R.connect(O),O.connect(e),D.start(),{src:D,f:R,g:O}}function b(){if(t){t.state==="suspended"&&t.resume();return}let D=window.AudioContext||window.webkitAudioContext;if(!D)return;t=new D,e=_(s?r:0);let R=t.createDynamicsCompressor();R.threshold.value=-14,R.ratio.value=4,e.connect(R),R.connect(t.destination),i=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let O=i.getChannelData(0);for(let qt=0;qt<O.length;qt++)O[qt]=Math.random()*2-1;let z=t.createOscillator(),H=t.createOscillator();z.type="sawtooth",H.type="square",H.detune.value=-1192;let W=E("lowpass",300,2),V=_(0),X=_(1);z.connect(W),H.connect(W),W.connect(X),X.connect(V),V.connect(e),z.start(),H.start();let Y=t.createOscillator(),ft=_(0);Y.frequency.value=20,Y.connect(ft),ft.connect(X.gain),Y.start(),c={o1:z,o2:H,f:W,g:V,lfo:Y,ld:ft,prof:""},l=p(S(),E("bandpass",380,2.5));let It=t.createOscillator(),K=_(0);It.frequency.value=3.3,It.connect(K),K.connect(l.f.frequency),K.gain.value=120,It.start(),u=p(S(),E("lowpass",160,.7)),f=p(S(),E("bandpass",900,1.2));let pt=t.createOscillator();pt.type="sawtooth",pt.frequency.value=700,h=p(pt,E("bandpass",2200,3)),d=p(S(),E("lowpass",420,.5)),m=p(S(),E("highpass",2600,.3));let xt=t.createOscillator();xt.type="square",xt.frequency.value=900,v=p(xt,E("lowpass",2400,.8));let Pt=t.createOscillator(),gt=_(320);Pt.type="triangle",Pt.frequency.value=.55,Pt.connect(gt),gt.connect(xt.frequency),Pt.start();let Bt=t.createOscillator();Bt.type="sawtooth",Bt.frequency.value=903,gt.connect(Bt.frequency);let Re=_(.4);Bt.connect(Re),Re.connect(v.f),Bt.start(),v.lfo=Pt}["pointerdown","keydown","touchstart"].forEach(D=>addEventListener(D,b,{capture:!0,passive:!0}));let L=(D,R,O=.05)=>D.setTargetAtTime(R,t.currentTime,O);function I(D,R,O,z="sine",H=.3,W=0){if(!t||!s)return;let V=t.currentTime+W,X=t.createOscillator(),Y=_(0);X.type=z,X.frequency.setValueAtTime(D,V),X.frequency.exponentialRampToValueAtTime(Math.max(20,R),V+O),Y.gain.setValueAtTime(0,V),Y.gain.linearRampToValueAtTime(H,V+.008),Y.gain.exponentialRampToValueAtTime(8e-4,V+O),X.connect(Y),Y.connect(e),X.start(V),X.stop(V+O+.05)}function P(D,R,O,z=.3,H=1,W=0,V=0){if(!t||!s)return;let X=t.currentTime+V,Y=S(),ft=E(R,O,H),It=_(0);W&&ft.frequency.exponentialRampToValueAtTime(W,X+D),It.gain.setValueAtTime(0,X),It.gain.linearRampToValueAtTime(z,X+.005),It.gain.exponentialRampToValueAtTime(8e-4,X+D),Y.connect(ft),ft.connect(It),It.connect(e),Y.start(X,Math.random()),Y.stop(X+D+.05)}function U(D,R,O=1){if(!t||!s)return;let z=t.currentTime,H=R||y(.6,1.1),W=t.createOscillator(),V=E("bandpass",y(450,750),6),X=E("bandpass",y(1e3,1400),8),Y=_(0);W.type="sawtooth";let ft=y(70,120)*O;W.frequency.setValueAtTime(ft*1.15,z),W.frequency.linearRampToValueAtTime(ft*.8,z+H),Y.gain.setValueAtTime(0,z),Y.gain.linearRampToValueAtTime(D,z+H*.3),Y.gain.linearRampToValueAtTime(0,z+H),W.connect(V),W.connect(X),V.connect(Y),X.connect(Y),Y.connect(e),W.start(z),W.stop(z+H+.05)}return{get on(){return s},get vol(){return r},setOn(D){s=D,x(),e&&L(e.gain,s?r:0)},setVol(D){r=D,x(),e&&s&&L(e.gain,r)},update(D,R,O,z,H,W){if(!t)return;let V=W?0:1,X=R/26,Y=Rm[kn];c.prof!==kn&&(c.prof=kn,c.o1.type=Y.t1,c.o2.type=Y.t2,c.o2.detune.value=Y.det,L(c.ld.gain,Y.burble,.1));let ft;if(Y.gears){let xt=[0,6,11,16,21,99],Pt=1;for(;Pt<5&&R>xt[Pt];)Pt++;Pt>a&&z&&(I(Y.base*2,Y.base,.09,"square",.05),P(.06,"bandpass",700,.12,2)),a=Pt,ft=(R-xt[Pt-1])/(Math.min(xt[Pt],26)-xt[Pt-1]||1)}else ft=X;ft=Math.max(0,Math.min(1.1,ft))+(H>.1&&z?.35:0)+(z?.12:0);let It=Y.base*(1+Y.span*ft)*(Y.gears?1+a*.05:1);if(L(c.o1.frequency,It,.06),Y.gears?L(c.o2.frequency,It*.5,.06):L(c.o2.frequency,It*1.5,.06),L(c.lfo.frequency,It*.25,.06),L(c.f.frequency,Y.lp*(.8+ft*1.6+(z?.5:0)),.08),L(c.g.gain,V*Y.vol*(.55+ft*.35+(z?.3:0)),.08),Y.pops&&o&&!z&&R>9&&!W)for(let xt=0;xt<3;xt++)P(.05,"lowpass",600,.35,1,0,.05+xt*y(.07,.12));o=z,ot.hp<40&&R>3&&!W&&M("rattle",y(.35,.9))&&(P(.05,"bandpass",y(1600,2600),.12,6),I(y(500,800),300,.06,"square",.03));let K=H>.1?0:Math.min(1,Math.max(0,Math.abs(O)-2)/6);L(f.g.gain,V*K*.3,.05),L(u.g.gain,V*(H>.1?0:Math.min(.35,R*.016))*(kn==="truck"?.7:1),.08),L(f.f.frequency,rt.powder?600:1100,.2),L(h.g.gain,ot.own.saw&&!W?.035:0,.1),L(h.src.frequency,650+R*22,.1);let pt=rt.weather==="rain"?.04:.09;L(d.g.gain,pt*(.6+.4*Math.sin(performance.now()/2300)),.6),L(m.g.gain,rt.weather==="rain"?.07:0,.5),L(l.g.gain,W?0:Math.min(.16,n*.012),.4),L(v.g.gain,0,.06)},kill(D,R){M("kill",.04)&&(I(y(130,170),45,.2,"sine",.55),Math.random()<.6&&U(.12,y(.2,.35),y(1.4,1.9)),P(.18,"bandpass",y(500,800),.45,1.5,250),R&&(P(.16,"highpass",3200,.25,.7),I(1300,700,.14,"square",.06)),D>15&&P(.12,"lowpass",300,.35))},combo(D){I(520+Math.min(D,12)*70,900+Math.min(D,12)*90,.12,"square",.09),I(1040+D*60,1300+D*80,.1,"triangle",.06,.07)},crate(){P(.08,"bandpass",1500,.6,2),P(.25,"bandpass",500,.4,1.2,200,.02),I(240,110,.15,"triangle",.25)},pick(D){(D==="repair"?[392,523,659]:[523,659,784,1047]).forEach((O,z)=>I(O,O*1.01,.16,"triangle",.16,z*.07)),D!=="repair"&&(P(.25,"highpass",2500,.12,.7,0,.25),I(180,120,.15,"square",.1,.26))},claw(){M("claw",.22)&&(P(.07,"bandpass",y(2e3,3200),.2,4),I(y(260,340),200,.07,"square",.04))},hordeSet(D){n=D},snarl(D){if(!M("snarl",.3))return;let R=.22*Math.max(.3,1-D/20),O=t&&t.currentTime;if(!t||!s)return;let z=t.createOscillator(),H=E("bandpass",900,3),W=_(0);z.type="sawtooth",z.frequency.setValueAtTime(y(170,220),O),z.frequency.linearRampToValueAtTime(y(100,130),O+.4),W.gain.setValueAtTime(0,O),W.gain.linearRampToValueAtTime(R,O+.04),W.gain.linearRampToValueAtTime(0,O+.45),z.connect(H),H.connect(W),W.connect(e),z.start(O),z.stop(O+.5),P(.3,"highpass",2500,R*.4,.7)},shriek(D){if(!M("shriek",1.2)||!t||!s)return;let R=t.currentTime,O=.16*Math.max(.25,1-D/30),z=t.createOscillator(),H=E("bandpass",1800,4),W=_(0);z.type="sawtooth",z.frequency.setValueAtTime(y(380,460),R),z.frequency.linearRampToValueAtTime(y(600,700),R+.25),z.frequency.linearRampToValueAtTime(y(300,360),R+.7),W.gain.setValueAtTime(0,R),W.gain.linearRampToValueAtTime(O,R+.08),W.gain.linearRampToValueAtTime(0,R+.75),z.connect(H),H.connect(W),W.connect(e),z.start(R),z.stop(R+.8)},horn(){if(!M("horn",.35))return;Rm[kn].horn.forEach(R=>{I(R,R,.42,"square",.07),I(R*1.005,R,.42,"sawtooth",.04)})},groan(D){M("groan",.55)&&U(.13*Math.max(.15,1-D/26))},boom(){P(1.4,"lowpass",900,.9,.7,80),I(90,28,1.2,"sine",.7),P(.3,"highpass",1500,.3,.5,0,.05)},land(D){if(!M("land",.15))return;let R=Math.min(1,D/10);P(.22,"lowpass",260,.5*R+.1),I(95,40,.2,"sine",.4*R+.1)},crash(D){if(!M("crash",.2))return;let R=Math.min(1,D/14);I(140,55,.18,"square",.2*R),P(.22,"bandpass",900,.45*R,1)},knock(D){M("knock",.06)&&(P(.07,"bandpass",D>2?350:y(600,1100),Math.min(.4,.12+D*.12),2),D>2&&I(110,60,.2,"square",.12))},tree(){P(.09,"highpass",2200,.35,.8),I(150,70,.6,"sawtooth",.06,.05)},fire(){P(1.1,"bandpass",300,.7,.8,2400),P(1.8,"lowpass",500,.55,.6,120,.05),I(70,38,1.2,"sawtooth",.18);for(let D=0;D<18;D++)P(.03,"highpass",y(2500,5e3),y(.08,.2),1,0,.2+Math.random()*2.2)},bomb(){I(120,26,1.6,"sine",.9),P(.5,"lowpass",1800,.9,.7,90),P(2.4,"lowpass",420,.6,.6,60,.08),P(.12,"highpass",3e3,.45,.6),I(2400,2350,1.2,"sine",.025,.1);for(let D=0;D<14;D++)P(.04,"bandpass",y(1500,4e3),y(.1,.25),2,0,.3+Math.random()*1.5)},shot(D){if(D>70||!M("shot",.045))return;let R=Math.max(.12,1-D/70);P(.06,"highpass",1800,.35*R,.7),P(.14,"lowpass",700,.3*R,1,200),I(y(150,190),60,.08,"square",.08*R)},alarm(){for(let D=0;D<3;D++)I(660,660,.18,"square",.06,D*.42),I(880,880,.18,"square",.06,D*.42+.2)},deliver(){[523,659,784,1047,1319].forEach((D,R)=>I(D,D,.22,"triangle",.14,R*.09)),P(.4,"highpass",4e3,.08,.5,0,.45)},wood(){P(.09,"bandpass",420,.5,2),I(180,90,.12,"triangle",.25),[0,1].forEach(D=>I(880+D*220,880+D*220,.08,"triangle",.08,.1+D*.07))},build(){for(let D=0;D<6;D++)P(.05,"bandpass",y(500,900),.4,3,0,D*.2),I(y(140,200),80,.08,"square",.1,D*.2);P(.8,"lowpass",400,.3,.7,100,1.2)},collapse(){I(70,30,1.4,"sine",.7),P(1.8,"lowpass",600,.8,.6,70),P(.2,"highpass",2200,.35,.7);for(let D=0;D<16;D++)P(.05,"bandpass",y(500,2500),y(.1,.25),2,0,.1+Math.random()*1.4)},boost(){P(.7,"bandpass",900,.45,.9,2600),I(90,220,.6,"sawtooth",.12),P(.15,"lowpass",300,.4,1)},whoop(D){I(D?500:1300,D?1300:450,.35,"square",.06)},ready(){I(880,880,.12,"triangle",.14),I(1320,1320,.2,"triangle",.12,.08),P(.25,"bandpass",1200,.1,1,3e3,.02)},zhit(D){if(!M("zhit",.07))return;let R=D===2;P(.12,"lowpass",R?380:650,.55,1.2),I(R?95:140,R?45:70,.16,"square",.16),P(.05,"bandpass",2e3,.18,3),Math.random()<.6&&U(R?.16:.1,.35,R?.7:1.2)},rise(D,R){!M("rise",.35)||R>28||U(.12*Math.max(.2,1-R/28),D===2?.9:.5,D===2?.6:1)},thud(){M("thud",.15)&&(P(.3,"lowpass",200,.5),I(70,35,.3,"sine",.35))}}})();{let n=document.getElementById("snd"),t=document.getElementById("vol"),e=document.getElementById("volval"),i=()=>{n.checked=te.on,t.value=te.vol,t.disabled=!te.on,e.textContent=Math.round(te.vol*100)+"%"};n.onchange=()=>{te.setOn(n.checked),i()},t.oninput=()=>{te.setVol(+t.value),i()},addEventListener("keydown",s=>{s.key.toLowerCase()==="m"&&!(s.target.closest&&s.target.closest("input"))&&(te.setOn(!te.on),i(),Ue(te.on?"Suara nyala":"Suara mati"))}),i()}Rn.traverse(n=>{n.isMesh&&!n.userData.ns&&(n.castShadow=!0)});var ot={hp:100,kills:0,best:0,combo:0,comboT:0,over:!1,overT:0,time:0,spawnT:0,hurtT:0,own:{spike:0,saw:0,blade:0,wheel:0,armor:0}};try{ot.best=+localStorage.getItem("zombie-best")||0}catch{}var qa=["spike","saw","blade","wheel","armor"],ti={spike:{n:"Taji depan",d:"tabrak dari depan di kecepatan rendah pun mempan",c:"#e0412f"},saw:{n:"Gergaji putar",d:"zombie di depan langsung tumbang, bahkan saat diam",c:"#f39a2b"},blade:{n:"Pisau samping",d:"zombie yang menempel di sisi langsung tumbang",c:"#3fa3dc"},wheel:{n:"Bilah roda",d:"sabit berputar di keempat roda",c:"#a26ad8"},armor:{n:"Pelat baja",d:"serangan zombie hanya separuh sakitnya",c:"#8a9aa2"},repair:{n:"Perbaikan",d:"+35 nyawa mobil",c:"#43a84a"},bomb:{n:"Bom",d:"langsung meledak, zombie di sekitar hancur",c:"#d8352a"}};function Gd(n,t){ot.own[n]=t?1:0,tb(n,t),hu()}var ob=n=>Ji(16,16,t=>{t.fillStyle=ti[n].c,t.fillRect(0,0,16,16),t.fillStyle="rgba(0,0,0,.35)",t.fillRect(0,14,16,2),t.fillRect(14,0,2,16),t.fillStyle="#ffffff";let e=(i,s,r=1,a=1)=>t.fillRect(i,s,r,a);if(n==="repair")e(6,3,4,10),e(3,6,10,4);else if(n==="spike"){for(let i of[2,7,12])e(i,10,3,2),e(i+1,6,1,4);e(2,12,13,2)}else if(n==="saw"){for(let i=0;i<8;i++)e(7+Math.round(Math.cos(i*.785)*5),7+Math.round(Math.sin(i*.785)*5),2,2);e(6,6,4,4)}else if(n==="blade"){for(let i=0;i<10;i++)e(3+i,12-i,2,2);e(2,12,3,2)}else if(n==="wheel"){for(let i=0;i<12;i++)e(7+Math.round(Math.cos(i*.52)*4),7+Math.round(Math.sin(i*.52)*4),2,2);e(7,1,2,3),e(7,12,2,3),e(1,7,3,2),e(12,7,3,2)}else n==="bomb"?(t.fillStyle="#1a1a1a",e(4,6,8,8),e(3,7,10,6),e(5,5,6,10),t.fillStyle="#ffffff",e(6,7,2,2),t.fillStyle="#c8a060",e(9,3,1,3),e(10,2,2,1),t.fillStyle="#ffe14a",e(12,1,2,2)):n==="armor"&&(e(3,3,10,6),e(4,9,8,2),e(6,11,4,2),t.fillStyle=ti.armor.c,e(7,4,2,7))}),Vd={};for(let n in ti)Vd[n]=new Ye({map:ob(n)});var Pg={};for(let n in ti)Pg[n]=new Ye({color:ti[n].c,transparent:!0,opacity:.32,depthWrite:!1});var wl=new ne;Fe.add(wl);var ji=[],lb=new ze(.72,.72,.72),cb=new ze(.14,7,.14).translate(0,3.5,0);function Jh(n,t,e,i){let s=new ne,r=Wt(t,e),a=new Ft(lb,Vd[n]);a.castShadow=!0,s.add(a),s.add(new Ft(cb,Pg[n])),s.position.set(t,r,e),wl.add(s),ji.push({type:n,x:t,z:e,y:r,g:s,ic:a,t:i?0:1,ph:C(0,6)})}function hb(){let n=qa.filter(t=>!ot.own[t]);return Ht()<.18?"bomb":n.length&&(ot.hp>55||Ht()<.6)?cn(n):"repair"}function ub(n,t){te.crate(),Jh(hb(),n,t,!0),_e(n,Wt(n,t)+.4,t,1.5,6,1.5,"#f3d36b",.7)}var ou=320,ss=new Pn(new Fs(.5,7).rotateX(-Math.PI/2),new Ye({color:"#ffffff",transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),ou);ss.frustumCulled=!1;Fe.add(ss);var jf=0;for(let n=0;n<ou;n++)ss.setMatrixAt(n,Oi),ss.setColorAt(n,vi.set("#6e1710"));function lu(n,t,e,i){Jt.position.set(n,Wt(n,t)+.06,t),Jt.rotation.set(0,C(0,6),0),Jt.scale.set(e*C(.8,1.3),1,e*C(.7,1.1)),Jt.updateMatrix(),ss.setMatrixAt(jf=(jf+1)%ou,Jt.matrix),ss.setColorAt(jf,vi.set(i||(Ht()<.5?"#6e1710":"#5a1a12"))),ss.instanceMatrix.needsUpdate=!0,ss.instanceColor.needsUpdate=!0,Jt.scale.set(1,1,1)}var gd="#7c1a12",Wd=[],xd=(n,t,e,i)=>lu(n,t,e,i),Kh=260,Qh=(...n)=>{let t=al(n.map(e=>e.index?e.toNonIndexed():e),!1);return t.computeVertexNormals(),t},El=(n,t,e,i,s=6)=>new yn(n,t,e,s).translate(0,i,0),vr=(n,t,e,i,s=1,r=1,a=1,o=.3,l=1)=>Ld(new zs(n,1).toNonIndexed(),o,l).scale(s,r,a).translate(t,e,i),Cm=()=>Qh(El(.1,.075,.36,-.17),El(.075,.055,.34,-.5),vr(.08,0,-.68,.06,.9,.55,1.5,.2,3)),Im=n=>Qh(El(.07,.055,.28,-.13,5),El(.055,.04,.26,-.38,5),vr(.065,0,-.55,.01,1,1.25,.8,.45,n)),fb=[Cm(),Cm(),Qh(vr(.17,0,.06,0,1.35,.7,1,.25,5),vr(.24,0,.36,-.02,1.05,1,.62,.28,8),vr(.13,0,.5,-.1,1.6,.7,.9,.3,11)),Qh(El(.06,.07,.12,.03),vr(.16,0,.2,0,.92,1.05,1,.22,13),vr(.09,0,.08,.06,1.1,.55,1,.3,17)),Im(19),Im(23),new ze(.2,.04,.03).translate(0,.21,.155)],Dr=fb.map((n,t)=>{let e=new Pn(n,t===6?new Ye({color:"#ff5a2a"}):new rn({flatShading:!0}),Kh);e.castShadow=t!==6,e.receiveShadow=t!==6,e.frustumCulled=!1;for(let i=0;i<Kh;i++)e.setMatrixAt(i,Oi),e.setColorAt(i,vi.set("#ffffff"));return Fe.add(e),e}),Lg=["#8fa07a","#9aa585","#7f9470","#a3a88a","#8a9a80"],db=["#5a6a7a","#7a4a3a","#4a5a3a","#8a8070","#3a3a4a","#9a6a4a","#5a4a6a","#a09a8a","#6a2e2a","#c8c2b0"],pb=["#3a3f4a","#4a3f34","#2f3a3a","#5a5048","#2a3548"],hn=Array.from({length:Kh},()=>({on:!1,st:0,x:0,y:0,z:0,hd:0,sp:1,s:1,ph:0,vx:0,vy:0,vz:0,q:new _n,w:new ie,t:0,lf:0,ll:0,cd:0,wa:0,wt:0,ground:!1,lie:0,ql:new _n,type:0,hp:2,inv:0,burn:0,down:0,up:0,lunge:0})),mb=[{n:"walker",hp:2,s:[.92,1.1]},{n:"runner",hp:2,s:[.9,1]},{n:"brute",hp:3,s:[1.35,1.5]}];function gb(n,t,e,i){let s=hn.findIndex(f=>!f.on);if(s<0){let f=-1,h=3600;if(hn.forEach((d,m)=>{if(d.st===1)return;let v=(d.x-A.x)**2+(d.z-A.z)**2;v>h&&(h=v,f=m)}),f<0)return;s=f}let r=hn[s],a=i?2:e?1:0,o=mb[a];Object.assign(r,{on:!0,st:0,x:n,z:t,y:Wt(n,t),hd:C(-3.14,3.14),sp:a===1?C(3.6,4.4):a===2?C(1.3,1.8):C(1.3,2.3),s:C(o.s[0],o.s[1]),ph:C(0,6),t:0,cd:0,wa:C(-3.14,3.14),wt:C(1,5),ground:!1,lie:0,yell:0,lure:0,sh:0,atk:0,trap:0,type:a,hp:o.hp,inv:0,burn:0,down:0,up:0,lunge:0});let l=cn(a===2?["#6f7f5c","#7a845e","#66735a"]:Lg),c=cn(a===2?["#3a2a22","#4a3a2a","#2e2a26"]:db),u=cn(pb);[u,u,c,l,l,l].forEach((f,h)=>{Dr[h].setColorAt(s,vi.set(f)),Dr[h].instanceColor.needsUpdate=!0})}var Ar=(n,t)=>Math.max(Math.abs(n),Math.abs(t))<$t-3&&Math.hypot(n-Ke.x,t-Ke.z)>Ke.r+1&&!Di.some(e=>n>e.x0-.5&&n<e.x1+.5&&t>e.z0-.5&&t<e.z1+.5)&&!ei.some(e=>Math.hypot(n-e.x,t-e.z)<e.r+.5)&&Ga(n,t)<.5&&is(n,t)>3.5&&!xb(n,t);function xb(n,t){let[e,i]=Qs(n,t);return e<Es.GA+1&&e>-14&&Math.abs(i)<11}function jh(n,t,e){let i=ot.kills>25?.22:ot.kills>8?.12:.04,s=ot.kills>40?.14:ot.kills>12?.09:.05;for(let r=0,a=0;r<e&&a<e*4;a++){let o=n+C(-3.5,3.5),l=t+C(-3.5,3.5);if(Ar(o,l)){let c=Ht();gb(o,l,c<i,c>1-s),r++}}}var Wh=new Map,_b=(n,t)=>(Math.floor(n/4)+64)*512+Math.floor(t/4)+64;function yb(){Wh=new Map;for(let n of Lr){let t=_b(n.x,n.z);(Wh.get(t)||Wh.set(t,[]).get(t)).push(n)}}function vb(n){let t=Math.floor(n.x/4),e=Math.floor(n.z/4);for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let r=Wh.get((t+i+64)*512+e+s+64);if(r)for(let a of r){if(a.st)continue;let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l),u=a.r+.3;c<u&&c>1e-4&&(n.x=a.x+o/c*u,n.z=a.z+l/c*u)}}for(let i of ei){let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r),o=i.r+.3;a<o&&a>1e-4&&(n.x=i.x+s/a*o,n.z=i.z+r/a*o)}for(let i of Di){if(n.x<i.x0-.3||n.x>i.x1+.3||n.z<i.z0-.3||n.z>i.z1+.3)continue;let s=n.x-(i.x0-.3),r=i.x1+.3-n.x,a=n.z-(i.z0-.3),o=i.z1+.3-n.z,l=Math.min(s,r,a,o);l===s?n.x=i.x0-.3:l===r?n.x=i.x1+.3:l===a?n.z=i.z0-.3:n.z=i.z1+.3}n.x=Be(n.x,-$t+1,$t-1),n.z=Be(n.z,-$t+1,$t-1)}function Mb(n,t,e){let i=new ne,s=Ht()<.35,r=Lt(s?"#3e3632":cn(["#6a7a7a","#8a6a4a","#5a6a4a","#7a5a5a","#8a8a7a","#4a5a6a"])),a=Lt("#7a4426"),o=Lt("#1e1f22");zt(i,ct(1.7,.55,3.7,r),0,.6,0),zt(i,ct(1.5,.5,1.7,r),0,1.12,-.25),zt(i,ct(1.52,.34,.05,o),0,1.15,.62,-.3),zt(i,ct(1.52,.3,.05,o),0,1.15,-1.12,.3);for(let l of[1,-1])zt(i,ct(.04,.3,1.3,o),l*.76,1.14,-.25),zt(i,ct(.03,.2,C(.4,.9),a),l*.86,.55,C(-1.2,1.2));zt(i,ct(.9,.04,.8,a),C(-.3,.3),.9,1.2);for(let[l,c]of[[1,1.2],[-1,1.2],[1,-1.2],[-1,-1.2]])Ht()<.7&&zt(i,new Ft(new yn(.36,.36,.28,8),o),l*.78,.33,c,0,0,Math.PI/2);i.position.set(n,Wt(n,t)+.05,t),i.rotation.set(C(-.05,.05),e,C(-.08,.08)),i.traverse(l=>{l.isMesh&&(l.castShadow=l.receiveShadow=!0)}),ci(i,1.5,3.2,s?"#3e3632":"#7a6a5a")}var _d=null;function Pm(n,t){let e=new Ft(new ze(.85,.75,.85),_d);e.position.set(n,Wt(n,t)+.37,t),e.rotation.y=C(0,6),e.castShadow=e.receiveShadow=!0,ci(e,.55,.5,"#6a7a42"),Hn[Hn.length-1].loot=1}function Xd(){Qi=99,_d=new rn({map:Ji(16,16,e=>{e.fillStyle="#5f7040",e.fillRect(0,0,16,16),e.fillStyle="#3f4a2a",e.fillRect(0,0,16,2),e.fillRect(0,14,16,2),e.fillRect(0,0,2,16),e.fillRect(14,0,2,16),e.fillStyle="#e8c84a",e.fillRect(5,7,6,2),e.fillStyle="#f2f0e6",e.fillRect(7,4,2,8),e.fillRect(4,7,8,2)})}),Se.add(new Ft(new ze(.001,.001,.001),_d));for(let e=0,i=0;e<300&&i<30;e++){let s,r,a;if(i<18){let o=C(-Math.PI,Math.PI);if(ka.some(c=>Math.abs(Cr(o,c))<.18))continue;let l=An(o)+cn([-1,1])*C(5.5,8);s=l*Math.cos(o),r=l*Math.sin(o),a=-o+C(-.6,.6)}else{let o=cn(fi),l=C(0,6.28),c=o.size+C(3,7);s=o.x+Math.cos(l)*c,r=o.z+Math.sin(l)*c,a=C(0,6.28)}!Ar(s,r)||Ss.some(o=>Math.hypot(s-o.x,r-o.z)<o.r+1.2)||Math.hypot(s-he.x0-3,r)<8||(Mb(s,r,a),Ss.push({x:s,z:r,r:2}),i++)}for(let e of[9,16,23])Pm(A.x+Math.sin(A.hd)*e+C(-.4,.4),A.z+Math.cos(A.hd)*e+C(-.4,.4));for(let e=0,i=0;e<600&&i<45;e++){let s,r;if(Ht()<.6){let a=cn(fi),o=C(0,6.28),l=a.size+C(2.5,6);s=a.x+Math.cos(o)*l,r=a.z+Math.sin(o)*l}else s=C(-$t+5,$t-5),r=C(-$t+5,$t-5);!Ar(s,r)||Ss.some(a=>Math.hypot(s-a.x,r-a.z)<a.r+.4)||(Pm(s,r),i++)}for(let e of Hn)!e.loot&&e.c==="#8a5a32"&&e.m>=.5&&Ht()<.35&&(e.loot=1);yb(),Wd.forEach(e=>e()),ji.forEach(e=>wl.remove(e.g)),ji=[];let n=fi.filter(e=>e.type==="ruins"||e.type==="tower"||e.type==="watch"),t=[...qa,...qa,"repair","repair","repair"];for(let e=0,i=0;e<200&&i<10;e++){let s=C(-$t+8,$t-8),r=C(-$t+8,$t-8);Ar(s,r)&&Math.hypot(s-A.x,r-A.z)>20&&(Jh("bomb",s,r),i++)}n.forEach((e,i)=>{let s=C(0,6.28),r=e.x+Math.cos(s)*(e.size+1.5),a=e.z+Math.sin(s)*(e.size+1.5);Jh(t[i%t.length],r,a)}),hn.forEach(e=>e.on=!1);for(let e=0;e<400&&hn.filter(i=>i.on).length<150;e++){let i=Ht()<.55?cn(fi):null,s=i?i.x+C(-12,12):C(-$t,$t),r=i?i.z+C(-12,12):C(-$t,$t);Math.hypot(s-A.x,r-A.z)<30&&Math.hypot(s-An(-.6)*Math.cos(-.6),r-An(-.6)*Math.sin(-.6))<30||jh(s,r,Math.round(C(1,5)))}for(let e=0;e<ou;e++)ss.setMatrixAt(e,Oi);ss.instanceMatrix.needsUpdate=!0,Qi=12345}var Mr=2.2,$i=.98,Da=2.2,Sb=()=>{Mr=on.f-.05,Da=-on.r-.05,$i=on.hw},Lm="#2a2420";function Nr(n,t,e,i,s,r){let a=Math.hypot(A.vx,A.vz),o=s?0:1;if(n.st=2,n.t=0,n.ground=!1,n.lie=0,n.burn=s?Math.max(n.burn,2.5):n.burn,n.vx=A.vx*C(.6,1)*o+t*(2+i),n.vz=A.vz*C(.6,1)*o+e*(2+i),n.vy=C(3,5)+a*.16*o,n.q.setFromAxisAngle(Ir,n.hd),n.w.set(C(-1,1),C(-1,1),C(-1,1)).multiplyScalar(5+a*.4*o),Dg(n,t,e,1.4+a*.05,s),r||(Za(n.x,n.y+.3,n.z,s?"#ffb02e":"#ff6a50",n.type===2?1.4:1),$a(n.x,n.y+1,n.z,6,5)),lu(n.x+t*.8,n.z+e*.8,C(.9,1.6)*(n.type===2?1.4:1),s?Lm:0),s){let l=hn.indexOf(n);[3,2,0,1,4,5].forEach(c=>{Dr[c].setColorAt(l,vi.set(Lm)),Dr[c].instanceColor.needsUpdate=!0})}if(n.atk=0,ot.kills++,r){ot.kills>ot.best&&(ot.best=ot.kills);return}if(ot.combo=ot.comboT>0?ot.combo+1:1,ot.comboT=1.6,A.shake=Math.max(A.shake,n.type===2?.4:.2),ot.kills>ot.best){ot.best=ot.kills;try{localStorage.setItem("zombie-best",ot.best)}catch{}}Pb(),te.kill(a,ot.own.saw||ot.own.blade||ot.own.spike||ot.own.wheel),n.type===2&&te.thud(10)}function Dg(n,t,e,i,s){let r=n.y+1.1*n.s;if(s){Ya(n.x,r-.4,n.z,1.2,10,1.2,1.1),_e(n.x,r,n.z,1,4,1.6,"#3a3432",.9);return}_e(n.x,r,n.z,i,8,1.3,gd,.75),_e(n.x+t*.4,r,n.z+e*.4,i*1.3,4,2,"#a3221a",.45),_e(n.x,r+.2,n.z,i*.8,3,1.8,Lg[n.type===2?2:0],.5)}function vl(n,t,e,i,s,r){return n.inv>0||n.st===2?!1:(n.hp-=s,n.inv=.4,r&&$a(n.x,n.y+.9*n.s,n.z,10,7),n.hp<=.01?(Nr(n,t,e,i),!0):(Ng(n,t,e,i,1),!0))}function Ng(n,t,e,i,s){let r=Math.hypot(A.vx,A.vz)*s,a=n.type===2?.55:1;n.st=3,n.t=0,n.ground=!1,n.lie=0,n.up=0,n.down=n.type===2?C(.6,.9):C(.9,1.5),n.vx=(A.vx*s*C(.7,1)+t*(3+i))*a,n.vz=(A.vz*s*C(.7,1)+e*(3+i))*a,n.vy=(C(4,6)+r*.22)*a,n.q.setFromAxisAngle(Ir,n.hd),n.w.set(C(-1,1),C(-.5,.5),C(-1,1)).multiplyScalar((5+r*.35)*a),Dg(n,t,e,1+r*.04,!1),lu(n.x,n.z,C(.5,.9)),s&&Za(n.x,n.y+.3,n.z,"#ffe0b0",.6),A.shake=Math.max(A.shake,n.type===2?.3:.14),te.zhit(n.type)}function Ug(n,t,e){n.burn=3.2,n.inv=0,n.st===1&&(n.st=0),n.hp-=1.2,n.hp<=.01?Nr(n,t,e,5,!0):Ng(n,t,e,4,0)}function bb(){if(ot.over)return;Sb();let n=Math.sin(A.hd),t=Math.cos(A.hd),e=A.vx*n+A.vz*t,i=A.vx*t-A.vz*n,s=Math.hypot(A.vx,A.vz),r=ot.own;for(let a of hn){if(!a.on||a.st!==0&&a.st!==3)continue;let o=a.x-A.x,l=a.z-A.z;if(o*o+l*l>30)continue;if(a.st===3){if(!a.ground||a.inv>0||s<3||A.y-a.y>1.2)continue;let E=o*n+l*t,_=o*t-l*n;E<Mr&&E>-Da&&Math.abs(_)<$i&&(vl(a,0,0,0,1+(s>14?.5:0)),A.suspV+=1.2,te.thud(4));continue}let c=o*n+l*t,u=o*t-l*n,f=Math.abs(Math.abs(c)-1.3)<.65,h=Mr+.3+(r.saw?.85:r.spike?.4:0),d=$i+.3+(r.blade&&Math.abs(c)<1.4?.55:0)+(r.wheel&&f?.5:0);if(c>h||c<-Da-.3||Math.abs(u)>d)continue;let m=o/(Math.hypot(o,l)||1),v=l/(Math.hypot(o,l)||1);if(A.y-a.y>1.4){A.vy<-3&&vl(a,m,v,1,2);continue}let g=c>Mr-.45&&Math.abs(u)<$i+.25?"f":c<-Da+.45?"r":"s",x=!1,y=!1,M=.985,S=0;if(g==="f"?(S=Math.max(0,e),x=e>(r.spike?2.2:7)||r.saw&&Math.abs(u)<1.3,y=r.spike||r.saw,y&&(M=.995)):g==="r"?(S=-e,x=e<-5):(S=Math.max(Math.abs(i),s*.6),y=r.blade&&Math.abs(c)<1.5||r.wheel&&f,x=r.blade&&s>1.2&&Math.abs(c)<1.5||r.wheel&&f&&s>2||Math.abs(i)>5||s>13,y&&(M=.997)),x){let E=a.atk||a.trap||Sd(a.x,a.z)?99:1+(y?.5:0)+(S>15?.5:0)+(S>22?.5:0);if(vl(a,m,v,g==="f"?S*.25:2,E,y)){let _=a.type===2&&a.st!==2?.9:M;A.vx*=_,A.vz*=_}continue}a.inv>0||(g==="f"?(a.lf=Mr+.28,a.ll=Be(u,-$i,$i)):g==="r"?(a.lf=-Da-.28,a.ll=Be(u,-$i,$i)):(a.lf=Be(c,-Da+.35,Mr-.35),a.ll=Math.sign(u)*($i+.28)),a.x=A.x+a.lf*n+a.ll*t,a.z=A.z+a.lf*t-a.ll*n,a.cd<=0&&s<7&&!Sd(a.x,a.z)&&(a.st=1,a.t=0,te.snarl(0)))}}var yd=new de,Dm=new de,Nm=new de,Um=new _n,Fm=new _n,qT=new _n,Om=new si,tu=new ie,td=new ie,wb=new ie(1,1,1),Eb=new ie(1,0,0);function _r(n,t,e,i,s,r,a){Om.set(r,0,a),Um.setFromEuler(Om),Dm.compose(tu.set(e,i,s),Um,wb),Nm.multiplyMatrices(yd,Dm),Dr[t].setMatrixAt(n,Nm)}function ed(n,t,e){if(!t.on){for(let d of Dr)d.setMatrixAt(n,Oi);return}td.set(t.s,t.s,t.s),t.st>=2?yd.compose(tu.set(t.x,t.y,t.z),t.q,td):(Fm.setFromAxisAngle(Ir,t.hd),yd.compose(tu.set(t.x,t.y,t.z),Fm,td));let i=.28,s=Math.sin(t.ph),r=-1.35+Math.sin(t.ph*.5)*.15,a=-1.25+Math.cos(t.ph*.5+1)*.15,o=.55,l=Math.sin(t.ph*.5)*.25,c=0,u=0;(t.st===1||t.st===0&&t.atk)&&(i=.45,r=-1.7+Math.sin(e*13+n)*.45,a=-1.7+Math.cos(e*12+n)*.45,s=Math.sin(e*6+n)*.3,l=Math.sin(e*9+n)*.3),t.st===3&&t.up>.6?(i=.6,r=-.6,a=-.9,s=.2):t.st>=2&&(i=0,s=0,r=-.4,a=.3,o=0,c=1.1,u=.35,l=.4);let f=Math.cos(i),h=Math.sin(i);_r(n,0,-.12,.74,0,s*o,-u),_r(n,1,.12,.74,0,-s*o,u),_r(n,2,0,.72,0,i,0),_r(n,3,0,.72+.58*f,.58*h,i*.6,l),_r(n,6,0,.72+.58*f,.58*h,i*.6,l),_r(n,4,-.3,.72+.52*f,.52*h,r,-c),_r(n,5,.3,.72+.52*f,.52*h,a,c)}function Tb(n,t){ot.time+=n,ot.comboT-=n,ot.hurtT-=n;let e=Math.sin(A.hd),i=Math.cos(A.hd),s=Math.hypot(A.vx,A.vz),r=ot.own,a=0,o=0,l=0;Le.fireQ&&(Le.fireQ=0,!Vg()&&Ae.cd>0&&!ot.over&&Ue(`\u{1F525} Api belum siap: ${Math.ceil(Ae.cd)} detik lagi`));for(let f=0;f<Kh;f++){let h=hn[f];if(!h.on){ed(f,h,t);continue}if(h.cd-=n,h.t+=n,h.inv-=n,h.burn>0&&(h.burn-=n,Ht()<n*26&&Ya(h.x+C(-.2,.2),h.y+C(.4,1.3)*h.s,h.z+C(-.2,.2),.35,1,.8,.8),h.st!==2&&(h.hp-=n*.7,h.hp<=.01))){Nr(h,Math.sin(h.hd),Math.cos(h.hd),1,!0),ed(f,h,t);continue}if(h.st===0){let d=A.x-h.x,m=A.z-h.z,v=Math.hypot(d,m);v<45&&a++,v<20&&l++,v<24&&!ot.over&&Math.random()<n*.25&&te.groan(v),h.sp>3.4&&v<28&&!h.yell&&!ot.over&&(h.yell=1,te.shriek(v)),h.lure>0&&(h.lure-=n);let g,x;if(h.burn>0?(h.wt-=n*3,h.wt<0&&(h.wa=C(-3.14,3.14),h.wt=C(1,2)),g=h.wa,x=h.sp*1.3+1.5):(v<34||h.lure>0)&&!ot.over?(g=Math.atan2(d,m),x=h.sp*(v<34?1:1.3),v<7&&h.lunge<=0&&Ht()<n*1.5&&(h.lunge=.7,(h.type!==0||Ht()<.3)&&te.snarl(v)),h.lunge>0?(h.lunge-=n,x*=h.lunge>0?2:1,h.lunge<=0&&(h.lunge=-C(1.5,3))):h.lunge<0&&(h.lunge+=n)):(h.wt-=n,h.wt<0&&(h.wa=C(-3.14,3.14),h.wt=C(2,6)),g=h.wa,x=h.sp*.3),h.atk=0,h.trap=0,!ot.over&&h.burn<=0&&h.lure<=0&&(h.sh||Math.hypot(h.x-Fr,h.z-Or)<16)){let y=aw(h.x,h.z);(h.sh||y.d<14&&y.d<v)&&(y.a>Ie-.5?(g=Math.atan2(y.tx-h.x,y.tz-h.z),x=h.sp*(h.sh&&y.d>30?1.2:1),y.inTrap&&(h.trap=1,x*=.5),y.atWall&&(h.atk=1,x=0,h.hd=Math.atan2(-ke[0],-ke[1]),Ht()<n*.4&&te.knock(h.type===2?3:1))):h.sh=0)}if(is(h.x,h.z)<3&&(x*=.55),h.cd>0&&(x=0),h.hd+=Be(Cr(g,h.hd),-2.6*n,2.6*n),h.x+=Math.sin(h.hd)*x*n,h.z+=Math.cos(h.hd)*x*n,h.ph+=x*n*4.2+n*.5,v<60&&vb(h),h.burn>0&&Ht()<n*3)for(let y of hn)y!==h&&y.on&&y.st===0&&y.burn<=0&&Math.abs(y.x-h.x)<.9&&Math.abs(y.z-h.z)<.9&&(y.burn=2);h.y=Wt(h.x,h.z)}else if(h.st===1){o++,h.x=A.x+h.lf*e+h.ll*i,h.z=A.z+h.lf*i-h.ll*e,h.y=Wt(h.x,h.z),h.hd=Math.atan2(A.x-h.x,A.z-h.z),ot.over||(ot.hp-=n*(r.armor?2.2:4.5)*(h.type===2?1.8:1),ot.hurtT=.25,te.claw());let d=Math.abs(h.ll)>$i,m=h.lf>Mr,v=d&&(r.blade||r.wheel)&&s>.5||m&&(r.saw||r.spike&&s>1.5),g=(h.x-A.x)/(Math.hypot(h.x-A.x,h.z-A.z)||1),x=(h.z-A.z)/(Math.hypot(h.x-A.x,h.z-A.z)||1),y=h.type===2?1.4:1;v?(h.st=0,h.inv=0,vl(h,g,x,3+s*.2,1.5,!0)):s>9*y||Math.abs(A.yawRate)>1.7*y&&s>3.5||A.air>.25||s>5&&Ht()<n*.8/y?(h.st=0,h.inv=0,vl(h,g,x,3+s*.2,1)):ot.over&&h.t>1&&(h.st=0,h.cd=1)}else{let d=Wt(h.x,h.z);if(h.ground)h.st===2?(h.lie=Math.min(1,h.lie+n*5),h.q.slerp(h.ql,h.lie),h.y=d+.15-Math.max(0,h.t-7)*.3,h.t>9&&(h.on=!1)):(h.y=d+.15,h.lie<1?(h.lie=Math.min(1,h.lie+n*5),h.q.slerp(h.ql,h.lie)):(h.down-=n)<0&&(h.up===0&&(te.rise(h.type,Math.hypot(A.x-h.x,A.z-h.z)),h.hd=Math.atan2(A.x-h.x,A.z-h.z)),h.up=Math.min(1,h.up+n*(h.type===1?2.6:1.7)),Xs.setFromAxisAngle(Ir,h.hd),h.q.slerp(Xs,h.up*.6+.1),h.y=d+.15*(1-h.up),h.up>=1&&(h.st=0,h.cd=.2,h.y=d,h.lunge=0)));else{h.vy-=20*n,h.x+=h.vx*n,h.y+=h.vy*n,h.z+=h.vz*n;let m=h.w.length();m>.001&&(Xs.setFromAxisAngle(tu.copy(h.w).divideScalar(m),m*n),h.q.premultiply(Xs)),h.y<d+.15&&(h.y=d+.15,h.vy<-3?(h.vy*=-.3,h.vx*=.5,h.vz*=.5,h.w.multiplyScalar(.5),_e(h.x,d,h.z,.8,2,.8,rt.dust),lu(h.x,h.z,C(.6,1))):(h.ground=!0,h.hd=Math.atan2(h.vx,h.vz)+C(-.5,.5),h.ql.setFromAxisAngle(Ir,h.hd).multiply(Xs.setFromAxisAngle(Eb,Ht()<.5?-Math.PI/2:Math.PI/2))))}}ed(f,h,t)}for(let f of Dr)f.instanceMatrix.needsUpdate=!0;te.hordeSet(l);let c=hn.filter(f=>f.on&&f.st===0&&Math.abs(f.x-A.x)<40&&Math.abs(f.z-A.z)<40);for(let f=0;f<c.length;f++)for(let h=f+1;h<c.length;h++){let d=c[f],m=c[h],v=m.x-d.x,g=m.z-d.z,x=v*v+g*g;if(x<.42&&x>1e-6){let y=Math.sqrt(x),M=(.65-y)/2/y;d.x-=v*M,d.z-=g*M,m.x+=v*M,m.z+=g*M}}let u=Math.min(190,70+ot.time*.4+ot.kills*.4);if(ot.spawnT-=n,!ot.over&&a<u&&ot.spawnT<=0){ot.spawnT=C(.6,1.6);for(let f=0;f<6;f++){let h=s>4&&Ht()<.7,d=h?Math.atan2(A.vx,A.vz)+C(-.7,.7):C(-3.14,3.14),m=C(30,46),v=A.x+Math.sin(d)*m,g=A.z+Math.cos(d)*m;if(!(Math.max(Math.abs(v),Math.abs(g))>$t-4)){jh(v,g,Math.round(C(5,9+Math.min(8,ot.kills/12))));break}}}for(let f of xn.saws)f.rotation.y+=n*(18+s);for(let f=ji.length-1;f>=0;f--){let h=ji[f];if(h.t=Math.min(1,h.t+n*2),h.ic.position.y=.9+Math.sin(t*2.5+h.ph)*.15+(1-h.t)*1.2,h.ic.rotation.y=t*1.6+h.ph,h.ic.scale.setScalar(.3+.7*h.t),!ot.over&&Math.hypot(A.x-h.x,A.z-h.z)<2.3&&A.y-h.y<2.5){let d=h.type;if(d==="bomb"){wl.remove(h.g),ji.splice(f,1),Zg(h.x,h.z);continue}d!=="repair"&&ot.own[d]&&(d="repair"),d==="repair"?(ot.hp=Math.min(100,ot.hp+35),Ue(`\u{1F527} ${ti.repair.n}: ${ti.repair.d}`)):(Gd(d,1),Ue(`Dapat ${ti[d].n}: ${ti[d].d}`)),_e(h.x,h.y+1,h.z,2,10,1.5,ti[h.type].c,.6),te.pick(d),wl.remove(h.g),ji.splice(f,1)}}if(ot.bombT=(ot.bombT||20)-n,ot.bombT<=0&&!ot.over&&(ot.bombT=C(18,32),ji.filter(f=>f.type==="bomb").length<8))for(let f=0;f<10;f++){let h=C(-3.14,3.14),d=C(25,50),m=A.x+Math.sin(h)*d,v=A.z+Math.cos(h)*d;if(Ar(m,v)){Jh("bomb",m,v,!0);break}}if(ot.hp<40&&Ht()<(ot.over?.9:.25)){let[f,h]=Rr(0,1.7);_e(f,A.y+1.3,h,.4,1,1.6,ot.hp<15?"#2a2826":"#6a6864",.9)}if(!ot.over&&ot.hp<=0)if(ot.hp=0,ot.over=!0,ot.overT=0,A.shake=1,te.boom(),ot.lost==="shelter")for(let f=0;f<6;f++)_e(tt.x+C(-6,6),tt.y+1.5,tt.z+C(-6,6),2.5,8,1.4,"#3a3634",1.6);else for(let f=0;f<4;f++)_e(A.x,A.y+1,A.z,2.5,8,1.4,"#3a3634",1.3);ot.over&&(ot.overT+=n,ot.overT>1.3&&cu.hidden&&Lb()),hu(o)}var zm=document.getElementById("hpbar"),Ab=document.getElementById("hptx"),Rb=document.getElementById("kills"),Cb=document.getElementById("bestk"),Gh=document.getElementById("killpop"),cu=document.getElementById("over"),qd=document.getElementById("slots"),Ib=document.getElementById("grab");qd.innerHTML=qa.map(n=>`<span class="slot" data-w="${n}" title="${ti[n].n}" aria-label="${ti[n].n}: belum punya"><canvas width="16" height="16"></canvas></span>`).join("");qd.querySelectorAll(".slot").forEach(n=>n.querySelector("canvas").getContext("2d").drawImage(Vd[n.dataset.w].map.image,0,0));var vd="";function hu(n=0){let t=Math.ceil(ot.hp),e=`${t}|${ot.kills}|${ot.best}|${qa.map(i=>ot.own[i]).join("")}|${n>0}|${ot.hurtT>0}`;e!==vd&&(vd=e,zm.style.width=t+"%",zm.style.background=t>50?"#7bc043":t>25?"#f3c13a":"#e0412f",Ab.textContent=t,Rb.textContent=ot.kills,Cb.textContent=ot.best,qd.querySelectorAll(".slot").forEach(i=>{let s=!!ot.own[i.dataset.w];i.classList.toggle("on",s),i.setAttribute("aria-label",`${ti[i.dataset.w].n}: ${s?"terpasang":"belum punya"}`)}),Ib.hidden=!(n>0&&!ot.over),document.body.classList.toggle("hurt",ot.hurtT>0&&!ot.over))}var Bm=0;function Pb(){Gh.textContent=ot.combo>=3?`COMBO \xD7${ot.combo}!`:"+1 zombie",Gh.classList.toggle("big",ot.combo>=3),ot.combo>=3&&te.combo(ot.combo),Gh.hidden=!1,clearTimeout(Bm),Bm=setTimeout(()=>Gh.hidden=!0,900)}function Lb(){document.getElementById("overh").textContent=ot.lost==="shelter"?"Shelter jatuh!":"Mobil hancur!",document.getElementById("overk").textContent=ot.kills,document.getElementById("overb").textContent=ot.best,cu.hidden=!1,document.getElementById("again").focus()}function Fg(){cu.hidden=!0,Object.assign(ot,{hp:100,kills:0,combo:0,comboT:0,over:!1,overT:0,time:0,spawnT:0,lost:null}),Ae.cd=0,Ae.t=-1,Ae.ready=!0,qa.forEach(n=>Gd(n,0)),Dd(Fi),Od(),Tl(-.6),Xd(),vd="",hu()}document.getElementById("again").onclick=Fg;addEventListener("keydown",n=>{ot.over&&!cu.hidden&&n.key==="Enter"&&Fg()});function Db(n){bw(n);for(let t of hn){if(!t.on||t.st===2||Math.abs(t.x-A.x)>50||Math.abs(t.z-A.z)>50)continue;let[e,i]=jn(t.x,t.z);n.fillStyle="#c8261b",n.fillRect(e-2.5,i-2.5,5,5)}for(let t of ji){let[e,i]=jn(t.x,t.z);n.fillStyle="#1a1a1a",n.fillRect(e-5,i-5,10,10),n.fillStyle=ti[t.type].c,n.fillRect(e-4,i-4,8,8)}for(let t of Hn)if(t.loot){let e=t.o.position,[i,s]=jn(e.x,e.z);n.fillStyle="#f3d36b",n.fillRect(i-2,s-2,4,4)}}var Og=document.querySelectorAll("[data-car]"),zg=()=>Og.forEach(n=>n.setAttribute("aria-pressed",n.dataset.car===kn));Og.forEach(n=>n.onclick=()=>{if(n.dataset.car!==kn){Mg(n.dataset.car),zg(),te.horn(),Gg(),Rl(),es.visible&&iu(!0);try{localStorage.setItem("zombie-car",kn)}catch{}Ue(`Mobil: ${Ud[kn].n}`)}});zg();Xd();hu();window.__G=ot;window.__equip=Gd;window.__crates=()=>Hn.filter(n=>n.c==="#6a7a42").slice(0,3).map(n=>[n.loot,n.o.position.x.toFixed(1),n.o.position.z.toFixed(1)].join(","));window.__Z=hn;window.__items=()=>ji.map(n=>({type:n.type,x:n.x,z:n.z}));var Al=1600,ts=new Pn(new ze(1,1,1),new Ye({color:"#ffffff",transparent:!0,blending:Kn,depthWrite:!1,fog:!1}),Al);ts.frustumCulled=!1;ts.renderOrder=5;Fe.add(ts);for(let n=0;n<Al;n++)ts.setMatrixAt(n,Oi),ts.setColorAt(n,vi.set("#000000"));var Bg=Array.from({length:Al},()=>({life:1,max:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:.3,k:0})),km=0;function di(n,t,e,i,s,r,a,o,l){let c=Bg[km=(km+1)%Al];c.x=n,c.y=t,c.z=e,c.vx=i,c.vy=s,c.vz=r,c.s=a,c.life=0,c.max=o,c.k=l}function Ya(n,t,e,i,s,r=1,a=1){for(let o=0;o<s;o++)di(n+C(-.25,.25),t+C(0,.3),e+C(-.25,.25),C(-i,i),C(1.6,3.6)*r,C(-i,i),C(.25,.55)*a,C(.35,.8),0)}function $a(n,t,e,i,s=7,r=1){for(let a=0;a<i;a++){let o=C(0,6.28),l=C(.4,1)*s;di(n,t,e,Math.cos(o)*l,C(1,5),Math.sin(o)*l,C(.07,.13),C(.25,.55),r)}}var Hm=[new _t("#fff4b0"),new _t("#ffb02e"),new _t("#ff5418"),new _t("#5a1606")],Nb=new _t("#fff0a0"),Ub=new _t("#ff8a2a"),ll=new _t;function Fb(n){let t=.62+.38*We.night;for(let e=0;e<Al;e++){let i=Bg[e];if(i.life>=i.max){i.y>-90&&(i.y=-99,ts.setMatrixAt(e,Oi));continue}i.life+=n;let s=Math.min(1,i.life/i.max);i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n;let r;if(i.k===0){i.vx*=.9,i.vz*=.9,i.vy*=.97,r=i.s*(.7+s*.9)*(1-s*s);let a=s*3,o=Math.min(2,Math.floor(a));ll.copy(Hm[o]).lerp(Hm[o+1],a-o)}else i.k===1?(i.vy-=16*n,r=i.s*(1-s*.5),ll.copy(Nb).multiplyScalar(1-s*.7)):(i.vy+=.6*n,i.vx*=.98,i.vz*=.98,r=i.s*(1-s),ll.copy(Ub).multiplyScalar(1-s*.5));ll.multiplyScalar(t),Jt.position.set(i.x,i.y,i.z),Jt.rotation.set(s*2,s*1.4,0),Jt.scale.setScalar(Math.max(1e-4,r)),Jt.updateMatrix(),ts.setMatrixAt(e,Jt.matrix),ts.setColorAt(e,ll)}Jt.scale.set(1,1,1),Jt.rotation.set(0,0,0),ts.instanceMatrix.needsUpdate=!0,ts.instanceColor.needsUpdate=!0}var Ui=new ya("#ffe8c0",0,64,.9,1,.8);Ui.castShadow=!0;Ui.shadow.mapSize.set(1024,1024);Ui.shadow.bias=-.0015;Ui.shadow.camera.near=.5;Ui.shadow.camera.far=48;var uu=new Ve;Rn.add(Ui,uu);uu.position.set(0,-1.2,14);Ui.target=uu;var Yd=new Ri("#ff2a1a",0,7,2);Rn.add(Yd);var fu=new ya("#fff0d4",0,40,1.25,1,.8),Zd=new Ve;Rn.add(fu,Zd);fu.target=Zd;var dl=new Ri("#ffc070",0,40,1.1);Fe.add(dl);var pl=new Ri("#ff7a2a",0,40,.9);Fe.add(pl);var Ml=new Ri("#ff2a2a",0,16,1.4);Rn.add(Ml);Ml.position.set(0,2.6,-.15);var kg=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new ma(n)})(),eu=new lr({map:kg,color:"#fff2c8",transparent:!0,opacity:0,blending:Kn,depthWrite:!1,fog:!1}),nu=eu.clone();nu.color.set("#ff3a2a");var Ob=[0,1,2,3].map(n=>{let t=new ha(n<2?eu:nu);return t.scale.setScalar(n<2?1.6:1),Rn.add(t),t}),Md=new mn(2.6,12,18,6,!0).translate(0,-6,0).rotateX(-Math.PI/2);{let n=Md.attributes.position,t=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=Math.max(0,1-Math.hypot(n.getX(e),n.getY(e),n.getZ(e))/12.3)**1.3;t[e*3]=t[e*3+1]=t[e*3+2]=i}Md.setAttribute("color",new pn(t,3))}var Hg=new Ye({color:"#fff2c0",vertexColors:!0,transparent:!0,opacity:0,blending:Kn,depthWrite:!1,side:gn,fog:!1}),zb=[-.6,.6].map(n=>{let t=new Ft(Md,Hg);return t.rotation.x=.13,t.position.x=n,t.userData.ns=1,t.castShadow=t.receiveShadow=!1,Rn.add(t),t});function Gg(){Ui.position.set(0,1.15,on.f-.1),uu.position.set(0,-1.5,on.f+13),Yd.position.set(0,1,on.r-.4),zb.forEach(n=>{n.position.y=1,n.position.z=on.f+.05}),fu.position.set(0,(on.roof||2.1)+.1,.4),Zd.position.set(0,-2,9)}Gg();var We={mode:"cycle",t:40,len:300,night:0};try{let n=localStorage.getItem("zombie-time");["cycle","day","night"].includes(n)&&(We.mode=n)}catch{}var cl={sky:new _t("#33406a"),gnd:new _t("#1a1f30"),sun:new _t("#8aa0e8"),bg:new _t("#141a2a"),fog:new _t("#1a2032")},Bb=new _t("#ff9452"),YT=new _t,ZT=new _t;function kb(){if(We.mode==="day")return 0;if(We.mode==="night")return 1;let n=We.t%We.len/We.len;return n<.42?0:n<.52?Sn(.42,.52,n):n<.9?1:1-Sn(.9,1,n)}function Hb(n){We.t+=n;let t=We.night=zn(We.night,kb(),We.mode==="cycle"?3:1.5,n),e=Math.max(0,1-Math.abs(t-.45)*3.2)*(rt.sunI>2.5?.6:1);Er.color.set(rt.sky).lerp(cl.sky,t),Er.groundColor.set(rt.gnd).lerp(cl.gnd,t),Er.intensity=rt.hemiI*(1-t)+.95*t,Mi.color.set(rt.sun).lerp(Bb,e*.7).lerp(cl.sun,t),Mi.intensity=rt.sunI*(1-t)+.45*t,Fe.background.set(rt.bg).lerp(cl.bg,t*.9),Fe.fog&&Fe.fog.color.set(rt.fog||rt.bg).lerp(cl.fog,t);let i=Sn(.2,.55,t),s=typeof ot<"u"&&ot.over;Ui.intensity=s?0:i*75,Yd.intensity=s?0:i*6,fu.intensity=s?0:i*38,Hg.opacity=s?0:i*.16;let r=i>.08;Ui.castShadow!==r&&(Ui.castShadow=r),Fe.environmentIntensity=.55*(1-t*.75),eu.opacity=s?0:i*.9,Ob.forEach((a,o)=>{a.position.set(o<2?o?.62:-.62:o===2?.75:-.75,(o<2,1.02),o<2?on.f+.08:on.r-.06),a.material=o<2?eu:nu}),nu.opacity=s?0:i*.75,le.glass&&le.glass.emissive.set("#ffc860").multiplyScalar(i*.85),document.body.style.setProperty("--night",t.toFixed(3))}var Ae={cd:0,CD:15,t:-1,R:9,hit:new Set,ready:!0};function Vg(){if(Ae.cd>0||Ae.t>=0||ot.over)return!1;Ae.CD=Sd(A.x,A.z)?8:15,Ae.cd=Ae.CD,Ae.t=0,Ae.hit=new Set,Ae.ready=!1,Ae.marked=!1,A.shake=Math.max(A.shake,.6),te.fire();for(let n=0;n<40;n++){let t=C(0,6.28);di(A.x+Math.cos(t)*1.4,A.y+.9,A.z+Math.sin(t)*1.4,Math.cos(t)*C(10,14),C(.5,2),Math.sin(t)*C(10,14),C(.4,.7),C(.5,.75),0)}return!0}function Gb(n){if(Ae.cd>0&&(Ae.cd=Math.max(0,Ae.cd-n),Ae.cd===0&&!Ae.ready&&(Ae.ready=!0,te.ready())),Ae.t<0){pl.intensity=zn(pl.intensity,0,6,n);return}let t=Ae.t+=n,e=Math.min(1,t/.75),i=1.6+(Ae.R-1.6)*(1-(1-e)**3),s=A.x,r=A.z;if(t<.75)for(let o=0;o<14;o++){let l=C(0,6.28),c=C(10,13);di(s+Math.cos(l)*1.5,A.y+C(.6,1.2),r+Math.sin(l)*1.5,Math.cos(l)*c,C(.3,1.8),Math.sin(l)*c,C(.35,.65),C(.45,.7),0)}if(t<2.4){let o=t<.75?24:Math.round(16*(1-(t-.75)/1.65))+4;for(let l=0;l<o;l++){let c=C(0,6.28),u=i*C(.86,1.03),f=s+Math.cos(c)*u,h=r+Math.sin(c)*u;Ya(f,Wt(f,h),h,.5,1,C(.8,1.4),C(.9,1.5))}if(Ht()<.5){let l=C(0,6.28);_e(s+Math.cos(l)*i,Wt(s+Math.cos(l)*i,r+Math.sin(l)*i)+1.5,r+Math.sin(l)*i,.6,1,1.4,"#3a3432",1.1)}for(let l=0;l<3;l++){let c=C(0,6.28);di(s+Math.cos(c)*i,A.y+C(.5,2),r+Math.sin(c)*i,C(-1,1),C(1,3),C(-1,1),C(.06,.1),C(1,2),2)}}if(!Ae.marked&&t>.7){Ae.marked=!0;for(let o=0;o<30;o++){let l=o/30*6.28;xd(s+Math.cos(l)*Ae.R*C(.85,1),r+Math.sin(l)*Ae.R*C(.85,1),C(.9,1.5),"#2a2320")}}for(let o of hn){if(!o.on||o.st===2||Ae.hit.has(o))continue;let l=Math.hypot(o.x-s,o.z-r);l<i+.6&&t<2.2&&(Ae.hit.add(o),Ug(o,(o.x-s)/(l||1),(o.z-r)/(l||1)))}let a=(t<.25?t/.25:1)*(t>1.9?Math.max(0,1-(t-1.9)/.9):1);pl.position.set(s,A.y+2.6,r),pl.intensity=a*(110+50*Math.random())*(.55+We.night*.25),t>2.9&&(Ae.t=-1)}var Ia=document.getElementById("firebtn"),Vb=document.getElementById("firecd"),Wb=document.getElementById("firehud"),Xb=document.getElementById("firefill"),qb=document.getElementById("firetx"),Gm="";function Yb(){let n=Math.ceil(Ae.cd),t=n+"|"+(Ae.t>=0);if(Xb.style.width=((1-Ae.cd/Ae.CD)*100).toFixed(1)+"%",t===Gm)return;let e=Ia.classList.contains("cool");Gm=t,Ia.classList.toggle("cool",n>0),Wb.classList.toggle("cool",n>0),Vb.textContent=n>0?n+"s":"",qb.textContent=n>0?`\u{1F525} ${n} dtk`:"\u{1F525} SIAP [F]",Ia.setAttribute("aria-label",n>0?`Semburan api: siap dalam ${n} detik`:"Semburan api melingkar: siap"),e&&n===0&&(Ia.classList.remove("ready"),Ia.offsetWidth,Ia.classList.add("ready"),Ue("\u{1F525} Semburan api siap!"))}var nd=0;function Zb(n){if(nd-=n,nd>0||ot.over)return;let t=Math.hypot(A.vx,A.vz),e=Le.gas||rs;nd=e?.05:.18;let[i,s]=Rr(on.hw*.55,on.r-.1);_e(i,A.y+.55,s,.25,1,.9+(e?.5:0),e&&t<8?"#4a4644":"#8a8682",e?.55:.4)}var Wg=document.querySelectorAll("[data-time]"),Xg=()=>Wg.forEach(n=>n.setAttribute("aria-pressed",n.dataset.time===We.mode));Wg.forEach(n=>n.onclick=()=>{We.mode=n.dataset.time,Xg(),We.mode==="cycle"&&(We.t=We.night>.5?We.len*.6:We.len*.1);try{localStorage.setItem("zombie-time",We.mode)}catch{}Ue(`Waktu: ${n.textContent}`)});Xg();function $b(n){ew(n),tw(n),Jb(n),Qb(n),jb(n),Hb(n),Gb(n),Fb(n),Zb(n),Yb()}window.__fire=Ae;window.__time=We;window.__fireSkill=Vg;var id=new _t("#ff2a2a"),sd=new _t("#2a6bff"),Vm=new _t("#4a3434"),Wm=new _t("#343a4a");function Jb(n){if(Zi.on=!!on.police&&!ot.over,!Zi.on){Zi.red.color.copy(on.police?Vm:id),Zi.blue.color.copy(on.police?Wm:sd),Ml.intensity=0;return}Zi.t+=n;let t=Zi.t*2.2%1,e=t<.5&&t*8%2<1.3,i=t>=.5&&(t-.5)*8%2<1.3;Zi.red.color.copy(e?id:Vm),Zi.blue.color.copy(i?sd:Wm),Ml.color.copy(e?id:sd),Ml.intensity=(e||i?1:.15)*(14+26*We.night)}window.__siren=Zi;var Oa={cd:0};function Kb(){if(ot.over||Oa.cd>0)return;Oa.cd=.8,te.horn();let n=0;for(let t of hn)t.on&&(t.st===0||t.st===3)&&Math.hypot(t.x-A.x,t.z-A.z)<45&&(t.lure=5,t.sh=0,t.atk=0,n++);Za(A.x,A.y+.4,A.z,"#ffe7a8",3),Za(A.x,A.y+.4,A.z,"#ffd23a",1.6),n&&!Oa.said&&(Oa.said=1,Ue(`\u{1F4EF} Klakson! ${n} zombie mengejarmu \u2014 tarik mereka menjauhi pagar`))}function Qb(n){Oa.cd=Math.max(0,Oa.cd-n),Le.hornQ&&(Le.hornQ=0,Kb())}var Tn={v:1,on:!1,t:0},Xm=document.getElementById("nitrofill"),qm=document.getElementById("boostbtn"),Ym=document.getElementById("dnitro");function jb(n){let t=Le.boost&&!ot.over&&Tn.v>.02&&A.grounded;if(t&&!Tn.on&&(te.boost(),Tn.t=0),Tn.on=t&&(Tn.on||Tn.v>.12),Tn.v=Be(Tn.v+(Tn.on?-.35:.12)*n,0,1),Tn.on&&(Tn.t-=n,Tn.t<=0)){Tn.t=.03;for(let i of[-1,1]){let[s,r]=Rr(on.hw*.45*i,on.r-.15),a=-Math.sin(A.hd)*6,o=-Math.cos(A.hd)*6;di(s,A.y+.55,r,a+C(-.6,.6),C(.2,1),o+C(-.6,.6),C(.22,.4),C(.15,.3),0),Ht()<.3&&di(s,A.y+.55,r,a*.6,.5,o*.6,.18,.25,1)}}let e=(Tn.v*100).toFixed(0)+"%";Xm&&(Xm.style.height=e),Ym&&(Ym.style.width=e),qm&&qm.classList.toggle("on",Tn.on)}window.__nitro=Tn;var qg=new Go(.85,1,40).rotateX(-Math.PI/2),Yg=new Ye({color:"#ffd9a0",transparent:!0,opacity:0,blending:Kn,depthWrite:!1,side:gn,fog:!1}),br=new Ft(qg,Yg);br.visible=!1;br.userData.ns=1;Fe.add(br);var li={t:-1,x:0,z:0,y:0},ml=12;function Zg(n,t){let e=Wt(n,t);Object.assign(li,{t:0,x:n,z:t,y:e}),A.shake=1,te.bomb();let i=0;for(let s of hn){if(!s.on||s.st===2)continue;let r=s.x-n,a=s.z-t,o=Math.hypot(r,a);if(o>ml*1.4)continue;let l=r/(o||1),c=a/(o||1);o<ml?(s.st===1&&(s.st=0),Nr(s,l,c,10*(1-o/ml)+4,!0),s.vy+=6*(1-o/ml),i++):Ug(s,l,c)}for(let s=0;s<90;s++){let r=C(0,6.28),a=C(-.2,1),o=C(4,13);di(n,e+.8,t,Math.cos(r)*o*Math.cos(a),C(2,9),Math.sin(r)*o*Math.cos(a),C(.5,1.1),C(.5,1.1),0)}$a(n,e+1,t,50,16);for(let s=0;s<30;s++)di(n+C(-2,2),e+C(.5,3),t+C(-2,2),C(-3,3),C(2,6),C(-3,3),C(.07,.12),C(1.5,3),2);for(let s=0;s<6;s++)_e(n+C(-2,2),e+1.5,t+C(-2,2),3,6,2.2,s<3?"#2a2624":"#4a4642",1.6);_e(n,e+.3,t,6,16,.5,rt.dust,1.4),xd(n,t,5,"#1e1a18");for(let s=0;s<10;s++){let r=C(0,6.28),a=C(2,6);xd(n+Math.cos(r)*a,t+Math.sin(r)*a,C(.8,1.6),"#2a2320")}Ue(i?`\u{1F4A3} BOOM! ${i} zombie hancur`:"\u{1F4A3} BOOM!")}function tw(n){if(li.t<0){dl.intensity>0&&(dl.intensity=0);return}let t=li.t+=n;dl.position.set(li.x,li.y+3,li.z),dl.intensity=t<.08?600:600*Math.exp(-(t-.08)*4.5)*(.85+Math.random()*.3),br.visible=t<.7;let e=1+(1-(1-Math.min(1,t/.7))**3)*ml*1.3;br.position.set(li.x,li.y+.25,li.z),br.scale.setScalar(e),Yg.opacity=Math.max(0,.85*(1-t/.7)),t<1.2&&Ht()<.6&&Ya(li.x+C(-1.5,1.5),li.y+C(.3,2),li.z+C(-1.5,1.5),.8,2,1.4,1.3),t>1.6&&(li.t=-1,br.visible=!1)}window.__explode=Zg;var $g=8,$d=[];for(let n=0;n<$g;n++){let t=new Ft(qg,new Ye({color:"#ffffff",transparent:!0,opacity:0,blending:Kn,depthWrite:!1,side:gn,fog:!1}));t.visible=!1,Fe.add(t),$d.push({m:t,t:1,s:1})}var Zm=0;function Za(n,t,e,i,s=1){let r=$d[Zm=(Zm+1)%$g];r.t=0,r.s=s,r.m.material.color.set(i),r.m.position.set(n,t,e),r.m.visible=!0}function ew(n){for(let t of $d)if(t.m.visible){if(t.t+=n*3.2,t.t>=1){t.m.visible=!1;continue}t.m.scale.setScalar(.3+t.s*2.6*(1-(1-t.t)**2)),t.m.material.opacity=.8*(1-t.t)}}var Xh=220,rd=(()=>{let n=new $e,t=new Float32Array(Xh*3),e=new Float32Array(Xh*3);n.setAttribute("position",new pn(t,3)),n.setAttribute("color",new pn(e,3));let i=new pa({size:2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Kn,fog:!1}),s=new Ao(n,i);s.frustumCulled=!1,s.renderOrder=4,Fe.add(s);let r=Array.from({length:Xh},()=>({x:C(-30,30),y:C(.3,4),z:C(-30,30),ph:C(0,6.28),sp:C(.4,1.2)}));return{g:n,pos:t,cl:e,P:r,m:i}})(),nw=new _t("#fff0c0"),ad=new _t("#c8ff6a"),iw=new _t("#ffffff");function sw(n,t){let e=We.night,i=rt.weather==="rain"?.3:1,{pos:s,cl:r,P:a}=rd;for(let o=0;o<Xh;o++){let l=a[o];l.x+=(Math.sin(t*.3*l.sp+l.ph)*.6+.35)*n,l.z+=Math.cos(t*.23*l.sp+l.ph*2)*.5*n,l.y+=Math.sin(t*l.sp+l.ph)*.25*n;let c=l.x-A.x,u=l.z-A.z;c>30?l.x-=60:c<-30&&(l.x+=60),u>30?l.z-=60:u<-30&&(l.z+=60);let f=Wt(l.x,l.z);(l.y<f+.3||l.y>f+5)&&(l.y=f+C(.5,3.5)),s[o*3]=l.x,s[o*3+1]=l.y,s[o*3+2]=l.z;let h=Math.max(0,Math.sin(t*1.7*l.sp+l.ph*3))**3,d=o%3===0?e*h:0,m=(1-e)*(.18+.12*Math.sin(t*2*l.sp+l.ph))*(o%2?1:0),v=rt.snowCap?iw:nw;r[o*3]=(v.r*m+ad.r*d*.9)*i,r[o*3+1]=(v.g*m+ad.g*d*.9)*i,r[o*3+2]=(v.b*m+ad.b*d*.9)*i}rd.g.attributes.position.needsUpdate=!0,rd.g.attributes.color.needsUpdate=!0}var Ie=Es.GA,tn=Es.GW,[Fr,Or]=ln(Ie,0),Ni=ln(Ie+3.5,0),tt={x:Fr,z:Or,y:0,hp:100,max:100,ammo:100,ammoMax:200,shooters:[],waveT:45,alarmT:0,kills:0,calm:0,wood:0,towers:[],wallLv:1,trapLv:1,flag:null,fire:null,torches:[],lights:[]},ue={st:0,t:12,x:0,z:0,mark:null,n:0},rw=[0,.35,.8,1.4];function aw(n,t){let[e,i]=Qs(n,t),s=Be(i,-tn+.6,tn-.6),[r,a]=ln(Ie+1.3,s);return{a:e,b:i,tx:r,tz:a,d:Math.hypot(n-r,t-a),atWall:e>Ie&&e<Ie+2&&Math.abs(i)<tn+.3,inTrap:e>Ie+.4&&e<Ie+3&&Math.abs(i)<tn+.4}}var Sd=(n,t)=>Math.hypot(n-Fr,t-Or)<16,$m=["#3f5f8a","#7a3a2a","#4f6a3a","#8a7a4a","#5a4a6a"];function bd(n,t,e,i){let s=new ne,r=Lt(cn(["#e0b48a","#c98f62","#8a5a3a","#f0c8a0"])),a=Lt($m[i%$m.length]),o=Lt("#2a2c30");zt(s,ct(.18,.7,.2,o),-.11,.35,0),zt(s,ct(.18,.7,.2,o),.11,.35,0),zt(s,ct(.48,.6,.3,a),0,1,0),zt(s,ct(.3,.3,.3,r),0,1.47,0),zt(s,ct(.34,.08,.34,Lt(cn(["#4a5a3a","#2a2a2a","#8a6a3a"]))),0,1.64,0);let l=new ne;return l.position.set(0,1.18,0),s.add(l),zt(l,ct(.12,.12,.55,a),-.2,0,.22),zt(l,ct(.12,.12,.55,a),.2,0,.22),zt(l,ct(.08,.12,.85,Lt("#1e1f22")),.02,.05,.55),s.position.set(n,t,e),s.rotation.y=Math.atan2(ke[0],ke[1]),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),Se.add(s),{g:s,arms:l,cd:C(.3,1),recoil:0,tgt:null}}var gl=null;function Jg(n){gl&&(Se.remove(gl),gl.traverse(o=>o.geometry?.dispose()));let t=new ne,e=le.wood,i=le.darkWood,s=Lt(n>=2?"#c9ccd1":"#d8b07a"),r=Math.atan2(ke[0],ke[1]),a=n>=3?[1.5,2.4]:[1.9];for(let o of a)for(let l=-tn+.6;l<=tn-.5;l+=n>=2?.75:1.1){let[c,u]=ln(o+C(-.1,.1),l),f=Wt(c,u),h=new ne;h.position.set(c,f,u),h.rotation.y=r,t.add(h);for(let d of[1,-1])zt(h,ct(.09,.09,1.3,d>0?e:i),0,.42,.1,d*.75-.35,0,0);zt(h,new Ft(new mn(.06,.32,4),s),0,.68,.62,Math.PI/2-.4),n>=2&&zt(h,ct(.05,.05,.9,Lt("#4a4c50")),0,.3,.2,0,Math.PI/2,0)}gl=Ts(t)}function Kg(){tt.y=Wt(Fr,Or),Object.assign(tt,{max:100,hp:100,wood:0,towers:[],wallLv:1,trapLv:1,ammo:100,waveT:45,alarmT:0,kills:0,calm:0,shooters:[],torches:[]}),Object.assign(ue,{st:0,t:10,n:0}),ue.mark&&(Se.remove(ue.mark),ue.mark=null),iu(!1),gl=null;let n=new ne,t=le.wood,e=le.darkWood,i=Lt("#6a7078"),s=Lt("#8a4a26"),r=Lt("#c8b890"),a=Lt("#7a8a5a"),o=Lt("#a89870"),l=Math.atan2(ke[0],ke[1]),c=(M,S,E,_=0,p=0)=>{let[b,L]=ln(S,E);return M.position.set(b,Wt(b,L)+_,L),M.rotation.y=l+p,n.add(M),M};for(let M=-tn-.8;M<=tn+.8;M+=.42){if(Math.abs(M)<2.1)continue;let S=2.6+(Math.round(M*7)%4+4)%4*.1,E=Math.round(M*3)%3?t:e;c(new Ft(new yn(.2,.22,S,6),E),Ie,M,S/2-.3),c(new Ft(new mn(.2,.45,6),E),Ie,M,S-.08)}for(let M of[.7,1.9])c(ct(.2,.16,tn*2+1.6,e),Ie-.25,0,M,Math.PI/2);let u=ct(4.1,2.7,.22,i);c(u,Ie,0,1.35);for(let M of[-1,0,1])c(ct(.08,2.4,.26,s),Ie,M,1.25);c(ct(4.2,.16,.3,e),Ie,0,2),c(ct(4.2,.16,.3,e),Ie,0,.6);for(let M of[-2.25,2.25])c(ct(.5,3.8,.5,e),Ie,M,1.9);c(ct(tn*2,.14,1.3,t),Ie-1.1,0,1.55);for(let M=-tn+.5;M<=tn-.4;M+=2.4)for(let S of[Ie-.6,Ie-1.6])c(ct(.14,1.55,.14,e),S,M,.77);let f=[];for(let M of[-1,1]){let S=M*(tn-.6),E=Ie-1.8,_=4.2;for(let[L,I]of[[.8,.8],[.8,-.8],[-.8,.8],[-.8,-.8]])c(ct(.24,_+1.4,.24,e),E+L,S+I,(_+1.4)/2);c(ct(2,.18,2,t),E,S,_);for(let[L,I,P]of[[.95,0,1],[-.95,0,1],[0,.95,0],[0,-.95,0]])c(ct(P?.1:2,.55,P?2:.1,t),E+L,S+I,_+.4,Math.PI/2);c(new Ft(new mn(1.7,.9,4),a),E,S,_+1.9,Math.PI/4);let[p,b]=ln(E,S);f.push([p,Wt(p,b)+_+.09,b])}let h=(M,S,E,_)=>{let p=new Ft(new yn(.01,1.6,1.7,3,1),_);p.scale.set(1,1.5,1);let[b,L]=ln(M,S);p.position.set(b,Wt(b,L)+.75,L),p.rotation.set(0,l+E,Math.PI/2),n.add(p)};h(-4,-3.8,.2,r),h(-5.5,3.6,-.3,a),h(1,-4.6,1.4,a),h(-8,.2,0,r);for(let M=0;M<12;M++)c(ct(.7,.3,.4,o),Ie-2.6,-tn+1.2+M%6*.75+(M<6?0:7.2),.15+M%2*.3,C(-.2,.2));for(let M=0;M<6;M++)c(ct(.6,.45,.5,M%2?Lt("#4f6b3a"):s),C(-7,4),C(-5,5),.22,C(0,3));c(ct(1.2,.9,.8,Lt("#5a6a4a")),-2,5.2,.45);let[d,m]=ln(-1.5,2.5),v=Wt(d,m);zt(n,ct(.1,7,.1,i),d,v+3.5,m),Ts(n),tt.flag=new Ft(new Ai(1.5,1,4,1),new rn({color:"#e0412f",side:gn,flatShading:!0})),tt.flag.position.set(d+.75,v+6.4,m),tt.flag.castShadow=!0,Se.add(tt.flag);let[g,x]=ln(-2,0),y=Wt(g,x);tt.fire=[g,y,x];for(let M=0;M<8;M++){let S=M/8*6.28;zt(Se,ct(.9,.16,.16,e),g+Math.cos(S)*.35,y+.15,x+Math.sin(S)*.35,.3,S)}for(let M=0;M<10;M++){let S=M/10*6.28;zt(Se,ct(.3,.25,.3,le.stoneL||i),g+Math.cos(S)*1.1,y+.12,x+Math.sin(S)*1.1,0,S)}for(let M of[-tn+.2,-4.5,-2.6,2.6,4.5,tn-.2]){let[S,E]=ln(Ie+.35,M),_=Wt(S,E);zt(Se,ct(.1,3.4,.1,e),S,_+1.7,E),zt(Se,ct(.22,.25,.22,i),S,_+3.4,E);let p=new ha(Qg);p.position.set(S,_+3.75,E),p.scale.setScalar(2.2),Se.add(p),tt.torches.push([S,_+3.6,E])}for(let M=-tn-.9;M<=tn+.9;M+=.9){let[S,E]=ln(Ie,M);ei.push({x:S,z:E,r:.75,h:tt.y+4,soft:1})}for(let M=Ie-1;M<=21;M+=1.5)for(let S of[-1,1]){let[E,_]=ln(M,S*9.1);ei.push({x:E,z:_,r:1.3,h:tt.y+30,soft:1})}for(let M=0;M<6.28;M+=.045){let S=23.04*Math.cos(M),E=21*.96*Math.sin(M),_=as.x+ke[0]*S+Ks[0]*E,p=as.z+ke[1]*S+Ks[1]*E,[b,L]=Qs(_,p);Math.abs(L)<10&&b>4||ei.push({x:_,z:p,r:1.5,h:99,soft:1})}f.forEach(([M,S,E],_)=>tt.shooters.push(bd(M,S,E,_)));for(let M of[-4,0,4]){let[S,E]=ln(Ie-1.1,M);tt.shooters.push(bd(S,Wt(S,E)+1.62,E,tt.shooters.length))}Jg(1);for(let M of hn)if(M.on){let[S,E]=Qs(M.x,M.z);(S<Ie+1&&Math.abs(E)<11&&S>-14||Ga(M.x,M.z)>.8)&&(M.on=!1)}}var Qg=new lr({map:kg,color:"#ffb050",transparent:!0,opacity:.6,blending:Kn,depthWrite:!1,fog:!1}),wd=new Ri("#ff9a40",0,38,.85);Fe.add(wd);var jg=new Ye({color:"#fff6d0",vertexColors:!0,transparent:!0,opacity:0,blending:Kn,depthWrite:!1,side:gn,fog:!1}),Ed=new mn(3.2,22,18,6,!0).translate(0,-11,0).rotateX(-Math.PI/2);{let n=Ed.attributes.position,t=new Float32Array(n.count*3);for(let e=0;e<n.count;e++){let i=(1-Math.hypot(n.getX(e),n.getY(e),n.getZ(e))/22.3)**1.6;t[e*3]=t[e*3+1]=t[e*3+2]=Math.max(0,i)}Ed.setAttribute("color",new pn(t,3))}var ow=[0,1].map(()=>{let n=new Ft(Ed,jg);return n.userData.ns=1,Fe.add(n),n}),es=new ne;Rn.add(es);es.visible=!1;{let n=Lt("#4f6b3a"),t=Lt("#2f3a22"),e=Lt("#f2f0e6");zt(es,ct(.9,.42,.6,n),-.25,0,0),zt(es,ct(.9,.42,.6,n),.3,0,.1,0,.2),zt(es,ct(.7,.36,.5,t),0,.4,.05),zt(es,ct(.2,.04,.5,e),0,.59,.05),es.traverse(i=>{i.isMesh&&(i.castShadow=!0)})}var lw={jeep:[2.3,0],pickup:[2.12,-.1],truck:[2.28,-.05],police:[1.47,-1.72]};function iu(n){let[t,e]=lw[kn]||[2.3,0];es.visible=n,es.position.set(0,t,e)}function cw(n,t){let e=new ne,i=Wt(n,t),s=Lt("#4f6b3a"),r=Lt("#8a6a3a");zt(e,ct(1.6,.16,1.3,r),0,.08,0);for(let[o,l,c]of[[-.4,-.3,.37],[.4,-.3,.37],[-.4,.3,.37],[.4,.3,.37],[0,0,.8]])zt(e,ct(.7,.42,.5,s),o,c,l);zt(e,ct(.5,.06,.06,Lt("#f2f0e6")),0,1.03,0);let a=new Ft(new yn(.5,.5,30,10,1,!0),new Ye({color:"#ffd23a",transparent:!0,opacity:.22,blending:Kn,depthWrite:!1,side:gn}));return a.position.y=15,a.userData.ns=1,e.add(a),e.traverse(o=>{o.isMesh&&!o.userData.ns&&(o.castShadow=!0)}),e.position.set(n,i,t),Se.add(e),e}var wr=new ne;Fe.add(wr);{let n=new Ye({color:"#ffd23a",fog:!1}),t=new Ft(new mn(.42,.8,4).rotateX(Math.PI/2),n);t.position.z=.9,wr.add(t);let e=new Ft(new ze(.22,.12,.9),n);e.position.z=.15,wr.add(e)}var Va=44,ws=new Pn(new ze(.28,.05,.9),new Ye({color:"#ffd23a",transparent:!0,opacity:.85,depthWrite:!1,fog:!1}),Va);ws.frustumCulled=!1;ws.renderOrder=4;Fe.add(ws);for(let n=0;n<Va;n++)ws.setMatrixAt(n,Oi);var od=0;function hw(n,t,e){od=(od+e*3)%1.8;let i=[[A.x,A.z]];if(n===Ni[0]){let[a,o]=Qs(A.x,A.z);(a<Ie+14||Math.abs(o)>12)&&i.push(ln(Ie+24,0))}i.push([n,t]);let s=0,r=0;for(let a=0;a<i.length-1&&s<Va;a++){let[o,l]=i[a],[c,u]=i[a+1],f=Math.hypot(c-o,u-l),h=Math.atan2(c-o,u-l);for(let d=(a?0:3)+(a?0:od);d<f&&s<Va&&r<70;d+=1.8,r+=1.8){let m=o+(c-o)*d/f,v=l+(u-l)*d/f;Jt.position.set(m,Wt(m,v)+.12,v),Jt.rotation.set(0,h,0),Jt.updateMatrix(),ws.setMatrixAt(s++,Jt.matrix)}}for(let a=s;a<Va;a++)ws.setMatrixAt(a,Oi);ws.instanceMatrix.needsUpdate=!0}function Jm(){for(let n=0;n<Va;n++)ws.setMatrixAt(n,Oi);ws.instanceMatrix.needsUpdate=!0}var tx=12,Jd=[],uw=new Ye({color:"#ffe48a",transparent:!0,blending:Kn,depthWrite:!1,fog:!1});for(let n=0;n<tx;n++){let t=new Ft(new ze(.06,.06,1),uw);t.visible=!1,Fe.add(t),Jd.push({m:t,t:0})}var Km=0,Qm=new ie,Pa=new ie;function fw(n,t){let e=Jd[Km=(Km+1)%tx];e.t=.06,e.m.visible=!0,e.m.position.copy(n).lerp(t,.5),e.m.scale.z=n.distanceTo(t),e.m.lookAt(t)}var dw=document.getElementById("shwood"),pw=document.getElementById("shstock"),jm=document.getElementById("shhp"),mw=document.getElementById("shhptx"),gw=document.getElementById("shammo"),xw=document.getElementById("shmis"),_w=document.getElementById("shpanel"),Td=document.getElementById("shtag"),tg=document.getElementById("taghp"),yw=document.getElementById("tagtx"),vw=document.getElementById("taginfo"),eg="";function Mw(){let n=Math.ceil(tt.hp),t=ue.st===1?Math.hypot(ue.x-A.x,ue.z-A.z):ue.st===2?Math.hypot(Ni[0]-A.x,Ni[1]-A.z):0,e=ue.st===1?`\u{1F4E6} Ambil supply \xB7 ${Math.round(t)} m`:ue.st===2?`\u{1F3E0} Antar ke shelter \xB7 ${Math.round(t)} m`:tt.ammo<50?"\u{1F4E6} Misi supply segera\u2026":"\u2714 Shelter aman",i=`${n}|${tt.max}|${tt.ammo}|${e}|${tt.alarmT>0}|${en.car}|${tt.wood}|${tt.trapLv}|${tt.wallLv}`;if(i===eg)return;eg=i;let s=n/tt.max*100,r=s>50?"#7bc043":s>25?"#f3c13a":"#e0412f";jm.style.width=s+"%",jm.style.background=r,mw.textContent=n,dw.textContent=`${en.car}/${en.cap}`,pw.textContent=tt.wood,gw.textContent=tt.ammo,xw.textContent=e,_w.classList.toggle("alarm",tt.alarmT>0),Td.classList.toggle("alarm",tt.alarmT>0),tg.style.width=s+"%",tg.style.background=r,yw.textContent=`${n}/${tt.max}`,vw.textContent=`\u{1F52B} ${tt.ammo} \xB7 \u{1FAB5} ${tt.wood} \xB7 \u{1F9F1} Lv${tt.wallLv} \xB7 \u{1FAA4} Lv${tt.trapLv}`}var yr=new ie;function ex(){let[n,t]=ln(Ie-1,0);yr.set(n,tt.y+7.5,t).project(Bn);let e=(1-yr.y)/2*innerHeight,i=yr.z<1&&Math.abs(yr.x)<1.1&&Math.abs(yr.y)<1.1&&e>Math.min(190,innerHeight*.36);Td.hidden=!i,i&&(Td.style.transform=`translate(${((yr.x+1)/2*innerWidth).toFixed(0)}px, ${((1-yr.y)/2*innerHeight).toFixed(0)}px) translate(-50%, -100%)`)}function Sw(n,t){let e=We.night;if(tt.flag){let l=tt.flag.geometry.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c)+.75;l.setZ(c,Math.sin(t*6-u*3)*.12*u)}l.needsUpdate=!0,tt.flag.geometry.computeVertexNormals()}if(tt.fire){for(let l=0;l<2;l++)Ht()<n*30&&Ya(tt.fire[0]+C(-.4,.4),tt.fire[1]+.2,tt.fire[2]+C(-.4,.4),.3,1,1.1,1.2);Ht()<n*6&&_e(tt.fire[0]+C(-.3,.3),tt.fire[1]+2.4,tt.fire[2]+C(-.3,.3),.3,1,1.6,e>.5?"#3c3a40":"#8a8580",1.5),Ht()<n*4&&di(tt.fire[0],tt.fire[1]+1.5,tt.fire[2],C(-.5,.5),C(1.5,3),C(-.5,.5),C(.05,.09),C(1.5,3),2),wd.position.set(tt.fire[0],tt.fire[1]+2.2,tt.fire[2]),wd.intensity=(6+30*e)*(.8+Math.random()*.35)}for(let[l,c,u]of tt.torches)Ht()<n*12&&Ya(l+C(-.08,.08),c,u+C(-.08,.08),.12,1,.6,.45);Qg.opacity=.25+.6*e,jg.opacity=.11*Sn(.3,.8,e),ow.forEach((l,c)=>{let u=c?1:-1,[f,h]=ln(Ie-1.8,u*(tn-.6));l.position.set(f,Wt(f,h)+5.4,h),l.rotation.set(-.45,Math.atan2(ke[0],ke[1])+u*.3+Math.sin(t*.5+c*2)*.7,0),l.visible=e>.2});for(let l of Jd)l.t>0&&(l.t-=n)<=0&&(l.m.visible=!1);if(ex(),ot.over){wr.visible=!1,Jm();return}tt.alarmT-=n;let i=0,s=0;for(let l of hn)if(!(!l.on||l.st!==0)&&(l.atk&&(i++,s+=l.type===2?.55:.22),l.trap&&(l.hp-=n*rw[tt.trapLv],Ht()<n*2&&_e(l.x,l.y+.5,l.z,.5,1,.8,gd,.35),l.hp<=.01))){let[,c]=Qs(l.x,l.z);Nr(l,ke[0],ke[1],1,!1,!0),tt.kills++}for(let l of tt.shooters){l.recoil=Math.max(0,l.recoil-n*6),l.arms.position.z=-l.recoil*.15,l.cd-=n;let c=l.g.position;if(!l.tgt||!l.tgt.on||l.tgt.st===2||Math.hypot(l.tgt.x-c.x,l.tgt.z-c.z)>32){l.tgt=null;let u=1024;for(let f of hn){if(!f.on||f.st===2)continue;let h=(f.x-c.x)**2+(f.z-c.z)**2-(f.atk?400:0);h<u&&(u=h,l.tgt=f)}}if(l.tgt){let u=Math.atan2(l.tgt.x-c.x,l.tgt.z-c.z);if(l.g.rotation.y+=Cr(u,l.g.rotation.y)*Math.min(1,n*8),l.cd<=0&&tt.ammo>0&&Math.abs(Cr(u,l.g.rotation.y))<.3){l.cd=C(.4,.7),tt.ammo--,l.recoil=1;let f=l.tgt,h=Ht()<.8,d=c.x+Math.sin(l.g.rotation.y)*1,m=c.z+Math.cos(l.g.rotation.y)*1,v=c.y+1.25;if(Qm.set(d,v,m),Pa.set(f.x+(h?0:C(-1.5,1.5)),f.y+(h?1*f.s:C(.2,2)),f.z+(h?0:C(-1.5,1.5))),fw(Qm,Pa),di(d,v,m,0,.5,0,.35,.06,1),$a(d,v,m,2,2),te.shot(Math.hypot(d-A.x,m-A.z)),h){let g=Math.hypot(f.x-c.x,f.z-c.z)||1,x=(f.x-c.x)/g,y=(f.z-c.z)/g;_e(f.x,f.y+1.1*f.s,f.z,.8,3,1.2,gd,.4),f.hp-=.8,f.hp<=.01?(f.st===1&&(f.st=0),Nr(f,x,y,1,!1,!0),tt.kills++):f.st===0&&(f.cd=.25,f.x+=x*.25,f.z+=y*.25)}else _e(Pa.x,Wt(Pa.x,Pa.z)+.1,Pa.z,.6,2,.8,rt.dust,.5)}}}if(i?(tt.calm=0,tt.hp-=n*s*(1.2-.2*tt.wallLv),tt.alarmT<-6&&(tt.alarmT=3,te.alarm(),Ue("\u26A0 Gerbang shelter diserang! Tabrak zombie di depan pagar"))):(tt.calm+=n,tt.calm>3&&tt.hp<tt.max&&(tt.hp=Math.min(tt.max,tt.hp+n*1.2))),tt.waveT-=n,tt.waveT<=0){tt.waveT=C(50,75);let l=Math.round(C(6,10)+Math.min(10,ot.time/60));for(let c=0;c<10;c++){let[u,f]=ln(C(34,46),C(-22,22));if(Math.max(Math.abs(u),Math.abs(f))>$t-4||!Ar(u,f))continue;let h=new Set(hn.filter(d=>d.on));jh(u,f,l);for(let d of hn)d.on&&!h.has(d)&&(d.sh=1);tt.alarmT=3,te.alarm(),Ue("\u26A0 Gerombolan zombie menuju gerbang shelter!");break}}if(ue.st===0){if(ue.t-=n,ue.t<=0&&(tt.ammo<120||ue.n===0))for(let l=0;l<80;l++){let c=C(-3.14,3.14),u=C(55,100),f=Fr+Math.cos(c)*u,h=Or+Math.sin(c)*u;if(!(!Ar(f,h)||Math.max(Math.abs(f),Math.abs(h))>$t-10)){Object.assign(ue,{st:1,x:f,z:h}),ue.mark=cw(f,h),ue.n++,Ue("\u{1F4E6} Misi: ambil supply amunisi (ikuti garis kuning)"),te.ready(),jh(f+C(-6,6),h+C(-6,6),Math.round(C(4,8)));break}}}else if(ue.st===1)Math.hypot(ue.x-A.x,ue.z-A.z)<3&&A.y-Wt(ue.x,ue.z)<2.5&&(ue.st=2,Se.remove(ue.mark),ue.mark=null,iu(!0),te.pick("saw"),_e(ue.x,Wt(ue.x,ue.z)+.5,ue.z,2,10,1.5,"#f3d36b",.7),Ue("\u{1F4E6} Supply diangkut! Bawa ke gerbang shelter"));else if(ue.st===2&&Math.hypot(Ni[0]-A.x,Ni[1]-A.z)<7){ue.st=0,ue.t=C(20,35),iu(!1),tt.ammo=Math.min(tt.ammoMax,tt.ammo+80),tt.hp=Math.min(tt.max,tt.hp+25),te.deliver();for(let l of tt.shooters)di(l.g.position.x,l.g.position.y+2,l.g.position.z,0,2,0,.3,.8,2);Ue("\u2714 Supply terkirim! +80 amunisi, gerbang diperbaiki")}let r=ue.st===1?ue.x:ue.st===2?Ni[0]:null,a=ue.st===1?ue.z:Ni[1],o=r!==null&&Math.hypot(r-A.x,a-A.z)>6;wr.visible=o,o?(wr.position.set(A.x,A.y+3.6+Math.sin(t*4)*.15,A.z),wr.rotation.y=Math.atan2(r-A.x,a-A.z),hw(r,a,n)):Jm(),tt.hp<=0&&(tt.hp=0,ot.hp=0,ot.lost="shelter"),Mw()}function bw(n){let[t,e]=jn(Fr,Or);if(n.fillStyle="#1a1a1a",n.fillRect(t-7,e-7,14,14),n.fillStyle=tt.alarmT>0?"#e0412f":"#7bc043",n.fillRect(t-5,e-5,10,10),ue.st===1){let[i,s]=jn(ue.x,ue.z);n.fillStyle="#1a1a1a",n.beginPath(),n.arc(i,s,7,0,7),n.fill(),n.fillStyle="#ffd23a",n.beginPath(),n.arc(i,s,5,0,7),n.fill()}}Wd.push(Kg);Kg();window.__SH=tt;window.__MIS=ue;window.__shLocal=Qs;window.__shWorld=ln;var en={car:0,cap:60,dep:0},$n={tower:100,wall:100,trap:60},nx={jeep:[2.18,-.95],pickup:[1.02,-1.65],truck:[1.66,-1.45],police:[2.06,-.62]},ww=Lt("#6b4429"),ng=Lt("#d8b07a"),Ew=Lt("#553420"),du=new ne;Rn.add(du);var Tw=[[-.3,0],[0,0],[.3,0],[-.15,.27],[.15,.27],[0,.54]].map(([n,t],e)=>{let i=new Ft(new yn(.15,.15,1.55+e%2*.12,7),[e%2?Ew:ww,ng,ng]);return i.rotation.z=Math.PI/2,i.position.set((e%3-1)*.05,t,n),i.castShadow=!0,i.visible=!1,du.add(i),i}),Kd=new Ft(new ze(.06,.04,.9),Lt("#2a2c30"));Kd.position.y=.17;du.add(Kd);function Rl(){let[n,t]=nx[kn]||[2.1,-.8],e=en.car>0?Math.min(6,Math.ceil(en.car/10)):0;du.position.set(0,n+.15,t),Tw.forEach((i,s)=>i.visible=s<e),Kd.visible=e>0}Rl();function Aw(n){if(ot.over)return;let t=n.type==="cactus"||n.s<1?5:n.s<1.25?10:15;if(en.car>=en.cap){Rw("full",3)&&Ue(`\u{1FAB5} Bak kayu penuh (${en.cap}) \u2014 bawa ke shelter`);return}let e=Math.min(t,en.cap-en.car);en.car+=e,te.wood(),Rl();for(let i=0;i<8;i++)_e(n.x,n.y+C(.3,1.4),n.z,1.8,1,1.2,i%2?"#8a5a32":"#d8b07a",.35);Cw(`+${e} \u{1FAB5}`)}var ig={},Rw=(n,t)=>{let e=performance.now();return e-(ig[n]||0)<t*1e3?!1:(ig[n]=e,!0)},ld=document.getElementById("woodpop"),sg=0;function Cw(n){ld.textContent=`${n}  (${en.car}/${en.cap})`,ld.hidden=!1,clearTimeout(sg),sg=setTimeout(()=>ld.hidden=!0,1300)}var Qd=[-5.2,5.2,-2,2];function Iw(n){let[t,e]=ln(Ie-3.4,Qd[n]),i=Wt(t,e),s=4.8,r=new ne,a=le.wood,o=le.darkWood,l=Lt("#7a8a5a"),c=Lt("#6a7078");for(let[u,f]of[[.85,.85],[.85,-.85],[-.85,.85],[-.85,-.85]])zt(r,ct(.26,s+1.6,.26,o),u,(s+1.6)/2-.3,f);for(let u of[1.2,2.6,3.9])for(let f of[0,Math.PI/2]){let h=new ne;h.rotation.y=f,h.position.y=u,r.add(h),zt(h,ct(1.9,.12,.12,a),0,0,.86),zt(h,ct(1.9,.12,.12,a),0,0,-.86)}zt(r,ct(2.3,.2,2.3,a),0,s,0);for(let u of[0,Math.PI/2,Math.PI,-Math.PI/2]){let f=new ne;f.rotation.y=u,r.add(f),zt(f,ct(2.3,.6,.1,c),0,s+.4,1.12)}return zt(r,new Ft(new mn(1.9,1,4),l),0,s+2.3,0,0,Math.PI/4),r.position.set(t,i,e),r.rotation.y=Math.atan2(ke[0],ke[1]),r.traverse(u=>{u.isMesh&&(u.castShadow=u.receiveShadow=!0)}),Se.add(r),{g:r,x:t,y:i,z:e,H:s,t:0,done:!1}}function Pw(n){let t=new ne,e=Lt("#7a8088"),i=Lt("#8a4a26"),s=Lt("#c9ccd1"),r=Math.atan2(ke[0],ke[1]);for(let a=-tn-.4;a<=tn+.4;a+=n===2?1.4:.9){let[o,l]=ln(Ie+.32,a),c=Wt(o,l),u=new ne;u.position.set(o,c,l),u.rotation.y=r,t.add(u),n===2?(zt(u,ct(1.36,1.6,.08,Math.round(a*3)%3?e:i),0,1,0),zt(u,ct(.06,.06,.06,Lt("#2f3235")),.5,1.7,.06),zt(u,ct(.06,.06,.06,Lt("#2f3235")),-.5,1.7,.06)):(zt(u,new Ft(new mn(.09,1.4,4),s),0,1.1,.55,Math.PI/2-.35),zt(u,new Ft(new mn(.08,1.1,4),s),0,.5,.45,Math.PI/2-.15))}Ts(t);for(let a=-tn;a<=tn;a+=1.5){let[o,l]=ln(Ie+.8,a);_e(o,tt.y+1,l,1.2,2,1,"#8a8682",.8)}}var ix=document.getElementById("buildpanel"),Ad=document.getElementById("btower"),Rd=document.getElementById("bwall"),Cd=document.getElementById("btrap"),Lw=document.getElementById("stock");function jd(){if(tt.wood<$n.tower){Ue(`\u{1FAB5} Kurang kayu: butuh ${$n.tower}, gudang ${tt.wood}`);return}let n=tt.towers.length;if(n>=Qd.length){Ue("\u{1F5FC} Semua slot menara sudah terbangun");return}tt.wood-=$n.tower,tt.towers.push(Iw(n)),te.build(),Ue("\u{1F5FC} Membangun menara penembak\u2026"),pu(!0)}function tp(){if(tt.wallLv>=3){Ue("\u{1F9F1} Tembok sudah level maksimal");return}if(tt.wood<$n.wall){Ue(`\u{1FAB5} Kurang kayu: butuh ${$n.wall}, gudang ${tt.wood}`);return}tt.wood-=$n.wall,tt.wallLv++,tt.max+=50,tt.hp=Math.min(tt.max,tt.hp+75),Pw(tt.wallLv),te.build(),A.shake=Math.max(A.shake,.3),Ue(tt.wallLv===2?"\u{1F9F1} Tembok dilapisi pelat baja! Nyawa maks 150":"\u{1F9F1} Duri pertahanan terpasang! Nyawa maks 200"),pu(!0)}function sx(){if(tt.trapLv>=3){Ue("\u{1FAA4} Ranjau sudah level maksimal");return}if(tt.wood<$n.trap){Ue(`\u{1FAB5} Kurang kayu: butuh ${$n.trap}, gudang ${tt.wood}`);return}tt.wood-=$n.trap,tt.trapLv++,Jg(tt.trapLv),te.build(),Ue(tt.trapLv===2?"\u{1FAA4} Ranjau diperkuat: ujung besi & kawat":"\u{1FAA4} Ranjau dua lapis! Zombie di depan pagar cepat tumbang"),pu(!0)}Ad.onclick=jd;Rd.onclick=tp;Cd.onclick=sx;addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input")||ix.hidden)return;let t=n.key.toLowerCase();t==="b"&&jd(),t==="u"&&tp(),t==="t"&&sx()});var rg="";function pu(n){let t=!ot.over&&Math.hypot(Ni[0]-A.x,Ni[1]-A.z)<14,e=`${t}|${tt.wood}|${tt.towers.length}|${tt.wallLv}|${tt.trapLv}`;if(e===rg&&!n)return;rg=e,ix.hidden=!t,Lw.textContent=tt.wood;let i=tt.towers.length>=Qd.length,s=tt.wallLv>=3;Ad.textContent=i?"\u{1F5FC} Menara penuh":`\u{1F5FC} Menara ${tt.towers.length+1}/4 \xB7 ${$n.tower}\u{1FAB5} [B]`,Rd.textContent=s?"\u{1F9F1} Tembok maks":`\u{1F9F1} Tembok Lv${tt.wallLv+1} \xB7 ${$n.wall}\u{1FAB5} [U]`,Ad.disabled=i||tt.wood<$n.tower,Rd.disabled=s||tt.wood<$n.wall;let r=tt.trapLv>=3;Cd.textContent=r?"\u{1FAA4} Ranjau maks":`\u{1FAA4} Ranjau Lv${tt.trapLv+1} \xB7 ${$n.trap}\u{1FAB5} [T]`,Cd.disabled=r||tt.wood<$n.trap}function Dw(n){if(!ot.over&&en.car>0&&Math.hypot(Ni[0]-A.x,Ni[1]-A.z)<7&&(en.dep+=n,en.dep>.12)){en.dep=0;let t=Math.min(5,en.car);en.car-=t,tt.wood+=t,Rl(),te.knock(1.5);let[e,i]=Rr(0,(nx[kn]||[0,-1])[1]);di(e,A.y+2.2,i,(Fr-e)*.6,3,(Or-i)*.6,.12,.6,2),en.car===0&&Ue(`\u{1FAB5} Kayu disimpan \xB7 gudang ${tt.wood}`)}for(let t of tt.towers){if(t.done)continue;t.t+=n;let e=Math.min(1,t.t/1.4);t.g.scale.set(1,.05+.95*(1-(1-e)**3),1),Ht()<.5&&_e(t.x+C(-1.3,1.3),t.y+.3,t.z+C(-1.3,1.3),1.2,1,1,rt.dust,.8),e>=1&&(t.done=!0,tt.shooters.push(bd(t.x,t.y+t.H+.1,t.z,tt.shooters.length)),Ue("\u{1F5FC} Menara selesai! Penembak baru siap"),te.deliver())}pu()}Wd.push(()=>{en.car=0,en.dep=0,Rl()});window.__WOOD=en;window.__build={buildTower:jd,upgradeWall:tp};var rx=document.querySelectorAll("[data-theme]"),ax=()=>rx.forEach(n=>n.setAttribute("aria-pressed",n.dataset.theme===Fi));rx.forEach(n=>n.onclick=()=>{if(n.dataset.theme!==Fi){Dd(n.dataset.theme),Od();try{localStorage.setItem("zombie-theme",Fi)}catch{}Tl(),Xd(),ax()}});ax();var Nw=15,Rr=(n,t)=>{let e=Math.cos(A.hd),i=Math.sin(A.hd);return[A.x+n*e+t*i,A.z-n*i+t*e]};function Uw(){let t=Math.hypot(A.vx,A.vz),e=(i,s,r,a,o)=>{let l=A.vx*i+A.vz*s;if(!(o&&l<-7&&dd(o,-l,-i,-s,A.x-i*1.2,A.z-s*1.2))){if(A.x+=i*r,A.z+=s*r,a){l<0&&(A.vx-=l*i,A.vz-=l*s,l<-9&&(te.crash(-l*.6),A.shake=Math.min(.5,-l/24)));return}l<0&&(A.vx-=1.25*l*i,A.vz-=1.25*l*s,l<-5&&(te.crash(-l),A.shake=Math.min(1,-l/14),A.suspV-=1.2))}};for(let i of Lr){if(i.st)continue;let s=A.x-i.x,r=A.z-i.z;if(Math.abs(s)>4||Math.abs(r)>4)continue;let a=Math.hypot(s,r),o=i.r+1.3;if(!(a>=o||a<1e-4||A.y-i.y>2.5))if(t>4.5){i.st=1,i.av=.5+t*.07,te.tree(),Aw(i),i.axis.set(A.vz,0,-A.vx).normalize(),XS(i),i.g=WS(i),i.q0=i.g.quaternion.clone(),A.vx*=.82,A.vz*=.82,A.shake=Math.max(A.shake,.45),A.suspV-=1;let l=i.cols[1]||"#3f8a3c";_e(i.x,i.y+2.2*i.s,i.z,2.5,16,.6,l),_e(i.x,i.y+2.8*i.s,i.z,2.5,8,.6,rt.snowCap?"#ffffff":l),_e(i.x,i.y,i.z,1.2,5,1,rt.dust)}else e(s/a,r/a,o-a)}for(let i of Hn){if(i.cd>0)continue;let s=i.o.position,r=s.x-A.x,a=s.z-A.z;if(Math.abs(r)>4||Math.abs(a)>4)continue;let o=Math.hypot(r,a);if(o>i.r+1.3||s.y-A.y>1.6)continue;let l=o>1e-4?r/o:Math.sin(A.hd),c=o>1e-4?a/o:Math.cos(A.hd),u=1/(.6+i.m);i.vx=A.vx*C(.8,1.25)*u+l*C(2,4),i.vz=A.vz*C(.8,1.25)*u+c*C(2,4),i.vy=(i.m>2?C(.3,.9):C(2,3.5))+t*C(.12,.3)*u,i.loot&&t>2&&(i.loot=0,ub(s.x,s.z)),i.w.set(C(-1,1),C(-1,1),C(-1,1)).multiplyScalar((4+t*.6)*u),i.fly=!0,i.cd=.35,te.knock(i.m);let f=1-Math.min(.12,.05*i.m);A.vx*=f,A.vz*=f,A.suspV-=.4*i.m,i.m>.6&&(A.shake=Math.max(A.shake,.15)),_e(s.x,s.y,s.z,1.5,4,1,i.c)}for(let i of ei){if(i.bld?.dead)continue;let s=A.x-i.x,r=A.z-i.z,a=Math.hypot(s,r),o=i.r+1.3;a<o&&a>1e-4&&A.y<i.h&&e(s/a,r/a,o-a,i.soft,i.bld)}for(let i of Di){if(i.bld?.dead)continue;let s=Be(A.x,i.x0,i.x1),r=Be(A.z,i.z0,i.z1),a=A.x-s,o=A.z-r,l=Math.hypot(a,o);l<1.3&&A.y<i.h&&(l>1e-4?e(a/l,o/l,1.3-l,0,i.bld):e(-Math.sin(A.hd),-Math.cos(A.hd),1.3,0,i.bld))}Math.abs(A.x)>$t&&(A.x=Math.sign(A.x)*$t,A.vx*=-.4),Math.abs(A.z)>$t&&(A.z=Math.sign(A.z)*$t,A.vz*=-.4)}function Fw(n,t){qh&&(qh.map.offset.x-=n*.35),kS(n),LS(n),Ba.carInv.value.copy(Rn.matrixWorld).invert(),sw(n,t),za.t.value=t,za.car.value.set(A.x,A.y,A.z),za.k.value=rt.weather==="rain"?1.6:1,hi.off.value.set(t*.006,t*.0035);for(let e of Hn){if(e.cd>0&&(e.cd-=n),!e.fly)continue;let i=e.o.position;e.vy-=22*n,i.x+=e.vx*n,i.y+=e.vy*n,i.z+=e.vz*n;let s=e.w.length();s>.001&&(Xs.setFromAxisAngle(e.w.clone().divideScalar(s),s*n),e.o.quaternion.premultiply(Xs));let r=Wt(i.x,i.z)+e.r*.6;i.y<r&&(i.y=r,e.vy<-2.5?(e.vy*=-.35,_e(i.x,r-e.r*.6,i.z,.8,3)):e.vy=0,e.vx*=.62,e.vz*=.62,e.w.multiplyScalar(.6),Math.hypot(e.vx,e.vz)<.4&&Math.abs(e.vy)<.5&&(e.fly=!1,e.w.set(0,0,0))),!rt.ice&&Math.hypot(i.x-Ke.x,i.z-Ke.z)<Ke.r&&i.y<.4&&e.vy<-1&&_e(i.x,.05,i.z,1.4,6,1.3,"#d3ecf6")}for(let e of Lr)if(e.st===1){if(e.av+=3.2/e.s*Math.sin(e.ang+.08)*n,e.ang+=e.av*n,e.ang>=1.5)if(e.ang=1.5,e.av>.8){te.thud(),e.av*=-.22;let i=-e.axis.z,s=e.axis.x;for(let r of[1.5,2.5,3.5])_e(e.x+i*r*e.s,e.y,e.z+s*r*e.s,1.8,5,.8);_e(e.x+i*3*e.s,e.y+.5,e.z+s*3*e.s,2,8,.6,e.cols[1]||rt.dust),A.shake=Math.max(A.shake,.12)}else e.av=0,e.st=2;e.g.quaternion.copy(e.q0).premultiply(Xs.setFromAxisAngle(e.axis,e.ang))}if(Zh){let{mesh:e,d:i,rain:s}=Zh,r=Ki.x,a=Ki.y,o=Ki.z;s?Jt.rotation.set(.06,0,-.1):Jt.rotation.set(0,0,0),Jt.scale.set(1,1,1),i.forEach((l,c)=>{s?(l.x+=2.5*n,l.y-=26*n,l.z+=1.2*n):(l.x+=(Math.sin(t*.9+l.ph)*.7-.4)*n,l.y-=2.3*n,l.z+=Math.cos(t*.7+l.ph)*.5*n),l.y<-2&&(l.y=C(18,26),l.x=C(-36,36),l.z=C(-36,36)),l.x>36&&(l.x-=72),l.x<-36&&(l.x+=72),l.z>36&&(l.z-=72),l.z<-36&&(l.z+=72),Jt.position.set(r+l.x,a+l.y,o+l.z),Jt.updateMatrix(),e.setMatrixAt(c,Jt.matrix)}),e.instanceMatrix.needsUpdate=!0}}function Ow(n){let t=Math.sin(A.hd),e=Math.cos(A.hd),i=A.vx*t+A.vz*e,s=A.vx*e-A.vz*t,r=qs(A.x,A.z).w>.5,a=!rt.ice&&is(A.x,A.z)<3.1&&A.y<Wt(A.x,A.z)+.6,o=Math.hypot(A.x-Ke.x,A.z-Ke.z)<Ke.r||a,l=Vh.some(E=>Math.hypot(A.x-E.x,A.z-E.z)<E.r+.6);A.steer=zn(A.steer,ot.over?0:Be(Le.left-Le.right-Le.joy,-1,1),10,n);let c=!ot.over&&(Le.gas||rs&&!Le.brake);if(A.grounded){c&&(i+=(i<-.5?26:14*(1-Be(i/26,0,1)*.6))*n),Tn.on&&!Le.brake&&(i+=18*(1-Be(i/34,0,1)*.5)*n),Le.brake&&!ot.over&&(i-=(i>.5?26:9)*n),!c&&!Le.brake&&(i-=Math.sign(i)*Math.min(Math.abs(i),2.5*n)),i-=i*(o&&!rt.ice?1.6:l?.8:r?.32:.45)*n,Le.hb&&(i-=i*.9*n),i=Be(i,-9,Tn.on?34:Math.max(26,i-6*n));let E=(Le.hb?.9:r?4.2:5.8)*rt.grip;o&&(E=rt.ice?.5:2.5),s*=Math.exp(-E*n);let _=A.steer*2.3*Be(i/5,-1,1)*(1-.4*Be(Math.abs(i)/26,0,1))*(Le.hb?1.55:1);A.yawRate=zn(A.yawRate,_,(Le.hb?6:10)*(.6+.4*rt.grip),n)}else A.yawRate=zn(A.yawRate,A.yawRate*.6+A.steer*.5,1.2,n);A.vx=i*t+s*e,A.vz=i*e-s*t,A.hd+=A.yawRate*n,A.x+=A.vx*n,A.z+=A.vz*n,Uw(),bb();let u=Ua.map(([E,_])=>{let[p,b]=Rr(E,_);return Wt(p,b)}),f=(u[0]+u[1]+u[2]+u[3])/4;if(A.vy-=Nw*n,A.y+=A.vy*n,A.y<=f){if(!A.grounded){let E=-A.vy;if(E>2.5){te.land(E),A.suspV-=E*.13,A.shake=Math.min(.7,E/20);for(let[_,p]of Ua){let[b,L]=Rr(_,p);_e(b,f,L,2.6,Math.round(4+E),1.1,rt.dust,1.2)}}}A.y=f,A.vy=Be((f-A.prevG)/n,-16,16),A.grounded=!0,A.air=0}else A.grounded=A.y-f<.03,A.grounded||(A.air+=n);A.prevG=f;let h=(u[0]+u[1])/2,d=(u[2]+u[3])/2,m=(u[0]+u[2])/2,v=(u[1]+u[3])/2;if(A.grounded)A.pitch=zn(A.pitch,Math.atan2(d-h,2.6),12,n),A.roll=zn(A.roll,Math.atan2(m-v,2),12,n);else{let E=Math.atan2(-A.vy,Math.max(5,Math.abs(i)))*.75;A.pitch=zn(A.pitch,Be(E,-.45,.5),1.6,n),A.roll=zn(A.roll,0,1.5,n)}A.suspV+=(-55*A.susp-7.5*A.suspV)*n,A.susp+=A.suspV*n,A.susp=Be(A.susp,-.3,.2);let g=(i-A.lastVf)/n;A.lastVf=i,A.bodyP=zn(A.bodyP,Be(g*.006,-.08,.08),6,n),A.bodyR=zn(A.bodyR,Be(-A.yawRate*i*.012,-.12,.12),6,n),A.wheelRot+=i*n/Ys;let x=(h-d)/2.6,y=(m-v)/2;Fa.forEach((E,_)=>{let p=A.grounded?Be(u[_]-(f+E.z*x+E.x*y),-.2,.2):-.16;E.off=zn(E.off,p,A.grounded?18:5,n),E.piv.position.y=Ys+E.off,E.piv.rotation.y=E.front?A.steer*.45:0,E.spin.rotation.x=A.wheelRot});let M=Math.hypot(A.vx,A.vz),S=rt.powder||r;if(A.grounded)for(let E of[2,3]){let[_,p]=Rr(Ua[E][0],Ua[E][1]-.25);Math.abs(s)>2.2||Le.hb&&M>4?(_e(_,u[E],p,1.4,Ht()<.6?2:1,1,rt.dust,1.1),Math.hypot(_-A.skidX[E-2],p-A.skidZ[E-2])>.32&&(eb(_,p,A.hd),A.skidX[E-2]=_,A.skidZ[E-2]=p)):S&&M>5&&Ht()<M/22&&_e(_,u[E],p,.8,1,.8,rt.dust,.9),(o&&!rt.ice||l)&&M>2&&Ht()<.6&&_e(_,u[E],p,1.2+M*.08,2,1.7,"#d3ecf6")}if(A.x>he.x0-2&&A.x<he.x1+2&&A.z>he.z0-2&&A.z<he.z1+2&&M>1){let E=A.vx/M,_=A.vz/M;for(let p of Na.base){if(p.f>.95)continue;let b=p.x-A.x,L=p.z-A.z;b*b+L*L<2.4&&(Ht()<.03&&_e(p.x,.4,p.z,1,1,1,rt.wheat[0],.6),p.f=1,p.dx=E,p.dz=_)}}return A.shake=Math.max(0,A.shake-n*2.5),{vf:i,vl:s,sp:M}}var zw=document.getElementById("spd"),cd=document.getElementById("air"),Bw=document.getElementById("drift"),ag=0,og=performance.now(),La=0,kw=matchMedia("(prefers-reduced-motion: reduce)").matches,lg={sp:0,vl:0};function ox(n){let t=Math.min((n-og)/1e3,.05);og=n;let e=hl?0:t;La+=e,Pr=zn(Pr,hg,8,t);let i=lg;if(hl)ex?.();else{for(let s=0;s<2;s++)i=Ow(e/2);lg=i,Fw(e,La),Tb(e,La),$b(e),Sw(e,La),Dw(e)}te.update(t,i.sp,i.vl,!hl&&!ot.over&&(Le.gas||rs&&!Le.brake),A.air,ot.over||hl),Rn.position.set(A.x,A.y,A.z),Rn.rotation.set(A.pitch,A.hd,A.roll),Xa.position.y=A.susp,Xa.rotation.set(A.bodyP,0,A.bodyR),Sg.forEach((s,r)=>{s.life<s.max&&(s.life+=e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.vx*=.95,s.vz*=.95,s.vy*=.96);let a=s.life/s.max,o=s.life<s.max?s.s*(.55+1.1*Math.min(1,a*3))*(1-a*a):0;Jt.position.set(s.x,s.y,s.z),Jt.rotation.set(a,a*.7,0),Jt.scale.setScalar(o+1e-4),Jt.updateMatrix(),js.setMatrixAt(r,Jt.matrix)}),js.instanceMatrix.needsUpdate=!0;for(let s=0;s<Na.base.length;s++){let r=Na.base[s],a=kw?0:1-r.f,o=r.f*1.35;Jt.position.set(r.x,0,r.z),Jt.rotation.set(Math.sin(La*1.6+r.x*.5)*.12*a+r.dz*o,0,Math.cos(La*1.3+r.z*.6)*.1*a-r.dx*o),Jt.scale.set(1,r.s,1),Jt.updateMatrix(),Na.mesh.setMatrixAt(s,Jt.matrix)}Jt.scale.set(1,1,1),Na.mesh.instanceMatrix.needsUpdate=!0,zw.textContent=Math.round(i.sp*3.6),A.air>.3?(ag=Math.max(ag,A.air),cd.textContent=`Melayang ${A.air.toFixed(1)} dtk`,cd.hidden=!1):cd.hidden=!0,Bw.hidden=!(A.grounded&&Math.abs(i.vl)>3&&i.sp>6),rb(e),ab(),ZS(),requestAnimationFrame(ox)}au();requestAnimationFrame(ox);document.getElementById("loading")?.remove();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
