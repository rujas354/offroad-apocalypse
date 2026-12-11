(()=>{var op=0,Mu=1,lp=2;var bs=1,lc=2,Zr=3,ws=0,wn=1,un=2,Vs=0,$r=1,mi=2,Su=3,bu=4,cp=5;var Ws=100,hp=101,up=102,dp=103,fp=104,pp=200,mp=201,gp=202,xp=203,wu=204,Eu=205,_p=206,yp=207,vp=208,Mp=209,Sp=210,bp=211,wp=212,Ep=213,Tp=214,Al=0,Rl=1,Cl=2,Pr=3,Il=4,Pl=5,Ll=6,Dl=7,cc=0,Ap=1,Rp=2,Ri=0,Tu=1,Au=2,Ru=3,Cu=4,Iu=5,Pu=6,Lu=7;var Du=300,Xs=301,Jr=302,hc=303,uc=304,Lr=1e3,bi=1001,Nl=1002,je=1003,Cp=1004;var _o=1005;var Sn=1006,dc=1007;var rs=1008;var qn=1009,Nu=1010,Uu=1011,Kr=1012,fc=1013,gi=1014,ai=1015,Yn=1016,pc=1017,mc=1018,qs=1020,Fu=35902,Ou=35899,Bu=1021,zu=1022,xi=1023,Qi=1026,as=1027,gc=1028,xc=1029,Es=1030,_c=1031;var yc=1033,yo=33776,vo=33777,Mo=33778,So=33779,vc=35840,Mc=35841,Sc=35842,bc=35843,wc=36196,Ec=37492,Tc=37496,Ac=37488,Rc=37489,bo=37490,Cc=37491,Ic=37808,Pc=37809,Lc=37810,Dc=37811,Nc=37812,Uc=37813,Fc=37814,Oc=37815,Bc=37816,zc=37817,kc=37818,Hc=37819,Gc=37820,Vc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Zc=36284,wo=36285,$c=36286;var Oa=2300,Ul=2301,El=2302,lu=2303,cu=2400,hu=2401,uu=2402;var Ip=3200;var Eo=0,Pp=1,os="",zn="srgb",Ba="srgb-linear",za="linear",Ie="srgb";var Tl=7680;var Lp=519,Dp=512,Np=513,Up=514,ku=515,Fp=516,Op=517,Hu=518,Gu=519,Vu=35044;var Wu="300 es",si=2e3,Dr=2001;function lg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function cg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){let n=ka("canvas");return n.style.display="block",n}var wf={},Nr=null;function Ha(...n){let t="THREE."+n.shift();Nr?Nr("log",t,...n):console.log(t,...n)}function zp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Jt(...n){n=zp(n);let t="THREE."+n.shift();if(Nr)Nr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Kt(...n){n=zp(n);let t="THREE."+n.shift();if(Nr)Nr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function La(...n){let t=n.join(" ");t in wf||(wf[t]=!0,Jt(...n))}function kp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Hp={[Al]:Al,[Cl]:Ll,[Il]:Il,[Pr]:Pl,[Rl]:Rl,[Ll]:Cl,[Dl]:Dl,[Pl]:Pr},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=1234567,Da=Math.PI/180,zs=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function Xu(n,t){return(n%t+t)%t}function hg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ug(n,t,e){return n!==t?(e-n)/(t-n):0}function Na(n,t,e){return(1-e)*n+e*t}function dg(n,t,e,i){return Na(n,t,1-Math.exp(-e*i))}function fg(n,t=1){return t-Math.abs(Xu(n,t*2)-t)}function pg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function mg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function gg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function xg(n,t){return n+Math.random()*(t-n)}function _g(n){return n*(.5-Math.random())}function yg(n){n!==void 0&&(Ef=n);let t=Ef+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vg(n){return n*Da}function Mg(n){return n*zs}function Sg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function bg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),d=r((t-i)/2),h=a((t-i)/2),f=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*u,o*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yu(n,t){if(t.constructor===Float32Array)return n;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Zu(n,t){if(t.constructor===Float32Array)return n;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Kc={DEG2RAD:Da,RAD2DEG:zs,generateUUID:ls,clamp:me,euclideanModulo:Xu,mapLinear:hg,inverseLerp:ug,lerp:Na,damp:dg,pingpong:fg,smoothstep:pg,smootherstep:mg,randInt:gg,randFloat:xg,randFloatSpread:_g,seededRandom:yg,degToRad:vg,radToDeg:Mg,isPowerOfTwo:Sg,ceilPowerOfTwo:bg,floorPowerOfTwo:qu,setQuaternionFromProperEuler:wg,normalize:Zu,denormalize:Yu},ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],m=r[a+2],S=r[a+3];if(d!==S||l!==h||c!==f||u!==m){let g=l*h+c*f+u*m+d*S;g<0&&(h=-h,f=-f,m=-m,S=-S,g=-g);let x=1-o;if(g<.9995){let y=Math.acos(g),E=Math.sin(y);x=Math.sin(x*y)/E,o=Math.sin(o*y)/E,l=l*x+h*o,c=c*x+f*o,u=u*x+m*o,d=d*x+S*o}else{l=l*x+h*o,c=c*x+f*o,u=u*x+m*o,d=d*x+S*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*d+l*f-c*h,t[e+1]=l*m+u*h+c*d-o*f,t[e+2]=c*m+u*f+o*h-l*d,t[e+3]=u*m-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new z,Tf=new cn,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],m=i[8],S=s[0],g=s[3],x=s[6],y=s[1],E=s[4],M=s[7],T=s[2],_=s[5],p=s[8];return r[0]=a*S+o*y+l*T,r[3]=a*g+o*E+l*_,r[6]=a*x+o*M+l*p,r[1]=c*S+u*y+d*T,r[4]=c*g+u*E+d*_,r[7]=c*x+u*M+d*p,r[2]=h*S+f*y+m*T,r[5]=h*g+f*E+m*_,r[8]=h*x+f*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=e*d+i*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return t[0]=d*S,t[1]=(s*c-u*i)*S,t[2]=(o*i-s*a)*S,t[3]=h*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=f*S,t[7]=(i*l-c*e)*S,t[8]=(a*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return La("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return La("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return La("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new ne,Af=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let n={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ba]:{primaries:t,whitePoint:i,transfer:za,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Af,fromXYZ:Rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),n}var Se=Eg();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var dr,Fl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{dr===void 0&&(dr=ka("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=dr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tg=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zh(s[a].image)):r.push(zh(s[a]))}else r=zh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Ag=0,kh=new z,Hn=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=bi,s=bi,r=Sn,a=rs,o=xi,l=qn,c=n.DEFAULT_ANISOTROPY,u=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=ls(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Du;Hn.DEFAULT_ANISOTROPY=1;var Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],S=l[2],g=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(f+1)/2,T=(x+1)/2,_=(u+h)/4,p=(d+S)/4,v=(m+g)/4;return E>M&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=_/i,r=p/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=_/s,r=v/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=v/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-S)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ga=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bl=class extends Hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,d,h,f,m,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,f,m,S,g)}set(t,e,i,s,r,a,o,l,c,u,d,h,f,m,S,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=h,x[3]=f,x[7]=m,x[11]=S,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),a=1/fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,m=o*u,S=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=h-S*c,e[9]=-o*l,e[2]=S-h*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,m=c*u,S=c*d;e[0]=h+S*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=S+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,m=c*u,S=c*d;e[0]=h-S*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=S-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,m=o*u,S=o*d;e[0]=l*u,e[4]=m*c-f,e[8]=h*c+S,e[1]=l*d,e[5]=S*c+h,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,m=o*l,S=o*c;e[0]=l*u,e[4]=S-h*d,e[8]=m*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+m,e[10]=h-S*d}else if(t.order==="XZY"){let h=a*l,f=a*c,m=o*l,S=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+S,e[5]=a*u,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*u,e[10]=S*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rg,t,Cg)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),fs.crossVectors(i,$n),fs.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),fs.crossVectors(i,$n)),fs.normalize(),Ko.crossVectors($n,fs),s[0]=fs.x,s[4]=Ko.x,s[8]=$n.x,s[1]=fs.y,s[5]=Ko.y,s[9]=$n.y,s[2]=fs.z,s[6]=Ko.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],m=i[2],S=i[6],g=i[10],x=i[14],y=i[3],E=i[7],M=i[11],T=i[15],_=s[0],p=s[4],v=s[8],P=s[12],A=s[1],D=s[5],N=s[9],I=s[13],C=s[2],B=s[6],H=s[10],G=s[14],$=s[3],V=s[7],Z=s[11],Y=s[15];return r[0]=a*_+o*A+l*C+c*$,r[4]=a*p+o*D+l*B+c*V,r[8]=a*v+o*N+l*H+c*Z,r[12]=a*P+o*I+l*G+c*Y,r[1]=u*_+d*A+h*C+f*$,r[5]=u*p+d*D+h*B+f*V,r[9]=u*v+d*N+h*H+f*Z,r[13]=u*P+d*I+h*G+f*Y,r[2]=m*_+S*A+g*C+x*$,r[6]=m*p+S*D+g*B+x*V,r[10]=m*v+S*N+g*H+x*Z,r[14]=m*P+S*I+g*G+x*Y,r[3]=y*_+E*A+M*C+T*$,r[7]=y*p+E*D+M*B+T*V,r[11]=y*v+E*N+M*H+T*Z,r[15]=y*P+E*I+M*G+T*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],m=t[3],S=t[7],g=t[11],x=t[15],y=l*f-c*h,E=o*f-c*d,M=o*h-l*d,T=a*f-c*u,_=a*h-l*u,p=a*d-o*u;return e*(S*y-g*E+x*M)-i*(m*y-g*T+x*_)+s*(m*E-S*T+x*p)-r*(m*M-S*_+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],m=t[12],S=t[13],g=t[14],x=t[15],y=e*o-i*a,E=e*l-s*a,M=e*c-r*a,T=i*l-s*o,_=i*c-r*o,p=s*c-r*l,v=u*S-d*m,P=u*g-h*m,A=u*x-f*m,D=d*g-h*S,N=d*x-f*S,I=h*x-f*g,C=y*I-E*N+M*D+T*A-_*P+p*v;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return t[0]=(o*I-l*N+c*D)*B,t[1]=(s*N-i*I-r*D)*B,t[2]=(S*p-g*_+x*T)*B,t[3]=(h*_-d*p-f*T)*B,t[4]=(l*A-a*I-c*P)*B,t[5]=(e*I-s*A+r*P)*B,t[6]=(g*M-m*p-x*E)*B,t[7]=(u*p-h*M+f*E)*B,t[8]=(a*N-o*A+c*v)*B,t[9]=(i*A-e*N-r*v)*B,t[10]=(m*_-S*M+x*y)*B,t[11]=(d*M-u*_-f*y)*B,t[12]=(o*P-a*D-l*v)*B,t[13]=(e*D-i*P+s*v)*B,t[14]=(S*E-m*T-g*y)*B,t[15]=(u*T-d*E+h*y)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,S=a*u,g=a*d,x=o*d,y=l*c,E=l*u,M=l*d,T=i.x,_=i.y,p=i.z;return s[0]=(1-(S+x))*T,s[1]=(f+M)*T,s[2]=(m-E)*T,s[3]=0,s[4]=(f-M)*_,s[5]=(1-(h+x))*_,s[6]=(g+y)*_,s[7]=0,s[8]=(m+E)*p,s[9]=(g-y)*p,s[10]=(1-(h+S))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,u=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,e.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=si,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),m,S;if(l)m=r/(a-r),S=a*r/(a-r);else if(o===si)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Dr)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=si,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),f=-(i+s)/(i-s),m,S;if(l)m=1/(a-r),S=a/(a-r);else if(o===si)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===Dr)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fr=new z,hi=new ge,Rg=new z(0,0,0),Cg=new z(1,1,1),fs=new z,Ko=new z,$n=new z,Cf=new ge,If=new cn,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return If.setFromEuler(this),this.setFromQuaternion(If,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ig=0,Pf=new z,pr=new cn,Xi=new ge,Qo=new z,Ma=new z,Pg=new z,Lg=new cn,Lf=new z(1,0,0),Df=new z(0,1,0),Nf=new z(0,0,1),Uf={type:"added"},Dg={type:"removed"},mr={type:"childadded",child:null},Hh={type:"childremoved",child:null},ke=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Kn,i=new cn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ne}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Lf,t)}rotateY(t){return this.rotateOnAxis(Df,t)}rotateZ(t){return this.rotateOnAxis(Nf,t)}translateOnAxis(t,e){return Pf.copy(t).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lf,t)}translateY(t){return this.translateOnAxis(Df,t)}translateZ(t){return this.translateOnAxis(Nf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qo.copy(t):Qo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ma,Qo,this.up):Xi.lookAt(Qo,Ma,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Xi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uf),mr.child=t,this.dispatchEvent(mr),mr.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dg),Hh.child=t,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uf),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t,Pg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,Lg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new z(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ie=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,i),x=this._getHandJoint(c,S);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Gh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Xu(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Gh(a,r,t+1/3),this.g=Gh(a,r,t),this.b=Gh(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=zn){function i(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zn){let i=Gp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zn){return Se.workingToColorSpace(In.copy(this),t),Math.round(me(In.r*255,0,255))*65536+Math.round(me(In.g*255,0,255))*256+Math.round(me(In.b*255,0,255))}getHexString(t=zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(In.copy(this),e);let i=In.r,s=In.g,r=In.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=zn){Se.workingToColorSpace(In.copy(this),t);let e=In.r,i=In.g,s=In.b;return t!==zn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(jo);let i=Na(ps.h,jo.h,e),s=Na(ps.s,jo.s,e),r=Na(ps.l,jo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ut;Ut.NAMES=Gp;var Wa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ji=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new z,qi=new z,Vh=new z,Yi=new z,gr=new z,xr=new z,Ff=new z,Wh=new z,Xh=new z,qh=new z,Yh=new Ve,Zh=new Ve,$h=new Ve,Ji=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ui.subVectors(s,e),qi.subVectors(i,e),Vh.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(qi),l=ui.dot(Vh),c=qi.dot(qi),u=qi.dot(Vh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Yh.setScalar(0),Zh.setScalar(0),$h.setScalar(0),Yh.fromBufferAttribute(t,e),Zh.fromBufferAttribute(t,i),$h.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yh,r.x),a.addScaledVector(Zh,r.y),a.addScaledVector($h,r.z),a}static isFrontFacing(t,e,i,s){return ui.subVectors(i,e),qi.subVectors(t,e),ui.cross(qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),ui.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,i),xr.subVectors(r,i),Wh.subVectors(t,i);let l=gr.dot(Wh),c=xr.dot(Wh);if(l<=0&&c<=0)return e.copy(i);Xh.subVectors(t,s);let u=gr.dot(Xh),d=xr.dot(Xh);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(gr,a);qh.subVectors(t,r);let f=gr.dot(qh),m=xr.dot(qh);if(m>=0&&f<=m)return e.copy(r);let S=f*c-l*m;if(S<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(xr,o);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Ff.subVectors(r,s),o=(d-u)/(d-u+(f-m)),e.copy(s).addScaledVector(Ff,o);let x=1/(g+S+h);return a=S*x,o=h*x,e.copy(i).addScaledVector(gr,a).addScaledVector(xr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tl.copy(i.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sa),el.subVectors(this.max,Sa),_r.subVectors(t.a,Sa),yr.subVectors(t.b,Sa),vr.subVectors(t.c,Sa),ms.subVectors(yr,_r),gs.subVectors(vr,yr),Us.subVectors(_r,vr);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Us.z,Us.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Us.z,0,-Us.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Us.y,Us.x,0];return!Jh(e,_r,yr,vr,el)||(e=[1,0,0,0,1,0,0,0,1],!Jh(e,_r,yr,vr,el))?!1:(nl.crossVectors(ms,gs),e=[nl.x,nl.y,nl.z],Jh(e,_r,yr,vr,el))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new z,new z,new z,new z,new z,new z,new z,new z],di=new z,tl=new Ti,_r=new z,yr=new z,vr=new z,ms=new z,gs=new z,Us=new z,Sa=new z,el=new z,nl=new z,Fs=new z;function Jh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fs.fromArray(n,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var rn=new z,il=new ct,Ug=0,Pn=class extends Ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ug++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vu,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)il.fromBufferAttribute(this,e),il.applyMatrix3(t),this.setXY(e,il.x,il.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zu(t,this.array)}};var Xa=class extends Pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qa=class extends Pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ce=class extends Pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fg=new Ti,ba=new z,Kh=new z,ts=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(Kh)),this.expandByPoint(ba.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Og=0,ii=new ge,Qh=new ke,Mr=new z,Jn=new Ti,wa=new Ti,_n=new z,an=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lg(t)?qa:Xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return Qh.lookAt(t),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(Jn.min,wa.min),Jn.expandByPoint(_n),_n.addVectors(Jn.max,wa.max),Jn.expandByPoint(_n)):(Jn.expandByPoint(wa.min),Jn.expandByPoint(wa.max))}Jn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)_n.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(t,c),_n.add(Mr)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new z,l[P]=new z;let u=new z,d=new z,h=new z,f=new ct,m=new ct,S=new ct,g=new z,x=new z;function y(P,A,D){c[P]=c[A]=c[D]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,A),h.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),S.fromBufferAttribute(r,D),d.sub(u),h.sub(u),m.sub(f),S.sub(f);let N=1/(m.x*S.y-S.x*m.y);isFinite(N)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(h,-m.y).multiplyScalar(N),x.copy(h).multiplyScalar(m.x).addScaledVector(d,-S.x).multiplyScalar(N),o[P].add(g),o[A].add(g),o[D].add(g),l[P].add(x),l[A].add(x),l[D].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,A=E.length;P<A;++P){let D=E[P],N=D.start,I=D.count;for(let C=N,B=N+I;C<B;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let M=new z,T=new z,_=new z,p=new z;function v(P){_.fromBufferAttribute(s,P),p.copy(_);let A=o[P];M.copy(A),M.sub(_.multiplyScalar(_.dot(A))).normalize(),T.crossVectors(p,A);let N=T.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,N)}for(let P=0,A=i.count;P<A;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,d=new z;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),S=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*u;for(let x=0;x<u;x++)h[m++]=c[f++]}return new Pn(h,u,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vu,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Of(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Of(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Of(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Bn=new z,Or=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Jc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zu(t,this.data.array)}},jh=new z,Bg=new z,zg=new ne,fi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=jh.subVectors(i,e).cross(Bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zg.getNormalMatrix(t),s=this.coplanarPoint(jh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kg=0,pi=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=$r,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Eu,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Br=class extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sr,Ea=new z,br=new z,wr=new z,Er=new ct,Ta=new ct,Vp=new ge,sl=new z,Aa=new z,rl=new z,Bf=new ct,tu=new ct,zf=new ct,Za=class extends ke{constructor(t=new Br){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new an;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ya(e,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new Or(i,3,0,!1)),Sr.setAttribute("uv",new Or(i,2,3,!1))}this.geometry=Sr,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),Vp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-wr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;al(sl.set(-.5,-.5,0),wr,a,br,s,r),al(Aa.set(.5,-.5,0),wr,a,br,s,r),al(rl.set(.5,.5,0),wr,a,br,s,r),Bf.set(0,0),tu.set(1,0),zf.set(1,1);let o=t.ray.intersectTriangle(sl,Aa,rl,!1,Ea);if(o===null&&(al(Aa.set(-.5,.5,0),wr,a,br,s,r),tu.set(0,1),o=t.ray.intersectTriangle(sl,rl,Aa,!1,Ea),o===null))return;let l=t.ray.origin.distanceTo(Ea);l<t.near||l>t.far||e.push({distance:l,point:Ea.clone(),uv:Ji.getInterpolation(Ea,sl,Aa,rl,Bf,tu,zf,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function al(n,t,e,i,s,r){Er.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ta.x=r*Er.x-s*Er.y,Ta.y=s*Er.x+r*Er.y):Ta.copy(Er),n.copy(t),n.x+=Ta.x,n.y+=Ta.y,n.applyMatrix4(Vp)}var $i=new z,eu=new z,ol=new z,ll=new z,$a=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){eu.copy(t).add(e).multiplyScalar(.5),ol.copy(e).sub(t).normalize(),ll.copy(this.origin).sub(eu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ol),o=ll.dot(this.direction),l=-ll.dot(ol),c=ll.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let S=1/u;d*=S,h*=S,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(eu).addScaledVector(ol,h),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,m=e.x-a.x,S=e.y-a.y,g=e.z-a.z,x=i.x-a.x,y=i.y-a.y,E=i.z-a.z,M=Math.abs(l),T=Math.abs(c),_=Math.abs(u),p,v,P,A,D,N,I,C,B,H,G,$;if(M>=T&&M>=_?(P=l,N=d,B=m,$=x,l>=0?(p=c,v=u,A=h,D=f,I=S,C=g,H=y,G=E):(p=u,v=c,A=f,D=h,I=g,C=S,H=E,G=y)):T>=_?(P=c,N=h,B=S,$=y,c>=0?(p=u,v=l,A=f,D=d,I=g,C=m,H=E,G=x):(p=l,v=u,A=d,D=f,I=m,C=g,H=x,G=E)):(P=u,N=f,B=g,$=E,u>=0?(p=l,v=c,A=d,D=h,I=m,C=S,H=x,G=y):(p=c,v=l,A=h,D=d,I=S,C=m,H=y,G=x)),P===0)return null;let V=p/P,Z=v/P,Y=1/P,ft=A-V*N,Lt=D-Z*N,Q=I-V*B,_t=C-Z*B,At=H-V*$,Ft=G-Z*$,Tt=At*_t-Ft*Q,Wt=ft*Ft-Lt*At,Ne=Q*Lt-_t*ft;if(s){if(Tt<0||Wt<0||Ne<0)return null}else if((Tt<0||Wt<0||Ne<0)&&(Tt>0||Wt>0||Ne>0))return null;let Yt=Tt+Wt+Ne;if(Yt===0)return null;let fe=Y*(Tt*N+Wt*B+Ne*$);return(Yt>0?fe<0:fe>0)?null:this.at(fe/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kf=new ge,Os=new $a,cl=new ts,Hf=new z,hl=new z,ul=new z,dl=new z,nu=new z,fl=new z,Gf=new z,pl=new z,Dt=class extends ke{constructor(t=new an,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){fl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(nu.fromBufferAttribute(d,t),a?fl.addScaledVector(nu,u):fl.addScaledVector(nu.sub(e),u))}e.add(fl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(cl.containsPoint(Os.origin)===!1&&(Os.intersectSphere(cl,Hf)===null||Os.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(kf.copy(r).invert(),Os.copy(t.ray).applyMatrix4(kf),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=h.length;m<S;m++){let g=h[m],x=a[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,T=E;M<T;M+=3){let _=o.getX(M),p=o.getX(M+1),v=o.getX(M+2);s=ml(this,x,t,i,c,u,d,_,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let g=m,x=S;g<x;g+=3){let y=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);s=ml(this,a,t,i,c,u,d,y,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=h.length;m<S;m++){let g=h[m],x=a[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,T=E;M<T;M+=3){let _=M,p=M+1,v=M+2;s=ml(this,x,t,i,c,u,d,_,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let g=m,x=S;g<x;g+=3){let y=g,E=g+1,M=g+2;s=ml(this,a,t,i,c,u,d,y,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Hg(n,t,e,i,s,r,a,o){let l;if(t.side===wn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ws,o),l===null)return null;pl.copy(o),pl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(pl);return c<e.near||c>e.far?null:{distance:c,point:pl.clone(),object:n}}function ml(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,hl),n.getVertexPosition(l,ul),n.getVertexPosition(c,dl);let u=Hg(n,t,e,i,hl,ul,dl,Gf);if(u){let d=new z;Ji.getBarycoord(Gf,hl,ul,dl,d),s&&(u.uv=Ji.getInterpolatedAttribute(s,o,l,c,d,new ct)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,o,l,c,d,new ct)),a&&(u.normal=Ji.getInterpolatedAttribute(a,o,l,c,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};Ji.getNormal(hl,ul,dl,h.normal),u.face=h,u.barycoord=d}return u}var Ja=class extends Hn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=je,u=je,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends Pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new ge,Vf=new ge,gl=[],Wf=new Ti,Gg=new ge,Ra=new Dt,Ca=new ts,Dn=class extends Dt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Gg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),Wf.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),Ca.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),t.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Vf.multiplyMatrices(i,Tr),Ra.matrixWorld=Vf,Ra.raycast(t,gl);for(let a=0,o=gl.length;a<o;a++){let l=gl[a];l.instanceId=r,l.object=this,e.push(l)}gl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ja(new Float32Array(s*this.count),s,this.count,gc,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new ts,Vg=new ct(.5,.5),xl=new z,_s=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],S=r[9],g=r[10],x=r[11],y=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,f-u,x-m,T-y).normalize(),s[1].setComponents(c+a,f+u,x+m,T+y).normalize(),s[2].setComponents(c+o,f+d,x+S,T+E).normalize(),s[3].setComponents(c-o,f-d,x-S,T-E).normalize(),i)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,f-h,x-g,T-M).normalize();else if(s[4].setComponents(c-l,f-h,x-g,T-M).normalize(),e===si)s[5].setComponents(c+l,f+h,x+g,T+M).normalize();else if(e===Dr)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=Vg.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xl.x=s.normal.x>0?t.max.x:t.min.x,xl.y=s.normal.y>0?t.max.y:t.min.y,xl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xf=new ge,zl=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new _s),i[s].setFromProjectionMatrix(Xf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _s),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var kr=class extends pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},kl=new z,Hl=new z,qf=new ge,Ia=new $a,_l=new ts,iu=new z,Yf=new z,Ka=class extends ke{constructor(t=new an,e=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)kl.fromBufferAttribute(e,s-1),Hl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=kl.distanceTo(Hl);t.setAttribute("lineDistance",new Ce(i,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,t.ray.intersectsSphere(_l)===!1)return;qf.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(qf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let S=f,g=m-1;S<g;S+=c){let x=u.getX(S),y=u.getX(S+1),E=yl(this,t,Ia,l,x,y,S);E&&e.push(E)}if(this.isLineLoop){let S=u.getX(m-1),g=u.getX(f),x=yl(this,t,Ia,l,S,g,m-1);x&&e.push(x)}}else{let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let S=f,g=m-1;S<g;S+=c){let x=yl(this,t,Ia,l,S,S+1,S);x&&e.push(x)}if(this.isLineLoop){let S=yl(this,t,Ia,l,m-1,f,m-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(kl.fromBufferAttribute(o,s),Hl.fromBufferAttribute(o,r),e.distanceSqToSegment(kl,Hl,iu,Yf)>i)return;iu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(iu);if(!(c<t.near||c>t.far))return{distance:c,point:Yf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Qa=class extends Hn{constructor(t=[],e=Xs,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ks=class extends Hn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends Hn{constructor(t,e,i=gi,s,r,a,o=je,l=je,c,u=Qi,d=1){if(u!==Qi&&u!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ja=class extends es{constructor(t,e=gi,i=Xs,s,r,a=je,o=je,l,c=Qi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},to=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class n extends an{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(d,2));function m(S,g,x,y,E,M,T,_,p,v,P){let A=M/p,D=T/v,N=M/2,I=T/2,C=_/2,B=p+1,H=v+1,G=0,$=0,V=new z;for(let Z=0;Z<H;Z++){let Y=Z*D-I;for(let ft=0;ft<B;ft++){let Lt=ft*A-N;V[S]=Lt*y,V[g]=Y*E,V[x]=C,c.push(V.x,V.y,V.z),V[S]=0,V[g]=0,V[x]=_>0?1:-1,u.push(V.x,V.y,V.z),d.push(ft/p),d.push(1-Z/v),G+=1}}for(let Z=0;Z<v;Z++)for(let Y=0;Y<p;Y++){let ft=h+Y+B*Z,Lt=h+Y+B*(Z+1),Q=h+(Y+1)+B*(Z+1),_t=h+(Y+1)+B*Z;l.push(ft,Lt,_t),l.push(Lt,Q,_t),$+=6}o.addGroup(f,$,P),f+=$,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ns=class n extends an{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,u=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class n extends an{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,S=[],g=i/2,x=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(f,2));function y(){let M=new z,T=new z,_=0,p=(e-t)/i;for(let v=0;v<=r;v++){let P=[],A=v/r,D=A*(e-t)+t;for(let N=0;N<=s;N++){let I=N/s,C=I*l+o,B=Math.sin(C),H=Math.cos(C);T.x=D*B,T.y=-A*i+g,T.z=D*H,d.push(T.x,T.y,T.z),M.set(B,p,H).normalize(),h.push(M.x,M.y,M.z),f.push(I,1-A),P.push(m++)}S.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let A=S[P][v],D=S[P+1][v],N=S[P+1][v+1],I=S[P][v+1];(t>0||P!==0)&&(u.push(A,D,I),_+=3),(e>0||P!==r-1)&&(u.push(D,N,I),_+=3)}c.addGroup(x,_,0),x+=_}function E(M){let T=m,_=new ct,p=new z,v=0,P=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*A,0),h.push(0,A,0),f.push(.5,.5),m++;let D=m;for(let N=0;N<=s;N++){let C=N/s*l+o,B=Math.cos(C),H=Math.sin(C);p.x=P*H,p.y=g*A,p.z=P*B,d.push(p.x,p.y,p.z),h.push(0,A,0),_.x=B*.5+.5,_.y=H*.5*A+.5,f.push(_.x,_.y),m++}for(let N=0;N<s;N++){let I=T+N,C=D+N;M===!0?u.push(C,C+1,I):u.push(C+1,C,I),v+=3}c.addGroup(x,v,M===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bn=class n extends yn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eo=class n extends an{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new z,M=new z,T=new z;for(let _=0;_<e.length;_+=3)f(e[_+0],E),f(e[_+1],M),f(e[_+2],T),l(E,M,T,y)}function l(y,E,M,T){let _=T+1,p=[];for(let v=0;v<=_;v++){p[v]=[];let P=y.clone().lerp(M,v/_),A=E.clone().lerp(M,v/_),D=_-v;for(let N=0;N<=D;N++)N===0&&v===_?p[v][N]=P:p[v][N]=P.clone().lerp(A,N/D)}for(let v=0;v<_;v++)for(let P=0;P<2*(_-v)-1;P++){let A=Math.floor(P/2);P%2===0?(h(p[v][A+1]),h(p[v+1][A]),h(p[v][A])):(h(p[v][A+1]),h(p[v+1][A+1]),h(p[v+1][A]))}}function c(y){let E=new z;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function u(){let y=new z;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let M=g(y)/2/Math.PI+.5,T=x(y)/Math.PI+.5;a.push(M,1-T)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){let E=a[y+0],M=a[y+2],T=a[y+4],_=Math.max(E,M,T),p=Math.min(E,M,T);_>.9&&p<.1&&(E<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function f(y,E){let M=y*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function m(){let y=new z,E=new z,M=new z,T=new z,_=new ct,p=new ct,v=new ct;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),_.set(a[A+0],a[A+1]),p.set(a[A+2],a[A+3]),v.set(a[A+4],a[A+5]),T.copy(y).add(E).add(M).divideScalar(3);let D=g(T);S(_,A+0,y,D),S(p,A+2,E,D),S(v,A+4,M,D)}}function S(y,E,M,T){T<0&&y.x===1&&(a[E]=y.x-1),M.x===0&&M.z===0&&(a[E]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},no=class n extends eo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],a=[],o=new z,l=new ge;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends Qn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends Hr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Zf=new z,$f=new z,su=new $u,ru=new $u,au=new $u,Vl=class extends Qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($f.subVectors(s[0],s[1]).add(s[0]),c=$f);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);S<1e-4&&(S=1),m<1e-4&&(m=S),g<1e-4&&(g=S),su.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,S,g),ru.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,S,g),au.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,S,g)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),ru.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),au.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(su.calc(l),ru.calc(l),au.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Wg(n,t){let e=1-n;return e*e*t}function Xg(n,t){return 2*(1-n)*n*t}function qg(n,t){return n*n*t}function Ua(n,t,e,i){return Wg(n,t)+Xg(n,e)+qg(n,i)}function Yg(n,t){let e=1-n;return e*e*e*t}function Zg(n,t){let e=1-n;return 3*e*e*n*t}function $g(n,t){return 3*(1-n)*n*n*t}function Jg(n,t){return n*n*n*t}function Fa(n,t,e,i,s){return Yg(n,t)+Zg(n,e)+$g(n,i)+Jg(n,s)}var io=class extends Qn{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fa(t,s.x,r.x,a.x,o.x),Fa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wl=class extends Qn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fa(t,s.x,r.x,a.x,o.x),Fa(t,s.y,r.y,a.y,o.y),Fa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends Qn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends Qn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Qn{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ua(t,s.x,r.x,a.x),Ua(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Qn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ua(t,s.x,r.x,a.x),Ua(t,s.y,r.y,a.y),Ua(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Jf(o,l.x,c.x,u.x,d.x),Jf(o,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},du=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:Vl,CubicBezierCurve:io,CubicBezierCurve3:Wl,EllipseCurve:Hr,LineCurve:so,LineCurve3:Xl,QuadraticBezierCurve:ro,QuadraticBezierCurve3:ql,SplineCurve:ao}),Yl=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new du[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new du[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oo=class extends Yl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new so(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ro(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new io(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ao(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Hr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},is=class extends oo{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new oo().fromJSON(s))}return this}};function Kg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Wp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=nx(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,d=l;for(let h=e;h<s;h+=e){let f=n[h],m=n[h+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return lo(r,a,e,o,l,c,0),a}function Wp(n,t,e,i,s){let r;if(s===fx(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Kf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Kf(a/i|0,n[a],n[a+1],r);return r&&Gr(r,r.next)&&(ho(r),r=r.next),r}function Hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Gr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function lo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&ox(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?jg(n,i,s,r):Qg(n)){t.push(l.i,n.i,c.i),ho(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=tx(Hs(n),t),lo(n,t,e,i,s,r,2)):a===2&&ex(n,t,e,i,s,r):lo(Hs(n),t,e,i,s,r,1);break}}}function Qg(n){let t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&Pa(s,o,r,l,a,c,m.x,m.y)&&Ze(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),m=Math.min(u,d,h),S=Math.max(o,l,c),g=Math.max(u,d,h),x=fu(f,m,t,e,i),y=fu(S,g,t,e,i),E=n.prevZ,M=n.nextZ;for(;E&&E.z>=x&&M&&M.z<=y;){if(E.x>=f&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Pa(o,u,l,d,c,h,E.x,E.y)&&Ze(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=f&&M.x<=S&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Pa(o,u,l,d,c,h,M.x,M.y)&&Ze(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=x;){if(E.x>=f&&E.x<=S&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Pa(o,u,l,d,c,h,E.x,E.y)&&Ze(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=S&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Pa(o,u,l,d,c,h,M.x,M.y)&&Ze(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function tx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Gr(i,s)&&qp(i,e,e.next,s)&&co(i,s)&&co(s,i)&&(t.push(i.i,e.i,s.i),ho(e),ho(e.next),e=n=s),e=e.next}while(e!==n);return Hs(e)}function ex(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hx(a,o)){let l=Yp(a,o);a=Hs(a,a.next),l=Hs(l,l.next),lo(a,t,e,i,s,r,0),lo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function nx(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Wp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(cx(c))}s.sort(ix);for(let r=0;r<s.length;r++)e=sx(s[r],e);return e}function ix(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function sx(n,t){let e=rx(n,t);if(!e)return t;let i=Yp(e,n);return Hs(i,i.next),Hs(e,e.next)}function rx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Gr(n,e))return e;do{if(Gr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Xp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);co(e,n)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&ax(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function ax(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function ox(n,t,e,i){let s=n;do s.z===0&&(s.z=fu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function fu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function cx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Xp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Pa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Xp(n,t,e,i,s,r,a,o)}function hx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ux(n,t)&&(co(n,t)&&co(t,n)&&dx(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||Gr(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Gr(n,t){return n.x===t.x&&n.y===t.y}function qp(n,t,e,i){let s=Ml(Ze(n,t,e)),r=Ml(Ze(n,t,i)),a=Ml(Ze(e,i,n)),o=Ml(Ze(e,i,t));return!!(s!==r&&a!==o||s===0&&vl(n,e,t)||r===0&&vl(n,i,t)||a===0&&vl(e,n,i)||o===0&&vl(e,t,i))}function vl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ml(n){return n>0?1:n<0?-1:0}function ux(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function co(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function dx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Yp(n,t){let e=pu(n.i,n.x,n.y),i=pu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Kf(n,t,e,i){let s=pu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function pu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fx(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var mu=class{static triangulate(t,e,i=2){return Kg(t,e,i)}},wi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Qf(t),jf(i,t);let a=t.length;e.forEach(Qf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,jf(i,e[l]);let o=mu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function jf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var uo=class n extends an{constructor(t=new is([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:px,E,M=!1,T,_,p,v;if(x){E=x.getSpacedPoints(u),M=!0,h=!1;let at=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(u,at),_=new z,p=new z,v=new z}h||(g=0,f=0,m=0,S=0);let P=o.extractPoints(c),A=P.shape,D=P.holes;if(!wi.isClockWise(A)){A=A.reverse();for(let at=0,yt=D.length;at<yt;at++){let mt=D[at];wi.isClockWise(mt)&&(D[at]=mt.reverse())}}function I(at){let mt=10000000000000001e-36,Ot=at[0];for(let Rt=1;Rt<=at.length;Rt++){let oe=Rt%at.length,Xt=at[oe],_e=Xt.x-Ot.x,ye=Xt.y-Ot.y,Ae=_e*_e+ye*ye,k=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Ot.x),Math.abs(Ot.y)),nn=mt*k*k;if(Ae<=nn){at.splice(oe,1),Rt--;continue}Ot=Xt}}I(A),D.forEach(I);let C=D.length,B=A;for(let at=0;at<C;at++){let yt=D[at];A=A.concat(yt)}function H(at,yt,mt){return yt||Kt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(yt,mt)}let G=A.length;function $(at,yt,mt){let Ot,Rt,oe,Xt=at.x-yt.x,_e=at.y-yt.y,ye=mt.x-at.x,Ae=mt.y-at.y,k=Xt*Xt+_e*_e,nn=Xt*Ae-_e*ye;if(Math.abs(nn)>Number.EPSILON){let pe=Math.sqrt(k),Fe=Math.sqrt(ye*ye+Ae*Ae),bt=yt.x-_e/pe,Qe=yt.y+Xt/pe,$t=mt.x-Ae/Fe,te=mt.y+ye/Fe,L=(($t-bt)*Ae-(te-Qe)*ye)/(Xt*Ae-_e*ye);Ot=bt+Xt*L-at.x,Rt=Qe+_e*L-at.y;let b=Ot*Ot+Rt*Rt;if(b<=2)return new ct(Ot,Rt);oe=Math.sqrt(b/2)}else{let pe=!1;Xt>Number.EPSILON?ye>Number.EPSILON&&(pe=!0):Xt<-Number.EPSILON?ye<-Number.EPSILON&&(pe=!0):Math.sign(_e)===Math.sign(Ae)&&(pe=!0),pe?(Ot=-_e,Rt=Xt,oe=Math.sqrt(k)):(Ot=Xt,Rt=_e,oe=Math.sqrt(k/2))}return new ct(Ot/oe,Rt/oe)}let V=[];for(let at=0,yt=B.length,mt=yt-1,Ot=at+1;at<yt;at++,mt++,Ot++)mt===yt&&(mt=0),Ot===yt&&(Ot=0),V[at]=$(B[at],B[mt],B[Ot]);let Z=[],Y,ft=V.concat();for(let at=0,yt=C;at<yt;at++){let mt=D[at];Y=[];for(let Ot=0,Rt=mt.length,oe=Rt-1,Xt=Ot+1;Ot<Rt;Ot++,oe++,Xt++)oe===Rt&&(oe=0),Xt===Rt&&(Xt=0),Y[Ot]=$(mt[Ot],mt[oe],mt[Xt]);Z.push(Y),ft=ft.concat(Y)}let Lt;if(g===0)Lt=wi.triangulateShape(B,D);else{let at=[],yt=[];for(let mt=0;mt<g;mt++){let Ot=mt/g,Rt=f*Math.cos(Ot*Math.PI/2),oe=m*Math.sin(Ot*Math.PI/2)+S;for(let Xt=0,_e=B.length;Xt<_e;Xt++){let ye=H(B[Xt],V[Xt],oe);Wt(ye.x,ye.y,-Rt),Ot===0&&at.push(ye)}for(let Xt=0,_e=C;Xt<_e;Xt++){let ye=D[Xt];Y=Z[Xt];let Ae=[];for(let k=0,nn=ye.length;k<nn;k++){let pe=H(ye[k],Y[k],oe);Wt(pe.x,pe.y,-Rt),Ot===0&&Ae.push(pe)}Ot===0&&yt.push(Ae)}}Lt=wi.triangulateShape(at,yt)}let Q=Lt.length,_t=m+S;for(let at=0;at<G;at++){let yt=h?H(A[at],ft[at],_t):A[at];M?(p.copy(T.normals[0]).multiplyScalar(yt.x),_.copy(T.binormals[0]).multiplyScalar(yt.y),v.copy(E[0]).add(p).add(_),Wt(v.x,v.y,v.z)):Wt(yt.x,yt.y,0)}for(let at=1;at<=u;at++)for(let yt=0;yt<G;yt++){let mt=h?H(A[yt],ft[yt],_t):A[yt];M?(p.copy(T.normals[at]).multiplyScalar(mt.x),_.copy(T.binormals[at]).multiplyScalar(mt.y),v.copy(E[at]).add(p).add(_),Wt(v.x,v.y,v.z)):Wt(mt.x,mt.y,d/u*at)}for(let at=g-1;at>=0;at--){let yt=at/g,mt=f*Math.cos(yt*Math.PI/2),Ot=m*Math.sin(yt*Math.PI/2)+S;for(let Rt=0,oe=B.length;Rt<oe;Rt++){let Xt=H(B[Rt],V[Rt],Ot);Wt(Xt.x,Xt.y,d+mt)}for(let Rt=0,oe=D.length;Rt<oe;Rt++){let Xt=D[Rt];Y=Z[Rt];for(let _e=0,ye=Xt.length;_e<ye;_e++){let Ae=H(Xt[_e],Y[_e],Ot);M?Wt(Ae.x,Ae.y+E[u-1].y,E[u-1].x+mt):Wt(Ae.x,Ae.y,d+mt)}}}At(),Ft();function At(){let at=s.length/3;if(h){let yt=0,mt=G*yt;for(let Ot=0;Ot<Q;Ot++){let Rt=Lt[Ot];Ne(Rt[2]+mt,Rt[1]+mt,Rt[0]+mt)}yt=u+g*2,mt=G*yt;for(let Ot=0;Ot<Q;Ot++){let Rt=Lt[Ot];Ne(Rt[0]+mt,Rt[1]+mt,Rt[2]+mt)}}else{for(let yt=0;yt<Q;yt++){let mt=Lt[yt];Ne(mt[2],mt[1],mt[0])}for(let yt=0;yt<Q;yt++){let mt=Lt[yt];Ne(mt[0]+G*u,mt[1]+G*u,mt[2]+G*u)}}i.addGroup(at,s.length/3-at,0)}function Ft(){let at=s.length/3,yt=0;Tt(B,yt),yt+=B.length;for(let mt=0,Ot=D.length;mt<Ot;mt++){let Rt=D[mt];Tt(Rt,yt),yt+=Rt.length}i.addGroup(at,s.length/3-at,1)}function Tt(at,yt){let mt=at.length;for(;--mt>=0;){let Ot=mt,Rt=mt-1;Rt<0&&(Rt=at.length-1);for(let oe=0,Xt=u+g*2;oe<Xt;oe++){let _e=G*oe,ye=G*(oe+1),Ae=yt+Ot+_e,k=yt+Rt+_e,nn=yt+Rt+ye,pe=yt+Ot+ye;Yt(Ae,k,nn,pe)}}}function Wt(at,yt,mt){l.push(at),l.push(yt),l.push(mt)}function Ne(at,yt,mt){fe(at),fe(yt),fe(mt);let Ot=s.length/3,Rt=y.generateTopUV(i,s,Ot-3,Ot-2,Ot-1);xe(Rt[0]),xe(Rt[1]),xe(Rt[2])}function Yt(at,yt,mt,Ot){fe(at),fe(yt),fe(Ot),fe(yt),fe(mt),fe(Ot);let Rt=s.length/3,oe=y.generateSideWallUV(i,s,Rt-6,Rt-3,Rt-2,Rt-1);xe(oe[0]),xe(oe[1]),xe(oe[3]),xe(oe[1]),xe(oe[2]),xe(oe[3])}function fe(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function xe(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return mx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new du[s.type]().fromJSON(s)),new n(i,t.options)}},px={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[s*3],f=t[s*3+1],m=t[s*3+2],S=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(h,1-m),new ct(S,1-x)]:[new ct(o,1-l),new ct(u,1-d),new ct(f,1-m),new ct(g,1-x)]}};function mx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vr=class n extends eo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ri=class n extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],m=[],S=[],g=[];for(let x=0;x<u;x++){let y=x*h-a;for(let E=0;E<c;E++){let M=E*d-r;m.push(M,-y,0),S.push(0,0,1),g.push(E/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let E=y+c*x,M=y+c*(x+1),T=y+1+c*(x+1),_=y+1+c*x;f.push(E,M,_),f.push(M,T,_)}this.setIndex(f),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(S,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},fo=class n extends an{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=t,h=(e-t)/s,f=new z,m=new ct;for(let S=0;S<=s;S++){for(let g=0;g<=i;g++){let x=r+g/i*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}d+=h}for(let S=0;S<s;S++){let g=S*(i+1);for(let x=0;x<i;x++){let y=x+g,E=y,M=y+i+1,T=y+i+2,_=y+1;o.push(E,M,_),o.push(M,T,_)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wr=class n extends an{constructor(t=new is([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(a,2));function c(u){let d=s.length/3,h=u.extractPoints(e),f=h.shape,m=h.holes;wi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,x=m.length;g<x;g++){let y=m[g];wi.isClockWise(y)===!0&&(m[g]=y.reverse())}let S=wi.triangulateShape(f,m);for(let g=0,x=m.length;g<x;g++){let y=m[g];f=f.concat(y)}for(let g=0,x=f.length;g<x;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,x=S.length;g<x;g++){let y=S[g],E=y[0]+d,M=y[1]+d,T=y[2]+d;i.push(E,M,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function gx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function Ys(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(tp(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Nn(n){let t={};for(let e=0;e<n.length;e++){let i=Ys(n[e]);for(let s in i)t[s]=i[s]}return t}function tp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function xx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ju(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Zp={clone:Ys,merge:Nn},_x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_x,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=xx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zl=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ss=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hn=class extends pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$l=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hu:r=t,o=2*e-i;break;case uu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hu:a=t,l=2*i-e;break;case uu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),S=m*m,g=S*m,x=-h*g+2*h*S-h*m,y=(1+h)*g+(-1.5-2*h)*S+(-.5+h)*m+1,E=(-1-f)*g+(1.5+f)*S+.5*m,M=f*g-f*S;for(let T=0;T!==o;++T)r[T]=x*a[u+T]+y*a[c+T]+E*a[l+T]+M*a[d+T];return r}},Ql=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},jl=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tc=class extends ys{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-e)/(s-e),S=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*S+a[l+g]*m;return r}let h=o*2,f=t-1;for(let m=0;m!==o;++m){let S=a[c+m],g=a[l+m],x=f*h+m*2,y=d[x],E=d[x+1],M=t*h+m*2,T=u[M],_=u[M+1],p=Mx(i,e,y,T,s);r[m]=$p(p,S,E,_,g)}return r}};function $p(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function vx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Mx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=$p(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=vx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sl(t.settings)&&(i.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oa:e=this.InterpolantFactoryMethodDiscrete;break;case Ul:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break;case lu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return El;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sl(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sl(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&cg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===El,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let m=0;m!==i;++m){let S=e[d+m];if(S!==e[h+m]||S!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ep(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function np(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ul;var vs=class extends ti{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Oa;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="color";var nc=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};nc.prototype.ValueTypeName="number";var ic=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},po=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ti{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Oa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jp=new rc,ac=class{constructor(t){this.manager=t!==void 0?t:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},mo=class extends Gs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ou=new ge,ip=new z,sp=new z,Xr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(ip),sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ou,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ou)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bl=new z,wl=new cn,Si=new z,go=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bl,wl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,wl,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(bl,wl,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,wl,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new z,rp=new ct,ap=new ct,kn=class extends go{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,rp,ap),e.subVectors(ap,rp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Da*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gu=class extends Xr{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=zs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},qr=class extends Gs{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},xu=class extends Xr{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},Ai=class extends Gs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ss=class extends go{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends Xr{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Rr=-90,Cr=1,Yr=class extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new kn(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let a=new kn(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let o=new kn(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let l=new kn(Rr,Cr,t,e);l.layers=this.layers,this.add(l);let c=new kn(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},oc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ku="\\[\\]\\.:\\/",Sx=new RegExp("["+Ku+"]","g"),Qu="[^"+Ku+"]",bx="[^"+Ku.replace("\\.","")+"]",wx=/((?:WC+[\/:])*)/.source.replace("WC",Qu),Ex=/(WCOD+)?/.source.replace("WCOD",bx),Tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),Ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),Rx=new RegExp("^"+wx+Ex+Tx+Ax+"$"),Cx=["material","materials","bones","map"],yu=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sx,"")}static parseTrackName(t){let e=Rx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=yu;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mb=new Float32Array(1);var vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ju(n,t,e,i){let s=Ix(i);switch(e){case Bu:return n*t;case gc:return n*t/s.components*s.byteLength;case xc:return n*t/s.components*s.byteLength;case Es:return n*t*2/s.components*s.byteLength;case _c:return n*t*2/s.components*s.byteLength;case zu:return n*t*3/s.components*s.byteLength;case xi:return n*t*4/s.components*s.byteLength;case yc:return n*t*4/s.components*s.byteLength;case yo:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:case bc:return Math.max(n,16)*Math.max(t,8)/4;case vc:case Sc:return Math.max(n,8)*Math.max(t,8)/2;case wc:case Ec:case Ac:case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tc:case bo:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yc:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wo:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ix(n){switch(n){case qn:case Nu:return{byteLength:1,components:1};case Kr:case Uu:case Yn:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case gi:case fc:case ai:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ux(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],S=d[f];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++h,d[h]=S)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let S=d[f];n.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ox=`#ifdef USE_ALPHAHASH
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
#endif`,Bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gx=`#ifdef USE_AOMAP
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
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wx=`#ifdef USE_BATCHING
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
#endif`,Xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$x=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r_=`#define PI 3.141592653589793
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
} // validated`,a_=`vec3 transformedNormal = objectNormal;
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
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u_="gl_FragColor = linearToOutputTexel( gl_FragColor );",d_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S_=`#ifdef USE_GRADIENTMAP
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
}`,b_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L_=`PhysicalMaterial material;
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
#endif`,D_=`uniform sampler2D dfgLUT;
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
}`,N_=`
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
#endif`,U_=`#if defined( RE_IndirectDiffuse )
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
#endif`,F_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X_=`#if defined( USE_POINTS_UV )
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
#endif`,q_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$_=`#if defined( USE_MORPHCOLORS )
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
#endif`,J_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`#ifdef USE_MORPHTARGETS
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
#endif`,Q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sy=`#ifdef USE_NORMALMAP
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
#endif`,ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,my=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vy=`float getShadowMask() {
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
}`,My=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,by=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fy=`uniform sampler2D t2D;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform float backgroundBlurriness;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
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
}`,Gy=`#if DEPTH_PACKING == 3200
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
}`,Vy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Ky=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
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
}`,jy=`#define MATCAP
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
}`,tv=`#define MATCAP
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
}`,ev=`#define NORMAL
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
}`,nv=`#define NORMAL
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
}`,iv=`#define PHONG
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
}`,sv=`#define PHONG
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
}`,rv=`#define STANDARD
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
}`,av=`#define STANDARD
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
}`,ov=`#define TOON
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
}`,lv=`#define TOON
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
}`,cv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,dv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,pv=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Fx,alphahash_pars_fragment:Ox,alphamap_fragment:Bx,alphamap_pars_fragment:zx,alphatest_fragment:kx,alphatest_pars_fragment:Hx,aomap_fragment:Gx,aomap_pars_fragment:Vx,batching_pars_vertex:Wx,batching_vertex:Xx,begin_vertex:qx,beginnormal_vertex:Yx,bsdfs:Zx,iridescence_fragment:$x,bumpmap_pars_fragment:Jx,clipping_planes_fragment:Kx,clipping_planes_pars_fragment:Qx,clipping_planes_pars_vertex:jx,clipping_planes_vertex:t_,color_fragment:e_,color_pars_fragment:n_,color_pars_vertex:i_,color_vertex:s_,common:r_,defaultnormal_vertex:a_,displacementmap_pars_vertex:o_,displacementmap_vertex:l_,emissivemap_fragment:c_,emissivemap_pars_fragment:h_,colorspace_fragment:u_,colorspace_pars_fragment:d_,envmap_fragment:f_,envmap_common_pars_fragment:p_,envmap_pars_fragment:m_,envmap_pars_vertex:g_,envmap_physical_pars_fragment:A_,envmap_vertex:x_,fog_vertex:__,fog_pars_vertex:y_,fog_fragment:v_,fog_pars_fragment:M_,gradientmap_pars_fragment:S_,lightmap_pars_fragment:b_,lights_lambert_fragment:w_,lights_lambert_pars_fragment:E_,lights_pars_begin:T_,lights_toon_fragment:R_,lights_toon_pars_fragment:C_,lights_phong_fragment:I_,lights_phong_pars_fragment:P_,lights_physical_fragment:L_,lights_physical_pars_fragment:D_,lights_fragment_begin:N_,lights_fragment_maps:U_,lights_fragment_end:F_,lightprobes_pars_fragment:O_,logdepthbuf_fragment:B_,logdepthbuf_pars_fragment:z_,logdepthbuf_pars_vertex:k_,logdepthbuf_vertex:H_,map_fragment:G_,map_pars_fragment:V_,map_particle_fragment:W_,map_particle_pars_fragment:X_,metalnessmap_fragment:q_,metalnessmap_pars_fragment:Y_,morphinstance_vertex:Z_,morphcolor_vertex:$_,morphnormal_vertex:J_,morphtarget_pars_vertex:K_,morphtarget_vertex:Q_,normal_fragment_begin:j_,normal_fragment_maps:ty,normal_pars_fragment:ey,normal_pars_vertex:ny,normal_vertex:iy,normalmap_pars_fragment:sy,clearcoat_normal_fragment_begin:ry,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ly,opaque_fragment:cy,packing:hy,premultiplied_alpha_fragment:uy,project_vertex:dy,dithering_fragment:fy,dithering_pars_fragment:py,roughnessmap_fragment:my,roughnessmap_pars_fragment:gy,shadowmap_pars_fragment:xy,shadowmap_pars_vertex:_y,shadowmap_vertex:yy,shadowmask_pars_fragment:vy,skinbase_vertex:My,skinning_pars_vertex:Sy,skinning_vertex:by,skinnormal_vertex:wy,specularmap_fragment:Ey,specularmap_pars_fragment:Ty,tonemapping_fragment:Ay,tonemapping_pars_fragment:Ry,transmission_fragment:Cy,transmission_pars_fragment:Iy,uv_pars_fragment:Py,uv_pars_vertex:Ly,uv_vertex:Dy,worldpos_vertex:Ny,background_vert:Uy,background_frag:Fy,backgroundCube_vert:Oy,backgroundCube_frag:By,cube_vert:zy,cube_frag:ky,depth_vert:Hy,depth_frag:Gy,distance_vert:Vy,distance_frag:Wy,equirect_vert:Xy,equirect_frag:qy,linedashed_vert:Yy,linedashed_frag:Zy,meshbasic_vert:$y,meshbasic_frag:Jy,meshlambert_vert:Ky,meshlambert_frag:Qy,meshmatcap_vert:jy,meshmatcap_frag:tv,meshnormal_vert:ev,meshnormal_frag:nv,meshphong_vert:iv,meshphong_frag:sv,meshphysical_vert:rv,meshphysical_frag:av,meshtoon_vert:ov,meshtoon_frag:lv,points_vert:cv,points_frag:hv,shadow_vert:uv,shadow_frag:dv,sprite_vert:fv,sprite_frag:pv},It={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Ii={basic:{uniforms:Nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Nn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Nn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ut(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Nn([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Nn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Nn([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Nn([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Nn([It.common,It.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Nn([It.lights,It.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ii.physical={uniforms:Nn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Qc={r:0,b:0,g:0},mv=new ge,y0=new ne;y0.set(-1,0,0,0,1,0,0,0,1);function gv(n,t,e,i,s,r){let a=new Ut(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let M=y.backgroundBlurriness>0;E=t.get(E,M)}return E}function m(y){let E=!1,M=f(y);M===null?g(a,o):M&&M.isColor&&(g(M,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(y,E){let M=f(E);M&&M.isCubeTexture?(c===void 0&&(c=new Dt(new Pe(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Ys(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,_,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(y0),c.material.toneMapped=Se.getTransfer(M.colorSpace)!==Ie,(u!==M||d!==M.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Dt(new ri(2,2),new jn({name:"BackgroundMaterial",uniforms:Ys(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Se.getTransfer(M.colorSpace)!==Ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,E){y.getRGB(Qc,Ju(n)),e.buffers.color.setClear(Qc.r,Qc.g,Qc.b,E,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:m,addToRenderList:S,dispose:x}}function xv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,N,I,C,B){let H=!1,G=d(D,C,I,N);r!==G&&(r=G,c(r.object)),H=f(D,C,I,B),H&&m(D,C,I,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(D,N,I,C),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function d(D,N,I,C){let B=C.wireframe===!0,H=i[N.id];H===void 0&&(H={},i[N.id]=H);let G=D.isInstancedMesh===!0?D.id:0,$=H[G];$===void 0&&($={},H[G]=$);let V=$[I.id];V===void 0&&(V={},$[I.id]=V);let Z=V[B];return Z===void 0&&(Z=h(l()),V[B]=Z),Z}function h(D){let N=[],I=[],C=[];for(let B=0;B<e;B++)N[B]=0,I[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,N,I,C){let B=r.attributes,H=N.attributes,G=0,$=I.getAttributes();for(let V in $)if($[V].location>=0){let Y=B[V],ft=H[V];if(ft===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(ft=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(ft=D.instanceColor)),Y===void 0||Y.attribute!==ft||ft&&Y.data!==ft.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function m(D,N,I,C){let B={},H=N.attributes,G=0,$=I.getAttributes();for(let V in $)if($[V].location>=0){let Y=H[V];Y===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor));let ft={};ft.attribute=Y,Y&&Y.data&&(ft.data=Y.data),B[V]=ft,G++}r.attributes=B,r.attributesNum=G,r.index=C}function S(){let D=r.newAttributes;for(let N=0,I=D.length;N<I;N++)D[N]=0}function g(D){x(D,0)}function x(D,N){let I=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;I[D]=1,C[D]===0&&(n.enableVertexAttribArray(D),C[D]=1),B[D]!==N&&(n.vertexAttribDivisor(D,N),B[D]=N)}function y(){let D=r.newAttributes,N=r.enabledAttributes;for(let I=0,C=N.length;I<C;I++)N[I]!==D[I]&&(n.disableVertexAttribArray(I),N[I]=0)}function E(D,N,I,C,B,H,G){G===!0?n.vertexAttribIPointer(D,N,I,B,H):n.vertexAttribPointer(D,N,I,C,B,H)}function M(D,N,I,C){S();let B=C.attributes,H=I.getAttributes(),G=N.defaultAttributeValues;for(let $ in H){let V=H[$];if(V.location>=0){let Z=B[$];if(Z===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let Y=Z.normalized,ft=Z.itemSize,Lt=t.get(Z);if(Lt===void 0)continue;let Q=Lt.buffer,_t=Lt.type,At=Lt.bytesPerElement,Ft=_t===n.INT||_t===n.UNSIGNED_INT||Z.gpuType===fc;if(Z.isInterleavedBufferAttribute){let Tt=Z.data,Wt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Ne=Z.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Yt=0;Yt<V.locationSize;Yt++)x(V.location+Yt,Tt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Yt=0;Yt<V.locationSize;Yt++)g(V.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Yt=0;Yt<V.locationSize;Yt++)E(V.location+Yt,ft/V.locationSize,_t,Y,Wt*At,(Ne+ft/V.locationSize*Yt)*At,Ft)}else{if(Z.isInstancedBufferAttribute){for(let Tt=0;Tt<V.locationSize;Tt++)x(V.location+Tt,Z.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Tt=0;Tt<V.locationSize;Tt++)g(V.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Tt=0;Tt<V.locationSize;Tt++)E(V.location+Tt,ft/V.locationSize,_t,Y,ft*At,ft/V.locationSize*Tt*At,Ft)}}else if(G!==void 0){let Y=G[$];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(V.location,Y);break;case 3:n.vertexAttrib3fv(V.location,Y);break;case 4:n.vertexAttrib4fv(V.location,Y);break;default:n.vertexAttrib1fv(V.location,Y)}}}}y()}function T(){P();for(let D in i){let N=i[D];for(let I in N){let C=N[I];for(let B in C){let H=C[B];for(let G in H)u(H[G].object),delete H[G];delete C[B]}}delete i[D]}}function _(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let I in N){let C=N[I];for(let B in C){let H=C[B];for(let G in H)u(H[G].object),delete H[G];delete C[B]}}delete i[D.id]}function p(D){for(let N in i){let I=i[N];for(let C in I){let B=I[C];if(B[D.id]===void 0)continue;let H=B[D.id];for(let G in H)u(H[G].object),delete H[G];delete B[D.id]}}}function v(D){for(let N in i){let I=i[N],C=D.isInstancedMesh===!0?D.id:0,B=I[C];if(B!==void 0){for(let H in B){let G=B[H];for(let $ in G)u(G[$].object),delete G[$];delete B[H]}delete I[C],Object.keys(I).length===0&&delete i[N]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:g,disableUnusedAttributes:y}}function _v(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==xi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==qn&&p!==ai&&!v&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Jt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:_}}function vv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new fi,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,x=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,E=y*4,M=x.clippingState||null;l.value=M,M=u(m,h,E,f);for(let T=0;T!==E;++T)M[T]=e[T];x.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,f,m){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=l.value,m!==!0||g===null){let x=f+S*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,M=f;E!==S;++E,M+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var Ro=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Vs});r.uniforms.tEquirect.value=e;let a=new Dt(s,r),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=Sn),new Yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Kp=256,Mv=3,Sv=20,v0=256,M0=16,bv=3,wv=new z,Ev=new Ut,jr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new Dt(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=wv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Ev));let g=new Yr(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kp,qu(t))}_fromTexture(t,e){t.mapping===Xs||t.mapping===Jr?this._setSize(t.image.length===0?Kp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Qp(t,!1,!1),i=Math.log2(t)-Mv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Xs||t.mapping===Jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=t0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tv(),this._integrationMaterial=Av());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/M0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-bv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(v0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Qp(n,t,e){return new Ro(n,{minFilter:rs,generateMipmaps:t,type:Yn,colorSpace:Ba,depthBuffer:e})}function Co(n,t,e){return new jn({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:wn,blending:Vs,depthTest:!1,depthWrite:!1})}function Tv(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${v0}u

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
	`)}function Av(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M0}},`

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
	`)}function Rv(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sv}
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
	`)}function jp(){return Co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function t0(){return Co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===hc||f===uc)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let S=new Ro(m.height);return S.fromEquirectangularTexture(n,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===hc||f===uc,S=f===Xs||f===Jr;if(m||S){let g=e.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new jr(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return m&&y&&y.height>0||S&&y&&l(y)?(i===null&&(i=new jr(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===hc?h.mapping=Xs:f===uc&&(h.mapping=Jr),h}function l(h){let f=0,m=6;for(let S=0;S<m;S++)h[S]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Iv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&La("WebGLRenderer: "+i+" extension not supported."),s}}}function Pv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let S=r.get(m);S&&(t.remove(S),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function u(m){let S=m.attributes;for(let g in S)t.update(S[g],n.ARRAY_BUFFER)}function d(m){let S=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let y=S!==null?S.array.length:g.array.length/3-1,E=g.count>=65535?qa:Xa,M=new E(Math.ceil(y/3)*6,1),T=M.array;if(S!==null){let p=S.array;x=S.version;for(let v=0,P=0;v<y;v+=3){let A=p[v+0],D=p[v+1],N=p[v+2];T[P++]=A,T[P++]=D,T[P++]=D,T[P++]=N,T[P++]=N,T[P++]=A}}else{x=g.version;for(let p=0,v=0;p<y;p+=3){let P=p+0,A=p+1,D=p+2;T[v++]=P,T[v++]=A,T[v++]=A,T[v++]=D,T[v++]=D,T[v++]=P}}M.version=x;let _=r.get(m);_&&t.remove(_),r.set(m,M)}function h(m){let S=r.get(m);if(S){let g=m.index;g!==null&&S.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Lv(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),e.update(h,i,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let S=0;for(let g=0;g<f;g++)S+=h[g];e.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Dv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Nv(n,t,e){let i=new WeakMap,s=new Ve;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let P=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),S===!0&&(E=3);let M=o.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*T*4*d),p=new Ga(_,M,T,d);p.type=ai,p.needsUpdate=!0;let v=E*4;for(let A=0;A<d;A++){let D=g[A],N=x[A],I=y[A],C=M*T*4*A;for(let B=0;B<D.count;B++){let H=B*v;f===!0&&(s.fromBufferAttribute(D,B),_[C+H+0]=s.x,_[C+H+1]=s.y,_[C+H+2]=s.z,_[C+H+3]=0),m===!0&&(s.fromBufferAttribute(N,B),_[C+H+4]=s.x,_[C+H+5]=s.y,_[C+H+6]=s.z,_[C+H+7]=0),S===!0&&(s.fromBufferAttribute(I,B),_[C+H+8]=s.x,_[C+H+9]=s.y,_[C+H+10]=s.z,_[C+H+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new ct(M,T)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Uv(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Fv={[Tu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Cu]:"ACES_FILMIC_TONE_MAPPING",[Pu]:"AGX_TONE_MAPPING",[Lu]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function Ov(n,t,e,i,s,r){let a=new Ln(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new an;u.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new Zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Dt(u,d),f=new Ss(-1,1,1,-1,0,1),m=null,S=null,g=!1,x,y=null,E=[],M=!1;this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let p=0;p<E.length;p++){let v=E[p];v.setSize&&v.setSize(T,_)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let _=a.width,p=a.height;E.length>0&&o===null&&(o=new Ln(_,p,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(_,p,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&E.some(P=>P.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new es(_,p),r===!0&&(c.format=as,c.type=qs)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let P=0;P<E.length;P++){let A=E[P];A.setSize&&A.setSize(_,p),v&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,_){if(g||T.toneMapping===Ri&&E.length===0)return!1;if(y=_,_!==null){let p=_.width,v=_.height;(a.width!==p||a.height!==v)&&this.setSize(p,v)}return M===!1&&T.setRenderTarget(a),x=T.toneMapping,T.toneMapping=Ri,!0},this.hasRenderPass=function(){return M},this.end=function(T,_){T.toneMapping=x,g=!0;let p=a,v=o;for(let P=0;P<E.length;P++){let A=E[P];A.enabled!==!1&&(A.render(T,v,p,_),A.needsSwap!==!1&&(p=v,v=v===o?l:o))}if(m!==T.outputColorSpace||S!==T.toneMapping){m=T.outputColorSpace,S=T.toneMapping,d.defines={},Se.getTransfer(m)===Ie&&(d.defines.SRGB_TRANSFER="");let P=Fv[S];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=p.texture,T.setRenderTarget(y),T.render(h,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var S0=new Hn,b0=new es(1,1),w0=new ja(1),E0=new Ga,T0=new Bl,A0=new Qa,e0=[],n0=[],i0=new Float32Array(16),s0=new Float32Array(9),r0=new Float32Array(4);function ta(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=e0[s];if(r===void 0&&(r=new Float32Array(s),e0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eh(n,t){let e=n0[t];e===void 0&&(e=new Int32Array(t),n0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function Gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;r0.set(i),n.uniformMatrix2fv(this.addr,!1,r0),fn(e,i)}}function Vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;s0.set(i),n.uniformMatrix3fv(this.addr,!1,s0),fn(e,i)}}function Wv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;i0.set(i),n.uniformMatrix4fv(this.addr,!1,i0),fn(e,i)}}function Xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function $v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function nh(n){return n.version===0&&(n.compareFunction=Gu,n.needsUpdate=!0),n}function jv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(b0):r=S0,e.setTexture2D(t||r,s)}function tM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||T0,s)}function eM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(w0):r=A0,e.setTextureCube(t||r,s)}function nM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||E0,s)}function iM(n){switch(n){case 5126:return Bv;case 35664:return zv;case 35665:return kv;case 35666:return Hv;case 35674:return Gv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return $v;case 36294:return Jv;case 36295:return Kv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return nM}}function sM(n,t){n.uniform1fv(this.addr,t)}function rM(n,t){let e=ta(t,this.size,2);n.uniform2fv(this.addr,e)}function aM(n,t){let e=ta(t,this.size,3);n.uniform3fv(this.addr,e)}function oM(n,t){let e=ta(t,this.size,4);n.uniform4fv(this.addr,e)}function lM(n,t){let e=ta(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cM(n,t){let e=ta(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hM(n,t){let e=ta(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function uM(n,t){n.uniform1iv(this.addr,t)}function dM(n,t){n.uniform2iv(this.addr,t)}function fM(n,t){n.uniform3iv(this.addr,t)}function pM(n,t){n.uniform4iv(this.addr,t)}function mM(n,t){n.uniform1uiv(this.addr,t)}function gM(n,t){n.uniform2uiv(this.addr,t)}function xM(n,t){n.uniform3uiv(this.addr,t)}function _M(n,t){n.uniform4uiv(this.addr,t)}function yM(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nh(b0):a=S0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function vM(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||T0,r[a])}function MM(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nh(w0):a=A0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function SM(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||E0,r[a])}function bM(n){switch(n){case 5126:return sM;case 35664:return rM;case 35665:return aM;case 35666:return oM;case 35674:return lM;case 35675:return cM;case 35676:return hM;case 5124:case 35670:return uM;case 35667:case 35671:return dM;case 35668:case 35672:return fM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return xM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return vM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return SM}}var nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iM(e.type)}},id=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bM(e.type)}},sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},td=/(\w+)(\])?(\[|\.)?/g;function a0(n,t){n.seq.push(t),n.map[t.id]=t}function wM(n,t,e){let i=n.name,s=i.length;for(td.lastIndex=0;;){let r=td.exec(i),a=td.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){a0(e,c===void 0?new nd(o,n,t):new id(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new sd(o),a0(e,d)),e=d}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);wM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function o0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var EM=37297,TM=0;function AM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var l0=new ne;function RM(n){Se._getMatrix(l0,Se.workingColorSpace,n);let t=`mat3( ${l0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case za:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function c0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+AM(n.getShaderSource(t),o)}else return r}function CM(n,t){let e=RM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var IM={[Tu]:"Linear",[Au]:"Reinhard",[Ru]:"Cineon",[Cu]:"ACESFilmic",[Pu]:"AgX",[Lu]:"Neutral",[Iu]:"Custom"};function PM(n,t){let e=IM[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new z;function LM(){Se.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function NM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function UM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ao(n){return n!==""}function h0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function u0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var FM=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(n){return n.replace(FM,OM)}function OM(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rd(e)}var BM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d0(n){return n.replace(BM,zM)}function zM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function f0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var kM={[bs]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function HM(n){return kM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var GM={[Jr]:"ENVMAP_MODE_REFRACTION"};function VM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":GM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WM={[cc]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};function XM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":WM[n.combine]||"ENVMAP_BLENDING_NONE"}function qM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=HM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=VM(e),d=XM(e),h=DM(e),f=NM(r),m=s.createProgram(),S,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ao).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ao).join(`
`),g.length>0&&(g+=`
`)):(S=[f0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),g=[f0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?de.tonemapping_pars_fragment:"",e.toneMapping!==Ri?PM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,CM("linearToOutputTexel",e.outputColorSpace),LM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),a=rd(a),a=h0(a,e),a=u0(a,e),o=rd(o),o=h0(o,e),o=u0(o,e),a=d0(a),o=d0(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+S+a,E=x+g+o,M=o0(s,s.VERTEX_SHADER,y),T=o0(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(A){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(T)||"",C=D.trim(),B=N.trim(),H=I.trim(),G=!0,$=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,T);else{let V=c0(s,M,"vertex"),Z=c0(s,T,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+V+`
`+Z)}else C!==""?Jt("WebGLProgram: Program Info Log:",C):(B===""||H==="")&&($=!1);$&&(A.diagnostics={runnable:G,programLog:C,vertexShader:{log:B,prefix:S},fragmentShader:{log:H,prefix:g}})}s.deleteShader(M),s.deleteShader(T),p=new Qr(s,m),v=UM(s,m)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,EM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=TM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var YM=0,ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new od(t),e.set(t,i)),i}},od=class{constructor(t){this.id=YM++,this.code=t,this.usedTimes=0}};function ZM(n){return n===Es||n===bo||n===wo}function $M(n,t,e,i,s,r){let a=new Va,o=new ad,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,v,P,A,D,N){let I=A.fog,C=D.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=t.get(p.envMap||B,H),$=h[p.type],V=i.precision;p.precision!==null&&(V=i.getMaxPrecision(p.precision),V!==p.precision&&Jt("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let Z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=Z!==void 0?Z.length:0,ft=0;C.morphAttributes.position!==void 0&&(ft=1),C.morphAttributes.normal!==void 0&&(ft=2),C.morphAttributes.color!==void 0&&(ft=3);let Lt,Q,_t,At;if($){let Ct=Ii[$];Lt=Ct.vertexShader,Q=Ct.fragmentShader}else{Lt=p.vertexShader,Q=p.fragmentShader;let Ct=o.getVertexShaderStage(p),De=o.getFragmentShaderStage(p);o.update(p,Ct,De),_t=Ct.id,At=De.id}let Ft=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Wt=D.isInstancedMesh===!0,Ne=D.isBatchedMesh===!0,Yt=!!p.map,fe=!!p.matcap,xe=!!G,at=xe&&G.isPMREMTexture===!0,yt=!!p.aoMap,mt=!!p.lightMap,Ot=!!p.bumpMap&&p.wireframe===!1,Rt=!!p.normalMap,oe=!!p.displacementMap,Xt=!!p.emissiveMap,_e=!!p.metalnessMap,ye=!!p.roughnessMap,Ae=p.anisotropy>0,k=p.clearcoat>0,nn=p.diffuseRoughness>0,pe=p.dispersion>0,Fe=p.retroreflectivity>0,bt=p.iridescence>0,Qe=p.sheen>0,$t=p.transmission>0,te=Ae&&!!p.anisotropyMap,L=k&&!!p.clearcoatMap,b=k&&!!p.clearcoatNormalMap,X=k&&!!p.clearcoatRoughnessMap,lt=nn&&!!p.diffuseRoughnessMap,rt=bt&&!!p.iridescenceMap,gt=bt&&!!p.iridescenceThicknessMap,wt=Qe&&!!p.sheenColorMap,nt=Qe&&!!p.sheenRoughnessMap,it=!!p.specularMap,vt=!!p.specularColorMap,F=!!p.specularIntensityMap,st=$t&&!!p.transmissionMap,j=$t&&!!p.thicknessMap,Mt=!!p.gradientMap,pt=!!p.alphaMap,xt=p.alphaTest>0,qt=!!p.alphaHash,ue=!!p.extensions,ht=Ri;p.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ht=n.toneMapping);let Zt=at?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,le={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:Lt,fragmentShader:Q,defines:p.defines,customVertexShaderID:_t,customFragmentShaderID:At,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:Ne,batchingColor:Ne&&D._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&D.instanceColor!==null,instancingMorph:Wt&&D.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Yt,matcap:fe,envMap:xe,envMapMode:xe&&G.mapping,envMapPMREM:at,envMapMaxLod:at?Zt.length-1:null,envMapSize:at?Zt[0].width:null,aoMap:yt,lightMap:mt,bumpMap:Ot,normalMap:Rt,displacementMap:oe,emissiveMap:Xt,normalMapObjectSpace:Rt&&p.normalMapType===Pp,normalMapTangentSpace:Rt&&p.normalMapType===Eo,packedNormalMap:Rt&&p.normalMapType===Eo&&ZM(p.normalMap.format),metalnessMap:_e,roughnessMap:ye,anisotropy:Ae,anisotropyMap:te,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:nn,diffuseRoughnessMap:lt,dispersion:pe,retroreflection:Fe,iridescence:bt,iridescenceMap:rt,iridescenceThicknessMap:gt,sheen:Qe,sheenColorMap:wt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:vt,specularIntensityMap:F,transmission:$t,transmissionMap:st,thicknessMap:j,gradientMap:Mt,opaque:p.transparent===!1&&p.blending===$r&&p.alphaToCoverage===!1,alphaMap:pt,alphaTest:xt,alphaHash:qt,combine:p.combine,mapUv:Yt&&f(p.map.channel),aoMapUv:yt&&f(p.aoMap.channel),lightMapUv:mt&&f(p.lightMap.channel),bumpMapUv:Ot&&f(p.bumpMap.channel),normalMapUv:Rt&&f(p.normalMap.channel),displacementMapUv:oe&&f(p.displacementMap.channel),emissiveMapUv:Xt&&f(p.emissiveMap.channel),metalnessMapUv:_e&&f(p.metalnessMap.channel),roughnessMapUv:ye&&f(p.roughnessMap.channel),anisotropyMapUv:te&&f(p.anisotropyMap.channel),clearcoatMapUv:L&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(p.sheenRoughnessMap.channel),specularMapUv:it&&f(p.specularMap.channel),specularColorMapUv:vt&&f(p.specularColorMap.channel),specularIntensityMapUv:F&&f(p.specularIntensityMap.channel),transmissionMapUv:st&&f(p.transmissionMap.channel),thicknessMapUv:j&&f(p.thicknessMap.channel),alphaMapUv:pt&&f(p.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Rt||Ae),vertexNormals:!!C.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Yt||pt),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||C.attributes.normal===void 0&&Rt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Tt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ft,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:N.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:Yt&&p.map.isVideoTexture===!0&&Se.getTransfer(p.map.colorSpace)===Ie,decodeVideoTextureEmissive:Xt&&p.emissiveMap.isVideoTexture===!0&&Se.getTransfer(p.emissiveMap.colorSpace)===Ie,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===un,flipSided:p.side===wn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ue&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&p.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function S(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)v.push(P),v.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(g(v,p),x(v,p),v.push(n.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function x(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let v=h[p.type],P;if(v){let A=Ii[v];P=Zp.clone(A.uniforms)}else P=p.uniforms;return P}function E(p,v){let P=u.get(v);return P!==void 0?++P.usedTimes:(P=new qM(n,v,p,s),c.push(P),u.set(v,P)),P}function M(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:_}}function JM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function KM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function p0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function m0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,S,g,x){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:g,group:x},n[t]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=m,y.materialVariant=a(h),y.groupOrder=S,y.renderOrder=h.renderOrder,y.z=g,y.group=x),t++,y}function l(h,f,m,S,g,x,y){y.reversedDepth===!0&&(g=-g);let E=o(h,f,m,S,g,x);m.transmission>0?i.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(h,f,m,S,g,x){let y=o(h,f,m,S,g,x);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,f){e.length>1&&e.sort(h||KM),i.length>1&&i.sort(f||p0),s.length>1&&s.sort(f||p0)}function d(){for(let h=t,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function QM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new m0,n.set(i,[a])):s>=r.length?(a=new m0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function jM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ut};break;case"SpotLight":e={position:new z,direction:new z,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function t1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var e1=0;function n1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function i1(n){let t=new jM,e=t1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new ge,a=new ge;function o(c){let u=0,d=0,h=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,m=0,S=0,g=0,x=0,y=0,E=0,M=0,T=0,_=0,p=0,v=0,P=0,A=0;c.sort(n1);for(let N=0,I=c.length;N<I;N++){let C=c[N],B=C.color,H=C.intensity,G=C.distance,$=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Es?$=C.shadow.map.texture:$=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=B.r*H,d+=B.g*H,h+=B.b*H;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],H);A++}else if(C.isSunLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,Y=e.get(C);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[m]=Y,i.sunShadowMap[m]=$;let ft=Z.getViewportCount();for(let Lt=0;Lt<ft;Lt++)i.sunShadowMatrix[S+Lt]=Z.getMatrix(Lt),i.sunShadowCascade[S+Lt]=Z._cascadeData[Lt];S+=ft,m++}i.sun[f]=V,f++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,Y=e.get(C);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=C.shadow.matrix,T++}i.directional[g]=V,g++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(B).multiplyScalar(H),V.distance=G,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[y]=V;let Z=C.shadow;if(C.map&&(i.spotLightMap[v]=C.map,v++,Z.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[y]=Z.matrix,C.castShadow){let Y=e.get(C);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=$,p++}y++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(B).multiplyScalar(H),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=V,E++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let Z=C.shadow,Y=e.get(C);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,Y.shadowCameraNear=Z.camera.near,Y.shadowCameraFar=Z.camera.far,i.pointShadow[x]=Y,i.pointShadowMap[x]=$,i.pointShadowMatrix[x]=C.shadow.matrix,_++}i.point[x]=V,x++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(H),V.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[M]=V,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let D=i.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==x||D.spotLength!==y||D.rectAreaLength!==E||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==_||D.numSpotShadows!==p||D.numSpotMaps!==v||D.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=E,i.point.length=x,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+v-P,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,D.sunLength=f,D.directionalLength=g,D.pointLength=x,D.spotLength=y,D.rectAreaLength=E,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=_,D.numSpotShadows=p,D.numSpotMaps=v,D.numLightProbes=A,i.version=e1++)}function l(c,u){let d=0,h=0,f=0,m=0,S=0,g=0,x=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let M=c[y];if(M.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),d++}else if(M.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),h++}else if(M.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let T=i.rectArea[S];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function g0(n){let t=new i1(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function s1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new g0(n),t.set(s,[o])):r>=a.length?(o=new g0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var r1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`,o1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],l1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],x0=new ge,To=new z,ed=new z;function c1(n,t,e){let i=new _s,s=new ct,r=new ct,a=new Ve,o=new $l,l=new Jl,c={},u=e.maxTextureSize,d={[ws]:wn,[wn]:ws,[un]:un},h=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:r1,fragmentShader:a1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new an;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Dt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let x=this.type;this.render=function(_,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===lc&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Vs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=x!==this.type;I&&p.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=_.length;C<B;C++){let H=_[C],G=H.shadow;if(G===void 0){Jt("WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let $=G.getFrameExtents();s.multiply($),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,G.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Zr){if(H.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ln(s.x,s.y,{format:Es,type:Yn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),G.map.texture.name=H.name+".shadowMap",G.map.depthTexture=new es(s.x,s.y,ai),G.map.depthTexture.name=H.name+".shadowMapDepth",G.map.depthTexture.format=Qi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=je,G.map.depthTexture.magFilter=je}else H.isPointLight?(G.map=new Ro(s.x),G.map.depthTexture=new ja(s.x,gi)):(G.map=new Ln(s.x,s.y),G.map.depthTexture=new es(s.x,s.y,gi)),G.map.depthTexture.name=H.name+".shadowMap",G.map.depthTexture.format=Qi,this.type===bs?(G.map.depthTexture.compareFunction=V?Hu:ku,G.map.depthTexture.minFilter=Sn,G.map.depthTexture.magFilter=Sn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=je,G.map.depthTexture.magFilter=je);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();H.isPointLight!==!0&&G.updateMatrices(H,v);let Y=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let ft=0;ft<Z;ft++){let Lt=G.getCamera(ft);if(H.isPointLight){let Q=G.camera,_t=G.matrix,At=H.distance||Q.far;At!==Q.far&&(Q.far=At,Q.updateProjectionMatrix()),To.setFromMatrixPosition(H.matrixWorld),Q.position.copy(To),ed.copy(Q.position),ed.add(o1[ft]),Q.up.copy(l1[ft]),Q.lookAt(ed),Q.updateMatrixWorld(),_t.makeTranslation(-To.x,-To.y,-To.z),x0.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),G._frustum.setFromProjectionMatrix(x0,Q.coordinateSystem,Q.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,ft),n.clear();else{ft===0&&(n.setRenderTarget(G.map),n.clear());let Q=G.getViewport(ft);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),N.viewport(a)}i=G.getFrustum(ft),M(p,v,Lt,H,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Zr&&y(G,v),G.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(P,A,D)};function y(_,p){let v=t.update(S);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new Ln(s.x,s.y,{format:Es,type:Yn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(p,null,v,h,S,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(p,null,v,f,S,null)}function E(_,p,v,P){let A=null,D=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)A=D;else if(A=v.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let N=A.uuid,I=p.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let B=C[I];B===void 0&&(B=A.clone(),C[I]=B,p.addEventListener("dispose",T)),A=B}if(A.visible=p.visible,A.wireframe=p.wireframe,P===Zr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:d[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=n.properties.get(A);N.light=v}return A}function M(_,p,v,P,A,D){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===Zr)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let C=t.update(_),B=_.material;if(Array.isArray(B)){let H=C.groups;for(let G=0,$=H.length;G<$;G++){let V=H[G],Z=B[V.materialIndex];if(Z&&Z.visible){let Y=E(_,Z,P,D);_.onBeforeShadow(n,_,p,v,C,Y,V),n.renderBufferDirect(v,null,C,Y,_,V),_.onAfterShadow(n,_,p,v,C,Y,V)}}}else if(B.visible){let H=E(_,B,P,D);_.onBeforeShadow(n,_,p,v,C,H,null),n.renderBufferDirect(v,null,C,H,_,null),_.onAfterShadow(n,_,p,v,C,H,null)}}let I=_.children;for(let C=0,B=I.length;C<B;C++)M(I[C],p,v,P,A,D)}function T(_){_.target.removeEventListener("dispose",T);for(let v in c){let P=c[v],A=_.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function h1(n,t){function e(){let F=!1,st=new Ve,j=null,Mt=new Ve(0,0,0,0);return{setMask:function(pt){j!==pt&&!F&&(n.colorMask(pt,pt,pt,pt),j=pt)},setLocked:function(pt){F=pt},setClear:function(pt,xt,qt,ue,ht){ht===!0&&(pt*=ue,xt*=ue,qt*=ue),st.set(pt,xt,qt,ue),Mt.equals(st)===!1&&(n.clearColor(pt,xt,qt,ue),Mt.copy(st))},reset:function(){F=!1,j=null,Mt.set(-1,0,0,0)}}}function i(){let F=!1,st=!1,j=null,Mt=null,pt=null;return{setReversed:function(xt){if(st!==xt){let qt=t.get("EXT_clip_control");xt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),st=xt;let ue=pt;pt=null,this.setClear(ue)}},getReversed:function(){return st},setTest:function(xt){xt?Tt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(xt){j!==xt&&!F&&(n.depthMask(xt),j=xt)},setFunc:function(xt){if(st&&(xt=Hp[xt]),Mt!==xt){switch(xt){case Al:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case Pr:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=xt}},setLocked:function(xt){F=xt},setClear:function(xt){pt!==xt&&(pt=xt,st&&(xt=1-xt),n.clearDepth(xt))},reset:function(){F=!1,j=null,Mt=null,pt=null,st=!1}}}function s(){let F=!1,st=null,j=null,Mt=null,pt=null,xt=null,qt=null,ue=null,ht=null;return{setTest:function(Zt){F||(Zt?Tt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(Zt){st!==Zt&&!F&&(n.stencilMask(Zt),st=Zt)},setFunc:function(Zt,le,Ct){(j!==Zt||Mt!==le||pt!==Ct)&&(n.stencilFunc(Zt,le,Ct),j=Zt,Mt=le,pt=Ct)},setOp:function(Zt,le,Ct){(xt!==Zt||qt!==le||ue!==Ct)&&(n.stencilOp(Zt,le,Ct),xt=Zt,qt=le,ue=Ct)},setLocked:function(Zt){F=Zt},setClear:function(Zt){ht!==Zt&&(n.clearStencil(Zt),ht=Zt)},reset:function(){F=!1,st=null,j=null,Mt=null,pt=null,xt=null,qt=null,ue=null,ht=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],S=null,g=!1,x=null,y=null,E=null,M=null,T=null,_=null,p=null,v=new Ut(0,0,0),P=0,A=!1,D=null,N=null,I=null,C=null,B=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=$>=2);let Z=null,Y={},ft=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),Q=new Ve().fromArray(ft),_t=new Ve().fromArray(Lt);function At(F,st,j,Mt){let pt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(F,xt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<j;qt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(st+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return xt}let Ft={};Ft[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(n.DEPTH_TEST),a.setFunc(Pr),Ot(!1),Rt(Mu),Tt(n.CULL_FACE),yt(Vs);function Tt(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Wt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ne(F,st){return h[F]!==st?(n.bindFramebuffer(F,st),h[F]=st,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=st),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Yt(F,st){let j=m,Mt=!1;if(F){j=f.get(st),j===void 0&&(j=[],f.set(st,j));let pt=F.textures;if(j.length!==pt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,qt=pt.length;xt<qt;xt++)j[xt]=n.COLOR_ATTACHMENT0+xt;j.length=pt.length,Mt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(j)}function fe(F){return S!==F?(n.useProgram(F),S=F,!0):!1}let xe={[Ws]:n.FUNC_ADD,[hp]:n.FUNC_SUBTRACT,[up]:n.FUNC_REVERSE_SUBTRACT};xe[dp]=n.MIN,xe[fp]=n.MAX;let at={[pp]:n.ZERO,[mp]:n.ONE,[gp]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[Sp]:n.SRC_ALPHA_SATURATE,[vp]:n.DST_COLOR,[_p]:n.DST_ALPHA,[xp]:n.ONE_MINUS_SRC_COLOR,[Eu]:n.ONE_MINUS_SRC_ALPHA,[Mp]:n.ONE_MINUS_DST_COLOR,[yp]:n.ONE_MINUS_DST_ALPHA,[bp]:n.CONSTANT_COLOR,[wp]:n.ONE_MINUS_CONSTANT_COLOR,[Ep]:n.CONSTANT_ALPHA,[Tp]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(F,st,j,Mt,pt,xt,qt,ue,ht,Zt){if(F===Vs){g===!0&&(Wt(n.BLEND),g=!1);return}if(g===!1&&(Tt(n.BLEND),g=!0),F!==cp){if(F!==x||Zt!==A){if((y!==Ws||T!==Ws)&&(n.blendEquation(n.FUNC_ADD),y=Ws,T=Ws),Zt)switch(F){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFunc(n.ONE,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Kt("WebGLState: Invalid blending: ",F);break}else switch(F){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Su:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",F);break}E=null,M=null,_=null,p=null,v.set(0,0,0),P=0,x=F,A=Zt}return}pt=pt||st,xt=xt||j,qt=qt||Mt,(st!==y||pt!==T)&&(n.blendEquationSeparate(xe[st],xe[pt]),y=st,T=pt),(j!==E||Mt!==M||xt!==_||qt!==p)&&(n.blendFuncSeparate(at[j],at[Mt],at[xt],at[qt]),E=j,M=Mt,_=xt,p=qt),(ue.equals(v)===!1||ht!==P)&&(n.blendColor(ue.r,ue.g,ue.b,ht),v.copy(ue),P=ht),x=F,A=!1}function mt(F,st){F.side===un?Wt(n.CULL_FACE):Tt(n.CULL_FACE);let j=F.side===wn;st&&(j=!j),Ot(j),F.blending===$r&&F.transparent===!1?yt(Vs):yt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Mt=F.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function Rt(F){F!==op?(Tt(n.CULL_FACE),F!==N&&(F===Mu?n.cullFace(n.BACK):F===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),N=F}function oe(F){F!==I&&(G&&n.lineWidth(F),I=F)}function Xt(F,st,j){F?(Tt(n.POLYGON_OFFSET_FILL),(C!==st||B!==j)&&(C=st,B=j,a.getReversed()&&(st=-st,j=-j),n.polygonOffset(st,j))):Wt(n.POLYGON_OFFSET_FILL)}function _e(F){F?Tt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function ye(F){F===void 0&&(F=n.TEXTURE0+H-1),Z!==F&&(n.activeTexture(F),Z=F)}function Ae(F,st,j){j===void 0&&(Z===null?j=n.TEXTURE0+H-1:j=Z);let Mt=Y[j];Mt===void 0&&(Mt={type:void 0,texture:void 0},Y[j]=Mt),(Mt.type!==F||Mt.texture!==st)&&(Z!==j&&(n.activeTexture(j),Z=j),n.bindTexture(F,st||Ft[F]),Mt.type=F,Mt.texture=st)}function k(){let F=Y[Z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function nn(){try{n.compressedTexImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function pe(){try{n.compressedTexImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Fe(){try{n.texSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function bt(){try{n.texSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Qe(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function $t(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function te(){try{n.texStorage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function L(){try{n.texStorage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function b(){try{n.texImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function X(){try{n.texImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function lt(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function rt(F,st){d[F]!==st&&(n.pixelStorei(F,st),d[F]=st)}function gt(F){Q.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function wt(F){_t.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),_t.copy(F))}function nt(F,st){let j=c.get(st);j===void 0&&(j=new WeakMap,c.set(st,j));let Mt=j.get(F);Mt===void 0&&(Mt=n.getUniformBlockIndex(st,F.name),n.uniformBlockBinding(st,Mt,Mt),j.set(F,Mt))}function it(F,st,j){let pt=c.get(st).get(F);l[pt]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,j),l[pt]=j)}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},Z=null,Y={},h={},l={},f=new WeakMap,m=[],S=null,g=!1,x=null,y=null,E=null,M=null,T=null,_=null,p=null,v=new Ut(0,0,0),P=0,A=!1,D=null,N=null,I=null,C=null,B=null,Q.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Wt,bindFramebuffer:Ne,drawBuffers:Yt,useProgram:fe,setBlending:yt,setMaterial:mt,setFlipSided:Ot,setCullFace:Rt,setLineWidth:oe,setPolygonOffset:Xt,setScissorTest:_e,activeTexture:ye,bindTexture:Ae,unbindTexture:k,compressedTexImage2D:nn,compressedTexImage3D:pe,texImage2D:b,texImage3D:X,pixelStorei:rt,getParameter:lt,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:te,texStorage3D:L,texSubImage2D:Fe,texSubImage3D:bt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:$t,scissor:gt,viewport:wt,reset:vt}}function u1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,S=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,b){return g?new OffscreenCanvas(L,b):ka("canvas")}function y(L,b,X){let lt=1,rt=te(L);if((rt.width>X||rt.height>X)&&(lt=X/Math.max(rt.width,rt.height)),lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let gt=Math.floor(lt*rt.width),wt=Math.floor(lt*rt.height);h===void 0&&(h=x(gt,wt));let nt=b?x(gt,wt):h;return nt.width=gt,nt.height=wt,nt.getContext("2d").drawImage(L,0,0,gt,wt),Jt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+gt+"x"+wt+")."),nt}else return"data"in L&&Jt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function E(L){return L.generateMipmaps}function M(L){n.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,b,X,lt,rt,gt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt;lt&&(wt=t.get("EXT_texture_norm16"),wt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=b;if(b===n.RED&&(X===n.FLOAT&&(nt=n.R32F),X===n.HALF_FLOAT&&(nt=n.R16F),X===n.UNSIGNED_BYTE&&(nt=n.R8),X===n.UNSIGNED_SHORT&&wt&&(nt=wt.R16_EXT),X===n.SHORT&&wt&&(nt=wt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.R8UI),X===n.UNSIGNED_SHORT&&(nt=n.R16UI),X===n.UNSIGNED_INT&&(nt=n.R32UI),X===n.BYTE&&(nt=n.R8I),X===n.SHORT&&(nt=n.R16I),X===n.INT&&(nt=n.R32I)),b===n.RG&&(X===n.FLOAT&&(nt=n.RG32F),X===n.HALF_FLOAT&&(nt=n.RG16F),X===n.UNSIGNED_BYTE&&(nt=n.RG8),X===n.UNSIGNED_SHORT&&wt&&(nt=wt.RG16_EXT),X===n.SHORT&&wt&&(nt=wt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RG8UI),X===n.UNSIGNED_SHORT&&(nt=n.RG16UI),X===n.UNSIGNED_INT&&(nt=n.RG32UI),X===n.BYTE&&(nt=n.RG8I),X===n.SHORT&&(nt=n.RG16I),X===n.INT&&(nt=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),X===n.UNSIGNED_INT&&(nt=n.RGB32UI),X===n.BYTE&&(nt=n.RGB8I),X===n.SHORT&&(nt=n.RGB16I),X===n.INT&&(nt=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),X===n.UNSIGNED_INT&&(nt=n.RGBA32UI),X===n.BYTE&&(nt=n.RGBA8I),X===n.SHORT&&(nt=n.RGBA16I),X===n.INT&&(nt=n.RGBA32I)),b===n.RGB&&(X===n.UNSIGNED_SHORT&&wt&&(nt=wt.RGB16_EXT),X===n.SHORT&&wt&&(nt=wt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),b===n.RGBA){let it=gt?za:Se.getTransfer(rt);X===n.FLOAT&&(nt=n.RGBA32F),X===n.HALF_FLOAT&&(nt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(nt=it===Ie?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&wt&&(nt=wt.RGBA16_EXT),X===n.SHORT&&wt&&(nt=wt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function p(L,b){let X;return L?b===null||b===gi||b===qs?X=n.DEPTH24_STENCIL8:b===ai?X=n.DEPTH32F_STENCIL8:b===Kr&&(X=n.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===gi||b===qs?X=n.DEPTH_COMPONENT24:b===ai?X=n.DEPTH_COMPONENT32F:b===Kr&&(X=n.DEPTH_COMPONENT16),X}function v(L,b){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==je&&L.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function P(L){let b=new WeakRef(L);i.get(L).__ref=b,m.add(b),S.register(L,b,b)}function A(L){let b=i.get(L).__ref;b!==void 0&&(m.delete(b),S.unregister(b))}function D(L){I(L.target)}function N(L){C(L.target)}function I(L){L.removeEventListener("dispose",D),A(L),H(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function C(L){L.removeEventListener("dispose",N),A(L),$(L)}function B(){for(let L of m){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):I(b))}m.clear(),d.clear()}function H(L){let b=i.get(L);if(b.__webglInit===void 0)return;let X=L.source,lt=f.get(X);if(lt){let rt=lt[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&G(L),Object.keys(lt).length===0&&f.delete(X)}i.remove(L)}function G(L){let b=i.get(L);n.deleteTexture(b.__webglTexture);let X=L.source,lt=f.get(X);delete lt[b.__cacheKey],a.memory.textures--}function $(L){let b=i.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&I(X),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let gt=0;gt<b.__webglFramebuffer[rt].length;gt++)n.deleteFramebuffer(b.__webglFramebuffer[rt][gt]);else n.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)n.deleteFramebuffer(b.__webglFramebuffer[rt]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let lt=L.textures;for(let rt=0,gt=lt.length;rt<gt;rt++){let wt=i.get(lt[rt]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),a.memory.textures--),i.remove(lt[rt])}i.remove(L)}let V=0;function Z(){V=0}function Y(){return V}function ft(L){V=L}function Lt(){let L=V;return L>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function Q(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function _t(L,b){let X=i.get(L);if(L.isVideoTexture&&Qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let lt=L.image;if(lt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(X,L,b);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function At(L,b){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){mt(X,L,b);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function Ft(L,b){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){mt(X,L,b);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function Tt(L,b){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Ot(X,L,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}let Wt={[Lr]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[Nl]:n.MIRRORED_REPEAT},Ne={[je]:n.NEAREST,[Cp]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[dc]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},Yt={[Dp]:n.NEVER,[Gu]:n.ALWAYS,[Np]:n.LESS,[ku]:n.LEQUAL,[Up]:n.EQUAL,[Hu]:n.GEQUAL,[Fp]:n.GREATER,[Op]:n.NOTEQUAL};function fe(L,b){if(b.type===ai&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===dc||b.magFilter===_o||b.magFilter===rs||b.minFilter===Sn||b.minFilter===dc||b.minFilter===_o||b.minFilter===rs)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Wt[b.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Wt[b.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Wt[b.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ne[b.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ne[b.minFilter]),b.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Yt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===je||b.minFilter!==_o&&b.minFilter!==rs||b.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function xe(L,b){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",D),P(b));let lt=b.source,rt=f.get(lt);rt===void 0&&(rt={},f.set(lt,rt));let gt=Q(b);if(gt!==L.__cacheKey){rt[gt]===void 0&&(rt[gt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[gt].usedTimes++;let wt=rt[L.__cacheKey];wt!==void 0&&(rt[L.__cacheKey].usedTimes--,wt.usedTimes===0&&G(b)),L.__cacheKey=gt,L.__webglTexture=rt[gt].texture}return X}function at(L,b,X){return Math.floor(Math.floor(L/X)/b)}function yt(L,b,X,lt){let gt=L.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,X,lt,b.data);else{gt.sort((F,st)=>F.start-st.start);let wt=0;for(let F=1;F<gt.length;F++){let st=gt[wt],j=gt[F],Mt=st.start+st.count,pt=at(j.start,b.width,4),xt=at(st.start,b.width,4);j.start<=Mt+1&&pt===xt&&at(j.start+j.count-1,b.width,4)===pt?st.count=Math.max(st.count,j.start+j.count-st.start):(++wt,gt[wt]=j)}gt.length=wt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let F=0,st=gt.length;F<st;F++){let j=gt[F],Mt=Math.floor(j.start/4),pt=Math.ceil(j.count/4),xt=Mt%b.width,qt=Math.floor(Mt/b.width),ue=pt,ht=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(n.TEXTURE_2D,0,xt,qt,ue,ht,X,lt,b.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function mt(L,b,X){let lt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=n.TEXTURE_3D);let rt=xe(L,b),gt=b.source;e.bindTexture(lt,L.__webglTexture,n.TEXTURE0+X);let wt=i.get(gt);if(gt.version!==wt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ht=Se.getPrimaries(Se.workingColorSpace),Zt=b.colorSpace===os?null:Se.getPrimaries(b.colorSpace),le=b.colorSpace===os||ht===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let it=y(b.image,!1,s.maxTextureSize);it=$t(b,it);let vt=r.convert(b.format,b.colorSpace),F=r.convert(b.type),st=_(b.internalFormat,vt,F,b.normalized,b.colorSpace,b.isVideoTexture);fe(lt,b);let j,Mt=b.mipmaps,pt=b.isVideoTexture!==!0,xt=wt.__version===void 0||rt===!0,qt=gt.dataReady,ue=v(b,it);if(b.isDepthTexture)st=p(b.format===as,b.type),xt&&(pt?e.texStorage2D(n.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,vt,F,null));else if(b.isDataTexture)if(Mt.length>0){pt&&xt&&e.texStorage2D(n.TEXTURE_2D,ue,st,Mt[0].width,Mt[0].height);for(let ht=0,Zt=Mt.length;ht<Zt;ht++)j=Mt[ht],pt?qt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,j.width,j.height,vt,F,j.data):e.texImage2D(n.TEXTURE_2D,ht,st,j.width,j.height,0,vt,F,j.data);b.generateMipmaps=!1}else pt?(xt&&e.texStorage2D(n.TEXTURE_2D,ue,st,it.width,it.height),qt&&yt(b,it,vt,F)):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,vt,F,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pt&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ue,st,Mt[0].width,Mt[0].height,it.depth);for(let ht=0,Zt=Mt.length;ht<Zt;ht++)if(j=Mt[ht],b.format!==xi)if(vt!==null)if(pt){if(qt)if(b.layerUpdates.size>0){let le=ju(j.width,j.height,b.format,b.type);for(let Ct of b.layerUpdates){let De=j.data.subarray(Ct*le/j.data.BYTES_PER_ELEMENT,(Ct+1)*le/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,Ct,j.width,j.height,1,vt,De)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,it.depth,vt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,st,j.width,j.height,it.depth,0,j.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,it.depth,vt,F,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,st,j.width,j.height,it.depth,0,vt,F,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{pt&&xt&&e.texStorage2D(n.TEXTURE_2D,ue,st,Mt[0].width,Mt[0].height);for(let ht=0,Zt=Mt.length;ht<Zt;ht++)j=Mt[ht],b.format!==xi?vt!==null?pt?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,j.width,j.height,vt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,st,j.width,j.height,0,j.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?qt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,j.width,j.height,vt,F,j.data):e.texImage2D(n.TEXTURE_2D,ht,st,j.width,j.height,0,vt,F,j.data)}else if(b.isDataArrayTexture)if(pt){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ue,st,it.width,it.height,it.depth),qt)if(b.layerUpdates.size>0){let ht=ju(it.width,it.height,b.format,b.type);for(let Zt of b.layerUpdates){let le=it.data.subarray(Zt*ht/it.data.BYTES_PER_ELEMENT,(Zt+1)*ht/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,it.width,it.height,1,vt,F,le)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,F,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,vt,F,it.data);else if(b.isData3DTexture)pt?(xt&&e.texStorage3D(n.TEXTURE_3D,ue,st,it.width,it.height,it.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,F,it.data)):e.texImage3D(n.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,vt,F,it.data);else if(b.isFramebufferTexture){if(xt)if(pt)e.texStorage2D(n.TEXTURE_2D,ue,st,it.width,it.height);else{let ht=it.width,Zt=it.height;for(let le=0;le<ue;le++)e.texImage2D(n.TEXTURE_2D,le,st,ht,Zt,0,vt,F,null),ht>>=1,Zt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let ht=n.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),it.parentNode!==ht){ht.appendChild(it),d.add(b),ht.onpaint=Zt=>{let le=Zt.changedElements;for(let Ct of d)le.includes(Ct.image)&&(Ct.needsUpdate=!0)},ht.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{let le=n.RGBA,Ct=n.RGBA,De=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,le,Ct,De,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(pt&&xt){let ht=te(Mt[0]);e.texStorage2D(n.TEXTURE_2D,ue,st,ht.width,ht.height)}for(let ht=0,Zt=Mt.length;ht<Zt;ht++)j=Mt[ht],pt?qt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,vt,F,j):e.texImage2D(n.TEXTURE_2D,ht,st,vt,F,j);b.generateMipmaps=!1}else if(pt){if(xt){let ht=te(it);e.texStorage2D(n.TEXTURE_2D,ue,st,ht.width,ht.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,F,it)}else e.texImage2D(n.TEXTURE_2D,0,st,vt,F,it);E(b)&&b.mipmapsAutoUpdate===!0&&M(lt),wt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Ot(L,b,X){if(b.image.length!==6)return;let lt=xe(L,b),rt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let gt=i.get(rt);if(rt.version!==gt.__version||lt===!0){e.activeTexture(n.TEXTURE0+X);let wt=Se.getPrimaries(Se.workingColorSpace),nt=b.colorSpace===os?null:Se.getPrimaries(b.colorSpace),it=b.colorSpace===os||wt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let vt=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,st=[];for(let Ct=0;Ct<6;Ct++)!vt&&!F?st[Ct]=y(b.image[Ct],!0,s.maxCubemapSize):st[Ct]=F?b.image[Ct].image:b.image[Ct],st[Ct]=$t(b,st[Ct]);let j=st[0],Mt=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),xt=_(b.internalFormat,Mt,pt,b.normalized,b.colorSpace),qt=b.isVideoTexture!==!0,ue=gt.__version===void 0||lt===!0,ht=rt.dataReady,Zt=v(b,j);fe(n.TEXTURE_CUBE_MAP,b);let le;if(b.isDepthTexture){if(xt=p(b.format===as,b.type),ue)if(qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,j.width,j.height,0,Mt,pt,null)}else if(vt){qt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,xt,j.width,j.height);for(let Ct=0;Ct<6;Ct++){le=st[Ct].mipmaps;for(let De=0;De<le.length;De++){let gn=le[De];b.format!==xi?Mt!==null?qt?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,0,0,gn.width,gn.height,Mt,gn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,xt,gn.width,gn.height,0,gn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,0,0,gn.width,gn.height,Mt,pt,gn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De,xt,gn.width,gn.height,0,Mt,pt,gn.data)}}}else{if(le=b.mipmaps,qt&&ue){le.length>0&&Zt++;let Ct=te(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,xt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(F){qt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,st[Ct].width,st[Ct].height,Mt,pt,st[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,st[Ct].width,st[Ct].height,0,Mt,pt,st[Ct].data);for(let De=0;De<le.length;De++){let us=le[De].image[Ct].image;qt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,0,0,us.width,us.height,Mt,pt,us.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,xt,us.width,us.height,0,Mt,pt,us.data)}}else{qt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Mt,pt,st[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,Mt,pt,st[Ct]);for(let De=0;De<le.length;De++){let gn=le[De];qt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,0,0,Mt,pt,gn.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,De+1,xt,Mt,pt,gn.image[Ct])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),gt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Rt(L,b,X,lt,rt,gt){let wt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),it=_(X.internalFormat,wt,nt,X.normalized,X.colorSpace),vt=i.get(b),F=i.get(X);if(F.__renderTarget=b,!vt.__hasExternalTextures){let st=Math.max(1,b.width>>gt),j=Math.max(1,b.height>>gt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,gt,it,st,j,b.depth,0,wt,nt,null):e.texImage2D(rt,gt,it,st,j,0,wt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),bt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,rt,F.__webglTexture,0,Fe(b)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,rt,F.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(L,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),b.depthBuffer){let lt=b.depthTexture,rt=lt&&lt.isDepthTexture?lt.type:null,gt=p(b.stencilBuffer,rt),wt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;bt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(b),gt,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(b),gt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,gt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,L)}else{let lt=b.textures;for(let rt=0;rt<lt.length;rt++){let gt=lt[rt],wt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),it=_(gt.internalFormat,wt,nt,gt.normalized,gt.colorSpace);bt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(b),it,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(b),it,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,it,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(L,b,X){let lt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(b.depthTexture);rt.__renderTarget=b;let gt=lt?b.depthTexture.image[0]:b.depthTexture.image;(!rt.__webglTexture||gt.width!==b.width||gt.height!==b.height)&&(gt.width=b.width,gt.height=b.height,b.depthTexture.needsUpdate=!0),lt?Tt(b.depthTexture,0):_t(b.depthTexture,0);let wt=rt.__webglTexture,nt=Fe(b),it=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,vt=b.depthTexture.format===as?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qi)bt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,it,wt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,vt,it,wt,0);else if(b.depthTexture.format===as)bt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,it,wt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,vt,it,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(L){let b=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let lt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),lt){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,lt.removeEventListener("dispose",rt)};lt.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=lt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let lt=0;lt<6;lt++)Xt(b.__webglFramebuffer[lt],L,lt);else L.texture.mipmaps.length>0?Xt(b.__webglFramebuffer[0],L,0):Xt(b.__webglFramebuffer,L,0);else if(X){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]===void 0)b.__webglDepthbuffer[lt]=n.createRenderbuffer(),oe(b.__webglDepthbuffer[lt],L,!1);else{let rt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,gt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),oe(b.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(L,b,X){let lt=i.get(L);b!==void 0&&Rt(lt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&_e(L)}function Ae(L){let b=L.texture,X=i.get(L),lt=i.get(b);L.addEventListener("dispose",N),P(L);let rt=L.textures,gt=L.isWebGLCubeRenderTarget===!0,wt=rt.length>1;if(wt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=b.version,a.memory.textures++),gt){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let it=0;it<b.mipmaps.length;it++)X.__webglFramebuffer[nt][it]=n.createFramebuffer()}else X.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<b.mipmaps.length;nt++)X.__webglFramebuffer[nt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(wt)for(let nt=0,it=rt.length;nt<it;nt++){let vt=i.get(rt[nt]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&bt(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let it=rt[nt];X.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let vt=r.convert(it.format,it.colorSpace),F=r.convert(it.type),st=_(it.internalFormat,vt,F,it.normalized,it.colorSpace,L.isXRRenderTarget===!0),j=Fe(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,st,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),fe(n.TEXTURE_CUBE_MAP,b);for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Rt(X.__webglFramebuffer[nt][it],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Rt(X.__webglFramebuffer[nt],L,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);E(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let nt=0,it=rt.length;nt<it;nt++){let vt=rt[nt],F=i.get(vt),st=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,F.__webglTexture),fe(st,vt),Rt(X.__webglFramebuffer,L,vt,n.COLOR_ATTACHMENT0+nt,st,0),E(vt)&&M(st)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,lt.__webglTexture),fe(nt,b),b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Rt(X.__webglFramebuffer[it],L,b,n.COLOR_ATTACHMENT0,nt,it);else Rt(X.__webglFramebuffer,L,b,n.COLOR_ATTACHMENT0,nt,0);E(b)?M(nt):b.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&_e(L)}function k(L){let b=L.textures;for(let X=0,lt=b.length;X<lt;X++){let rt=b[X];if(E(rt)&&rt.mipmapsAutoUpdate===!0){let gt=T(L),wt=i.get(rt).__webglTexture;e.bindTexture(gt,wt),M(gt),e.unbindTexture()}}}let nn=[];function pe(L){if(L.samples>0){if(bt(L)===!1){let b=L.textures,X=L.width,lt=L.height,rt=n.COLOR_BUFFER_BIT,gt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(L),nt=b.length>1;if(nt)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let F=i.get(b[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,X,lt,0,0,X,lt,rt,n.NEAREST),l===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+vt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&nn.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let F=i.get(b[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Fe(L){return Math.min(s.maxSamples,L.samples)}function bt(L){let b=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qe(L){let b=a.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function $t(L,b){let X=L.colorSpace,lt=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Ba&&X!==os&&(Se.getTransfer(X)===Ie?(lt!==xi||rt!==qn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",X)),b}function te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=Z,this.getTextureUnits=Y,this.setTextureUnits=ft,this.setTexture2D=_t,this.setTexture2DArray=At,this.setTexture3D=Ft,this.setTextureCube=Tt,this.rebindTextures=ye,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=bt,this.dispose=B}function d1(n,t){function e(i,s=os){let r,a=Se.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nu)return n.BYTE;if(i===Uu)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===fc)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===Bu)return n.ALPHA;if(i===zu)return n.RGB;if(i===xi)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===gc)return n.RED;if(i===xc)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===yo||i===vo||i===Mo||i===So)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===Mc||i===Sc||i===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===bo||i===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wc||i===Ec)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ac)return r.COMPRESSED_R11_EAC;if(i===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===bo)return r.COMPRESSED_RG11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===kc||i===Hc||i===Gc||i===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wc||i===Xc||i===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wc)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yc||i===Zc||i===wo||i===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var f1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new to(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new jn({vertexShader:f1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends Ei{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,S=typeof XRWebGLBinding<"u",g=new ld,x={},y=e.getContextAttributes(),E=null,M=null,T=[],_=[],p=new ct,v=null,P=null,A=new kn;A.viewport=new Ve;let D=new kn;D.viewport=new Ve;let N=[A,D],I=new oc,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let _t=T[Q];return _t===void 0&&(_t=new Fr,T[Q]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Q){let _t=T[Q];return _t===void 0&&(_t=new Fr,T[Q]=_t),_t.getGripSpace()},this.getHand=function(Q){let _t=T[Q];return _t===void 0&&(_t=new Fr,T[Q]=_t),_t.getHandSpace()};function H(Q){let _t=_.indexOf(Q.inputSource);if(_t===-1)return;let At=T[_t];At!==void 0&&(At.update(Q.inputSource,Q.frame,c||a),At.dispatchEvent({type:Q.type,data:Q.inputSource}))}function G(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",$);for(let Q=0;Q<T.length;Q++){let _t=_[Q];_t!==null&&(_[Q]=null,T[Q].disconnect(_t))}C=null,B=null,g.reset();for(let Q in x)delete x[Q];if(t.setRenderTarget(E),f=null,h=null,d=null,s=null,M=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),P!==null){let Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",G),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?as:Qi,Ft=y.stencil?qs:gi);let Wt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Wt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Ln(h.textureWidth,h.textureHeight,{format:xi,type:qn,depthTexture:new es(h.textureWidth,h.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ln(f.framebufferWidth,f.framebufferHeight,{format:xi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Q){for(let _t=0;_t<Q.removed.length;_t++){let At=Q.removed[_t],Ft=_.indexOf(At);Ft>=0&&(_[Ft]=null,T[Ft].disconnect(At))}for(let _t=0;_t<Q.added.length;_t++){let At=Q.added[_t],Ft=_.indexOf(At);if(Ft===-1){for(let Wt=0;Wt<T.length;Wt++)if(Wt>=_.length){_.push(At),Ft=Wt;break}else if(_[Wt]===null){_[Wt]=At,Ft=Wt;break}if(Ft===-1)break}let Tt=T[Ft];Tt&&Tt.connect(At)}}function V(Q,_t){_t===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(_t.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let _t=Q.near,At=Q.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(At=g.depthFar)),I.near=D.near=A.near=_t,I.far=D.far=A.far=At,(C!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,B=I.far),I.layers.mask=Q.layers.mask|6,A.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Ft=Q.parent,Tt=I.cameras;V(I,Ft);for(let Wt=0;Wt<Tt.length;Wt++)V(Tt[Wt],Ft);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),Z(Q,I,Ft)};function Z(Q,_t,At){At===null?Q.matrix.copy(_t.matrixWorld):(Q.matrix.copy(At.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(_t.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(_t.projectionMatrix),Q.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=zs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Q){return x[Q]};let Y=null;function ft(Q,_t){if(u=_t.getViewerPose(c||a),m=_t,u!==null){let At=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ft=!1;At.length!==I.cameras.length&&(I.cameras.length=0,Ft=!0);for(let Yt=0;Yt<At.length;Yt++){let fe=At[Yt],xe=null;if(f!==null)xe=f.getViewport(fe);else{let yt=d.getViewSubImage(h,fe);xe=yt.viewport,Yt===0&&(t.setRenderTargetTextures(M,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(M))}let at=N[Yt];at===void 0&&(at=new kn,at.layers.enable(Yt),at.viewport=new Ve,N[Yt]=at),at.matrix.fromArray(fe.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(fe.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(xe.x,xe.y,xe.width,xe.height),Yt===0&&(I.matrix.copy(at.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ft===!0&&I.cameras.push(at)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let Yt=d.getDepthInformation(At[0]);Yt&&Yt.isValid&&Yt.texture&&g.init(Yt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&S){t.state.unbindTexture(),d=i.getBinding();for(let Yt=0;Yt<At.length;Yt++){let fe=At[Yt].camera;if(fe){let xe=x[fe];xe||(xe=new to,x[fe]=xe);let at=d.getCameraImage(fe);xe.sourceTexture=at}}}}for(let At=0;At<T.length;At++){let Ft=_[At],Tt=T[At];Ft!==null&&Tt!==void 0&&Tt.update(Ft,_t,c||a)}Y&&Y(Q,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),m=null}let Lt=new _0;Lt.setAnimationLoop(ft),this.setAnimationLoop=function(Q){Y=Q},this.dispose=function(){}}},m1=new ge,R0=new ne;R0.set(-1,0,0,0,1,0,0,0,1);function g1(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Ju(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,E,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),h(g,x),x.isMeshPhysicalMaterial&&f(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),S(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,y,E):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===wn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===wn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),E=y.envMap,M=y.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(R0),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=E*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===wn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function S(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function x1(n,t,e,i){let s={},r={};function a(y,E){let M=E.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,E){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let T=E.program;i.updateUBOMapping(y,T);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let E=n.createBuffer(),M=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],M=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let _=0,p=M.length;_<p;_++){let v=M[_];if(Array.isArray(v))for(let P=0,A=v.length;P<A;P++)u(v[P],_,P,T);else u(v,_,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,E,M,T){if(h(y,E,M,T)===!0){let _=y.__offset,p=y.value;if(Array.isArray(p)){let v=0;for(let P=0;P<p.length;P++){let A=p[P],D=S(A,!0);d(A,y.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function d(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function h(y,E,M,T){let _=y.value,p=E+"_"+M;if(Array.isArray(_)){T[p]===void 0&&(T[p]=[]);let v=T[p],P=!1;for(let A=0;A<_.length;A++)f(_[A],v,A)===!0&&(P=!0);return P}return f(_,T,p)}function f(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let T=E[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let E=y.uniforms,M=0,T=16;for(let p=0,v=E.length;p<v;p++){let P=Array.isArray(E[p])?E[p]:[E[p]];for(let A=0,D=P.length;A<D;A++){let N=P[A],I=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(E[p])||Array.isArray(N.value),B=M;for(let G=0,$=I.length;G<$;G++){let V=I[G],Z=S(V,C),Y=M%T,ft=Y%Z.boundary,Lt=Y+ft;M+=ft,Lt!==0&&T-Lt<Z.storage&&(M+=T-Lt),G===0&&(B=M),M+=Z.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((M-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let _=M%T;return _>0&&(M+=T-_),y.__size=M,y.__cache={},this}function S(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let E=y.target;E.removeEventListener("dispose",g),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var _1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function y1(){return Ci===null&&(Ci=new Ja(_1,16,16,Es,Yn),Ci.name="DFG_LUT",Ci.minFilter=Sn,Ci.magFilter=Sn,Ci.wrapS=bi,Ci.wrapT=bi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var th=class{constructor(t={}){let{canvas:e=Bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=qn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let S=f,g=new Set([yc,_c,xc]),x=new Set([qn,gi,Kr,qs,pc,mc]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,_=null,p=[],v=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,N=null,I=null,C=null,B=null;this._outputColorSpace=zn;let H=0,G=0,$=null,V=-1,Z=null,Y=new Ve,ft=new Ve,Lt=null,Q=new Ut(0),_t=0,At=e.width,Ft=e.height,Tt=1,Wt=null,Ne=null,Yt=new Ve(0,0,At,Ft),fe=new Ve(0,0,At,Ft),xe=!1,at=new _s,yt=new zl,mt=!1,Ot=!1,Rt=new ge,oe=new z,Xt=new Ve,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ae(){return $===null?Tt:1}let k=i;function nn(w,O){return e.getContext(w,O)}let pe,Fe,bt,Qe,$t,te,L,b,X,lt,rt,gt,wt,nt,it,vt,F,st,j,Mt,pt,xt,qt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),k===null){let O="webgl2";if(k=nn(O,w),k===null)throw nn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(w){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Kt("WebGLRenderer: "+w.message),w}function ue(){pe=new Iv(k),pe.init(),pt=new d1(k,pe),Fe=new yv(k,pe,t,pt),bt=new h1(k,pe),Fe.reversedDepthBuffer&&h&&bt.buffers.depth.setReversed(!0),I=k.createFramebuffer(),C=k.createFramebuffer(),B=k.createFramebuffer(),Qe=new Dv(k),$t=new JM,te=new u1(k,pe,bt,$t,Fe,pt,Qe),L=new Cv(A),b=new Ux(k),xt=new xv(k,b),X=new Pv(k,b,Qe,xt),lt=new Uv(k,X,b,xt,Qe),st=new Nv(k,Fe,te),it=new vv($t),rt=new $M(A,L,pe,Fe,xt,it),gt=new g1(A,$t),wt=new QM,nt=new s1(pe),F=new gv(A,L,bt,lt,m,l),vt=new c1(A,lt,Fe),qt=new x1(k,Qe,Fe,bt),j=new _v(k,pe,Qe),Mt=new Lv(k,pe,Qe),Qe.programs=rt.programs,A.capabilities=Fe,A.extensions=pe,A.properties=$t,A.renderLists=wt,A.shadowMap=vt,A.state=bt,A.info=Qe}S!==qn&&(P=new Ov(S,e.width,e.height,o,s,r));let ht=new cd(A,k);this.xr=ht,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(w){w!==void 0&&(Tt=w,this.setSize(At,Ft,!1))},this.getSize=function(w){return w.set(At,Ft)},this.setSize=function(w,O,J=!0){if(ht.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=w,Ft=O,e.width=Math.floor(w*Tt),e.height=Math.floor(O*Tt),J===!0&&(e.style.width=w+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(At*Tt,Ft*Tt).floor()},this.setDrawingBufferSize=function(w,O,J){At=w,Ft=O,Tt=J,e.width=Math.floor(w*J),e.height=Math.floor(O*J),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(S===qn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(Yt)},this.setViewport=function(w,O,J,W){w.isVector4?Yt.set(w.x,w.y,w.z,w.w):Yt.set(w,O,J,W),bt.viewport(Y.copy(Yt).multiplyScalar(Ae()).round())},this.getScissor=function(w){return w.copy(fe)},this.setScissor=function(w,O,J,W){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,O,J,W),bt.scissor(ft.copy(fe).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(w){bt.setScissorTest(xe=w)},this.setOpaqueSort=function(w){Wt=w},this.setTransparentSort=function(w){Ne=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,J=!0){let W=0;if(w){let q=!1;if($!==null){let Et=$.texture.format;q=g.has(Et)}if(q){let Et=$.texture.type,zt=x.has(Et),St=F.getClearColor(),Pt=F.getClearAlpha(),Gt=St.r,re=St.g,ve=St.b;zt?(y[0]=Gt,y[1]=re,y[2]=ve,y[3]=Pt,k.clearBufferuiv(k.COLOR,0,y)):(E[0]=Gt,E[1]=re,E[2]=ve,E[3]=Pt,k.clearBufferiv(k.COLOR,0,E))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),F.dispose(),wt.dispose(),nt.dispose(),te.dispose(),$t.dispose(),L.dispose(),lt.dispose(),X.dispose(),xt.dispose(),qt.dispose(),rt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",pf),ht.removeEventListener("sessionend",mf),Ls.stop()};function Zt(w){w.preventDefault(),Ha("WebGLRenderer: Context Lost."),D=!0}function le(){Ha("WebGLRenderer: Context Restored."),D=!1;let w=Qe.autoReset,O=vt.enabled,J=vt.autoUpdate,W=vt.needsUpdate,q=vt.type;ue(),Qe.autoReset=w,vt.enabled=O,vt.autoUpdate=J,vt.needsUpdate=W,vt.type=q}function Ct(w){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function De(w){let O=w.target;O.removeEventListener("dispose",De),gn(O)}function gn(w){us(w),$t.remove(w)}function us(w){let O=$t.get(w).programs;O!==void 0&&(O.forEach(function(J){rt.releaseProgram(J)}),w.isShaderMaterial&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,J,W,q,Et){O===null&&(O=_e);let zt=q.isMesh&&q.matrixWorld.determinantAffine()<0,St=rg(w,O,J,W,q);bt.setMaterial(W,zt);let Pt=J.index,Gt=1;if(W.wireframe===!0){if(Pt=X.getWireframeAttribute(J),Pt===void 0)return;Gt=2}let re=J.drawRange,ve=J.attributes.position,kt=re.start*Gt,Me=(re.start+re.count)*Gt;Et!==null&&(kt=Math.max(kt,Et.start*Gt),Me=Math.min(Me,(Et.start+Et.count)*Gt)),Pt!==null?(kt=Math.max(kt,0),Me=Math.min(Me,Pt.count)):ve!=null&&(kt=Math.max(kt,0),Me=Math.min(Me,ve.count));let sn=Me-kt;if(sn<0||sn===1/0)return;xt.setup(q,W,St,J,Pt);let ze,Oe=j;if(Pt!==null&&(ze=b.get(Pt),Oe=Mt,Oe.setIndex(ze)),q.isMesh)W.wireframe===!0?(bt.setLineWidth(W.wireframeLinewidth*Ae()),Oe.setMode(k.LINES)):Oe.setMode(k.TRIANGLES);else if(q.isLine){let An=W.linewidth;An===void 0&&(An=1),bt.setLineWidth(An*Ae()),q.isLineSegments?Oe.setMode(k.LINES):q.isLineLoop?Oe.setMode(k.LINE_LOOP):Oe.setMode(k.LINE_STRIP)}else q.isPoints?Oe.setMode(k.POINTS):q.isSprite&&Oe.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Oe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let An=q._multiDrawStarts,Ht=q._multiDrawCounts,On=q._multiDrawCount,Re=Pt?b.get(Pt).bytesPerElement:1,Ds=$t.get(W).currentProgram.getUniforms();for(let Rn=0;Rn<On;Rn++)Ds.setValue(k,"_gl_DrawID",Rn),Oe.render(An[Rn]/Re,Ht[Rn])}else if(q.isInstancedMesh)Oe.renderInstances(kt,sn,q.count);else if(J.isInstancedBufferGeometry){let An=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ht=Math.min(J.instanceCount,An);Oe.renderInstances(kt,sn,Ht)}else Oe.render(kt,sn)};function ff(w,O,J,W){N!==null&&w.isNodeMaterial&&N.setObject(W,w),mt===!0&&it.setState(w,J,!1),w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=wn,w.needsUpdate=!0,va(w,O,W),w.side=ws,w.needsUpdate=!0,va(w,O,W),w.side=un):va(w,O,W)}this.compile=function(w,O,J=null){J===null&&(J=w),N!==null&&N.renderStart(w,O,J),_=nt.get(J),_.init(O),v.push(_),J.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),w!==J&&w.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),N!==null&&N.updateLights(_.state.lightsArray),Ot=this.localClippingEnabled,mt=it.init(this.clippingPlanes,Ot),mt===!0&&it.setGlobalState(this.clippingPlanes,O),N!==null&&vt.render(_.state.shadowsArray,J,O);let W=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Et=q.material;if(Et)if(Array.isArray(Et))for(let zt=0;zt<Et.length;zt++){let St=Et[zt];ff(St,J,O,q),W.add(St)}else ff(Et,J,O,q),W.add(Et)}),_=v.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(w,O,J=null){let W=this.compile(w,O,J);return new Promise(q=>{function Et(){if(W.forEach(function(zt){let Pt=$t.get(zt).currentProgram;(Pt===void 0||Pt.isReady())&&W.delete(zt)}),W.size===0){q(w);return}setTimeout(Et,10)}pe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Uh=null;function ig(w){Uh&&Uh(w)}function pf(){Ls.stop()}function mf(){Ls.start()}let Ls=new _0;Ls.setAnimationLoop(ig),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(w){Uh=w,ht.setAnimationLoop(w),w===null?Ls.stop():Ls.start()},ht.addEventListener("sessionstart",pf),ht.addEventListener("sessionend",mf),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(w,O);let J=ht.enabled===!0&&ht.isPresenting===!0,W=P!==null&&($===null||J)&&P.begin(A,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(O),O=ht.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,O,$),_=nt.get(w,v.length),_.init(O),_.state.textureUnits=te.getTextureUnits(),v.push(_),Rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?yt.setFromArrayCamera(O):at.setFromProjectionMatrix(Rt,si,O.reversedDepth),Ot=this.localClippingEnabled,mt=it.init(this.clippingPlanes,Ot),T=wt.get(w,p.length),T.init(),p.push(T),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let zt=A.xr.getDepthSensingMesh();zt!==null&&Fh(zt,O,-1/0,A.sortObjects)}Fh(w,O,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(_.state.lightsArray),A.sortObjects===!0&&T.sort(Wt,Ne),ye=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ye&&F.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),mt===!0&&it.beginShadows();let q=_.state.shadowsArray;if(vt.render(q,w,O),mt===!0&&it.endShadows(),(W&&P.hasRenderPass())===!1){let zt=T.opaque,St=T.transmissive;if(_.setupLights(),O.isArrayCamera){let Pt=O.cameras;if(St.length>0)for(let Gt=0,re=Pt.length;Gt<re;Gt++){let ve=Pt[Gt];xf(zt,St,w,ve)}ye&&F.render(w);for(let Gt=0,re=Pt.length;Gt<re;Gt++){let ve=Pt[Gt];gf(T,w,ve,ve.viewport)}}else St.length>0&&xf(zt,St,w,O),ye&&F.render(w),gf(T,w,O)}$!==null&&G===0&&(te.updateMultisampleRenderTarget($),te.updateRenderTargetMipmap($)),W&&P.end(A),w.isScene===!0&&w.onAfterRender(A,w,O),xt.resetDefaultState(),V=-1,Z=null,v.pop(),v.length>0?(_=v[v.length-1],te.setTextureUnits(_.state.textureUnits),mt===!0&&it.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,N!==null&&N.renderEnd()};function Fh(w,O,J,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){let zt=O.isArrayCamera?yt:at;if(!w.frustumCulled||w.intersectsFrustum(zt)){W&&Xt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Rt);let St=lt.update(w),Pt=w.material;Pt.visible&&T.push(w,St,Pt,J,Xt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let zt=O.isArrayCamera?yt:at;if(!w.frustumCulled||w.intersectsFrustum(zt)){let St=lt.update(w),Pt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xt.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Xt.copy(St.boundingSphere.center)),Xt.applyMatrix4(w.matrixWorld).applyMatrix4(Rt)),Array.isArray(Pt)){let Gt=St.groups;for(let re=0,ve=Gt.length;re<ve;re++){let kt=Gt[re],Me=Pt[kt.materialIndex];Me&&Me.visible&&T.push(w,St,Me,J,Xt.z,kt,O)}}else Pt.visible&&T.push(w,St,Pt,J,Xt.z,null,O)}}}let Et=w.children;for(let zt=0,St=Et.length;zt<St;zt++)Fh(Et[zt],O,J,W)}function gf(w,O,J,W){let{opaque:q,transmissive:Et,transparent:zt}=w;_.setupLightsView(J),mt===!0&&it.setGlobalState(A.clippingPlanes,J),W&&bt.viewport(Y.copy(W)),q.length>0&&$o(q,O,J),Et.length>0&&$o(Et,O,J),zt.length>0&&$o(zt,O,J),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function xf(w,O,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[W.id]===void 0){let kt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[W.id]=new Ln(1,1,{generateMipmaps:!0,type:kt?Yn:qn,minFilter:rs,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Et=_.state.transmissionRenderTarget[W.id],zt=W.viewport||Y;Et.setSize(zt.z*A.transmissionResolutionScale,zt.w*A.transmissionResolutionScale);let St=A.getRenderTarget(),Pt=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();A.setRenderTarget(Et),A.getClearColor(Q),_t=A.getClearAlpha(),_t<1&&A.setClearColor(16777215,.5),A.clear(),ye&&F.render(J);let re=A.toneMapping;A.toneMapping=Ri;let ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),_.setupLightsView(W),mt===!0&&it.setGlobalState(A.clippingPlanes,W),$o(w,J,W),te.updateMultisampleRenderTarget(Et),te.updateRenderTargetMipmap(Et),pe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Me=0,sn=O.length;Me<sn;Me++){let ze=O[Me],{object:Oe,geometry:An,material:Ht,group:On}=ze;if(Ht.side===un&&Oe.layers.test(W.layers)){let Re=Ht.side;Ht.side=wn,Ht.needsUpdate=!0,_f(Oe,J,W,An,Ht,On),Ht.side=Re,Ht.needsUpdate=!0,kt=!0}}kt===!0&&(te.updateMultisampleRenderTarget(Et),te.updateRenderTargetMipmap(Et))}A.setRenderTarget(St,Pt,Gt),A.setClearColor(Q,_t),ve!==void 0&&(W.viewport=ve),A.toneMapping=re}function $o(w,O,J){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Et=w.length;q<Et;q++){let zt=w[q],{object:St,geometry:Pt,group:Gt}=zt,re=zt.material;re.allowOverride===!0&&W!==null&&(re=W),St.layers.test(J.layers)&&_f(St,O,J,Pt,re,Gt)}}function _f(w,O,J,W,q,Et){N!==null&&q.isNodeMaterial&&N.setObject(w,q),w.onBeforeRender(A,O,J,W,q,Et),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(A,O,J,W,w,Et),q.transparent===!0&&q.side===un&&q.forceSinglePass===!1?(q.side=wn,q.needsUpdate=!0,A.renderBufferDirect(J,O,W,q,w,Et),q.side=ws,q.needsUpdate=!0,A.renderBufferDirect(J,O,W,q,w,Et),q.side=un):A.renderBufferDirect(J,O,W,q,w,Et),w.onAfterRender(A,O,J,W,q,Et)}function yf(w){let O=0;for(let J of w)J.texture!==null&&O++;return O}function va(w,O,J){O.isScene!==!0&&(O=_e);let W=$t.get(w),q=_.state.lights,Et=_.state.shadowsArray,zt=q.state.version,St=rt.getParameters(w,q.state,Et,O,J,_.state.lightProbeGridArray),Pt=rt.getProgramCacheKey(St),Gt=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let re=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=L.get(w.envMap||W.environment,re),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Gt===void 0&&(w.addEventListener("dispose",De),Gt=new Map,W.programs=Gt,W.programVariants=new Map);let ve=Gt.get(Pt);if(ve!==void 0){if(W.currentProgram===ve&&W.lightsStateVersion===zt)return Mf(w,St),ve}else St.uniforms=rt.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,J,St),w.onBeforeCompile(St,A),ve=rt.acquireProgram(St,Pt),Gt.set(Pt,ve),W.uniforms=St.uniforms;let kt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=it.uniform),Mf(w,St),W.needsLights=og(w),W.lightsStateVersion=zt,W.needsLights&&(kt.ambientLightColor.value=q.state.ambient,kt.lightProbe.value=q.state.probe,kt.sunLights.value=q.state.sun,kt.sunLightShadows.value=q.state.sunShadow,kt.directionalLights.value=q.state.directional,kt.directionalLightShadows.value=q.state.directionalShadow,kt.spotLights.value=q.state.spot,kt.spotLightShadows.value=q.state.spotShadow,kt.rectAreaLights.value=q.state.rectArea,kt.ltc_1.value=q.state.rectAreaLTC1,kt.ltc_2.value=q.state.rectAreaLTC2,kt.pointLights.value=q.state.point,kt.pointLightShadows.value=q.state.pointShadow,kt.hemisphereLights.value=q.state.hemi,kt.sunShadowMatrix.value=q.state.sunShadowMatrix,kt.sunShadowCascade.value=q.state.sunShadowCascade,kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,kt.spotLightMatrix.value=q.state.spotLightMatrix,kt.spotLightMap.value=q.state.spotLightMap,kt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=yf(_.state.lightProbeGridArray),W.currentProgram=ve,W.uniformsList=null,ve}function sg(w,O,J,W,q){let Et=$t.get(w),zt=Et.currentProgram.id+","+W+","+q,St=Et.programVariants.get(zt);return St===void 0?(St=va(w,O,J),Et.programVariants.set(zt,St)):(Et.currentProgram=St,Et.uniformsList=null,Et.outputColorSpace=W,Et.toneMapping=q),St}function vf(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Qr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Mf(w,O){let J=$t.get(w);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function rg(w,O,J,W,q){O.isScene!==!0&&(O=_e),te.resetTextureUnits();let Et=O.fog,zt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,St=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Se.workingColorSpace,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Gt=L.get(W.envMap||zt,Pt),re=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ve=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),kt=!!J.morphAttributes.position,Me=!!J.morphAttributes.normal,sn=!!J.morphAttributes.color,ze=Ri;W.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ze=A.toneMapping);let Oe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,An=Oe!==void 0?Oe.length:0,Ht=$t.get(W),On=_.state.lights;if(mt===!0&&(Ot===!0||w!==Z)){let Ye=w===Z&&W.id===V;it.setState(W,w,Ye)}let Re=!1,Ds=!1;W.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==On.state.version||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==Gt||W.fog===!0&&Ht.fog!==Et||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==it.numPlanes||Ht.numIntersection!==it.numIntersection)||Ht.vertexAlphas!==re||Ht.vertexTangents!==ve||Ht.morphTargets!==kt||Ht.morphNormals!==Me||Ht.morphColors!==sn||Ht.morphTargetsCount!==An||Ht.numLightProbeGrids!==yf(_.state.lightProbeGridArray)?Re=!0:(Ht.outputColorSpace!==St||Ht.toneMapping!==ze)&&(Ds=!0):(Re=!0,Ht.__version=W.version);let Rn=Ht.currentProgram;(Re===!0||Ds===!0)&&(Rn=Ds===!0?sg(W,O,q,St,ze):va(W,O,q),N&&W.isNodeMaterial&&N.onUpdateProgram(W,Rn,Ht));let Jo=!1,ds=!1,Ns=!1,Ee=Rn.getUniforms(),Mn=Ht.uniforms;if(bt.useProgram(Rn.program)&&(Jo=!0,ds=!0,Ns=!0),W.id!==V&&(V=W.id,ds=!0),Jo||Z!==w){bt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ee.setValue(k,"projectionMatrix",w.projectionMatrix),Ee.setValue(k,"viewMatrix",w.matrixWorldInverse);let xn=Ee.map.cameraPosition;xn!==void 0&&xn.setValue(k,oe.setFromMatrixPosition(w.matrixWorld)),Fe.logarithmicDepthBuffer&&Ee.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ee.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,ds=!0,Ns=!0)}if(Ht.needsLights&&(On.state.sunShadowMap.length>0&&Ee.setValue(k,"sunShadowMap",On.state.sunShadowMap,te),On.state.directionalShadowMap.length>0&&Ee.setValue(k,"directionalShadowMap",On.state.directionalShadowMap,te),On.state.spotShadowMap.length>0&&Ee.setValue(k,"spotShadowMap",On.state.spotShadowMap,te),On.state.pointShadowMap.length>0&&Ee.setValue(k,"pointShadowMap",On.state.pointShadowMap,te)),q.isSkinnedMesh){Ee.setOptional(k,q,"bindMatrix"),Ee.setOptional(k,q,"bindMatrixInverse");let Ye=q.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Ee.setValue(k,"boneTexture",Ye.boneTexture,te))}q.isBatchedMesh&&(Ee.setOptional(k,q,"batchingTexture"),Ee.setValue(k,"batchingTexture",q._matricesTexture,te),Ee.setOptional(k,q,"batchingIdTexture"),Ee.setValue(k,"batchingIdTexture",q._indirectTexture,te),Ee.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&Ee.setValue(k,"batchingColorTexture",q._colorsTexture,te));let ci=J.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&st.update(q,J,Rn),(ds||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,Ee.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Mn.envMapIntensity.value=O.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=y1()),ds){if(Ee.setValue(k,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&ag(Mn,Ns),Et&&W.fog===!0&&gt.refreshFogUniforms(Mn,Et),gt.refreshMaterialUniforms(Mn,W,Tt,Ft,_.state.transmissionRenderTarget[w.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Ye=M,xn=0;for(let Wi of _.state.lightProbeGridArray)Wi.texture!==null&&(Ye.textures[xn]=Wi.texture,Ye.min[xn]=Wi.boundingBox.min,Ye.max[xn]=Wi.boundingBox.max,Ye.resolution[xn]=Wi.resolution,xn++);for(let Wi in Ye)Ye[Wi].length=xn;Mn.probesSH.value=Ye.textures,Mn.probesMin.value=Ye.min,Mn.probesMax.value=Ye.max,Mn.probesResolution.value=Ye.resolution}Qr.upload(k,vf(Ht),Mn,te)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qr.upload(k,vf(Ht),Mn,te),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ee.setValue(k,"center",q.center),Ee.setValue(k,"modelViewMatrix",q.modelViewMatrix),Ee.setValue(k,"normalMatrix",q.normalMatrix),Ee.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ye=W.uniformsGroups;for(let xn=0,Wi=Ye.length;xn<Wi;xn++){let bf=Ye[xn];qt.update(bf,Rn),qt.bind(bf,Rn)}}return Rn}function ag(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function og(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,O,J){let W=$t.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),$t.get(w.texture).__webglTexture=O,$t.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let J=$t.get(w);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,J=0){$=w,H=O,G=J;let W=null,q=!1,Et=!1;if(w){let St=$t.get(w);if(St.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(k.FRAMEBUFFER,St.__webglFramebuffer),Y.copy(w.viewport),ft.copy(w.scissor),Lt=w.scissorTest,bt.viewport(Y),bt.scissor(ft),bt.setScissorTest(Lt),V=-1;return}else if(St.__webglFramebuffer===void 0)te.setupRenderTarget(w);else if(St.__hasExternalTextures)te.rebindTextures(w,$t.get(w.texture).__webglTexture,$t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let re=w.depthTexture;if(St.__boundDepthTexture!==re){if(re!==null&&$t.has(re)&&(w.width!==re.image.width||w.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Et=!0);let Gt=$t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?W=Gt[O][J]:W=Gt[O],q=!0):w.samples>0&&te.useMultisampledRTT(w)===!1?W=$t.get(w).__webglMultisampledFramebuffer:Array.isArray(Gt)?W=Gt[J]:W=Gt,Y.copy(w.viewport),ft.copy(w.scissor),Lt=w.scissorTest}else Y.copy(Yt).multiplyScalar(Tt).floor(),ft.copy(fe).multiplyScalar(Tt).floor(),Lt=xe;if(J!==0&&(W=I),bt.bindFramebuffer(k.FRAMEBUFFER,W)&&bt.drawBuffers(w,W),bt.viewport(Y),bt.scissor(ft),bt.setScissorTest(Lt),q){let St=$t.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,St.__webglTexture,J)}else if(Et){let St=O;for(let Pt=0;Pt<w.textures.length;Pt++){let Gt=$t.get(w.textures[Pt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Pt,Gt.__webglTexture,J,St)}}else if(w!==null&&J!==0){let St=$t.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,St.__webglTexture,J)}V=-1};function Sf(w){let O=$t.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Fe.textureFormatReadable(w.format),O.__typeReadable=Fe.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,J,W,q,Et,zt,St=0){if(!(w&&w.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Pt=Pt[zt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){bt.bindFramebuffer(k.FRAMEBUFFER,Pt);try{let Gt=w.textures[St],re=Gt.format,ve=Gt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let kt=Sf(Gt);if(kt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&J>=0&&J<=w.height-q&&k.readPixels(O,J,W,q,pt.convert(re),pt.convert(ve),Et)}finally{let Gt=$!==null?$t.get($).__webglFramebuffer:null;bt.bindFramebuffer(k.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(w,O,J,W,q,Et,zt,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&zt!==void 0&&(Pt=Pt[zt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(O>=0&&O<=w.width-W&&J>=0&&J<=w.height-q){bt.bindFramebuffer(k.FRAMEBUFFER,Pt);let Gt=w.textures[St],re=Gt.format,ve=Gt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let kt=Sf(Gt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Me),k.bufferData(k.PIXEL_PACK_BUFFER,Et.byteLength,k.STREAM_READ),k.readPixels(O,J,W,q,pt.convert(re),pt.convert(ve),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let sn=$!==null?$t.get($).__webglFramebuffer:null;bt.bindFramebuffer(k.FRAMEBUFFER,sn);let ze=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await kp(k,ze,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Me),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Et),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Me),k.deleteSync(ze),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,J=0){let W=Math.pow(2,-J),q=Math.floor(w.image.width*W),Et=Math.floor(w.image.height*W),zt=O!==null?O.x:0,St=O!==null?O.y:0;te.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,zt,St,q,Et),bt.unbindTexture()},this.copyTextureToTexture=function(w,O,J=null,W=null,q=0,Et=0){let zt,St,Pt,Gt,re,ve,kt,Me,sn,ze=w.isCompressedTexture?w.mipmaps[Et]:w.image;if(J!==null)zt=J.max.x-J.min.x,St=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,re=J.min.y,ve=J.isBox3?J.min.z:0;else{let Ee=Math.pow(2,-q);zt=Math.floor(ze.width*Ee),St=Math.floor(ze.height*Ee),w.isDataArrayTexture?Pt=ze.depth:w.isData3DTexture?Pt=Math.floor(ze.depth*Ee):Pt=1,Gt=0,re=0,ve=0}W!==null?(kt=W.x,Me=W.y,sn=W.z):(kt=0,Me=0,sn=0);let Oe=pt.convert(O.format),An=pt.convert(O.type),Ht;O.isData3DTexture?(te.setTexture3D(O,0),Ht=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),Ht=k.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),Ht=k.TEXTURE_2D),bt.activeTexture(k.TEXTURE0),bt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),bt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),bt.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let On=bt.getParameter(k.UNPACK_ROW_LENGTH),Re=bt.getParameter(k.UNPACK_IMAGE_HEIGHT),Ds=bt.getParameter(k.UNPACK_SKIP_PIXELS),Rn=bt.getParameter(k.UNPACK_SKIP_ROWS),Jo=bt.getParameter(k.UNPACK_SKIP_IMAGES);bt.pixelStorei(k.UNPACK_ROW_LENGTH,ze.width),bt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ze.height),bt.pixelStorei(k.UNPACK_SKIP_PIXELS,Gt),bt.pixelStorei(k.UNPACK_SKIP_ROWS,re),bt.pixelStorei(k.UNPACK_SKIP_IMAGES,ve);let ds=w.isDataArrayTexture||w.isData3DTexture,Ns=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Ee=$t.get(w),Mn=$t.get(O),ci=$t.get(Ee.__renderTarget),Ye=$t.get(Mn.__renderTarget);bt.bindFramebuffer(k.READ_FRAMEBUFFER,ci.__webglFramebuffer),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let xn=0;xn<Pt;xn++)ds&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$t.get(w).__webglTexture,q,ve+xn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$t.get(O).__webglTexture,Et,sn+xn)),k.blitFramebuffer(Gt,re,Gt+zt,re+St,kt,Me,kt+zt,Me+St,k.DEPTH_BUFFER_BIT,k.NEAREST);bt.bindFramebuffer(k.READ_FRAMEBUFFER,null),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||$t.has(w)){let Ee=$t.get(w),Mn=$t.get(O);bt.bindFramebuffer(k.READ_FRAMEBUFFER,C),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let ci=0;ci<Pt;ci++)ds?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ee.__webglTexture,q,ve+ci):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,q),Ns?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mn.__webglTexture,Et,sn+ci):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mn.__webglTexture,Et),q!==0?k.blitFramebuffer(Gt,re,Gt+zt,re+St,kt,Me,kt+zt,Me+St,k.COLOR_BUFFER_BIT,k.NEAREST):Ns?k.copyTexSubImage3D(Ht,Et,kt,Me,sn+ci,Gt,re,zt,St):k.copyTexSubImage2D(Ht,Et,kt,Me,Gt,re,zt,St);bt.bindFramebuffer(k.READ_FRAMEBUFFER,null),bt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ns?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Ht,Et,kt,Me,sn,zt,St,Pt,Oe,An,ze.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Ht,Et,kt,Me,sn,zt,St,Pt,Oe,ze.data):k.texSubImage3D(Ht,Et,kt,Me,sn,zt,St,Pt,Oe,An,ze):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Et,kt,Me,zt,St,Oe,An,ze.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Et,kt,Me,ze.width,ze.height,Oe,ze.data):k.texSubImage2D(k.TEXTURE_2D,Et,kt,Me,zt,St,Oe,An,ze);bt.pixelStorei(k.UNPACK_ROW_LENGTH,On),bt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Re),bt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ds),bt.pixelStorei(k.UNPACK_SKIP_ROWS,Rn),bt.pixelStorei(k.UNPACK_SKIP_IMAGES,Jo),Et===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Ht),bt.unbindTexture()},this.initRenderTarget=function(w){$t.get(w).__webglFramebuffer===void 0&&te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?te.setTextureCube(w,0):w.isData3DTexture?te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?te.setTexture2DArray(w,0):te.setTexture2D(w,0),bt.unbindTexture()},this.resetState=function(){H=0,G=0,$=null,bt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};function I0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new an;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let d=n[u],h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,d=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=C0(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let S=0;S<a[u].length;++S)f.push(a[u][S][h]);let m=C0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function C0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Pn(a,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<e;m++){let S=u.getComponent(h,m);o.setComponent(h+d,m,S)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var ih=class extends ji{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Pe;t.deleteAttribute("uv");let e=new ss({side:wn}),i=new ss,s=new Ai(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Dt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Dn(t,i,6),o=new ke;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Dt(t,ea(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Dt(t,ea(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Dt(t,ea(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new Dt(t,ea(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new Dt(t,ea(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new Dt(t,ea(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ea(n){return new hn({color:0,emissive:16777215,emissiveIntensity:n})}var Ui=7,be=()=>{Ui|=0,Ui=Ui+1831565813|0;let n=Math.imul(Ui^Ui>>>15,1|Ui);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},U=(n,t)=>n+be()*(t-n),vn=n=>n[Math.floor(be()*n.length)],Je=(n,t,e)=>Math.max(t,Math.min(e,n)),cs=(n,t,e)=>{let i=Je((e-n)/(t-n),0,1);return i*i*(3-2*i)},rr=(n,t)=>Math.atan2(Math.sin(n-t),Math.cos(n-t)),Un=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),se=z;function Js(n,t,e,i){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let r=new ks(s);return r.magFilter=r.minFilter=je,r.generateMipmaps=!1,r.colorSpace=zn,i&&(r.wrapS=r.wrapT=Lr,r.repeat.set(i[0],i[1])),r}var M1=(n,t,e,i,s,r)=>{n.fillStyle=i,n.fillRect(0,0,t,e);for(let a=0;a<r;a++)n.fillStyle=vn(s),n.fillRect(Math.floor(U(0,t)),Math.floor(U(0,e)),1,1)},Bt=(n,t={})=>new hn({color:n,flatShading:!0,...t}),dt=(n,t,e,i)=>new Dt(new Pe(n,t,e),i),Qt=new ke,yi=new Ut,Ts=new cn,ar=new se(0,1,0),Bo=document.getElementById("game"),mn=new th({canvas:Bo,antialias:!1});mn.shadowMap.enabled=!0;mn.shadowMap.type=bs;var Ue=new ji;Ue.background=new Ut("#5f9440");var En=new Ss(-1,1,1,-1,.1,300),dh=2,js=22,or=Math.PI/4,cm=or,hd=Kc.degToRad(50);{let n=new jr(mn);Ue.environment=n.fromScene(new ih,.04).texture,Ue.environmentIntensity=.55,n.dispose()}var nr=new mo(16777215,4473924,1.2);Ue.add(nr);var oi=new xo(16777215,2.4);oi.castShadow=!0;oi.shadow.mapSize.set(2048,2048);Object.assign(oi.shadow.camera,{left:-28,right:28,top:28,bottom:-28,near:1,far:110});oi.shadow.bias=-8e-4;Ue.add(oi,oi.target);var Hd={wasteland:{bg:"#8d8a6a",sky:"#ddd6bc",gnd:"#4a4436",hemiI:1.2,sun:"#ffe2b8",sunI:2.1,sunDir:[-14,20,8],grass:"#8c8a5c",dirt:"#8f7a5c",rut:"#6a5640",ramp:"#ad9574",dust:"#a8957a",skid:"#3a2e22",grip:.9,powder:!0,trees:{dead:.5,pine:.3,round:.2},leaf:["#45553a","#3c4b33","#4f5a3c"],leaf2:["#6a6a3a","#5a5f36","#7a6a3a"],birchLeaf:["#7a7a42"],bush:["#6a6a40","#5a5a38","#7a6e44"],rock:"#8a8580",tuft:"#7a7a48",tufts:.7,flowers:0,water:"#5a6a58",sand:"#9a8a6a",wheat:["#a89a5a","#988a4a","#b0a060"],roof:"#5a4a42",wall:"#b8ad98",stone:"#7a7670",barn:"#5a3a30",fog:"#aaa58c"},normal:{bg:"#5f9440",sky:"#e4f3ff",gnd:"#4d6b30",hemiI:1.25,sun:"#fff0d2",sunI:2.4,sunDir:[-12,22,7],grass:"#6aa646",dirt:"#b48d5c",rut:"#94703f",ramp:"#dcbb86",dust:"#d8c49a",skid:"#4a3420",grip:1,powder:!1,trees:{pine:.45,round:.4,birch:.15},leaf:["#2f6b3a","#3a7d43","#285e33"],leaf2:["#3f8a3c","#4f9a40","#5aa04a"],birchLeaf:["#8fbf4a","#a6c95a"],bush:["#3f8a3c","#4c9a44"],rock:"#a3a3ae",tuft:"#4f8a35",tufts:1,flowers:1,water:"#4d8fb4",sand:"#cdbb8a",wheat:["#e3c25c","#d4ac44","#efd373","#c99b3a"],roof:"#b8683b",wall:"#eee2c6",stone:"#8d8e96",barn:"#9c3b2b"},snow:{bg:"#dfe8ef",sky:"#eef6ff",gnd:"#9fb3c4",hemiI:1.35,sun:"#ffffff",sunI:1.9,sunDir:[-12,22,7],grass:"#eef3f7",dirt:"#c9d3dc",rut:"#a4b1be",ramp:"#ffffff",dust:"#ffffff",skid:"#8d9cab",grip:.55,powder:!0,trees:{pine:.8,dead:.2},leaf:["#2c5a40","#335f47","#264f38"],leaf2:["#2c5a40"],birchLeaf:["#2c5a40"],bush:["#e4ebf0","#d5dee6"],rock:"#8e98a8",tuft:"#ffffff",tufts:0,flowers:0,water:"#bfe3f2",sand:"#dde6ec",wheat:["#d9d2bd","#e8e2d0","#cfc6ab"],roof:"#7a4a32",wall:"#e6dcc6",stone:"#8a909c",barn:"#8e3626",snowCap:!0,ice:!0,weather:"snow",fog:"#e9f0f5"},desert:{bg:"#e6c88f",sky:"#fff1d6",gnd:"#b08a50",hemiI:1.3,sun:"#fff0d0",sunI:2.8,sunDir:[-10,24,6],grass:"#e2c387",dirt:"#c99a5e",rut:"#a87a45",ramp:"#f0d9a8",dust:"#e8cf98",skid:"#9a7040",grip:.85,powder:!0,trees:{cactus:.7,dead:.3},leaf:["#5f8f4a"],leaf2:["#5f8f4a"],birchLeaf:["#5f8f4a"],cactus:["#5f8f4a","#6a9a52","#567f42"],bush:["#a88a52","#9a7a45"],rock:"#c98b5a",tuft:"#b59a5a",tufts:.5,flowers:0,water:"#3f9ab0",sand:"#f0dcae",wheat:["#c9a86a","#b8955a"],roof:"#c27a4a",wall:"#e2c49a",stone:"#c49a6c",barn:"#b5653d"},rain:{bg:"#53654f",sky:"#b8c4cc",gnd:"#3a4a34",hemiI:1,sun:"#c8d4e0",sunI:.95,sunDir:[-8,22,10],grass:"#557f40",dirt:"#77583a",rut:"#523b26",ramp:"#94775a",dust:"#6b5134",skid:"#2e2014",grip:.7,powder:!1,trees:{pine:.5,round:.5},leaf:["#25553a","#2d5f3f"],leaf2:["#2f6e30","#386f34"],birchLeaf:["#6f9a3a"],bush:["#2f6e30","#386f34"],rock:"#80848c",tuft:"#3f6e2c",tufts:1,flowers:.3,water:"#456f88",sand:"#8f8466",wheat:["#b89b48","#a88a3e"],roof:"#8a4e30",wall:"#d6ccb4",stone:"#74767e",barn:"#7e2f24",weather:"rain",fog:"#6a7a72",puddles:!0},sunset:{bg:"#c98a5a",sky:"#ffc9a0",gnd:"#4a3a40",hemiI:1.1,sun:"#ffa860",sunI:2.6,sunDir:[-26,11,12],grass:"#7f9a42",dirt:"#b8875a",rut:"#8e6440",ramp:"#e0b383",dust:"#e0b88a",skid:"#5a3a22",grip:1,powder:!1,trees:{round:.45,pine:.35,birch:.2},leaf:["#3d5e34","#46663a"],leaf2:["#d9822b","#c4532a","#e0a030","#b8452a"],birchLeaf:["#f0c040","#e8a830"],bush:["#b8692e","#8a7a35"],rock:"#a89a9a",tuft:"#8a8a3a",tufts:1,flowers:1,water:"#5a7fa0",sand:"#d8b88a",wheat:["#e8b850","#d89a40"],roof:"#a85a35",wall:"#f0dcc0",stone:"#8a8088",barn:"#a03a28"}},Cs="wasteland";try{let n=localStorage.getItem("zombie-theme");Hd[n]&&(Cs=n)}catch{}var ut=Hd[Cs],ce={x0:6,x1:13,z0:-3,z1:4},Xe={x:-9,z:-6,r:3},ae=115,Tn=n=>62+12*Math.sin(2*n)+7*Math.cos(3*n+.5)+3*Math.sin(5*n+1),da=[.35,1.35,2.3,3.05,-2.05,-1],wd=1.8,hm=n=>n>-7&&n<0?wd*Math.pow((n+7)/7,1.4):n>=0&&n<1.6?wd*(1-n/1.6):0,S1=(n,t)=>2.2*Math.sin(n*.045+1)*Math.cos(t*.04-.5)+.9*Math.sin(n*.11+t*.09)+.35*Math.sin(n*.27-t*.23)+.15*Math.sin(n*.6+t*.5);function la(n,t){let e=Math.atan2(t,n);return{th:e,w:cs(4.8,2.8,Math.abs(Math.hypot(n,t)-Tn(e)))}}function Ed(n,t){let e=Math.max(ce.x0-n,0,n-ce.x1),i=Math.max(ce.z0-t,0,t-ce.z1);return cs(6,9.5,Math.hypot(n,t))*cs(2.5,6,Math.hypot(e,i))*cs(Xe.r+.8,Xe.r+3.5,Math.hypot(n-Xe.x,t-Xe.z))}function um(n,t){let{th:e,w:i}=la(n,t),s=Tn(e),r=S1(n,t)*(1-.7*i)+i*.09*(1+Math.sin(e*80));for(let o of da)r+=i*hm(rr(e,o)*s);let a=Math.max(Math.abs(n),Math.abs(t));return r+=cs(88,128,a)*7*(.65+.35*Math.sin(n*.07)*Math.cos(t*.06)),r*Ed(n,t)}var dm=[];function jt(n,t){let e=um(n,t);for(let i of dm){let s=n-i.x,r=t-i.z;s*s+r*r<(i.r+3.5)**2&&(e=i.h+(e-i.h)*cs(i.r,i.r+3.5,Math.hypot(s,r)))}return e}var fh={x:Math.cos(-.75)*(Tn(-.75)+24),z:Math.sin(-.75)*(Tn(-.75)+24)},ni=[{type:"shelter",x:fh.x,z:fh.z,size:9},{type:"house",x:0,z:0,size:4.5,rot:0},{type:"cabin",x:-15,z:9,size:3.5,rot:0},{type:"cabin",x:4,z:-16,size:3.5,rot:Math.PI/2},{type:"barn",x:19,z:13,size:5,rot:0},{type:"field",x:9.5,z:.5,size:5},{type:"pond",x:Xe.x,z:Xe.z,size:4}];Ui=101;var fm=(n,t,e)=>Math.abs(Math.hypot(n,t)-Tn(Math.atan2(t,n)))>e+6;function hr(n,t,e,i,s){for(let r=0,a=0;r<600&&a<s;r++){let o=U(-Math.PI,Math.PI),l=U(e,i),c=l*Math.cos(o),u=l*Math.sin(o);Math.max(Math.abs(c),Math.abs(u))>ae-10||!fm(c,u,t)||ni.some(d=>Math.hypot(d.x-c,d.z-u)<d.size+t+6)||(ni.push({type:n,x:c,z:u,size:t,rot:be()<.5?0:Math.PI/2}),a++)}}hr("ruins",4.5,24,31,2);hr("watch",2.5,24,31,2);hr("tower",2.5,82,108,3);hr("ruins",4.5,82,108,3);hr("watch",2.5,82,108,3);hr("barn",5,82,108,2);hr("cabin",3.5,82,108,4);var ir=[];{let n=new se(-108,0,-78),t=new se(108,0,52),e=Math.floor(n.distanceTo(t)/24),i=Math.atan2(t.x-n.x,t.z-n.z);for(let s=0;s<=e;s++){let r=n.x+(t.x-n.x)*s/e,a=n.z+(t.z-n.z)*s/e;if(!fm(r,a,2)||ni.some(l=>Math.hypot(l.x-r,l.z-a)<l.size+5)||Math.hypot(r,a)<22)continue;let o={type:"pylon",x:r,z:a,size:2,rot:i};ni.push(o),ir.push(o)}}for(let n of ni)n.type!=="field"&&n.type!=="pond"&&dm.push({x:n.x,z:n.z,r:n.size+.6,h:um(n.x,n.z)});var Be=new ie;Ue.add(Be);var tr=[],ya=[],hs=[],li=[],lr=[],ph={},ca=null,oh=[],mh=null,Vt={};function Di(n,t,e,i){Be.add(n),li.push({o:n,r:t,m:e,c:i,vx:0,vy:0,vz:0,w:new se,fly:!1,cd:0})}function Vn(n,t,e,i,s){let r=new se().subVectors(t,n),a=r.length(),o=dt(e,a,e,i);return o.position.copy(n).addScaledVector(r,.5),o.quaternion.setFromUnitVectors(ar,r.normalize()),s.add(o),o}function ur(n){n.updateMatrixWorld(!0);let t=new Map;n.traverse(i=>{if(!i.isMesh)return;let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);s.clearGroups(),s.applyMatrix4(i.matrixWorld),(t.get(i.material)||t.set(i.material,[]).get(i.material)).push(s),i.geometry.dispose()});let e=new ie;for(let[i,s]of t){let r=new Dt(I0(s,!1),i);r.castShadow=r.receiveShadow=!0,e.add(r),s.forEach(a=>a.dispose())}return Be.add(e),e}var b1=(n,t,e,i,s,r,a)=>{Math.abs(Math.sin(s))>.5&&([e,i]=[i,e]),ya.push({x0:n-e,x1:n+e,z0:t-i,z1:t+i,h:r+a})};function ud(n,t){let{w:e,d:i,top:s}=t,r=jt(n.x,n.z),a=new ie;a.position.set(n.x,r,n.z),a.rotation.y=n.rot;let o=(m,S,g,x,y=0,E=0)=>(m.position.set(S,g,x),m.rotation.set(y,E,0),a.add(m),m);o(dt(e+.3,1.35,i+.3,Vt.stone),0,-.325,0),o(dt(e,s-.35,i,t.wallMat),0,.35+(s-.35)/2,0);let l=i/2+.45,c=i*.52,u=Math.atan2(c,l),d=Math.hypot(l,c),h=c-.3;for(let m of[1,-1])o(dt(e+.8,.16,d,t.roofMat),0,s+h-c/2,m*l/2,m*u),ut.snowCap&&o(dt(e+.7,.1,d*.9,Vt.snow),0,s+h-c/2+.12,m*l/2*.95,m*u);o(dt(e+.9,.18,.25,Vt.darkWood),0,s+h+.05,0);let f=new is;f.moveTo(-i/2,0),f.lineTo(i/2,0),f.lineTo(0,h),f.closePath();for(let m of[1,-1])o(new Dt(new Wr(f),t.gableMat),m*e/2,s,0,0,Math.PI/2);if(t.chimney&&(o(dt(.55,1.6,.55,Vt.stoneL),e*.28,s+h*.9,-i*.18),ut.snowCap&&o(dt(.6,.1,.6,Vt.snow),e*.28,s+h*.9+.82,-i*.18)),o(dt(t.doorW||.95,t.doorH||1.65,.1,Vt.darkWood),0,.35+(t.doorH||1.65)/2,i/2+.02),t.barnX){let m=t.doorW,S=t.doorH,g=i/2+.08;Vn(new se(-m/2,.4,g),new se(m/2,.35+S,g),.12,Vt.trim,a),Vn(new se(m/2,.4,g),new se(-m/2,.35+S,g),.12,Vt.trim,a)}for(let m of t.wins||[])o(dt(.8,.8,.08,Vt.wood),m,s*.62,i/2+.02),o(dt(.6,.6,.1,Vt.glass),m,s*.62,i/2+.03);for(let m of t.sideWins||[])o(dt(.08,.8,.8,Vt.wood),e/2+.02,s*.62,m),o(dt(.1,.6,.6,Vt.glass),e/2+.03,s*.62,m);ur(a),b1(n.x,n.z,e/2+.25,i/2+.25,n.rot,r,6)}function w1(n){let t=jt(n.x,n.z),e=new ie;e.position.set(n.x,t,n.z);let i=7,s=5.5,r=.55,a=[[-i/2,-s/2,i/2,-s/2],[i/2,-s/2,i/2,s/2],[i/2,s/2,-i/2,s/2],[-i/2,s/2,-i/2,-s/2]];for(let[o,l,c,u]of a)for(let d=0;d<3;d++){if(be()<.25)continue;let h=U(.6,3.4),f=o+(c-o)*(d+.5)/3,m=l+(u-l)*(d+.5)/3,S=l===u,g=S?Math.abs(c-o)/3-.1:r,x=S?r:Math.abs(u-l)/3-.1,y=dt(g,h+1,x,Vt.ruin);if(y.position.set(f,(h-1)/2,m),e.add(y),be()<.5){let E=dt(g*.5,.35,x,Vt.ruin);E.position.set(f+(S?g*.25:0),h+.17,m+(S?0:x*.25)),e.add(E)}if(ut.snowCap){let E=dt(g+.05,.1,x+.05,Vt.snow);E.position.set(f,h+.05,m),e.add(E)}ya.push({x0:n.x+f-g/2,x1:n.x+f+g/2,z0:n.z+m-x/2,z1:n.z+m+x/2,h:t+h})}ur(e);for(let o=0;o<9;o++){let l=U(0,6.28),c=U(3,5.5),u=n.x+Math.cos(l)*c,d=n.z+Math.sin(l)*c,h=U(.25,.5),f=dt(h,h*.7,h*1.2,Vt.ruin);f.position.set(u,jt(u,d)+h*.3,d),f.rotation.y=U(0,6),Di(f,h*.8,.6,ut.stone)}}function E1(n){let t=jt(n.x,n.z),e=new ie;e.position.set(n.x,t,n.z),e.rotation.y=n.rot+.4;let i=6.2,s=1.15;for(let[o,l]of[[1,1],[1,-1],[-1,1],[-1,-1]])Vn(new se(o*s*1.1,-.5,l*s*1.1),new se(o*s*.9,i+1.2,l*s*.9),.24,Vt.wood,e);for(let o of[[.3,3.1],[3.1,i]])for(let[l,c]of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]])Vn(new se(l[0]*s,o[0],l[1]*s),new se(c[0]*s,o[1],c[1]*s),.1,Vt.darkWood,e),Vn(new se(c[0]*s,o[0],c[1]*s),new se(l[0]*s,o[1],l[1]*s),.1,Vt.darkWood,e);let r=dt(3.2,.22,3.2,Vt.wood);r.position.y=i,e.add(r);for(let[o,l]of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]])Vn(new se(o[0]*1.5,i+.9,o[1]*1.5),new se(l[0]*1.5,i+.9,l[1]*1.5),.08,Vt.wood,e);let a=new Dt(new bn(2.5,1.7,4),Vt.roof);if(a.position.y=i+2.1,a.rotation.y=Math.PI/4,e.add(a),ut.snowCap){let o=new Dt(new bn(1.6,1,4),Vt.snow);o.position.y=i+2.55,o.rotation.y=Math.PI/4,e.add(o)}for(let o=0;o<10;o++)Vn(new se(1.35,o*.62,-.3),new se(1.35,o*.62,.3),.07,Vt.wood,e);ur(e),hs.push({x:n.x,z:n.z,r:1.7,h:t+9})}function T1(n){let t=jt(n.x,n.z),e=new ie;e.position.set(n.x,t,n.z);let i=new Dt(new yn(1.75,2,10,10),Vt.ruin);i.position.y=4,e.add(i);let s=new Dt(new yn(2,1.8,.5,10),Vt.ruin);s.position.y=9.1,e.add(s);for(let a=0;a<10;a++){let o=a/10*Math.PI*2,l=dt(.55,.6,.4,Vt.ruin);l.position.set(Math.cos(o)*1.8,9.65,Math.sin(o)*1.8),l.rotation.y=-o,e.add(l)}if(ut.snowCap){let a=new Dt(new yn(1.7,1.7,.12,10),Vt.snow);a.position.y=9.4,e.add(a)}let r=dt(.95,1.7,.3,Vt.darkWood);r.position.set(0,.85,1.95),e.add(r);for(let[a,o]of[[.5,3.5],[2.6,5.4],[4.4,7.3],[1.4,7.6]]){let l=dt(.2,.7,.3,Vt.dark);l.position.set(Math.sin(a)*1.82,o,Math.cos(a)*1.82),l.rotation.y=a,e.add(l)}ur(e),hs.push({x:n.x,z:n.z,r:2.05,h:t+11})}function A1(n){let t=jt(n.x,n.z),e=new ie;e.position.set(n.x,t,n.z),e.rotation.y=n.rot;let i=11,s=(l,c,u)=>{let d=1.3+-.9500000000000001*l;return new se(c*d,-.4+(i+.4)*l,u*d)},r=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let[l,c]of r)Vn(s(0,l,c),s(1,l,c),.16,Vt.steel,e);let a=[.04,.24,.45,.66,.86,1];for(let l=0;l<a.length-1;l++)for(let c=0;c<4;c++){let[u,d]=r[c],[h,f]=r[(c+1)%4];Vn(s(a[l],u,d),s(a[l],h,f),.08,Vt.steel,e),Vn(s(a[l],u,d),s(a[l+1],h,f),.06,Vt.steel,e)}Vn(new se(-3.4,i,0),new se(3.4,i,0),.16,Vt.steel,e),Vn(new se(-2.4,i+1.6,0),new se(2.4,i+1.6,0),.14,Vt.steel,e);for(let l of[1,-1])Vn(new se(l*.35,i-.9,0),new se(l*3.4,i,0),.08,Vt.steel,e),Vn(new se(l*.35,i+.6,0),new se(l*2.4,i+1.6,0),.08,Vt.steel,e),Vn(new se(l*.35,i,0),new se(0,i+2.4,0),.1,Vt.steel,e);let o=[[-3.2,i],[3.2,i],[-2.2,i+1.6],[2.2,i+1.6]];for(let[l,c]of o){let u=new Dt(new yn(.09,.09,.6,6),Vt.insul);u.position.set(l,c-.35,0),e.add(u)}e.updateMatrixWorld(!0),n.tips=o.map(([l,c])=>new se(l,c-.65,0).applyMatrix4(e.matrixWorld)),ur(e),hs.push({x:n.x,z:n.z,r:1.6,h:t+14})}function R1(){let n=new kr({color:ut.snowCap?"#3a3f46":"#2b2d31"});for(let t=0;t<ir.length-1;t++)for(let e=0;e<4;e++){let i=ir[t].tips[e],s=ir[t+1].tips[e],r=[],a=i.distanceTo(s)*.06;for(let o=0;o<=16;o++){let l=o/16;r.push(new se().lerpVectors(i,s,l).add(new se(0,-4*a*l*(1-l),0)))}Be.add(new Ka(new an().setFromPoints(r),n))}}function C1(){let n=(s,r,a,o=6)=>new yn(s,r,a,o),t=(s,r,a=7)=>new bn(s,r,a),e=s=>new Vr(s,0),i={pine:{r:.55,parts:[{g:n(.16,.22,.9),p:[0,.45,0],c:"trunk"},{g:t(1.3,1.5),p:[0,1.35,0],c:"leaf"},{g:t(1,1.3),p:[0,2.2,0],c:"leaf"},{g:t(.65,1.1),p:[0,3.05,0],c:"leaf"}]},round:{r:.5,parts:[{g:n(.18,.26,1.5),p:[0,.75,0],c:"trunk"},{g:e(1.25),p:[0,2.3,0],c:"leaf2"},{g:e(.85),p:[.45,3,.2],c:"leaf2"},{g:e(.75),p:[-.5,2.7,-.3],c:"leaf2"}]},birch:{r:.35,parts:[{g:n(.12,.15,2.6),p:[0,1.3,0],c:"birch"},{g:e(.95),p:[0,2.8,0],c:"birchLeaf"},{g:e(.6),p:[.3,3.5,.1],c:"birchLeaf"}]},dead:{r:.3,parts:[{g:n(.1,.2,2.4),p:[0,1.2,0],c:"deadwood"},{g:n(.05,.08,1),p:[.35,1.9,0],r:[0,0,-.8],c:"deadwood"},{g:n(.04,.07,.8),p:[-.3,2.1,.1],r:[.2,0,.9],c:"deadwood"},{g:n(.04,.06,.7),p:[.1,2.5,-.25],r:[-.7,0,0],c:"deadwood"}]},cactus:{r:.4,parts:[{g:n(.28,.32,2.6,8),p:[0,1.3,0],c:"cactus"},{g:n(.3,.3,.12,8),p:[0,2.62,0],c:"cactusTop"},{g:dt(.55,.24,.24).geometry,p:[.4,1.2,0],c:"cactus"},{g:n(.17,.17,.9,8),p:[.62,1.6,0],c:"cactus"},{g:dt(.45,.2,.2).geometry,p:[-.35,1.7,0],c:"cactus"},{g:n(.14,.14,.6,8),p:[-.52,2,0],c:"cactus"}]}};return ut.snowCap&&(i.pine.parts.push({g:t(1.05,.55),p:[0,1.85,0],c:"snow"},{g:t(.78,.5),p:[0,2.62,0],c:"snow"},{g:t(.45,.45),p:[0,3.4,0],c:"snow"}),i.dead.parts.push({g:dt(.22,.06,.22).geometry,p:[0,2.42,0],c:"snow"})),i}var I1=n=>({trunk:"#5b3b24",birch:"#e8e4da",deadwood:"#6b5440",snow:"#f4f8fb",cactusTop:"#e6d86a"})[n]||vn({leaf:ut.leaf,leaf2:ut.leaf2,birchLeaf:ut.birchLeaf,cactus:ut.cactus||ut.leaf}[n]),pm=n=>new ge().compose(new se(...n.p),new cn().setFromEuler(new Kn(...n.r||[0,0,0])),new se(1,1,1));function P1(n){let t=new ie;return ph[n.type].kind.parts.forEach((e,i)=>{let s=new Dt(e.g,Bt(n.cols[i]));s.applyMatrix4(pm(e)),s.castShadow=!0,t.add(s)}),t.position.set(n.x,n.y,n.z),t.rotation.y=n.rot,t.scale.setScalar(n.s),Be.add(t),t}var Ps=new ge().makeScale(0,0,0);function L1(n){for(let t of ph[n.type].meshes)t.setMatrixAt(n.idx,Ps),t.instanceMatrix.needsUpdate=!0}function D1(){let n=new Set,t=new Set;Be.traverse(e=>{e.geometry&&n.add(e.geometry),e.material&&t.add(e.material)}),n.forEach(e=>e.dispose()),t.forEach(e=>{e.map?.dispose(),e.dispose()}),Be.clear()}function Gd(n){Cs=n,ut=Hd[n],D1(),tr=[],ya=[],hs=[],li=[],lr=[],ph={},oh=[],mh=null,Ui=7,nr.color.set(ut.sky),nr.groundColor.set(ut.gnd),nr.intensity=ut.hemiI,oi.color.set(ut.sun),oi.intensity=ut.sunI,Ue.background.set(ut.bg),Ue.fog=ut.fog?new Wa(ut.fog,72,128):null;let t=Js(16,16,_=>{_.fillStyle=ut.stone,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.18)";for(let p=0;p<16;p+=4){_.fillRect(0,p,16,1);for(let v=p/4%2?0:4;v<16;v+=8)_.fillRect(v,p,1,4)}_.fillStyle="rgba(255,255,255,.08)";for(let p=0;p<20;p++)_.fillRect(U(0,16)|0,U(0,16)|0,2,1)},[3,3]),e=Js(32,32,_=>{_.fillStyle=ut.wall,_.fillRect(0,0,32,32),_.fillStyle="rgba(0,0,0,.05)";for(let p=0;p<40;p++)_.fillRect(U(0,32)|0,U(0,32)|0,1,1);_.fillStyle="#5a3822",_.fillRect(0,0,32,3),_.fillRect(0,29,32,3),_.fillRect(0,0,3,32),_.fillRect(29,0,3,32),_.fillRect(0,14,32,3);for(let p=0;p<12;p++)_.fillRect(3+p,15-p,2,2),_.fillRect(27-p,15-p,2,2)},[2,1]),i=Js(16,16,_=>{_.fillStyle=ut.roof,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.25)";for(let p=3;p<16;p+=4)_.fillRect(0,p,16,1);for(let p=0;p<16;p+=4)for(let v=p/4%2?2:6;v<16;v+=8)_.fillRect(v,p,1,3)},[6,4]),s=Js(16,16,_=>{_.fillStyle=ut.barn,_.fillRect(0,0,16,16),_.fillStyle="rgba(0,0,0,.2)";for(let p=0;p<16;p+=3)_.fillRect(p,0,1,16)},[4,2]);Vt={wood:Bt("#5a3822"),darkWood:Bt("#3f2717"),stone:new hn({map:t}),stoneL:Bt("#9a9aa2"),ruin:new hn({map:t}),roof:new hn({map:i}),wall:new hn({map:e}),gable:Bt(ut.wall,{side:un}),barn:new hn({map:s}),barnGable:Bt(ut.barn,{side:un}),barnRoof:Bt("#4f4642"),snow:Bt("#f4f8fb"),glass:Bt("#a9d0e0"),trim:Bt("#f2ede2"),dark:Bt("#2a2422"),steel:Bt(ut.snowCap?"#7d8691":"#8a929c"),insul:Bt("#5c7a8c")};let r=250,a=330,o=Js(16,16,(_,p,v)=>M1(_,p,v,"#f2f2f2",["#e6e6e6","#ffffff","#dddddd","#ececec"],70),[r/2,r/2]),l=new ri(r,r,a,a);l.rotateX(-Math.PI/2);{let _=l.attributes.position,p=new Float32Array(_.count*3),v=new Ut(ut.grass),P=new Ut(ut.dirt),A=new Ut(ut.rut),D=new Ut(ut.ramp),N=new Ut;for(let I=0;I<_.count;I++){let C=_.getX(I),B=_.getZ(I),H=jt(C,B);_.setY(I,H);let{th:G,w:$}=la(C,B),V=Ed(C,B);N.copy(v).multiplyScalar(Je(.92+.035*H,.82,1.05));let Z=Math.abs(Math.abs(Math.hypot(C,B)-Tn(G))-1.1)<.28?1:0;N.lerp(Z?A:P,$*V);let Y=0;for(let ft of da)Y=Math.max(Y,hm(rr(G,ft)*Tn(G))/wd);Y>.02&&N.lerp(D,$*V*(.35+.5*Y)),p.set([N.r,N.g,N.b],I*3)}l.setAttribute("color",new Pn(p,3)),l.computeVertexNormals()}let c=new Dt(l,new hn({map:o,vertexColors:!0}));c.receiveShadow=!0,Be.add(c);for(let _ of ni){if(tr.push({x:_.x,z:_.z,r:_.size}),_.type==="house"?ud(_,{w:5,d:4,top:2.9,chimney:!0,wallMat:Vt.wall,roofMat:Vt.roof,gableMat:Vt.gable,wins:[-1.6,1.6],sideWins:[-.9,.9]}):_.type==="cabin"?ud(_,{w:4,d:3.4,top:2.5,chimney:!0,wallMat:Vt.wall,roofMat:Vt.roof,gableMat:Vt.gable,wins:[-1.3],sideWins:[0]}):_.type==="barn"?ud(_,{w:7,d:5,top:3.6,wallMat:Vt.barn,roofMat:Vt.barnRoof,gableMat:Vt.barnGable,doorW:2.4,doorH:2.6,barnX:!0,sideWins:[-1.2,1.2]}):_.type==="ruins"?w1(_):_.type==="watch"?E1(_):_.type==="tower"?T1(_):_.type==="pylon"&&A1(_),_.type==="barn"){for(let p=0;p<3;p++){let v=_.x+U(-3.5,3.5),P=_.z+4.2+U(0,1.5),A=new Dt(new yn(.55,.55,1.1,10),Bt(ut.snowCap?"#d8cfae":"#e0c060"));A.rotation.set(0,U(0,6),Math.PI/2),A.position.set(v,jt(v,P)+.55,P),Di(A,.6,.6,"#e0c060")}for(let p=0;p<2;p++){let v=_.x-4.6,P=_.z+U(-2,2),A=dt(.7,.7,.7,Vt.wood);A.position.set(v,jt(v,P)+.35,P),Di(A,.45,.5,"#8a5a32")}}if(_.type==="house"||_.type==="cabin")for(let p=0;p<2;p++){let v=_.x-2.2-p*.65,P=_.z+2.5,A=new Dt(new yn(.3,.3,.75,10),Bt("#8a5a32"));A.position.set(v,jt(v,P)+.375,P),Di(A,.36,.8,"#8a5a32")}}ir.length>1&&R1();{let p=[],v=new Dn(new Pe(.05,.8,.05).translate(0,.4,0),new hn,2400);for(let D=0;D<2400;D++){let N={x:U(ce.x0+.3,ce.x1-.3),z:U(ce.z0+.3,ce.z1-.3),s:U(.7,1.25),f:0,dx:0,dz:0};p.push(N),v.setColorAt(D,yi.set(vn(ut.wheat))),Qt.position.set(N.x,0,N.z),Qt.rotation.set(0,0,0),Qt.scale.set(1,N.s,1),Qt.updateMatrix(),v.setMatrixAt(D,Qt.matrix)}Qt.scale.set(1,1,1),v.castShadow=v.receiveShadow=!0,Be.add(v),ca={mesh:v,base:p};let P=new Dt(new ri(ce.x1-ce.x0,ce.z1-ce.z0),Bt(ut.snowCap?"#cfd6dc":"#7b5a35"));P.rotation.x=-Math.PI/2,P.position.set((ce.x0+ce.x1)/2,.01,(ce.z0+ce.z1)/2),P.receiveShadow=!0,Be.add(P);let A=(D,N,I,C)=>{let B=Math.hypot(I-D,C-N),H=Math.round(B/1.2),G=Math.atan2(C-N,I-D);for(let $=0;$<=H;$++){let V=dt(.12,.8,.12,Vt.wood);V.position.set(D+(I-D)*$/H,.4,N+(C-N)*$/H),Di(V,.3,.35,"#8a5a32")}for(let $=0;$<H;$++)for(let V of[.35,.65]){let Z=dt(B/H,.07,.06,Vt.wood);Z.position.set(D+(I-D)*($+.5)/H,V,N+(C-N)*($+.5)/H),Z.rotation.y=-G,Di(Z,.45,.25,"#8a5a32")}};A(ce.x0-.2,ce.z0-.2,ce.x1+.2,ce.z0-.2),A(ce.x1+.2,ce.z0-.2,ce.x1+.2,ce.z1+.2),A(ce.x0-.2,ce.z1+.2,ce.x1+.2,ce.z1+.2),A(ce.x0-.2,ce.z0-.2,ce.x0-.2,ce.z1+.2)}{let _=new Dt(new ns(Xe.r+.45,18),Bt(ut.sand));_.rotation.x=-Math.PI/2,_.position.set(Xe.x,.015,Xe.z),Be.add(_);let p=new Dt(new ns(Xe.r,18),Bt(ut.water));p.rotation.x=-Math.PI/2,p.position.set(Xe.x,.03,Xe.z),p.receiveShadow=!0,Be.add(p)}if(ut.puddles)for(let _=0;_<60&&oh.length<22;_++){let p=U(-Math.PI,Math.PI);if(da.some(C=>Math.abs(rr(p,C))<.2))continue;let v=Tn(p)+U(-1.6,1.6),P=v*Math.cos(p),A=v*Math.sin(p),D=U(1,1.9),N=-9;for(let[C,B]of[[0,0],[D,0],[-D,0],[0,D],[0,-D]])N=Math.max(N,jt(P+C,A+B));let I=new Dt(new ns(D,12),Bt("#56707d"));I.rotation.x=-Math.PI/2,I.position.set(P,N+.03,A),I.receiveShadow=!0,Be.add(I),oh.push({x:P,z:A,r:D})}for(let _ of da){let p=_-.06,v=Tn(p);for(let P of[-1,1]){let A=v+P*4.6,D=A*Math.cos(p),N=A*Math.sin(p),I=jt(D,N),C=new ie;C.position.set(D,I+.7,N),C.add(dt(.12,1.4,.12,Bt("#f2f2ee")));let B=dt(.04,.35,.5,Bt("#e0412f"));B.position.set(0,.55,.25),C.add(B),Di(C,.35,.3,"#f2f2ee")}}let u=(_,p,v)=>la(_,p).w>.02||Ed(_,p)<.98||Math.max(Math.abs(_),Math.abs(p))>ae||tr.some(P=>Math.hypot(_-P.x,p-P.z)<P.r+v),d=C1(),h=Object.keys(ut.trees),f=()=>{let _=be();for(let p of h)if(_-=ut.trees[p],_<=0)return p;return h[0]},m=[];for(let _=0;_<9e3&&m.length<820;_++){let p=U(-ae,ae),v=U(-ae,ae);if(u(p,v,1.8)||Math.sin(p*.05+2)*Math.cos(v*.045)<-.35&&be()<.7)continue;let P=f(),A=U(.8,1.45);m.push({type:P,x:p,z:v,s:A,rot:U(0,6.28)}),tr.push({x:p,z:v,r:d[P].r*A+.6})}for(let _ of h){let p=m.filter(N=>N.type===_),v=d[_],P=v.parts.map(N=>{let I=new Dn(N.g,new hn({flatShading:!0}),Math.max(1,p.length));return I.castShadow=I.receiveShadow=!0,I.count=p.length,Be.add(I),I});ph[_]={kind:v,meshes:P};let A=new ge,D=v.parts.map(pm);p.forEach((N,I)=>{let C=jt(N.x,N.z)-.1;A.compose(new se(N.x,C,N.z),new cn().setFromAxisAngle(ar,N.rot),new se(N.s,N.s,N.s));let B=v.parts.map(H=>I1(H.c));v.parts.forEach((H,G)=>{P[G].setMatrixAt(I,new ge().multiplyMatrices(A,D[G])),P[G].setColorAt(I,yi.set(B[G]))}),lr.push({type:_,idx:I,x:N.x,y:C,z:N.z,s:N.s,rot:N.rot,r:v.r*N.s,cols:B,st:0,ang:0,av:0,axis:new se,g:null,q0:null})})}let S=new Vr(.55,0),g=new no(.35,0),x=ut.bush.map(_=>Bt(_)),y=Bt(ut.rock),E=Vt.snow;for(let _=0;_<700&&li.length<600;_++){let p=U(-ae,ae),v=U(-ae,ae);if(u(p,v,.6))continue;let P=be()<(ut.trees.cactus?.65:.5),A=P?U(.6,ut.trees.cactus?2:1.4):U(.7,1.4),D=new Dt(P?g:S,P?y:vn(x));if(D.scale.set(A,A*(P?.6:.8),A),D.position.set(p,jt(p,v)+(P?.08:.3*A),v),D.rotation.y=U(0,6),P&&ut.snowCap){let N=new Dt(g,E);N.scale.set(.85,.35,.85),N.position.y=.22,D.add(N)}Di(D,(P?.3:.45)*A,P?.9*A:.4*A,P?ut.rock:ut.bush[0])}let M=Math.round(6e3*ut.tufts);if(M){let _=new Dn(new bn(.06,.28,3),Bt(ut.tuft),M);for(let p=0;p<M;p++){let v,P;do v=U(-ae,ae),P=U(-ae,ae);while(la(v,P).w>.3||v>ce.x0&&v<ce.x1&&P>ce.z0&&P<ce.z1||Math.hypot(v-Xe.x,P-Xe.z)<Xe.r+.5);Qt.position.set(v,jt(v,P)+.1,P),Qt.rotation.set(U(-.3,.3),0,U(-.3,.3)),Qt.updateMatrix(),_.setMatrixAt(p,Qt.matrix)}Be.add(_)}let T=Math.round(1600*ut.flowers);if(T){let _=new Dn(new Pe(.1,.1,.1),new hn,T);for(let p=0;p<T;p++){let v,P;do v=U(-ae,ae),P=U(-ae,ae);while(la(v,P).w>.3);Qt.position.set(v,jt(v,P)+.1,P),Qt.rotation.set(0,0,0),Qt.updateMatrix(),_.setMatrixAt(p,Qt.matrix),_.setColorAt(p,yi.set(vn(["#f4f1e8","#f2a5c0","#f7d64a","#c9a7f0"])))}Be.add(_)}if(ut.weather){let _=ut.weather==="rain",p=_?1500:1700,v=_?new Pe(.03,.9,.03):new Pe(.1,.1,.1),P=new Dn(v,new $e({color:_?"#c9d8e6":"#ffffff",transparent:_,opacity:_?.7:1}),p);P.frustumCulled=!1,Be.add(P);let A=Array.from({length:p},()=>({x:U(-36,36),y:U(0,24),z:U(-36,36),ph:U(0,6.28)}));mh={mesh:P,d:A,rain:_}}Be.traverse(_=>{_.isMesh&&_!==c&&!_.isInstancedMesh&&(_.castShadow=!0,_.receiveShadow=!0)}),N1()}var Vd=document.getElementById("mini"),We=Vd.getContext("2d"),Eh=document.createElement("canvas"),ga=150;Vd.width=Eh.width=ga*2;Vd.height=Eh.height=ga*2;var zi=(n,t)=>[(n/(ae+12)*.5+.5)*ga*2,(t/(ae+12)*.5+.5)*ga*2];function N1(){let n=Eh.getContext("2d"),t=ga*2;n.clearRect(0,0,t,t),n.fillStyle=ut.grass,n.beginPath(),n.arc(t/2,t/2,t/2,0,7),n.fill(),n.strokeStyle=ut.dirt,n.lineWidth=9,n.beginPath();for(let e=0;e<=160;e++){let i=e/160*Math.PI*2-Math.PI,[s,r]=zi(Tn(i)*Math.cos(i),Tn(i)*Math.sin(i));e?n.lineTo(s,r):n.moveTo(s,r)}n.stroke(),n.fillStyle="#e0412f";for(let e of da){let[i,s]=zi(Tn(e)*Math.cos(e),Tn(e)*Math.sin(e));n.fillRect(i-4,s-4,8,8)}n.strokeStyle="rgba(40,40,46,.55)",n.lineWidth=2,n.beginPath(),ir.forEach((e,i)=>{let[s,r]=zi(e.x,e.z);i?n.lineTo(s,r):n.moveTo(s,r)}),n.stroke();for(let e of ni){let[i,s]=zi(e.x,e.z);n.fillStyle=e.type==="pond"?ut.water:e.type==="field"?"#e3c25c":e.type==="pylon"?"#3a3a40":"#5a3822";let r=e.type==="pylon"?4:e.type==="tower"||e.type==="watch"?7:9;n.fillRect(i-r/2,s-r/2,r,r)}}function U1(){let n=ga*2;We.clearRect(0,0,n,n),We.save(),We.translate(n/2,n/2);let t=-Math.sin(or),e=-Math.cos(or);We.rotate(-Math.PI/2-Math.atan2(e,t)),We.translate(-n/2,-n/2),We.beginPath(),We.arc(n/2,n/2,n/2-1,0,7),We.clip(),We.drawImage(Eh,0,0),SS(We);let[i,s]=zi(R.x,R.z);We.translate(i,s),We.rotate(Math.atan2(Math.cos(R.hd),Math.sin(R.hd))),We.fillStyle="#ffffff",We.strokeStyle="#1a1a1a",We.lineWidth=3,We.beginPath(),We.moveTo(11,0),We.lineTo(-7,7),We.lineTo(-3,0),We.lineTo(-7,-7),We.closePath(),We.stroke(),We.fill(),We.restore()}var tn=(n,t=.36,e=.25)=>new ss({color:n,roughness:t,metalness:e,flatShading:!0}),tt={black:tn("#26282c",.5,.15),trim:tn("#3c4046",.45,.3),glass:tn("#2e4c60",.06,.55),chrome:tn("#c9ccd1",.18,.9),tire:Bt("#1d1e20"),rim:tn("#8f949b",.3,.75),jerry:Bt("#4f6b3a"),bag:Bt("#a48a5f"),rust:Bt("#8a4a26"),plate:tn("#5b605c",.55,.5),pipe:tn("#2f3235",.45,.6),blade:tn("#e3e7e9",.15,.95),redCan:Bt("#a3301f"),wood:Bt("#6b4429"),drumB:Bt("#3d5a78"),drumR:Bt("#8e3a26"),sand:Bt("#a89870"),head:new $e({color:"#fff4b8"}),tail:new $e({color:"#e0302b"}),amber:new $e({color:"#ffb23a"})},Fn=new ie;Ue.add(Fn);Fn.rotation.order="YXZ";var xa=new ie;Fn.add(xa);var Xn=new ie;xa.add(Xn);var et=(n,t,e,i,s,r,a,o=0)=>{let l=dt(n,t,e,i);return l.position.set(s,r,a),l.rotation.x=o,Xn.add(l),l},Nt=(n,t,e,i,s,r=0,a=0,o=0)=>(t.position.set(e,i,s),t.rotation.set(r,a,o),n.add(t),t),Gi=(n,t,e,i,s)=>new Dt(new yn(n,t,e,i),s),As=.47,ha=[[.96,1.26],[-.96,1.26],[.96,-1.26],[-.96,-1.26]],ua=ha.map(([n,t],e)=>{let i=new ie;i.position.set(n,As,t),Fn.add(i);let s=new ie;i.add(s);let r=Gi(As-.04,As-.04,.38,14,tt.tire);r.rotation.z=Math.PI/2,s.add(r);for(let l=0;l<14;l++){let c=l/14*Math.PI*2,u=dt(.4,.09,.13,tt.tire);u.position.set(0,Math.cos(c)*(As-.03),Math.sin(c)*(As-.03)),u.rotation.x=-c,s.add(u)}let a=tn("#8f949b",.3,.75),o=Gi(.26,.26,.4,8,a);return o.rotation.z=Math.PI/2,s.add(o),s.add(dt(.42,.08,.08,tt.trim)),{piv:i,spin:s,x:n,z:t,front:e<2,off:0,rimM:a}}),on={spike:null,saw:null,blade:null,armor:null,wheel:[],saws:[]},mm={spike:0,saw:0,blade:0,wheel:0,armor:0};for(let n of ua){let t=Math.sign(n.x),e=new ie;e.visible=!1,n.spin.add(e),on.wheel.push(e),Nt(e,new Dt(new bn(.07,.6,4),tt.blade),t*.5,0,0,0,0,-t*Math.PI/2);for(let i=0;i<3;i++){let s=i/3*Math.PI*2;Nt(e,dt(.04,.5,.1,tt.blade),t*.24,Math.cos(s)*.36,Math.sin(s)*.36,-s)}}var Zs={paint:tn("#e2672e"),paintD:tn("#b9501f"),stripe:tn("#f3ead2",.4,.1)};function F1(){et(1.5,.18,3.4,tt.black,0,.58,0),et(1.8,.52,3.7,Zs.paint,0,.95,0),et(1.82,.08,3,Zs.stripe,0,1.06,-.1),et(1.25,.07,1.1,Zs.paintD,0,1.24,1.25),et(1.7,.62,1.95,Zs.paint,0,1.52,-.38),et(1.74,.06,2,Zs.paintD,0,1.86,-.38),et(1.72,.36,1.55,tt.glass,0,1.56,-.38);for(let e of[-1.3,-.45,.5])et(1.74,.4,.09,Zs.paint,0,1.56,e);et(1.52,.44,.05,tt.glass,0,1.56,.6,-.28),et(1.5,.36,.05,tt.glass,0,1.56,-1.37);for(let e of[1,-1]){for(let i of[1.25,-1.25])et(.14,.24,1.15,tt.black,e*.93,.98,i),et(.28,.07,1.15,tt.black,e*.85,1.19,i);et(.12,.08,1.4,tt.black,e*.96,.62,-.05),et(.05,.42,.03,Zs.paintD,e*.905,.98,-.15),et(.05,.04,.16,tt.chrome,e*.91,1.12,-.35),et(.14,.11,.07,tt.black,e*.97,1.42,.5),et(.26,.18,.05,tt.head,e*.62,1.04,1.87),et(.1,.07,.05,tt.amber,e*.84,.9,1.87),et(.14,.26,.04,tt.tail,e*.8,1.04,-1.87),et(.07,.47,.07,tt.black,e*.52,.98,2.02),et(.2,.22,.04,tt.black,e*.75,.6,-1.6),et(.05,.05,1.85,tt.black,e*.76,1.95,-.38),et(.02,.14,.38,tt.rust,e*.905,.82,-1.3),et(.02,.1,.25,tt.rust,e*.905,1.12,1.4),et(.05,.3,1,tt.plate,e*.925,.98,0)}et(1,.28,.04,tt.trim,0,1,1.86);for(let e of[-.3,-.1,.1,.3])et(.04,.24,.05,tt.chrome,e,1,1.875);et(1.95,.22,.26,tt.black,0,.74,1.92),et(1.15,.07,.07,tt.black,0,1.21,2.02),et(1.2,.08,.5,tt.trim,0,.5,1.5),et(1.95,.2,.2,tt.black,0,.74,-1.92);for(let e of[.3,-.38,-1.05])et(1.55,.04,.05,tt.black,0,1.97,e);et(1.3,.13,.13,tt.black,0,2.03,.5);for(let e of[-.45,-.15,.15,.45])et(.2,.09,.04,tt.head,e,2.03,.58);et(.34,.27,.5,tt.jerry,.4,2.12,-.75),et(.34,.27,.3,tt.redCan,.4,2.12,-1.2),et(.6,.22,.45,tt.bag,-.3,2.1,-.6),et(.1,.78,.1,tt.black,.92,1.55,.62),et(.14,.1,.22,tt.black,.92,1.95,.66),et(.4,.04,.3,tt.rust,.35,1.25,1.5);for(let e of[-.6,-.3,0,.3,.6])et(.04,.48,.04,tt.pipe,e,1.56,.66,-.28);et(1.55,.04,.04,tt.pipe,0,1.6,.67);let n=Gi(.4,.4,.22,14,tt.tire);n.rotation.x=Math.PI/2,n.position.set(0,1.25,-2.05),Xn.add(n);let t=Gi(.23,.23,.24,10,tt.rim);return t.rotation.x=Math.PI/2,t.position.copy(n.position),Xn.add(t),{wheels:[.95,1.25],f:2.05,r:-2,hw:.97,by:.78,win:{x:.88,y:1.5,z:-.38,l:1.7},hood:{y:1.3,z:1.25,w:1.4,l:1.1},rim:"#8f949b",roof:2.1}}var Pi={paint:tn("#5f8a86"),paintD:tn("#4a6f6b"),cream:tn("#e8dfc8",.4,.1)};function O1(){et(1.5,.18,4.4,tt.black,0,.58,-.05),et(1.78,.5,1.55,Pi.paint,0,.95,1.4),et(1.3,.05,1.3,Pi.paintD,0,1.22,1.4),et(1.8,.55,1.35,Pi.paint,0,.97,-.02),et(1.66,.58,1.15,Pi.cream,0,1.52,-.08),et(1.7,.07,1.22,Pi.cream,0,1.83,-.08),et(1.68,.34,.9,tt.glass,0,1.55,-.08),et(1.5,.46,.05,tt.glass,0,1.52,.55,-.3),et(1.45,.3,.05,tt.glass,0,1.56,-.67),et(1.7,.1,1.85,Pi.paintD,0,.82,-1.6);for(let t of[1,-1])et(.08,.45,1.85,Pi.paint,t*.86,1.1,-1.6),et(.1,.05,1.85,Pi.cream,t*.86,1.34,-1.6),et(.16,.28,1,tt.black,t*.9,.98,1.4),et(.16,.28,1,tt.black,t*.9,.98,-1.4),et(.24,.16,.05,tt.head,t*.6,1.02,2.18),et(.12,.24,.04,tt.tail,t*.78,1.1,-2.54),et(.14,.11,.07,tt.chrome,t*.95,1.42,.45),et(.02,.18,.5,tt.rust,t*.905,.85,1.6),et(.02,.15,.6,tt.rust,t*.905,1,-1.9),et(.05,.32,1.1,tt.plate,t*.925,.98,-.02),et(.06,.95,.06,tt.pipe,t*.72,1.85,-.78);et(1.5,.06,.06,tt.pipe,0,2.3,-.78);for(let t of[-.45,-.15,.15,.45])et(.2,.12,.05,tt.head,t,2.36,-.74);et(1.7,.45,.08,Pi.paint,0,1.1,-2.5),et(1.7,.45,.06,Pi.paint,0,1.1,-.7),et(1.25,.32,.04,tt.chrome,0,1,2.16);for(let t of[.9,1,1.1])et(1.2,.03,.05,tt.trim,0,t,2.18);et(1.95,.18,.18,tt.chrome,0,.72,2.24),et(1.85,.16,.16,tt.chrome,0,.72,-2.58);for(let t of[-.6,-.3,0,.3,.6])et(.04,.5,.04,tt.pipe,t,1.52,.6,-.3);for(let[t,e,i]of[[-.4,-1.2,tt.drumR],[.4,-1.25,tt.drumB]]){let s=Gi(.3,.3,.75,10,i);s.position.set(t,1.25,e),Xn.add(s),et(.62,.04,.62,tt.trim,t,1.45,e)}et(.55,.22,.35,tt.sand,-.35,.98,-2.05),et(.55,.22,.35,tt.sand,.3,.98,-2.1),et(.5,.2,.32,tt.sand,0,1.18,-2.08);let n=Gi(.4,.4,.22,14,tt.tire);return n.rotation.z=Math.PI/2,n.position.set(.66,1.3,-1.95),n.rotation.y=.2,Xn.add(n),{wheels:[.97,1.42],f:2.3,r:-2.6,hw:.97,by:.78,win:{x:.86,y:1.5,z:-.08,l:1},hood:{y:1.27,z:1.45,w:1.4,l:1.2},rim:"#d2c7a8",roof:1.86}}var na={steel:tn("#a2a69f",.32,.7),steelD:tn("#868b85",.38,.7),glassDS:new ss({color:"#1f262d",roughness:.06,metalness:.6,flatShading:!0,side:un}),glass:tn("#1f262d",.06,.6)};function B1(){let n=[2.12,1],t=[.05,1.95],e=[-2.12,1.22],i=1.86,s=c=>c>=t[0]?t[1]+(n[1]-t[1])*(c-t[0])/(n[0]-t[0]):t[1]+(e[1]-t[1])*(c-t[0])/(e[0]-t[0]),r=new is;r.moveTo(2.02,.62),r.lineTo(n[0],.8),r.lineTo(...n),r.lineTo(...t),r.lineTo(...e),r.lineTo(-2.12,.62),r.closePath();let a=new uo(r,{depth:i,bevelEnabled:!1});a.translate(0,0,-i/2),a.rotateY(-Math.PI/2),Xn.add(new Dt(a,na.steel));let o=(c,u,d,h,f=.012,m=.03,S=0)=>{let g=s(c),x=s(u),y=Math.hypot(u-c,x-g),[E,M,T,_]=c>u?[c,g,u,x]:[u,x,c,g],p=dt(d,m,y,h);return p.position.set(S,(g+x)/2+f,(c+u)/2),p.rotation.x=Math.atan2(_-M,E-T),Xn.add(p),p};o(1.3,.12,1.7,na.glass),o(-.05,-.85,1.6,na.glass),o(-.95,-2.05,1.7,na.steelD,.01,.02);for(let c of[1,-1]){let u=new is;u.moveTo(1.22,1.3),u.lineTo(1.22,s(1.22)-.07),u.lineTo(t[0],t[1]-.08),u.lineTo(-.85,s(-.85)-.07),u.lineTo(-.85,1.3),u.closePath();let d=new Dt(new Wr(u),na.glassDS);d.rotation.y=-Math.PI/2,d.position.x=c*(i/2+.006),Xn.add(d),et(.02,.025,2.6,na.steelD,c*(i/2+.008),1.28,.2);for(let h of[1.3,-1.3])et(.12,.16,1.3,tt.black,c*(i/2+.03),1,h),et(.12,.3,.16,tt.black,c*(i/2+.03),.84,h+.62),et(.12,.3,.16,tt.black,c*(i/2+.03),.84,h-.62);et(.02,.16,.42,tt.rust,c*(i/2+.012),.8,-1.75),et(.05,.34,1.75,tt.plate,c*(i/2+.035),1.02,.15);for(let h of[-.6,-.1,.4,.9])for(let f of[.9,1.14])et(.03,.05,.05,tt.pipe,c*(i/2+.065),f,h);et(.08,.62,.08,tt.pipe,c*.6,.78,2.28)}et(i+.06,.16,4.15,tt.trim,0,.66,0),et(i+.02,.04,.04,tt.head,0,.99,n[0]+.01),et(i+.02,.06,.04,tt.tail,0,1.18,e[0]-.01),et(1.3,.18,.05,tt.trim,0,.72,2.1),et(i,.14,.05,tt.trim,0,.72,-2.13),et(1.2,.08,.6,tt.trim,0,.55,1.6),o(1.98,1.62,.38,tt.rust,.016,.02,.45),o(1.85,1.5,.22,tt.rust,.016,.02,-.5);for(let c of[-.66,-.33,0,.33,.66])o(1.28,.16,.05,tt.pipe,.08,.05,c);o(.78,.7,1.62,tt.pipe,.08,.05),et(1.5,.1,.18,tt.pipe,0,2.03,.02);for(let c of[-.55,-.18,.18,.55])et(.24,.14,.06,tt.head,c,2.06,.12);et(1.5,.08,.08,tt.pipe,0,1.07,2.3),et(1.7,.09,.09,tt.pipe,0,.6,2.32);let l=new ie;return l.position.set(0,s(-1.5)+.03,-1.5),l.rotation.x=-Math.atan2(t[1]-e[1],t[0]-e[0]),Xn.add(l),Nt(l,Gi(.4,.4,.22,12,tt.tire),.35,.11,-.05),Nt(l,Gi(.2,.2,.24,6,tt.rim),.35,.12,-.05),Nt(l,dt(.18,.42,.3,tt.redCan),-.52,.21,.3),Nt(l,dt(.18,.42,.3,tt.jerry),-.52,.21,-.05),Nt(l,dt(.5,.3,.38,tt.wood),-.42,.15,-.5),{wheels:[1,1.3],f:2.3,r:-2.15,hw:1,by:.72,win:{x:i/2+.04,y:1.46,z:.2,l:1.75},hood:{y:1.2,z:1.7,w:1.55,l:.75,rx:Math.atan2(t[1]-n[1],n[0]-t[0])},rim:"#d2d5d9",roof:2.1}}var Gn={white:tn("#eef0ee",.3,.15),black:tn("#1f2226",.3,.3),blackD:tn("#16181b",.28,.35),gold:tn("#e2b23a",.25,.9),red:new $e({color:"#ff2a2a"}),blue:new $e({color:"#2a6bff"})},pn={on:!1,t:0,red:Gn.red,blue:Gn.blue};function z1(){et(1.5,.18,4.1,tt.black,0,.56,0),et(1.84,.5,4.3,Gn.white,0,.92,0),et(1.86,.5,1.25,Gn.black,0,.92,1.55),et(1.86,.5,.95,Gn.black,0,.92,-1.7),et(1.6,.06,1.2,Gn.blackD,0,1.2,1.5),et(1.6,.06,.85,Gn.blackD,0,1.2,-1.68),et(1.66,.52,1.95,Gn.white,0,1.42,-.2),et(1.7,.06,1.6,Gn.white,0,1.71,-.25),et(1.68,.34,1.75,tt.glass,0,1.43,-.2),et(1.5,.42,.05,tt.glass,0,1.42,.82,-.55),et(1.5,.38,.05,tt.glass,0,1.42,-1.2,.5);for(let n of[.25,-.65])et(1.7,.36,.08,Gn.white,0,1.43,n);for(let n of[1,-1]){et(.04,.2,.2,Gn.gold,n*.925,.98,.15),et(.02,.06,2.2,Gn.black,n*.93,.78,-.1);for(let t of[1.38,-1.38])et(.14,.2,1.05,tt.black,n*.92,.9,t);et(.3,.14,.05,tt.head,n*.6,1,2.16),et(.1,.06,.05,tt.amber,n*.82,.88,2.16),et(.24,.18,.04,tt.tail,n*.7,1.02,-2.16),et(.14,.1,.07,tt.black,n*.95,1.34,.6),et(.02,.12,.4,tt.rust,n*.925,.82,-1.5),et(.05,.28,1.2,tt.plate,n*.94,1.08,-.1)}et(1.35,.08,.32,Gn.black,0,1.78,-.15),et(.55,.16,.28,Gn.red,.36,1.89,-.15),et(.55,.16,.28,Gn.blue,-.36,1.89,-.15),et(.14,.12,.26,tt.chrome,0,1.88,-.15);for(let n of[-.6,.6])et(.13,.1,.05,tt.head,n,1.86,.03);et(1.4,.1,.1,tt.pipe,0,.7,2.32),et(1.4,.1,.1,tt.pipe,0,1.06,2.32);for(let n of[-.6,.6])et(.1,.5,.1,tt.pipe,n,.88,2.32);for(let n of[-.25,.25])et(.08,.36,.08,tt.pipe,n,.88,2.33);et(1.1,.24,.04,tt.trim,0,.98,2.16),et(1.9,.18,.16,tt.black,0,.7,-2.2),et(.08,.7,.08,tt.pipe,.75,1.4,-1.9);for(let n of[-.55,-.27,0,.27,.55])et(.04,.38,.04,tt.pipe,n,1.42,.86,-.55);return et(.6,.22,.4,tt.bag,-.35,1.32,-1.65),et(.3,.26,.45,tt.jerry,.4,1.36,-1.65),{wheels:[.95,1.35],f:2.3,r:-2.25,hw:.95,by:.76,win:{x:.86,y:1.42,z:-.2,l:1.8},hood:{y:1.24,z:1.5,w:1.5,l:1.1},rim:"#b8bcc2",police:!0,roof:1.95}}function k1(n){on.saws=[];for(let i of["spike","saw","blade","armor"])on[i]=new ie,on[i].visible=!!mm[i],Xn.add(on[i]);let t=n.f,e=n.hw;Nt(on.spike,dt(1.75,.46,.08,tt.plate),0,.8,t+.08),[-.75,-.5,-.25,0,.25,.5,.75].forEach((i,s)=>Nt(on.spike,new Dt(new bn(.07,.5,4),tt.blade),i,s%2?.68:.92,t+.34,Math.PI/2));for(let i of[1,-1]){Nt(on.saw,dt(.08,.08,.6,tt.pipe),i*.62,.55,t+.15);let s=new ie;s.position.set(i*.62,.5,t+.48),on.saw.add(s),on.saws.push(s),s.add(Gi(.4,.4,.035,16,tt.blade)),s.add(Gi(.1,.1,.09,6,tt.pipe));for(let r=0;r<12;r++){let a=r/12*Math.PI*2;Nt(s,dt(.12,.03,.07,tt.blade),Math.cos(a)*.43,0,Math.sin(a)*.43,0,-a+.5)}for(let r of[-.9,.1,1])Nt(on.blade,dt(.36,.05,.06,tt.pipe),i*(e+.13),n.by,r);Nt(on.blade,dt(.035,.14,2.6,tt.blade),i*(e+.3),n.by,.05);for(let r=-1.1;r<=1.25;r+=.39)Nt(on.blade,new Dt(new bn(.05,.34,4),tt.blade),i*(e+.45),n.by,r,0,0,-i*Math.PI/2);Nt(on.armor,dt(.04,.3,n.win.l,tt.plate),i*(n.win.x+.03),n.win.y,n.win.z);for(let r of[-.45,0,.45])Nt(on.armor,dt(.03,.05,.05,tt.pipe),i*(n.win.x+.06),n.win.y+.05,n.win.z+r*n.win.l/1.2)}Nt(on.armor,dt(n.hood.w,.05,n.hood.l,tt.plate),0,n.hood.y+.04,n.hood.z,n.hood.rx||0),Nt(on.armor,dt(1.7,.42,.06,tt.plate),0,.95,n.r-.06)}var Wd={jeep:{n:"Jip",build:F1},pickup:{n:"Pikap",build:O1},truck:{n:"Truk Baja",build:B1},police:{n:"Polisi",build:z1}},Wn="jeep";try{let n=localStorage.getItem("zombie-car");Wd[n]&&(Wn=n)}catch{}var en=null;function gm(n){Wn=n,xa.remove(Xn),Xn.traverse(i=>{i.geometry&&i.geometry!==void 0&&i.geometry.dispose()}),Xn=new ie,xa.add(Xn),en=Wd[n].build(),en.police||(pn.on=!1),k1(en);let[t,e]=en.wheels;ha.forEach((i,s)=>{i[0]=s%2?-t:t,i[1]=s<2?e:-e,ua[s].x=i[0],ua[s].z=i[1],ua[s].piv.position.set(i[0],As,i[1]),ua[s].rimM.color.set(en.rim)}),Fn.traverse(i=>{i.isMesh&&!i.userData.ns&&(i.castShadow=!0,i.receiveShadow=!0)})}function H1(n,t){mm[n]=t?1:0,n==="wheel"?on.wheel.forEach(e=>e.visible=!!t):on[n].visible=!!t}gm(Wn);var Th=900,Is=new Dn(new Pe(1,1,1),Bt("#ffffff",{transparent:!0,opacity:.42,depthWrite:!1}),Th);for(let n=0;n<Th;n++)Is.setColorAt(n,yi.set("#d8c49a"));var xm=Array.from({length:Th},()=>({x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:1,max:1,s:.3})),dd=0;Is.frustumCulled=!1;Is.renderOrder=3;Ue.add(Is);function Te(n,t,e,i,s,r=1,a=ut.dust,o=1){for(let l=0;l<s;l++){let c=xm[dd=(dd+1)%Th];Is.setColorAt(dd,yi.set(a).multiplyScalar(U(.9,1.05))),Is.instanceColor.needsUpdate=!0,Object.assign(c,{x:n+U(-.3,.3),y:t+.1,z:e+U(-.3,.3),vx:U(-i,i),vy:U(.4,1.4)*r,vz:U(-i,i),life:0,max:U(.8,1.7),s:U(.3,.65)*o})}}var Xd=1200,sr=new Dn(new ri(.3,.42).rotateX(-Math.PI/2),new $e({color:"#4a3420",transparent:!0,opacity:.35,depthWrite:!1}),Xd);sr.frustumCulled=!1;Ue.add(sr);var P0=0;function qd(){for(let n=0;n<Xd;n++)sr.setMatrixAt(n,Ps);sr.instanceMatrix.needsUpdate=!0,sr.material.color.set(ut.skid)}function G1(n,t,e){Qt.position.set(n,jt(n,t)+.05,t),Qt.rotation.set(0,e,0),Qt.scale.set(1,1,1),Qt.updateMatrix(),sr.setMatrixAt(P0=(P0+1)%Xd,Qt.matrix),sr.instanceMatrix.needsUpdate=!0}var R={x:0,y:0,z:0,vx:0,vz:0,vy:0,hd:0,yawRate:0,steer:0,grounded:!0,air:0,prevG:0,pitch:0,roll:0,susp:0,suspV:0,bodyP:0,bodyR:0,lastVf:0,skidX:[0,0],skidZ:[0,0],wheelRot:0,shake:0};function Go(n){n===void 0&&(n=Math.atan2(R.z,R.x));let t=Tn(n);R.x=t*Math.cos(n),R.z=t*Math.sin(n),R.hd=Math.atan2(-Math.sin(n),Math.cos(n)),R.vx=R.vz=R.vy=R.yawRate=0,R.y=jt(R.x,R.z),R.prevG=R.y,R.grounded=!0,R.pitch=R.roll=0}Gd(Cs);qd();Go(-.6);window.__car=R;window.__L=ni;window.__dbg=()=>({fallen:lr.filter(n=>n.st).length,trees:lr.length,debs:li.length,flying:li.filter(n=>n.fly).length,buildings:ni.length,pylons:ir.length});var V1=matchMedia("(pointer: coarse)").matches,Le={gas:0,brake:0,left:0,right:0,hb:0,joy:0,fire:0},Vo=V1,Uo={arrowup:"gas",w:"gas",arrowdown:"brake",s:"brake",arrowleft:"left",a:"left",arrowright:"right",d:"right"," ":"hb",h:"fire",f:"fire"};window.__keys=Le;addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input"))return;let t=n.key.toLowerCase();Uo[t]&&(Le[Uo[t]]=1,n.preventDefault(),Uo[t]==="fire"&&!n.repeat&&(Le.fireQ=1)),t==="v"&&!n.repeat&&Wm(),t==="q"&&xh(-1),t==="e"&&xh(1),t==="r"&&Go()});addEventListener("keyup",n=>{let t=n.key.toLowerCase();Uo[t]&&(Le[Uo[t]]=0)});addEventListener("blur",()=>{for(let n in Le)Le[n]=0});document.querySelectorAll("[data-k]").forEach(n=>{let t=i=>{i.preventDefault(),Le[n.dataset.k]=1,n.dataset.k==="fire"&&(Le.fireQ=1),n.setAttribute("aria-pressed","true")},e=()=>{Le[n.dataset.k]=0,n.setAttribute("aria-pressed","false")};n.addEventListener("pointerdown",t),n.addEventListener("pointerup",e),n.addEventListener("pointerleave",e),n.addEventListener("pointercancel",e)});var zo=document.getElementById("joy"),Td=document.getElementById("jbase"),_m=document.getElementById("jknob"),gh=null,Ad=0,Rd=0,Ks=55,L0=!1;async function W1(){if(!L0){L0=!0;try{await document.documentElement.requestFullscreen?.(),await screen.orientation?.lock?.("landscape")}catch{}}}zo.addEventListener("pointerdown",n=>{n.preventDefault(),W1(),document.querySelector(".jhint")?.remove(),gh=n.pointerId,Ad=n.clientX,Rd=n.clientY;try{zo.setPointerCapture(n.pointerId)}catch{}Td.style.transform=`translate(${Ad-Ks}px, ${Rd-Ks}px)`,Td.hidden=!1,_m.style.transform="translate(0,0)"});zo.addEventListener("pointermove",n=>{if(n.pointerId!==gh)return;let t=n.clientX-Ad,e=n.clientY-Rd,i=Math.hypot(t,e);i>Ks&&(t*=Ks/i,e*=Ks/i),_m.style.transform=`translate(${t}px, ${e}px)`,Le.joy=Je(t/(Ks*.8),-1,1),Le.brake=e>Ks*.6?1:0});var ym=n=>{n.pointerId===gh&&(gh=null,Le.joy=0,Le.brake=0,Td.hidden=!0)};zo.addEventListener("pointerup",ym);zo.addEventListener("pointercancel",ym);document.getElementById("playanyway").onclick=()=>document.body.classList.add("portrait-ok");Bo.addEventListener("wheel",n=>{n.preventDefault(),Yd(n.deltaY>0?1:-1)},{passive:!1});function xh(n){cm+=n*Math.PI/2}function Yd(n){js=Je(js+n*2.5,8,44),Wo()}document.getElementById("rl").onclick=()=>xh(-1);document.getElementById("rr").onclick=()=>xh(1);document.getElementById("zi").onclick=()=>Yd(-1);document.getElementById("zo").onclick=()=>Yd(1);document.getElementById("rs").onclick=()=>Go();var Cd=document.getElementById("fs"),fd=document.getElementById("toast"),D0=0,Ge=n=>{fd.textContent=n,fd.hidden=!1,clearTimeout(D0),D0=setTimeout(()=>fd.hidden=!0,4e3)},vm=()=>document.fullscreenElement||document.webkitFullscreenElement;Cd.onclick=async()=>{try{if(vm()){await(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}let n=document.documentElement,t=n.requestFullscreen||n.webkitRequestFullscreen;if(!t)throw new Error("unsupported");await t.call(n,{navigationUI:"hide"});try{await screen.orientation?.lock?.("landscape")}catch{}}catch{Ge('Layar penuh ditolak oleh browser di sini. Coba buka artifact ini di tab sendiri, atau di iPhone pakai "Tambah ke Layar Utama".')}};var Mm=()=>{let n=!!vm();Cd.textContent=n?"\u2715":"\u26F6",Cd.setAttribute("aria-label",n?"Keluar layar penuh":"Layar penuh")};document.addEventListener("fullscreenchange",Mm);document.addEventListener("webkitfullscreenchange",Mm);var Sm=document.getElementById("gear"),bm=document.getElementById("settings"),Zd=n=>{bm.hidden=!n,Sm.setAttribute("aria-expanded",n)};Sm.onclick=()=>Zd(bm.hidden);document.getElementById("closeset").onclick=()=>Zd(!1);addEventListener("keydown",n=>{n.key==="Escape"&&Zd(!1)});var Id=document.getElementById("autogas");Id.checked=Vo;Id.onchange=()=>{Vo=Id.checked};var vi="pixel",Pd=document.getElementById("pixsize"),X1=document.getElementById("pixval");Pd.oninput=()=>{dh=+Pd.value,X1.textContent=dh+"\xD7",vi==="pixel"&&Wo()};document.querySelectorAll("[data-mode]").forEach(n=>n.onclick=()=>{vi=n.dataset.mode,document.querySelectorAll("[data-mode]").forEach(t=>t.setAttribute("aria-pressed",t===n)),Pd.disabled=vi!=="pixel",mn.shadowMap.type=vi==="smooth"?lc:bs,mn.shadowMap.needsUpdate=!0,Wo()});var lh=1,ch=1,ia=1,q1=6,Y1=10,sh=1,rh=1,$d=new Ln(1,1,{minFilter:je,magFilter:je,type:Yn});function Wo(){let n=Bo.clientWidth,t=Bo.clientHeight;ia=Math.min(devicePixelRatio,2),sh=Math.ceil(n/q1),rh=Math.ceil(t/Y1),$d.setSize(sh,rh),Em.uniforms.grid.value.set(sh,rh);let e=vi==="pixel"?dh:1;e===1?(mn.setPixelRatio(ia),mn.setSize(n,t,!1),ch=n*ia,lh=t*ia):(mn.setPixelRatio(1),mn.setSize(Math.ceil(n/e),Math.ceil(t/e),!1),ch=Math.ceil(n/e),lh=Math.ceil(t/e)),vi==="ascii"&&(ch=sh,lh=rh),vi==="smooth"&&Kd.setSize(Math.round(n*ia),Math.round(t*ia));let i=n/t;En.top=js/2,En.bottom=-js/2,En.left=-js*i/2,En.right=js*i/2,En.updateProjectionMatrix()}var Ni=new z(R.x,R.y,R.z),_i=new z,pd=new z,md=new z,N0=new z;function Z1(n){if(Ni.x=Un(Ni.x,R.x+R.vx*.3,4,n),Ni.z=Un(Ni.z,R.z+R.vz*.3,4,n),Ni.y=Un(Ni.y,R.y,3,n),_i.copy(Ni),R.shake>0&&(_i.x+=U(-1,1)*R.shake*.15,_i.z+=U(-1,1)*R.shake*.15),N0.set(Math.sin(or)*Math.cos(hd),Math.sin(hd),Math.cos(or)*Math.cos(hd)),En.position.copy(_i).addScaledVector(N0,80),En.lookAt(_i),En.updateMatrixWorld(),vi!=="smooth"&&!(vi==="pixel"&&dh<1.5)){let t=js/lh,e=(En.right-En.left)/ch;pd.setFromMatrixColumn(En.matrixWorld,0),md.setFromMatrixColumn(En.matrixWorld,1);let i=_i.dot(pd),s=_i.dot(md);En.position.addScaledVector(pd,Math.round(i/e)*e-i).addScaledVector(md,Math.round(s/t)*t-s),En.updateMatrixWorld()}oi.position.set(_i.x+ut.sunDir[0],_i.y+ut.sunDir[1],_i.z+ut.sunDir[2]),oi.target.position.copy(_i)}var Jd=[` ,.'";:|`," .-~~==\u2248"," ..'!|/l"," .-=++#%"," .:-+*#@"],Ld=24,hh=40,fa=document.createElement("canvas");fa.width=Ld*8;fa.height=hh*Jd.length;var ko=new ks(fa);ko.minFilter=ko.magFilter=Sn;ko.generateMipmaps=!1;function wm(){let n=fa.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,fa.width,fa.height),n.fillStyle="#fff",n.font=`700 ${hh*.8}px "JetBrains Mono", ui-monospace, monospace`,n.textAlign="center",n.textBaseline="middle",Jd.forEach((t,e)=>[...t].forEach((i,s)=>n.fillText(i,s*Ld+Ld/2,e*hh+hh/2))),ko.needsUpdate=!0}wm();document.fonts?.load('600 20px "JetBrains Mono"').then(wm).catch(()=>{});var Em=new jn({uniforms:{tScene:{value:$d.texture},tAtlas:{value:ko},grid:{value:new ct(1,1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
      float a = texture2D(tAtlas, vec2((lvl + lc.x) / 8.0, 1.0 - (set + 1.0 - lc.y) / ${Jd.length.toFixed(1)})).r;
      vec3 bg = c * 0.72 + vec3(0.25, 0.24, 0.22), fg = c * 0.3;
      gl_FragColor = vec4(mix(bg, fg, a), 1.0);
    }`,depthTest:!1,depthWrite:!1}),Kd=new Ln(1,1,{samples:4,type:Yn}),Tm=new jn({uniforms:{tScene:{value:Kd.texture},night:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
    }`,depthTest:!1,depthWrite:!1}),Am=new ji;Am.add(new Dt(new ri(2,2),Tm));var Rm=new ji,U0=new Ss(-1,1,1,-1,0,1);Rm.add(new Dt(new ri(2,2),Em));var $1=new ResizeObserver(Wo);$1.observe(Bo);function J1(){vi==="ascii"?(mn.setRenderTarget($d),mn.render(Ue,En),mn.setRenderTarget(null),mn.render(Rm,U0)):vi==="smooth"?(Tm.uniforms.night.value=typeof qe<"u"?qe.night:0,mn.setRenderTarget(Kd),mn.render(Ue,En),mn.setRenderTarget(null),mn.render(Am,U0)):(mn.setRenderTarget(null),mn.render(Ue,En))}var F0={jeep:{t1:"sawtooth",t2:"square",det:8,base:44,span:1.5,lp:420,vol:.09,burble:.35,gears:!0,pops:!0,horn:[440,554]},pickup:{t1:"square",t2:"sawtooth",det:0,base:32,span:1.35,lp:300,vol:.11,burble:.6,gears:!0,pops:!0,horn:[311,392]},police:{t1:"sawtooth",t2:"square",det:4,base:52,span:1.6,lp:520,vol:.08,burble:.2,gears:!0,pops:!0,horn:[370,466]},truck:{t1:"sine",t2:"triangle",det:0,base:150,span:4.5,lp:2600,vol:.05,burble:0,gears:!1,pops:!1,horn:[523,659,784]}},ee=(()=>{let n=0,t=null,e=null,i=null,s=!0,r=.7,a=1,o=!1,l=null,c=null,u=null,d=null,h=null,f=null,m=null,S=null,g={};try{let I=JSON.parse(localStorage.getItem("zombie-sound")||"null");I&&(s=!!I.on,r=+I.vol)}catch{}let x=()=>{try{localStorage.setItem("zombie-sound",JSON.stringify({on:s,vol:r}))}catch{}},y=(I,C)=>I+Math.random()*(C-I),E=(I,C)=>{let B=performance.now();return B-(g[I]||0)<C*1e3?!1:(g[I]=B,!0)};function M(){let I=t.createBufferSource();return I.buffer=i,I.loop=!0,I.loopStart=Math.random(),I}function T(I,C,B=1){let H=t.createBiquadFilter();return H.type=I,H.frequency.value=C,H.Q.value=B,H}function _(I=0){let C=t.createGain();return C.gain.value=I,C}function p(I,C){let B=_(0);return I.connect(C),C.connect(B),B.connect(e),I.start(),{src:I,f:C,g:B}}function v(){if(t){t.state==="suspended"&&t.resume();return}let I=window.AudioContext||window.webkitAudioContext;if(!I)return;t=new I,e=_(s?r:0);let C=t.createDynamicsCompressor();C.threshold.value=-14,C.ratio.value=4,e.connect(C),C.connect(t.destination),i=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let B=i.getChannelData(0);for(let Yt=0;Yt<B.length;Yt++)B[Yt]=Math.random()*2-1;let H=t.createOscillator(),G=t.createOscillator();H.type="sawtooth",G.type="square",G.detune.value=-1192;let $=T("lowpass",300,2),V=_(0),Z=_(1);H.connect($),G.connect($),$.connect(Z),Z.connect(V),V.connect(e),H.start(),G.start();let Y=t.createOscillator(),ft=_(0);Y.frequency.value=20,Y.connect(ft),ft.connect(Z.gain),Y.start(),c={o1:H,o2:G,f:$,g:V,lfo:Y,ld:ft,prof:""},l=p(M(),T("bandpass",380,2.5));let Lt=t.createOscillator(),Q=_(0);Lt.frequency.value=3.3,Lt.connect(Q),Q.connect(l.f.frequency),Q.gain.value=120,Lt.start(),u=p(M(),T("lowpass",160,.7)),d=p(M(),T("bandpass",900,1.2));let _t=t.createOscillator();_t.type="sawtooth",_t.frequency.value=700,h=p(_t,T("bandpass",2200,3)),f=p(M(),T("lowpass",420,.5)),m=p(M(),T("highpass",2600,.3));let At=t.createOscillator();At.type="square",At.frequency.value=900,S=p(At,T("lowpass",2400,.8));let Ft=t.createOscillator(),Tt=_(320);Ft.type="triangle",Ft.frequency.value=.55,Ft.connect(Tt),Tt.connect(At.frequency),Ft.start();let Wt=t.createOscillator();Wt.type="sawtooth",Wt.frequency.value=903,Tt.connect(Wt.frequency);let Ne=_(.4);Wt.connect(Ne),Ne.connect(S.f),Wt.start(),S.lfo=Ft}["pointerdown","keydown","touchstart"].forEach(I=>addEventListener(I,v,{capture:!0,passive:!0}));let P=(I,C,B=.05)=>I.setTargetAtTime(C,t.currentTime,B);function A(I,C,B,H="sine",G=.3,$=0){if(!t||!s)return;let V=t.currentTime+$,Z=t.createOscillator(),Y=_(0);Z.type=H,Z.frequency.setValueAtTime(I,V),Z.frequency.exponentialRampToValueAtTime(Math.max(20,C),V+B),Y.gain.setValueAtTime(0,V),Y.gain.linearRampToValueAtTime(G,V+.008),Y.gain.exponentialRampToValueAtTime(8e-4,V+B),Z.connect(Y),Y.connect(e),Z.start(V),Z.stop(V+B+.05)}function D(I,C,B,H=.3,G=1,$=0,V=0){if(!t||!s)return;let Z=t.currentTime+V,Y=M(),ft=T(C,B,G),Lt=_(0);$&&ft.frequency.exponentialRampToValueAtTime($,Z+I),Lt.gain.setValueAtTime(0,Z),Lt.gain.linearRampToValueAtTime(H,Z+.005),Lt.gain.exponentialRampToValueAtTime(8e-4,Z+I),Y.connect(ft),ft.connect(Lt),Lt.connect(e),Y.start(Z,Math.random()),Y.stop(Z+I+.05)}function N(I,C,B=1){if(!t||!s)return;let H=t.currentTime,G=C||y(.6,1.1),$=t.createOscillator(),V=T("bandpass",y(450,750),6),Z=T("bandpass",y(1e3,1400),8),Y=_(0);$.type="sawtooth";let ft=y(70,120)*B;$.frequency.setValueAtTime(ft*1.15,H),$.frequency.linearRampToValueAtTime(ft*.8,H+G),Y.gain.setValueAtTime(0,H),Y.gain.linearRampToValueAtTime(I,H+G*.3),Y.gain.linearRampToValueAtTime(0,H+G),$.connect(V),$.connect(Z),V.connect(Y),Z.connect(Y),Y.connect(e),$.start(H),$.stop(H+G+.05)}return{get on(){return s},get vol(){return r},setOn(I){s=I,x(),e&&P(e.gain,s?r:0)},setVol(I){r=I,x(),e&&s&&P(e.gain,r)},update(I,C,B,H,G,$){if(!t)return;let V=$?0:1,Z=C/26,Y=F0[Wn];c.prof!==Wn&&(c.prof=Wn,c.o1.type=Y.t1,c.o2.type=Y.t2,c.o2.detune.value=Y.det,P(c.ld.gain,Y.burble,.1));let ft;if(Y.gears){let At=[0,6,11,16,21,99],Ft=1;for(;Ft<5&&C>At[Ft];)Ft++;Ft>a&&H&&(A(Y.base*2,Y.base,.09,"square",.05),D(.06,"bandpass",700,.12,2)),a=Ft,ft=(C-At[Ft-1])/(Math.min(At[Ft],26)-At[Ft-1]||1)}else ft=Z;ft=Math.max(0,Math.min(1.1,ft))+(G>.1&&H?.35:0)+(H?.12:0);let Lt=Y.base*(1+Y.span*ft)*(Y.gears?1+a*.05:1);if(P(c.o1.frequency,Lt,.06),Y.gears?P(c.o2.frequency,Lt*.5,.06):P(c.o2.frequency,Lt*1.5,.06),P(c.lfo.frequency,Lt*.25,.06),P(c.f.frequency,Y.lp*(.8+ft*1.6+(H?.5:0)),.08),P(c.g.gain,V*Y.vol*(.55+ft*.35+(H?.3:0)),.08),Y.pops&&o&&!H&&C>9&&!$)for(let At=0;At<3;At++)D(.05,"lowpass",600,.35,1,0,.05+At*y(.07,.12));o=H,ot.hp<40&&C>3&&!$&&E("rattle",y(.35,.9))&&(D(.05,"bandpass",y(1600,2600),.12,6),A(y(500,800),300,.06,"square",.03));let Q=G>.1?0:Math.min(1,Math.max(0,Math.abs(B)-2)/6);P(d.g.gain,V*Q*.3,.05),P(u.g.gain,V*(G>.1?0:Math.min(.35,C*.016))*(Wn==="truck"?.7:1),.08),P(d.f.frequency,ut.powder?600:1100,.2),P(h.g.gain,ot.own.saw&&!$?.035:0,.1),P(h.src.frequency,650+C*22,.1);let _t=ut.weather==="rain"?.04:.09;P(f.g.gain,_t*(.6+.4*Math.sin(performance.now()/2300)),.6),P(m.g.gain,ut.weather==="rain"?.07:0,.5),P(l.g.gain,$?0:Math.min(.16,n*.012),.4),P(S.g.gain,pn.on&&!$?.08:0,.06)},kill(I,C){E("kill",.04)&&(A(y(130,170),45,.2,"sine",.55),Math.random()<.6&&N(.12,y(.2,.35),y(1.4,1.9)),D(.18,"bandpass",y(500,800),.45,1.5,250),C&&(D(.16,"highpass",3200,.25,.7),A(1300,700,.14,"square",.06)),I>15&&D(.12,"lowpass",300,.35))},combo(I){A(520+Math.min(I,12)*70,900+Math.min(I,12)*90,.12,"square",.09),A(1040+I*60,1300+I*80,.1,"triangle",.06,.07)},crate(){D(.08,"bandpass",1500,.6,2),D(.25,"bandpass",500,.4,1.2,200,.02),A(240,110,.15,"triangle",.25)},pick(I){(I==="repair"?[392,523,659]:[523,659,784,1047]).forEach((B,H)=>A(B,B*1.01,.16,"triangle",.16,H*.07)),I!=="repair"&&(D(.25,"highpass",2500,.12,.7,0,.25),A(180,120,.15,"square",.1,.26))},claw(){E("claw",.22)&&(D(.07,"bandpass",y(2e3,3200),.2,4),A(y(260,340),200,.07,"square",.04))},hordeSet(I){n=I},snarl(I){if(!E("snarl",.3))return;let C=.22*Math.max(.3,1-I/20),B=t&&t.currentTime;if(!t||!s)return;let H=t.createOscillator(),G=T("bandpass",900,3),$=_(0);H.type="sawtooth",H.frequency.setValueAtTime(y(170,220),B),H.frequency.linearRampToValueAtTime(y(100,130),B+.4),$.gain.setValueAtTime(0,B),$.gain.linearRampToValueAtTime(C,B+.04),$.gain.linearRampToValueAtTime(0,B+.45),H.connect(G),G.connect($),$.connect(e),H.start(B),H.stop(B+.5),D(.3,"highpass",2500,C*.4,.7)},shriek(I){if(!E("shriek",1.2)||!t||!s)return;let C=t.currentTime,B=.16*Math.max(.25,1-I/30),H=t.createOscillator(),G=T("bandpass",1800,4),$=_(0);H.type="sawtooth",H.frequency.setValueAtTime(y(380,460),C),H.frequency.linearRampToValueAtTime(y(600,700),C+.25),H.frequency.linearRampToValueAtTime(y(300,360),C+.7),$.gain.setValueAtTime(0,C),$.gain.linearRampToValueAtTime(B,C+.08),$.gain.linearRampToValueAtTime(0,C+.75),H.connect(G),G.connect($),$.connect(e),H.start(C),H.stop(C+.8)},horn(){if(!E("horn",.35))return;F0[Wn].horn.forEach(C=>{A(C,C,.42,"square",.07),A(C*1.005,C,.42,"sawtooth",.04)})},groan(I){E("groan",.55)&&N(.13*Math.max(.15,1-I/26))},boom(){D(1.4,"lowpass",900,.9,.7,80),A(90,28,1.2,"sine",.7),D(.3,"highpass",1500,.3,.5,0,.05)},land(I){if(!E("land",.15))return;let C=Math.min(1,I/10);D(.22,"lowpass",260,.5*C+.1),A(95,40,.2,"sine",.4*C+.1)},crash(I){if(!E("crash",.2))return;let C=Math.min(1,I/14);A(140,55,.18,"square",.2*C),D(.22,"bandpass",900,.45*C,1)},knock(I){E("knock",.06)&&(D(.07,"bandpass",I>2?350:y(600,1100),Math.min(.4,.12+I*.12),2),I>2&&A(110,60,.2,"square",.12))},tree(){D(.09,"highpass",2200,.35,.8),A(150,70,.6,"sawtooth",.06,.05)},fire(){D(1.1,"bandpass",300,.7,.8,2400),D(1.8,"lowpass",500,.55,.6,120,.05),A(70,38,1.2,"sawtooth",.18);for(let I=0;I<18;I++)D(.03,"highpass",y(2500,5e3),y(.08,.2),1,0,.2+Math.random()*2.2)},bomb(){A(120,26,1.6,"sine",.9),D(.5,"lowpass",1800,.9,.7,90),D(2.4,"lowpass",420,.6,.6,60,.08),D(.12,"highpass",3e3,.45,.6),A(2400,2350,1.2,"sine",.025,.1);for(let I=0;I<14;I++)D(.04,"bandpass",y(1500,4e3),y(.1,.25),2,0,.3+Math.random()*1.5)},shot(I){if(I>70||!E("shot",.045))return;let C=Math.max(.12,1-I/70);D(.06,"highpass",1800,.35*C,.7),D(.14,"lowpass",700,.3*C,1,200),A(y(150,190),60,.08,"square",.08*C)},alarm(){for(let I=0;I<3;I++)A(660,660,.18,"square",.06,I*.42),A(880,880,.18,"square",.06,I*.42+.2)},deliver(){[523,659,784,1047,1319].forEach((I,C)=>A(I,I,.22,"triangle",.14,C*.09)),D(.4,"highpass",4e3,.08,.5,0,.45)},wood(){D(.09,"bandpass",420,.5,2),A(180,90,.12,"triangle",.25),[0,1].forEach(I=>A(880+I*220,880+I*220,.08,"triangle",.08,.1+I*.07))},build(){for(let I=0;I<6;I++)D(.05,"bandpass",y(500,900),.4,3,0,I*.2),A(y(140,200),80,.08,"square",.1,I*.2);D(.8,"lowpass",400,.3,.7,100,1.2)},whoop(I){A(I?500:1300,I?1300:450,.35,"square",.06)},ready(){A(880,880,.12,"triangle",.14),A(1320,1320,.2,"triangle",.12,.08),D(.25,"bandpass",1200,.1,1,3e3,.02)},zhit(I){if(!E("zhit",.07))return;let C=I===2;D(.12,"lowpass",C?380:650,.55,1.2),A(C?95:140,C?45:70,.16,"square",.16),D(.05,"bandpass",2e3,.18,3),Math.random()<.6&&N(C?.16:.1,.35,C?.7:1.2)},rise(I,C){!E("rise",.35)||C>28||N(.12*Math.max(.2,1-C/28),I===2?.9:.5,I===2?.6:1)},thud(){E("thud",.15)&&(D(.3,"lowpass",200,.5),A(70,35,.3,"sine",.35))}}})();{let n=document.getElementById("snd"),t=document.getElementById("vol"),e=document.getElementById("volval"),i=()=>{n.checked=ee.on,t.value=ee.vol,t.disabled=!ee.on,e.textContent=Math.round(ee.vol*100)+"%"};n.onchange=()=>{ee.setOn(n.checked),i()},t.oninput=()=>{ee.setVol(+t.value),i()},addEventListener("keydown",s=>{s.key.toLowerCase()==="m"&&!(s.target.closest&&s.target.closest("input"))&&(ee.setOn(!ee.on),i(),Ge(ee.on?"Suara nyala":"Suara mati"))}),i()}Fn.traverse(n=>{n.isMesh&&!n.userData.ns&&(n.castShadow=!0)});var ot={hp:100,kills:0,best:0,combo:0,comboT:0,over:!1,overT:0,time:0,spawnT:0,hurtT:0,own:{spike:0,saw:0,blade:0,wheel:0,armor:0}};try{ot.best=+localStorage.getItem("zombie-best")||0}catch{}var _a=["spike","saw","blade","wheel","armor"],Zn={spike:{n:"Taji depan",d:"tabrak dari depan di kecepatan rendah pun mempan",c:"#e0412f"},saw:{n:"Gergaji putar",d:"zombie di depan langsung tumbang, bahkan saat diam",c:"#f39a2b"},blade:{n:"Pisau samping",d:"zombie yang menempel di sisi langsung tumbang",c:"#3fa3dc"},wheel:{n:"Bilah roda",d:"sabit berputar di keempat roda",c:"#a26ad8"},armor:{n:"Pelat baja",d:"serangan zombie hanya separuh sakitnya",c:"#8a9aa2"},repair:{n:"Perbaikan",d:"+35 nyawa mobil",c:"#43a84a"},bomb:{n:"Bom",d:"langsung meledak, zombie di sekitar hancur",c:"#d8352a"}};function Qd(n,t){ot.own[n]=t?1:0,H1(n,t),Ih()}var K1=n=>Js(16,16,t=>{t.fillStyle=Zn[n].c,t.fillRect(0,0,16,16),t.fillStyle="rgba(0,0,0,.35)",t.fillRect(0,14,16,2),t.fillRect(14,0,2,16),t.fillStyle="#ffffff";let e=(i,s,r=1,a=1)=>t.fillRect(i,s,r,a);if(n==="repair")e(6,3,4,10),e(3,6,10,4);else if(n==="spike"){for(let i of[2,7,12])e(i,10,3,2),e(i+1,6,1,4);e(2,12,13,2)}else if(n==="saw"){for(let i=0;i<8;i++)e(7+Math.round(Math.cos(i*.785)*5),7+Math.round(Math.sin(i*.785)*5),2,2);e(6,6,4,4)}else if(n==="blade"){for(let i=0;i<10;i++)e(3+i,12-i,2,2);e(2,12,3,2)}else if(n==="wheel"){for(let i=0;i<12;i++)e(7+Math.round(Math.cos(i*.52)*4),7+Math.round(Math.sin(i*.52)*4),2,2);e(7,1,2,3),e(7,12,2,3),e(1,7,3,2),e(12,7,3,2)}else n==="bomb"?(t.fillStyle="#1a1a1a",e(4,6,8,8),e(3,7,10,6),e(5,5,6,10),t.fillStyle="#ffffff",e(6,7,2,2),t.fillStyle="#c8a060",e(9,3,1,3),e(10,2,2,1),t.fillStyle="#ffe14a",e(12,1,2,2)):n==="armor"&&(e(3,3,10,6),e(4,9,8,2),e(6,11,4,2),t.fillStyle=Zn.armor.c,e(7,4,2,7))}),jd={};for(let n in Zn)jd[n]=new $e({map:K1(n)});var Cm={};for(let n in Zn)Cm[n]=new $e({color:Zn[n].c,transparent:!0,opacity:.32,depthWrite:!1});var Ho=new ie;Ue.add(Ho);var Fi=[],Q1=new Pe(.72,.72,.72),j1=new Pe(.14,7,.14).translate(0,3.5,0);function _h(n,t,e,i){let s=new ie,r=jt(t,e),a=new Dt(Q1,jd[n]);a.castShadow=!0,s.add(a),s.add(new Dt(j1,Cm[n])),s.position.set(t,r,e),Ho.add(s),Fi.push({type:n,x:t,z:e,y:r,g:s,ic:a,t:i?0:1,ph:U(0,6)})}function tS(){let n=_a.filter(t=>!ot.own[t]);return be()<.18?"bomb":n.length&&(ot.hp>55||be()<.6)?vn(n):"repair"}function eS(n,t){ee.crate(),_h(tS(),n,t,!0),Te(n,jt(n,t)+.4,t,1.5,6,1.5,"#f3d36b",.7)}var Ah=320,ki=new Dn(new ns(.5,7).rotateX(-Math.PI/2),new $e({color:"#ffffff",transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Ah);ki.frustumCulled=!1;Ue.add(ki);var gd=0;for(let n=0;n<Ah;n++)ki.setMatrixAt(n,Ps),ki.setColorAt(n,yi.set("#6e1710"));function Rh(n,t,e,i){Qt.position.set(n,jt(n,t)+.06,t),Qt.rotation.set(0,U(0,6),0),Qt.scale.set(e*U(.8,1.3),1,e*U(.7,1.1)),Qt.updateMatrix(),ki.setMatrixAt(gd=(gd+1)%Ah,Qt.matrix),ki.setColorAt(gd,yi.set(i||(be()<.5?"#6e1710":"#5a1a12"))),ki.instanceMatrix.needsUpdate=!0,ki.instanceColor.needsUpdate=!0,Qt.scale.set(1,1,1)}var Im="#7c1a12",tf=[],Dd=(n,t,e,i)=>Rh(n,t,e,i),yh=260,nS=[new Pe(.17,.72,.2).translate(0,-.36,0),new Pe(.17,.72,.2).translate(0,-.36,0),new Pe(.46,.58,.27).translate(0,.29,0),new Pe(.3,.3,.3).translate(0,.15,0),new Pe(.13,.56,.13).translate(0,-.28,0),new Pe(.13,.56,.13).translate(0,-.28,0),new Pe(.2,.05,.03).translate(0,.19,.155)],cr=nS.map((n,t)=>{let e=new Dn(n,t===6?new $e({color:"#ff5a2a"}):new hn({flatShading:!0}),yh);e.castShadow=t!==6,e.receiveShadow=t!==6,e.frustumCulled=!1;for(let i=0;i<yh;i++)e.setMatrixAt(i,Ps),e.setColorAt(i,yi.set("#ffffff"));return Ue.add(e),e}),Pm=["#8fa07a","#9aa585","#7f9470","#a3a88a","#8a9a80"],iS=["#5a6a7a","#7a4a3a","#4a5a3a","#8a8070","#3a3a4a","#9a6a4a","#5a4a6a","#a09a8a","#6a2e2a","#c8c2b0"],sS=["#3a3f4a","#4a3f34","#2f3a3a","#5a5048","#2a3548"],ln=Array.from({length:yh},()=>({on:!1,st:0,x:0,y:0,z:0,hd:0,sp:1,s:1,ph:0,vx:0,vy:0,vz:0,q:new cn,w:new se,t:0,lf:0,ll:0,cd:0,wa:0,wt:0,ground:!1,lie:0,ql:new cn,type:0,hp:2,inv:0,burn:0,down:0,up:0,lunge:0})),rS=[{n:"walker",hp:2,s:[.92,1.1]},{n:"runner",hp:2,s:[.9,1]},{n:"brute",hp:3,s:[1.35,1.5]}];function aS(n,t,e,i){let s=ln.findIndex(d=>!d.on);if(s<0){let d=-1,h=3600;if(ln.forEach((f,m)=>{if(f.st===1)return;let S=(f.x-R.x)**2+(f.z-R.z)**2;S>h&&(h=S,d=m)}),d<0)return;s=d}let r=ln[s],a=i?2:e?1:0,o=rS[a];Object.assign(r,{on:!0,st:0,x:n,z:t,y:jt(n,t),hd:U(-3.14,3.14),sp:a===1?U(3.6,4.4):a===2?U(1.3,1.8):U(1.3,2.3),s:U(o.s[0],o.s[1]),ph:U(0,6),t:0,cd:0,wa:U(-3.14,3.14),wt:U(1,5),ground:!1,lie:0,yell:0,lure:0,sh:0,atk:0,type:a,hp:o.hp,inv:0,burn:0,down:0,up:0,lunge:0});let l=vn(a===2?["#6f7f5c","#7a845e","#66735a"]:Pm),c=vn(a===2?["#3a2a22","#4a3a2a","#2e2a26"]:iS),u=vn(sS);[u,u,c,l,l,l].forEach((d,h)=>{cr[h].setColorAt(s,yi.set(d)),cr[h].instanceColor.needsUpdate=!0})}var pa=(n,t)=>Math.max(Math.abs(n),Math.abs(t))<ae-3&&Math.hypot(n-Xe.x,t-Xe.z)>Xe.r+1&&!ya.some(e=>n>e.x0-.5&&n<e.x1+.5&&t>e.z0-.5&&t<e.z1+.5)&&!hs.some(e=>Math.hypot(n-e.x,t-e.z)<e.r+.5);function vh(n,t,e){let i=ot.kills>25?.22:ot.kills>8?.12:.04,s=ot.kills>40?.14:ot.kills>12?.09:.05;for(let r=0,a=0;r<e&&a<e*4;a++){let o=n+U(-3.5,3.5),l=t+U(-3.5,3.5);if(pa(o,l)){let c=be();aS(o,l,c<i,c>1-s),r++}}}var uh=new Map,oS=(n,t)=>(Math.floor(n/4)+64)*512+Math.floor(t/4)+64;function lS(){uh=new Map;for(let n of lr){let t=oS(n.x,n.z);(uh.get(t)||uh.set(t,[]).get(t)).push(n)}}function cS(n){let t=Math.floor(n.x/4),e=Math.floor(n.z/4);for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let r=uh.get((t+i+64)*512+e+s+64);if(r)for(let a of r){if(a.st)continue;let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l),u=a.r+.3;c<u&&c>1e-4&&(n.x=a.x+o/c*u,n.z=a.z+l/c*u)}}for(let i of hs){let s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r),o=i.r+.3;a<o&&a>1e-4&&(n.x=i.x+s/a*o,n.z=i.z+r/a*o)}for(let i of ya){if(n.x<i.x0-.3||n.x>i.x1+.3||n.z<i.z0-.3||n.z>i.z1+.3)continue;let s=n.x-(i.x0-.3),r=i.x1+.3-n.x,a=n.z-(i.z0-.3),o=i.z1+.3-n.z,l=Math.min(s,r,a,o);l===s?n.x=i.x0-.3:l===r?n.x=i.x1+.3:l===a?n.z=i.z0-.3:n.z=i.z1+.3}n.x=Je(n.x,-ae+1,ae-1),n.z=Je(n.z,-ae+1,ae-1)}function hS(n,t,e){let i=new ie,s=be()<.35,r=Bt(s?"#3e3632":vn(["#6a7a7a","#8a6a4a","#5a6a4a","#7a5a5a","#8a8a7a","#4a5a6a"])),a=Bt("#7a4426"),o=Bt("#1e1f22");Nt(i,dt(1.7,.55,3.7,r),0,.6,0),Nt(i,dt(1.5,.5,1.7,r),0,1.12,-.25),Nt(i,dt(1.52,.34,.05,o),0,1.15,.62,-.3),Nt(i,dt(1.52,.3,.05,o),0,1.15,-1.12,.3);for(let l of[1,-1])Nt(i,dt(.04,.3,1.3,o),l*.76,1.14,-.25),Nt(i,dt(.03,.2,U(.4,.9),a),l*.86,.55,U(-1.2,1.2));Nt(i,dt(.9,.04,.8,a),U(-.3,.3),.9,1.2);for(let[l,c]of[[1,1.2],[-1,1.2],[1,-1.2],[-1,-1.2]])be()<.7&&Nt(i,new Dt(new yn(.36,.36,.28,8),o),l*.78,.33,c,0,0,Math.PI/2);i.position.set(n,jt(n,t)+.05,t),i.rotation.set(U(-.05,.05),e,U(-.08,.08)),i.traverse(l=>{l.isMesh&&(l.castShadow=l.receiveShadow=!0)}),Di(i,1.5,3.2,s?"#3e3632":"#7a6a5a")}var Nd=null;function O0(n,t){let e=new Dt(new Pe(.85,.75,.85),Nd);e.position.set(n,jt(n,t)+.37,t),e.rotation.y=U(0,6),e.castShadow=e.receiveShadow=!0,Di(e,.55,.5,"#6a7a42"),li[li.length-1].loot=1}function ef(){Ui=99,Nd=new hn({map:Js(16,16,e=>{e.fillStyle="#5f7040",e.fillRect(0,0,16,16),e.fillStyle="#3f4a2a",e.fillRect(0,0,16,2),e.fillRect(0,14,16,2),e.fillRect(0,0,2,16),e.fillRect(14,0,2,16),e.fillStyle="#e8c84a",e.fillRect(5,7,6,2),e.fillStyle="#f2f0e6",e.fillRect(7,4,2,8),e.fillRect(4,7,8,2)})}),Be.add(new Dt(new Pe(.001,.001,.001),Nd));for(let e=0,i=0;e<300&&i<30;e++){let s,r,a;if(i<18){let o=U(-Math.PI,Math.PI);if(da.some(c=>Math.abs(rr(o,c))<.18))continue;let l=Tn(o)+vn([-1,1])*U(5.5,8);s=l*Math.cos(o),r=l*Math.sin(o),a=-o+U(-.6,.6)}else{let o=vn(ni),l=U(0,6.28),c=o.size+U(3,7);s=o.x+Math.cos(l)*c,r=o.z+Math.sin(l)*c,a=U(0,6.28)}!pa(s,r)||tr.some(o=>Math.hypot(s-o.x,r-o.z)<o.r+1.2)||Math.hypot(s-ce.x0-3,r)<8||(hS(s,r,a),tr.push({x:s,z:r,r:2}),i++)}for(let e of[9,16,23])O0(R.x+Math.sin(R.hd)*e+U(-.4,.4),R.z+Math.cos(R.hd)*e+U(-.4,.4));for(let e=0,i=0;e<600&&i<45;e++){let s,r;if(be()<.6){let a=vn(ni),o=U(0,6.28),l=a.size+U(2.5,6);s=a.x+Math.cos(o)*l,r=a.z+Math.sin(o)*l}else s=U(-ae+5,ae-5),r=U(-ae+5,ae-5);!pa(s,r)||tr.some(a=>Math.hypot(s-a.x,r-a.z)<a.r+.4)||(O0(s,r),i++)}for(let e of li)!e.loot&&e.c==="#8a5a32"&&e.m>=.5&&be()<.35&&(e.loot=1);lS(),tf.forEach(e=>e()),Fi.forEach(e=>Ho.remove(e.g)),Fi=[];let n=ni.filter(e=>e.type==="ruins"||e.type==="tower"||e.type==="watch"),t=[..._a,..._a,"repair","repair","repair"];for(let e=0,i=0;e<200&&i<10;e++){let s=U(-ae+8,ae-8),r=U(-ae+8,ae-8);pa(s,r)&&Math.hypot(s-R.x,r-R.z)>20&&(_h("bomb",s,r),i++)}n.forEach((e,i)=>{let s=U(0,6.28),r=e.x+Math.cos(s)*(e.size+1.5),a=e.z+Math.sin(s)*(e.size+1.5);_h(t[i%t.length],r,a)}),ln.forEach(e=>e.on=!1);for(let e=0;e<400&&ln.filter(i=>i.on).length<150;e++){let i=be()<.55?vn(ni):null,s=i?i.x+U(-12,12):U(-ae,ae),r=i?i.z+U(-12,12):U(-ae,ae);Math.hypot(s-R.x,r-R.z)<30&&Math.hypot(s-Tn(-.6)*Math.cos(-.6),r-Tn(-.6)*Math.sin(-.6))<30||vh(s,r,Math.round(U(1,5)))}for(let e=0;e<Ah;e++)ki.setMatrixAt(e,Ps);ki.instanceMatrix.needsUpdate=!0,Ui=12345}var Qs=2.2,Li=.98,oa=2.2,uS=()=>{Qs=en.f-.05,oa=-en.r-.05,Li=en.hw},B0="#2a2420";function Xo(n,t,e,i,s,r){let a=Math.hypot(R.vx,R.vz),o=s?0:1;if(n.st=2,n.t=0,n.ground=!1,n.lie=0,n.burn=s?Math.max(n.burn,2.5):n.burn,n.vx=R.vx*U(.6,1)*o+t*(2+i),n.vz=R.vz*U(.6,1)*o+e*(2+i),n.vy=U(3,5)+a*.16*o,n.q.setFromAxisAngle(ar,n.hd),n.w.set(U(-1,1),U(-1,1),U(-1,1)).multiplyScalar(5+a*.4*o),Lm(n,t,e,1.4+a*.05,s),r||($m(n.x,n.y+.3,n.z,s?"#ffb02e":"#ff6a50",n.type===2?1.4:1),Ph(n.x,n.y+1,n.z,6,5)),Rh(n.x+t*.8,n.z+e*.8,U(.9,1.6)*(n.type===2?1.4:1),s?B0:0),s){let l=ln.indexOf(n);[3,2,0,1,4,5].forEach(c=>{cr[c].setColorAt(l,yi.set(B0)),cr[c].instanceColor.needsUpdate=!0})}if(n.atk=0,ot.kills++,r){ot.kills>ot.best&&(ot.best=ot.kills);return}if(ot.combo=ot.comboT>0?ot.combo+1:1,ot.comboT=1.6,R.shake=Math.max(R.shake,n.type===2?.4:.2),ot.kills>ot.best){ot.best=ot.kills;try{localStorage.setItem("zombie-best",ot.best)}catch{}}vS(),ee.kill(a,ot.own.saw||ot.own.blade||ot.own.spike||ot.own.wheel),n.type===2&&ee.thud(10)}function Lm(n,t,e,i,s){let r=n.y+1.1*n.s;if(s){Yo(n.x,r-.4,n.z,1.2,10,1.2,1.1),Te(n.x,r,n.z,1,4,1.6,"#3a3432",.9);return}Te(n.x,r,n.z,i,8,1.3,Im,.75),Te(n.x+t*.4,r,n.z+e*.4,i*1.3,4,2,"#a3221a",.45),Te(n.x,r+.2,n.z,i*.8,3,1.8,Pm[n.type===2?2:0],.5)}function Fo(n,t,e,i,s,r){return n.inv>0||n.st===2?!1:(n.hp-=s,n.inv=.4,r&&Ph(n.x,n.y+.9*n.s,n.z,10,7),n.hp<=.01?(Xo(n,t,e,i),!0):(Dm(n,t,e,i,1),!0))}function Dm(n,t,e,i,s){let r=Math.hypot(R.vx,R.vz)*s,a=n.type===2?.55:1;n.st=3,n.t=0,n.ground=!1,n.lie=0,n.up=0,n.down=n.type===2?U(.6,.9):U(.9,1.5),n.vx=(R.vx*s*U(.7,1)+t*(3+i))*a,n.vz=(R.vz*s*U(.7,1)+e*(3+i))*a,n.vy=(U(4,6)+r*.22)*a,n.q.setFromAxisAngle(ar,n.hd),n.w.set(U(-1,1),U(-.5,.5),U(-1,1)).multiplyScalar((5+r*.35)*a),Lm(n,t,e,1+r*.04,!1),Rh(n.x,n.z,U(.5,.9)),s&&$m(n.x,n.y+.3,n.z,"#ffe0b0",.6),R.shake=Math.max(R.shake,n.type===2?.3:.14),ee.zhit(n.type)}function Nm(n,t,e){n.burn=3.2,n.inv=0,n.st===1&&(n.st=0),n.hp-=1.2,n.hp<=.01?Xo(n,t,e,5,!0):Dm(n,t,e,4,0)}function dS(){if(ot.over)return;uS();let n=Math.sin(R.hd),t=Math.cos(R.hd),e=R.vx*n+R.vz*t,i=R.vx*t-R.vz*n,s=Math.hypot(R.vx,R.vz),r=ot.own;for(let a of ln){if(!a.on||a.st!==0&&a.st!==3)continue;let o=a.x-R.x,l=a.z-R.z;if(o*o+l*l>30)continue;if(a.st===3){if(!a.ground||a.inv>0||s<3||R.y-a.y>1.2)continue;let T=o*n+l*t,_=o*t-l*n;T<Qs&&T>-oa&&Math.abs(_)<Li&&(Fo(a,0,0,0,1+(s>14?.5:0)),R.suspV+=1.2,ee.thud(4));continue}let c=o*n+l*t,u=o*t-l*n,d=Math.abs(Math.abs(c)-1.3)<.65,h=Qs+.3+(r.saw?.85:r.spike?.4:0),f=Li+.3+(r.blade&&Math.abs(c)<1.4?.55:0)+(r.wheel&&d?.5:0);if(c>h||c<-oa-.3||Math.abs(u)>f)continue;let m=o/(Math.hypot(o,l)||1),S=l/(Math.hypot(o,l)||1);if(R.y-a.y>1.4){R.vy<-3&&Fo(a,m,S,1,2);continue}let g=c>Qs-.45&&Math.abs(u)<Li+.25?"f":c<-oa+.45?"r":"s",x=!1,y=!1,E=.985,M=0;if(g==="f"?(M=Math.max(0,e),x=e>(r.spike?2.2:7)||r.saw&&Math.abs(u)<1.3,y=r.spike||r.saw,y&&(E=.995)):g==="r"?(M=-e,x=e<-5):(M=Math.max(Math.abs(i),s*.6),y=r.blade&&Math.abs(c)<1.5||r.wheel&&d,x=r.blade&&s>1.2&&Math.abs(c)<1.5||r.wheel&&d&&s>2||Math.abs(i)>5||s>13,y&&(E=.997)),x){let T=1+(y?.5:0)+(M>15?.5:0)+(M>22?.5:0);if(Fo(a,m,S,g==="f"?M*.25:2,T,y)){let _=a.type===2&&a.st!==2?.9:E;R.vx*=_,R.vz*=_}continue}a.inv>0||(g==="f"?(a.lf=Qs+.28,a.ll=Je(u,-Li,Li)):g==="r"?(a.lf=-oa-.28,a.ll=Je(u,-Li,Li)):(a.lf=Je(c,-oa+.35,Qs-.35),a.ll=Math.sign(u)*(Li+.28)),a.x=R.x+a.lf*n+a.ll*t,a.z=R.z+a.lf*t-a.ll*n,a.cd<=0&&s<7&&(a.st=1,a.t=0,ee.snarl(0)))}}var Ud=new ge,z0=new ge,k0=new ge,H0=new cn,G0=new cn,ET=new cn,V0=new Kn,Mh=new se,xd=new se,fS=new se(1,1,1),pS=new se(1,0,0);function $s(n,t,e,i,s,r,a){V0.set(r,0,a),H0.setFromEuler(V0),z0.compose(Mh.set(e,i,s),H0,fS),k0.multiplyMatrices(Ud,z0),cr[t].setMatrixAt(n,k0)}function _d(n,t,e){if(!t.on){for(let f of cr)f.setMatrixAt(n,Ps);return}xd.set(t.s,t.s,t.s),t.st>=2?Ud.compose(Mh.set(t.x,t.y,t.z),t.q,xd):(G0.setFromAxisAngle(ar,t.hd),Ud.compose(Mh.set(t.x,t.y,t.z),G0,xd));let i=.28,s=Math.sin(t.ph),r=-1.35+Math.sin(t.ph*.5)*.15,a=-1.25+Math.cos(t.ph*.5+1)*.15,o=.55,l=Math.sin(t.ph*.5)*.25,c=0,u=0;(t.st===1||t.st===0&&t.atk)&&(i=.45,r=-1.7+Math.sin(e*13+n)*.45,a=-1.7+Math.cos(e*12+n)*.45,s=Math.sin(e*6+n)*.3,l=Math.sin(e*9+n)*.3),t.st===3&&t.up>.6?(i=.6,r=-.6,a=-.9,s=.2):t.st>=2&&(i=0,s=0,r=-.4,a=.3,o=0,c=1.1,u=.35,l=.4);let d=Math.cos(i),h=Math.sin(i);$s(n,0,-.12,.74,0,s*o,-u),$s(n,1,.12,.74,0,-s*o,u),$s(n,2,0,.72,0,i,0),$s(n,3,0,.72+.58*d,.58*h,i*.6,l),$s(n,6,0,.72+.58*d,.58*h,i*.6,l),$s(n,4,-.3,.72+.52*d,.52*h,r,-c),$s(n,5,.3,.72+.52*d,.52*h,a,c)}function mS(n,t){ot.time+=n,ot.comboT-=n,ot.hurtT-=n;let e=Math.sin(R.hd),i=Math.cos(R.hd),s=Math.hypot(R.vx,R.vz),r=ot.own,a=0,o=0,l=0;Le.fireQ&&(Le.fireQ=0,!Hm()&&we.cd>0&&!ot.over&&Ge(`\u{1F525} Api belum siap: ${Math.ceil(we.cd)} detik lagi`));for(let d=0;d<yh;d++){let h=ln[d];if(!h.on){_d(d,h,t);continue}if(h.cd-=n,h.t+=n,h.inv-=n,h.burn>0&&(h.burn-=n,be()<n*26&&Yo(h.x+U(-.2,.2),h.y+U(.4,1.3)*h.s,h.z+U(-.2,.2),.35,1,.8,.8),h.st!==2&&(h.hp-=n*.7,h.hp<=.01))){Xo(h,Math.sin(h.hd),Math.cos(h.hd),1,!0),_d(d,h,t);continue}if(h.st===0){let f=R.x-h.x,m=R.z-h.z,S=Math.hypot(f,m);S<45&&a++,S<20&&l++,S<24&&!ot.over&&Math.random()<n*.25&&ee.groan(S),h.sp>3.4&&S<28&&!h.yell&&!ot.over&&(h.yell=1,ee.shriek(S)),h.lure>0&&(h.lure-=n);let g,x;h.burn>0?(h.wt-=n*3,h.wt<0&&(h.wa=U(-3.14,3.14),h.wt=U(1,2)),g=h.wa,x=h.sp*1.3+1.5):(S<34||h.lure>0)&&!ot.over?(g=Math.atan2(f,m),x=h.sp*(S<34?1:1.3),S<7&&h.lunge<=0&&be()<n*1.5&&(h.lunge=.7,(h.type!==0||be()<.3)&&ee.snarl(S)),h.lunge>0?(h.lunge-=n,x*=h.lunge>0?2:1,h.lunge<=0&&(h.lunge=-U(1.5,3))):h.lunge<0&&(h.lunge+=n)):(h.wt-=n,h.wt<0&&(h.wa=U(-3.14,3.14),h.wt=U(2,6)),g=h.wa,x=h.sp*.3),h.atk=0;let y=K.x-h.x,E=K.z-h.z,M=Math.hypot(y,E);if(!ot.over&&h.burn<=0&&(h.sh||M<24&&M<S)&&(g=Math.atan2(y,E),x=h.sp*(h.sh&&M>30?1.2:1),M<K.R+1&&(h.atk=1,x=0,be()<n*.4&&ee.knock(h.type===2?3:1))),h.cd>0&&(x=0),h.hd+=Je(rr(g,h.hd),-2.6*n,2.6*n),h.x+=Math.sin(h.hd)*x*n,h.z+=Math.cos(h.hd)*x*n,h.ph+=x*n*4.2+n*.5,S<60&&cS(h),h.burn>0&&be()<n*3)for(let T of ln)T!==h&&T.on&&T.st===0&&T.burn<=0&&Math.abs(T.x-h.x)<.9&&Math.abs(T.z-h.z)<.9&&(T.burn=2);h.y=jt(h.x,h.z)}else if(h.st===1){o++,h.x=R.x+h.lf*e+h.ll*i,h.z=R.z+h.lf*i-h.ll*e,h.y=jt(h.x,h.z),h.hd=Math.atan2(R.x-h.x,R.z-h.z),ot.over||(ot.hp-=n*(r.armor?2.2:4.5)*(h.type===2?1.8:1),ot.hurtT=.25,ee.claw());let f=Math.abs(h.ll)>Li,m=h.lf>Qs,S=f&&(r.blade||r.wheel)&&s>.5||m&&(r.saw||r.spike&&s>1.5),g=(h.x-R.x)/(Math.hypot(h.x-R.x,h.z-R.z)||1),x=(h.z-R.z)/(Math.hypot(h.x-R.x,h.z-R.z)||1),y=h.type===2?1.4:1;S?(h.st=0,h.inv=0,Fo(h,g,x,3+s*.2,1.5,!0)):s>9*y||Math.abs(R.yawRate)>1.7*y&&s>3.5||R.air>.25||s>5&&be()<n*.8/y?(h.st=0,h.inv=0,Fo(h,g,x,3+s*.2,1)):ot.over&&h.t>1&&(h.st=0,h.cd=1)}else{let f=jt(h.x,h.z);if(h.ground)h.st===2?(h.lie=Math.min(1,h.lie+n*5),h.q.slerp(h.ql,h.lie),h.y=f+.15-Math.max(0,h.t-7)*.3,h.t>9&&(h.on=!1)):(h.y=f+.15,h.lie<1?(h.lie=Math.min(1,h.lie+n*5),h.q.slerp(h.ql,h.lie)):(h.down-=n)<0&&(h.up===0&&(ee.rise(h.type,Math.hypot(R.x-h.x,R.z-h.z)),h.hd=Math.atan2(R.x-h.x,R.z-h.z)),h.up=Math.min(1,h.up+n*(h.type===1?2.6:1.7)),Ts.setFromAxisAngle(ar,h.hd),h.q.slerp(Ts,h.up*.6+.1),h.y=f+.15*(1-h.up),h.up>=1&&(h.st=0,h.cd=.2,h.y=f,h.lunge=0)));else{h.vy-=20*n,h.x+=h.vx*n,h.y+=h.vy*n,h.z+=h.vz*n;let m=h.w.length();m>.001&&(Ts.setFromAxisAngle(Mh.copy(h.w).divideScalar(m),m*n),h.q.premultiply(Ts)),h.y<f+.15&&(h.y=f+.15,h.vy<-3?(h.vy*=-.3,h.vx*=.5,h.vz*=.5,h.w.multiplyScalar(.5),Te(h.x,f,h.z,.8,2,.8,ut.dust),Rh(h.x,h.z,U(.6,1))):(h.ground=!0,h.hd=Math.atan2(h.vx,h.vz)+U(-.5,.5),h.ql.setFromAxisAngle(ar,h.hd).multiply(Ts.setFromAxisAngle(pS,be()<.5?-Math.PI/2:Math.PI/2))))}}_d(d,h,t)}for(let d of cr)d.instanceMatrix.needsUpdate=!0;ee.hordeSet(l);let c=ln.filter(d=>d.on&&d.st===0&&Math.abs(d.x-R.x)<40&&Math.abs(d.z-R.z)<40);for(let d=0;d<c.length;d++)for(let h=d+1;h<c.length;h++){let f=c[d],m=c[h],S=m.x-f.x,g=m.z-f.z,x=S*S+g*g;if(x<.42&&x>1e-6){let y=Math.sqrt(x),E=(.65-y)/2/y;f.x-=S*E,f.z-=g*E,m.x+=S*E,m.z+=g*E}}let u=Math.min(190,70+ot.time*.4+ot.kills*.4);if(ot.spawnT-=n,!ot.over&&a<u&&ot.spawnT<=0){ot.spawnT=U(.6,1.6);for(let d=0;d<6;d++){let h=s>4&&be()<.7,f=h?Math.atan2(R.vx,R.vz)+U(-.7,.7):U(-3.14,3.14),m=U(30,46),S=R.x+Math.sin(f)*m,g=R.z+Math.cos(f)*m;if(!(Math.max(Math.abs(S),Math.abs(g))>ae-4)){vh(S,g,Math.round(U(5,9+Math.min(8,ot.kills/12))));break}}}for(let d of on.saws)d.rotation.y+=n*(18+s);for(let d=Fi.length-1;d>=0;d--){let h=Fi[d];if(h.t=Math.min(1,h.t+n*2),h.ic.position.y=.9+Math.sin(t*2.5+h.ph)*.15+(1-h.t)*1.2,h.ic.rotation.y=t*1.6+h.ph,h.ic.scale.setScalar(.3+.7*h.t),!ot.over&&Math.hypot(R.x-h.x,R.z-h.z)<2.3&&R.y-h.y<2.5){let f=h.type;if(f==="bomb"){Ho.remove(h.g),Fi.splice(d,1),Ym(h.x,h.z);continue}f!=="repair"&&ot.own[f]&&(f="repair"),f==="repair"?(ot.hp=Math.min(100,ot.hp+35),Ge(`\u{1F527} ${Zn.repair.n}: ${Zn.repair.d}`)):(Qd(f,1),Ge(`Dapat ${Zn[f].n}: ${Zn[f].d}`)),Te(h.x,h.y+1,h.z,2,10,1.5,Zn[h.type].c,.6),ee.pick(f),Ho.remove(h.g),Fi.splice(d,1)}}if(ot.bombT=(ot.bombT||20)-n,ot.bombT<=0&&!ot.over&&(ot.bombT=U(18,32),Fi.filter(d=>d.type==="bomb").length<8))for(let d=0;d<10;d++){let h=U(-3.14,3.14),f=U(25,50),m=R.x+Math.sin(h)*f,S=R.z+Math.cos(h)*f;if(pa(m,S)){_h("bomb",m,S,!0);break}}if(ot.hp<40&&be()<(ot.over?.9:.25)){let[d,h]=ma(0,1.7);Te(d,R.y+1.3,h,.4,1,1.6,ot.hp<15?"#2a2826":"#6a6864",.9)}if(!ot.over&&ot.hp<=0)if(ot.hp=0,ot.over=!0,ot.overT=0,R.shake=1,ee.boom(),ot.lost==="shelter")for(let d=0;d<6;d++)Te(K.x+U(-6,6),K.y+1.5,K.z+U(-6,6),2.5,8,1.4,"#3a3634",1.6);else for(let d=0;d<4;d++)Te(R.x,R.y+1,R.z,2.5,8,1.4,"#3a3634",1.3);ot.over&&(ot.overT+=n,ot.overT>1.3&&Ch.hidden&&MS()),Ih(o)}var W0=document.getElementById("hpbar"),gS=document.getElementById("hptx"),xS=document.getElementById("kills"),_S=document.getElementById("bestk"),ah=document.getElementById("killpop"),Ch=document.getElementById("over"),nf=document.getElementById("slots"),yS=document.getElementById("grab");nf.innerHTML=_a.map(n=>`<span class="slot" data-w="${n}" title="${Zn[n].n}" aria-label="${Zn[n].n}: belum punya"><canvas width="16" height="16"></canvas></span>`).join("");nf.querySelectorAll(".slot").forEach(n=>n.querySelector("canvas").getContext("2d").drawImage(jd[n.dataset.w].map.image,0,0));var Fd="";function Ih(n=0){let t=Math.ceil(ot.hp),e=`${t}|${ot.kills}|${ot.best}|${_a.map(i=>ot.own[i]).join("")}|${n>0}|${ot.hurtT>0}`;e!==Fd&&(Fd=e,W0.style.width=t+"%",W0.style.background=t>50?"#7bc043":t>25?"#f3c13a":"#e0412f",gS.textContent=t,xS.textContent=ot.kills,_S.textContent=ot.best,nf.querySelectorAll(".slot").forEach(i=>{let s=!!ot.own[i.dataset.w];i.classList.toggle("on",s),i.setAttribute("aria-label",`${Zn[i.dataset.w].n}: ${s?"terpasang":"belum punya"}`)}),yS.hidden=!(n>0&&!ot.over),document.body.classList.toggle("hurt",ot.hurtT>0&&!ot.over))}var X0=0;function vS(){ah.textContent=ot.combo>=3?`COMBO \xD7${ot.combo}!`:"+1 zombie",ah.classList.toggle("big",ot.combo>=3),ot.combo>=3&&ee.combo(ot.combo),ah.hidden=!1,clearTimeout(X0),X0=setTimeout(()=>ah.hidden=!0,900)}function MS(){document.getElementById("overh").textContent=ot.lost==="shelter"?"Shelter jatuh!":"Mobil hancur!",document.getElementById("overk").textContent=ot.kills,document.getElementById("overb").textContent=ot.best,Ch.hidden=!1,document.getElementById("again").focus()}function Um(){Ch.hidden=!0,Object.assign(ot,{hp:100,kills:0,combo:0,comboT:0,over:!1,overT:0,time:0,spawnT:0,lost:null}),we.cd=0,we.t=-1,we.ready=!0,_a.forEach(n=>Qd(n,0)),Gd(Cs),qd(),Go(-.6),ef(),Fd="",Ih()}document.getElementById("again").onclick=Um;addEventListener("keydown",n=>{ot.over&&!Ch.hidden&&n.key==="Enter"&&Um()});function SS(n){ib(n);for(let t of ln){if(!t.on||t.st===2||Math.abs(t.x-R.x)>50||Math.abs(t.z-R.z)>50)continue;let[e,i]=zi(t.x,t.z);n.fillStyle="#c8261b",n.fillRect(e-2.5,i-2.5,5,5)}for(let t of Fi){let[e,i]=zi(t.x,t.z);n.fillStyle="#1a1a1a",n.fillRect(e-5,i-5,10,10),n.fillStyle=Zn[t.type].c,n.fillRect(e-4,i-4,8,8)}for(let t of li)if(t.loot){let e=t.o.position,[i,s]=zi(e.x,e.z);n.fillStyle="#f3d36b",n.fillRect(i-2,s-2,4,4)}}var Fm=document.querySelectorAll("[data-car]"),Om=()=>Fm.forEach(n=>n.setAttribute("aria-pressed",n.dataset.car===Wn));Fm.forEach(n=>n.onclick=()=>{if(n.dataset.car!==Wn){gm(n.dataset.car),Om(),ee.horn(),km(),Zo(),Bi.visible&&wh(!0);try{localStorage.setItem("zombie-car",Wn)}catch{}Ge(`Mobil: ${Wd[Wn].n}`)}});Om();ef();Ih();window.__G=ot;window.__equip=Qd;window.__crates=()=>li.filter(n=>n.c==="#6a7a42").slice(0,3).map(n=>[n.loot,n.o.position.x.toFixed(1),n.o.position.z.toFixed(1)].join(","));window.__Z=ln;window.__items=()=>Fi.map(n=>({type:n.type,x:n.x,z:n.z}));var qo=1600,Oi=new Dn(new Pe(1,1,1),new $e({color:"#ffffff",transparent:!0,blending:mi,depthWrite:!1,fog:!1}),qo);Oi.frustumCulled=!1;Oi.renderOrder=5;Ue.add(Oi);for(let n=0;n<qo;n++)Oi.setMatrixAt(n,Ps),Oi.setColorAt(n,yi.set("#000000"));var Bm=Array.from({length:qo},()=>({life:1,max:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,s:.3,k:0})),q0=0;function Vi(n,t,e,i,s,r,a,o,l){let c=Bm[q0=(q0+1)%qo];c.x=n,c.y=t,c.z=e,c.vx=i,c.vy=s,c.vz=r,c.s=a,c.life=0,c.max=o,c.k=l}function Yo(n,t,e,i,s,r=1,a=1){for(let o=0;o<s;o++)Vi(n+U(-.25,.25),t+U(0,.3),e+U(-.25,.25),U(-i,i),U(1.6,3.6)*r,U(-i,i),U(.25,.55)*a,U(.35,.8),0)}function Ph(n,t,e,i,s=7,r=1){for(let a=0;a<i;a++){let o=U(0,6.28),l=U(.4,1)*s;Vi(n,t,e,Math.cos(o)*l,U(1,5),Math.sin(o)*l,U(.07,.13),U(.25,.55),r)}}var Y0=[new Ut("#fff4b0"),new Ut("#ffb02e"),new Ut("#ff5418"),new Ut("#5a1606")],bS=new Ut("#fff0a0"),wS=new Ut("#ff8a2a"),Io=new Ut;function ES(n){let t=.62+.38*qe.night;for(let e=0;e<qo;e++){let i=Bm[e];if(i.life>=i.max){i.y>-90&&(i.y=-99,Oi.setMatrixAt(e,Ps));continue}i.life+=n;let s=Math.min(1,i.life/i.max);i.x+=i.vx*n,i.y+=i.vy*n,i.z+=i.vz*n;let r;if(i.k===0){i.vx*=.9,i.vz*=.9,i.vy*=.97,r=i.s*(.7+s*.9)*(1-s*s);let a=s*3,o=Math.min(2,Math.floor(a));Io.copy(Y0[o]).lerp(Y0[o+1],a-o)}else i.k===1?(i.vy-=16*n,r=i.s*(1-s*.5),Io.copy(bS).multiplyScalar(1-s*.7)):(i.vy+=.6*n,i.vx*=.98,i.vz*=.98,r=i.s*(1-s),Io.copy(wS).multiplyScalar(1-s*.5));Io.multiplyScalar(t),Qt.position.set(i.x,i.y,i.z),Qt.rotation.set(s*2,s*1.4,0),Qt.scale.setScalar(Math.max(1e-4,r)),Qt.updateMatrix(),Oi.setMatrixAt(e,Qt.matrix),Oi.setColorAt(e,Io)}Qt.scale.set(1,1,1),Qt.rotation.set(0,0,0),Oi.instanceMatrix.needsUpdate=!0,Oi.instanceColor.needsUpdate=!0}var Mi=new qr("#fff0c8",0,48,.72,.5,1);Mi.castShadow=!0;Mi.shadow.mapSize.set(1024,1024);Mi.shadow.bias=-.0015;Mi.shadow.camera.near=.5;Mi.shadow.camera.far=48;var Lh=new ke;Fn.add(Mi,Lh);Lh.position.set(0,-1.2,14);Mi.target=Lh;var sf=new Ai("#ff2a1a",0,7,2);Fn.add(sf);var Dh=new qr("#fff6dc",0,34,1.05,.7,1),rf=new ke;Fn.add(Dh,rf);Dh.target=rf;var Lo=new Ai("#ffc070",0,40,1.1);Ue.add(Lo);var Do=new Ai("#ff7a2a",0,30,1.25);Ue.add(Do);var Oo=new Ai("#ff2a2a",0,16,1.4);Fn.add(Oo);Oo.position.set(0,2.6,-.15);var TS=(()=>{let n=document.createElement("canvas");n.width=n.height=32;let t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),new ks(n)})(),Sh=new Br({map:TS,color:"#fff2c8",transparent:!0,opacity:0,blending:mi,depthWrite:!1,fog:!1}),bh=Sh.clone();bh.color.set("#ff3a2a");var AS=[0,1,2,3].map(n=>{let t=new Za(n<2?Sh:bh);return t.scale.setScalar(n<2?1.6:1),Fn.add(t),t}),RS=new bn(2.6,12,18,1,!0).translate(0,-6,0).rotateX(-Math.PI/2),zm=new $e({color:"#fff2c0",transparent:!0,opacity:0,blending:mi,depthWrite:!1,side:un,fog:!1}),CS=[-.6,.6].map(n=>{let t=new Dt(RS,zm);return t.rotation.x=.13,t.position.x=n,t.userData.ns=1,t.castShadow=t.receiveShadow=!1,Fn.add(t),t});function km(){Mi.position.set(0,1.15,en.f-.1),Lh.position.set(0,-1.5,en.f+13),sf.position.set(0,1,en.r-.4),CS.forEach(n=>{n.position.y=1,n.position.z=en.f+.05}),Dh.position.set(0,(en.roof||2.1)+.1,.4),rf.position.set(0,-2,9)}km();var qe={mode:"cycle",t:40,len:300,night:0};try{let n=localStorage.getItem("zombie-time");["cycle","day","night"].includes(n)&&(qe.mode=n)}catch{}var Po={sky:new Ut("#41507e"),gnd:new Ut("#252c40"),sun:new Ut("#9fb2ff"),bg:new Ut("#1c2335"),fog:new Ut("#232a3e")},IS=new Ut("#ff9452"),TT=new Ut,AT=new Ut;function PS(){if(qe.mode==="day")return 0;if(qe.mode==="night")return 1;let n=qe.t%qe.len/qe.len;return n<.42?0:n<.52?cs(.42,.52,n):n<.9?1:1-cs(.9,1,n)}function LS(n){qe.t+=n;let t=qe.night=Un(qe.night,PS(),qe.mode==="cycle"?3:1.5,n),e=Math.max(0,1-Math.abs(t-.45)*3.2)*(ut.sunI>2.5?.6:1);nr.color.set(ut.sky).lerp(Po.sky,t),nr.groundColor.set(ut.gnd).lerp(Po.gnd,t),nr.intensity=ut.hemiI*(1-t)+.95*t,oi.color.set(ut.sun).lerp(IS,e*.7).lerp(Po.sun,t),oi.intensity=ut.sunI*(1-t)+.7*t,Ue.background.set(ut.bg).lerp(Po.bg,t*.9),Ue.fog&&Ue.fog.color.set(ut.fog||ut.bg).lerp(Po.fog,t);let i=cs(.2,.55,t),s=typeof ot<"u"&&ot.over;Mi.intensity=s?0:i*170,sf.intensity=s?0:i*6,Dh.intensity=s?0:i*110,zm.opacity=s?0:i*.09;let r=i>.08;Mi.castShadow!==r&&(Mi.castShadow=r),Ue.environmentIntensity=.55*(1-t*.75),Sh.opacity=s?0:i*.9,AS.forEach((a,o)=>{a.position.set(o<2?o?.62:-.62:o===2?.75:-.75,(o<2,1.02),o<2?en.f+.08:en.r-.06),a.material=o<2?Sh:bh}),bh.opacity=s?0:i*.75,Vt.glass&&Vt.glass.emissive.set("#ffc860").multiplyScalar(i*.85),document.body.style.setProperty("--night",t.toFixed(3))}var we={cd:0,CD:15,t:-1,R:9,hit:new Set,ready:!0};function Hm(){if(we.cd>0||we.t>=0||ot.over)return!1;we.cd=we.CD,we.t=0,we.hit=new Set,we.ready=!1,we.marked=!1,R.shake=Math.max(R.shake,.6),ee.fire();for(let n=0;n<40;n++){let t=U(0,6.28);Vi(R.x+Math.cos(t)*1.4,R.y+.9,R.z+Math.sin(t)*1.4,Math.cos(t)*U(10,14),U(.5,2),Math.sin(t)*U(10,14),U(.4,.7),U(.5,.75),0)}return!0}function DS(n){if(we.cd>0&&(we.cd=Math.max(0,we.cd-n),we.cd===0&&!we.ready&&(we.ready=!0,ee.ready())),we.t<0){Do.intensity=Un(Do.intensity,0,6,n);return}let t=we.t+=n,e=Math.min(1,t/.75),i=1.6+(we.R-1.6)*(1-(1-e)**3),s=R.x,r=R.z;if(t<.75)for(let o=0;o<14;o++){let l=U(0,6.28),c=U(10,13);Vi(s+Math.cos(l)*1.5,R.y+U(.6,1.2),r+Math.sin(l)*1.5,Math.cos(l)*c,U(.3,1.8),Math.sin(l)*c,U(.35,.65),U(.45,.7),0)}if(t<2.4){let o=t<.75?24:Math.round(16*(1-(t-.75)/1.65))+4;for(let l=0;l<o;l++){let c=U(0,6.28),u=i*U(.86,1.03),d=s+Math.cos(c)*u,h=r+Math.sin(c)*u;Yo(d,jt(d,h),h,.5,1,U(.8,1.4),U(.9,1.5))}if(be()<.5){let l=U(0,6.28);Te(s+Math.cos(l)*i,jt(s+Math.cos(l)*i,r+Math.sin(l)*i)+1.5,r+Math.sin(l)*i,.6,1,1.4,"#3a3432",1.1)}for(let l=0;l<3;l++){let c=U(0,6.28);Vi(s+Math.cos(c)*i,R.y+U(.5,2),r+Math.sin(c)*i,U(-1,1),U(1,3),U(-1,1),U(.06,.1),U(1,2),2)}}if(!we.marked&&t>.7){we.marked=!0;for(let o=0;o<30;o++){let l=o/30*6.28;Dd(s+Math.cos(l)*we.R*U(.85,1),r+Math.sin(l)*we.R*U(.85,1),U(.9,1.5),"#2a2320")}}for(let o of ln){if(!o.on||o.st===2||we.hit.has(o))continue;let l=Math.hypot(o.x-s,o.z-r);l<i+.6&&t<2.2&&(we.hit.add(o),Nm(o,(o.x-s)/(l||1),(o.z-r)/(l||1)))}let a=(t<.25?t/.25:1)*(t>1.9?Math.max(0,1-(t-1.9)/.9):1);Do.position.set(s,R.y+2.6,r),Do.intensity=a*(110+50*Math.random())*(.55+qe.night*.25),t>2.9&&(we.t=-1)}var sa=document.getElementById("firebtn"),NS=document.getElementById("firecd"),US=document.getElementById("firehud"),FS=document.getElementById("firefill"),OS=document.getElementById("firetx"),Z0="";function BS(){let n=Math.ceil(we.cd),t=n+"|"+(we.t>=0);if(FS.style.width=((1-we.cd/we.CD)*100).toFixed(1)+"%",t===Z0)return;let e=sa.classList.contains("cool");Z0=t,sa.classList.toggle("cool",n>0),US.classList.toggle("cool",n>0),NS.textContent=n>0?n+"s":"Api",OS.textContent=n>0?`\u{1F525} ${n} dtk`:"\u{1F525} SIAP [H]",sa.setAttribute("aria-label",n>0?`Semburan api: siap dalam ${n} detik`:"Semburan api melingkar: siap"),e&&n===0&&(sa.classList.remove("ready"),sa.offsetWidth,sa.classList.add("ready"),Ge("\u{1F525} Semburan api siap!"))}var yd=0;function zS(n){if(yd-=n,yd>0||ot.over)return;let t=Math.hypot(R.vx,R.vz),e=Le.gas||Vo;yd=e?.05:.18;let[i,s]=ma(en.hw*.55,en.r-.1);Te(i,R.y+.55,s,.25,1,.9+(e?.5:0),e&&t<8?"#4a4644":"#8a8682",e?.55:.4)}var Gm=document.querySelectorAll("[data-time]"),Vm=()=>Gm.forEach(n=>n.setAttribute("aria-pressed",n.dataset.time===qe.mode));Gm.forEach(n=>n.onclick=()=>{qe.mode=n.dataset.time,Vm(),qe.mode==="cycle"&&(qe.t=qe.night>.5?qe.len*.6:qe.len*.1);try{localStorage.setItem("zombie-time",qe.mode)}catch{}Ge(`Waktu: ${n.textContent}`)});Vm();function kS(n){WS(n),VS(n),GS(n),LS(n),DS(n),ES(n),zS(n),BS()}window.__fire=we;window.__time=qe;window.__fireSkill=Hm;var Od=document.getElementById("sirenbtn"),vd=new Ut("#ff2a2a"),Md=new Ut("#2a6bff"),$0=new Ut("#4a3434"),J0=new Ut("#343a4a");function Wm(n){if(!en.police){Ge("\u{1F6A8} Sirene hanya ada di mobil Polisi (pilih di \u2699)");return}pn.on=n!==void 0?n:!pn.on,ee.whoop(pn.on),Ge(pn.on?"\u{1F6A8} Sirene nyala: zombie berdatangan!":"Sirene mati")}function HS(){Od.hidden=!en.police,Od.setAttribute("aria-pressed",pn.on?"true":"false")}function GS(n){if(ot.over&&(pn.on=!1),HS(),!pn.on){pn.red.color.copy(en.police?$0:vd),pn.blue.color.copy(en.police?J0:Md),Oo.intensity=0;return}pn.t+=n;let t=pn.t*2.2%1,e=t<.5&&t*8%2<1.3,i=t>=.5&&(t-.5)*8%2<1.3;if(pn.red.color.copy(e?vd:$0),pn.blue.color.copy(i?Md:J0),Oo.color.copy(e?vd:Md),Oo.intensity=(e||i?1:.15)*(14+26*qe.night),(pn.lureT=(pn.lureT||0)-n)<=0){pn.lureT=1;for(let s of ln)s.on&&s.st===0&&Math.hypot(s.x-R.x,s.z-R.z)<70&&(s.lure=3)}}Od.addEventListener("click",()=>Wm());window.__siren=pn;var Xm=new fo(.85,1,40).rotateX(-Math.PI/2),qm=new $e({color:"#ffd9a0",transparent:!0,opacity:0,blending:mi,depthWrite:!1,side:un,fog:!1}),er=new Dt(Xm,qm);er.visible=!1;er.userData.ns=1;Ue.add(er);var ei={t:-1,x:0,z:0,y:0},No=12;function Ym(n,t){let e=jt(n,t);Object.assign(ei,{t:0,x:n,z:t,y:e}),R.shake=1,ee.bomb();let i=0;for(let s of ln){if(!s.on||s.st===2)continue;let r=s.x-n,a=s.z-t,o=Math.hypot(r,a);if(o>No*1.4)continue;let l=r/(o||1),c=a/(o||1);o<No?(s.st===1&&(s.st=0),Xo(s,l,c,10*(1-o/No)+4,!0),s.vy+=6*(1-o/No),i++):Nm(s,l,c)}for(let s=0;s<90;s++){let r=U(0,6.28),a=U(-.2,1),o=U(4,13);Vi(n,e+.8,t,Math.cos(r)*o*Math.cos(a),U(2,9),Math.sin(r)*o*Math.cos(a),U(.5,1.1),U(.5,1.1),0)}Ph(n,e+1,t,50,16);for(let s=0;s<30;s++)Vi(n+U(-2,2),e+U(.5,3),t+U(-2,2),U(-3,3),U(2,6),U(-3,3),U(.07,.12),U(1.5,3),2);for(let s=0;s<6;s++)Te(n+U(-2,2),e+1.5,t+U(-2,2),3,6,2.2,s<3?"#2a2624":"#4a4642",1.6);Te(n,e+.3,t,6,16,.5,ut.dust,1.4),Dd(n,t,5,"#1e1a18");for(let s=0;s<10;s++){let r=U(0,6.28),a=U(2,6);Dd(n+Math.cos(r)*a,t+Math.sin(r)*a,U(.8,1.6),"#2a2320")}Ge(i?`\u{1F4A3} BOOM! ${i} zombie hancur`:"\u{1F4A3} BOOM!")}function VS(n){if(ei.t<0){Lo.intensity>0&&(Lo.intensity=0);return}let t=ei.t+=n;Lo.position.set(ei.x,ei.y+3,ei.z),Lo.intensity=t<.08?600:600*Math.exp(-(t-.08)*4.5)*(.85+Math.random()*.3),er.visible=t<.7;let e=1+(1-(1-Math.min(1,t/.7))**3)*No*1.3;er.position.set(ei.x,ei.y+.25,ei.z),er.scale.setScalar(e),qm.opacity=Math.max(0,.85*(1-t/.7)),t<1.2&&be()<.6&&Yo(ei.x+U(-1.5,1.5),ei.y+U(.3,2),ei.z+U(-1.5,1.5),.8,2,1.4,1.3),t>1.6&&(ei.t=-1,er.visible=!1)}window.__explode=Ym;var Zm=8,af=[];for(let n=0;n<Zm;n++){let t=new Dt(Xm,new $e({color:"#ffffff",transparent:!0,opacity:0,blending:mi,depthWrite:!1,side:un,fog:!1}));t.visible=!1,Ue.add(t),af.push({m:t,t:1,s:1})}var K0=0;function $m(n,t,e,i,s=1){let r=af[K0=(K0+1)%Zm];r.t=0,r.s=s,r.m.material.color.set(i),r.m.position.set(n,t,e),r.m.visible=!0}function WS(n){for(let t of af)if(t.m.visible){if(t.t+=n*3.2,t.t>=1){t.m.visible=!1;continue}t.m.scale.setScalar(.3+t.s*2.6*(1-(1-t.t)**2)),t.m.material.opacity=.8*(1-t.t)}}var K={x:fh.x,z:fh.z,y:0,R:8.2,gate:0,hp:100,max:100,ammo:60,ammoMax:150,shooters:[],waveT:40,alarmT:0,kills:0,wall:null,flag:null,fire:null},he={st:0,t:12,x:0,z:0,mark:null,cargo:null,n:0},Q0=["#3f5f8a","#7a3a2a","#4f6a3a","#8a7a4a","#5a4a6a"];function Bd(n,t,e,i){let s=new ie,r=Bt(vn(["#e0b48a","#c98f62","#8a5a3a","#f0c8a0"])),a=Bt(Q0[i%Q0.length]),o=Bt("#2a2c30");Nt(s,dt(.18,.7,.2,o),-.11,.35,0),Nt(s,dt(.18,.7,.2,o),.11,.35,0),Nt(s,dt(.48,.6,.3,a),0,1,0),Nt(s,dt(.3,.3,.3,r),0,1.47,0),Nt(s,dt(.34,.08,.34,Bt(vn(["#4a5a3a","#2a2a2a","#8a6a3a"]))),0,1.64,0);let l=new ie;return l.position.set(0,1.18,0),s.add(l),Nt(l,dt(.12,.12,.55,a),-.2,0,.22),Nt(l,dt(.12,.12,.55,a),.2,0,.22),Nt(l,dt(.08,.12,.85,Bt("#1e1f22")),.02,.05,.55),s.position.set(n,t,e),s.rotation.y=U(0,6.28),s.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),Be.add(s),{g:s,arms:l,cd:U(.3,1),aim:0,recoil:0,tgt:null}}function Jm(){let n=K.x,t=K.z,e=K.y=jt(n,t),i=K.R;K.gate=Math.atan2(-t,-n),Object.assign(K,{max:100,hp:100,wood:0,towers:[],wallLv:1,ammo:60,waveT:45,alarmT:0,kills:0,shooters:[]}),Object.assign(he,{st:0,t:10,n:0}),he.mark&&(Be.remove(he.mark),he.mark=null),wh(!1);let s=new ie,r=Vt.wood,a=Vt.darkWood,o=Bt("#6a7078"),l=Bt("#8a4a26"),c=Bt("#c8b890"),u=Bt("#7a8a5a"),d=Bt("#a89870"),h=new Dt(new ns(i+.6,24).rotateX(-Math.PI/2),Bt(ut.dirt||"#8a7050"));h.position.set(n,e+.04,t),h.receiveShadow=!0,Be.add(h);for(let T=0;T<8;T++){let _=K.gate+Math.PI/8+T*Math.PI/4,p=_+Math.PI/4,v=(_+p)/2,P=n+Math.cos(_)*i,A=t+Math.sin(_)*i,D=n+Math.cos(p)*i,N=t+Math.sin(p)*i,I=Math.hypot(D-P,N-A),C=(P+D)/2,B=(A+N)/2,H=jt(C,B),G=Math.atan2(D-P,N-A),$=T===7,V=new ie;if(V.position.set(C,H,B),V.rotation.y=G,s.add(V),$){Nt(V,dt(.2,2.6,I*.92,o),0,1.3,0);for(let Z of[-I*.25,I*.25])Nt(V,dt(.24,2.3,.08,l),0,1.2,Z);Nt(V,dt(.26,.14,I*.92,a),0,2,0),Nt(V,dt(.26,.14,I*.92,a),0,.6,0);for(let Z of[-1,1])Nt(V,dt(.5,3.4,.5,a),0,1.7,Z*I*.48)}else{let Z=Math.round(I/.42);for(let Y=0;Y<Z;Y++){let ft=-I/2+(Y+.5)*I/Z,Lt=2.3+(Y*7+T*3)%5*.08;Nt(V,new Dt(new yn(.2,.22,Lt,6),Y%3?r:a),0,Lt/2-.2,ft),Nt(V,new Dt(new bn(.2,.45,6),Y%3?r:a),0,Lt+.02-.2,ft)}Nt(V,dt(.5,.16,I,a),-.1,1.5,0)}}let f=[];for(let T of[-1,1]){let _=K.gate+T*.62,p=n+Math.cos(_)*(i-1.4),v=t+Math.sin(_)*(i-1.4),P=jt(p,v),A=3.2,D=new ie;D.position.set(p,P,v),s.add(D);for(let[N,I]of[[.8,.8],[.8,-.8],[-.8,.8],[-.8,-.8]])Nt(D,dt(.22,A+1.4,.22,a),N,(A+1.4)/2,I);Nt(D,dt(2,.18,2,r),0,A,0);for(let N of[0,Math.PI/2,Math.PI,-Math.PI/2]){let I=new ie;I.rotation.y=N,D.add(I),Nt(I,dt(2,.5,.08,r),0,A+.4,.98)}Nt(D,new Dt(new bn(1.7,.9,4),u),0,A+1.9,0,0,Math.PI/4),f.push([p,P+A+.09,v])}let m=(T,_,p,v)=>{let P=new Dt(new yn(.01,1.6,1.7,3,1),v);P.rotation.set(0,p,Math.PI/2),P.scale.set(1,1.5,1),P.position.set(T,jt(T,_)+.75,_),s.add(P)},S=K.gate+Math.PI;m(n+Math.cos(S+.6)*4.2,t+Math.sin(S+.6)*4.2,S,c),m(n+Math.cos(S-.7)*4.3,t+Math.sin(S-.7)*4.3,S+.5,u);for(let T=0;T<10;T++){let _=K.gate+U(-.4,.4)+(T<5?.9:-.9),p=U(5,6.4),v=n+Math.cos(_)*p,P=t+Math.sin(_)*p;Nt(s,dt(.7,.3,.4,d),v,jt(v,P)+.15+T%2*.3,P,0,_)}for(let T=0;T<5;T++){let _=S+U(-1.4,1.4),p=U(2,5.5),v=n+Math.cos(_)*p,P=t+Math.sin(_)*p;Nt(s,dt(.6,.45,.5,T%2?Bt("#4f6b3a"):l),v,jt(v,P)+.22,P,0,U(0,3))}let g=n+Math.cos(S)*1.5,x=t+Math.sin(S)*1.5,y=jt(g,x);Nt(s,dt(.1,6,.1,o),g,y+3,x);for(let T of[K.gate+2,K.gate+Math.PI,K.gate-2]){let _=n+Math.cos(T)*(i-.9),p=t+Math.sin(T)*(i-.9),v=jt(_,p);Nt(s,dt(1.1,.14,1.1,r),_,v+1.15,p,0,T);for(let[P,A]of[[.45,.45],[-.45,.45],[.45,-.45],[-.45,-.45]])Nt(s,dt(.12,1.15,.12,a),_+P,v+.57,p+A)}ur(s),K.flag=new Dt(new ri(1.4,.9,4,1),new hn({color:"#e0412f",side:un,flatShading:!0})),K.flag.position.set(g+.7,y+5.4,x),K.flag.castShadow=!0,Be.add(K.flag);let E=n,M=t;K.fire=[E,jt(E,M),M];for(let T=0;T<6;T++){let _=T/6*6.28;Nt(Be,dt(.5,.1,.1,a),E+Math.cos(_)*.2,K.fire[1]+.1,M+Math.sin(_)*.2,0,_)}hs.push({x:n,z:t,r:i+.35,h:e+3}),f.forEach(([T,_,p],v)=>K.shooters.push(Bd(T,_,p,v)));for(let T of[K.gate+2,K.gate+Math.PI,K.gate-2]){let _=n+Math.cos(T)*(i-.9),p=t+Math.sin(T)*(i-.9);K.shooters.push(Bd(_,jt(_,p)+1.2,p,K.shooters.length))}for(let T of ln)T.on&&Math.hypot(T.x-n,T.z-t)<i+3&&(T.on=!1)}var Bi=new ie;Fn.add(Bi);Bi.visible=!1;{let n=Bt("#4f6b3a"),t=Bt("#2f3a22"),e=Bt("#f2f0e6");Nt(Bi,dt(.9,.42,.6,n),-.25,0,0),Nt(Bi,dt(.9,.42,.6,n),.3,0,.1,0,.2),Nt(Bi,dt(.7,.36,.5,t),0,.4,.05),Nt(Bi,dt(.2,.04,.5,e),0,.59,.05),Bi.traverse(i=>{i.isMesh&&(i.castShadow=!0)})}var XS={jeep:[2.3,0],pickup:[2.12,-.1],truck:[2.28,-.05],police:[1.47,-1.72]};function wh(n){let[t,e]=XS[Wn]||[2.3,0];Bi.visible=n,Bi.position.set(0,t,e)}function qS(n,t){let e=new ie,i=jt(n,t),s=Bt("#4f6b3a"),r=Bt("#8a6a3a");Nt(e,dt(1.6,.16,1.3,r),0,.08,0);for(let[o,l,c]of[[-.4,-.3,.37],[.4,-.3,.37],[-.4,.3,.37],[.4,.3,.37],[0,0,.8]])Nt(e,dt(.7,.42,.5,s),o,c,l);Nt(e,dt(.5,.06,.06,Bt("#f2f0e6")),0,1.03,0);let a=new Dt(new yn(.5,.5,30,10,1,!0),new $e({color:"#ffd23a",transparent:!0,opacity:.22,blending:mi,depthWrite:!1,side:un}));return a.position.y=15,a.userData.ns=1,e.add(a),e.traverse(o=>{o.isMesh&&!o.userData.ns&&(o.castShadow=!0)}),e.position.set(n,i,t),Be.add(e),e}var Rs=new ie;Ue.add(Rs);{let n=new $e({color:"#ffd23a",fog:!1}),t=new Dt(new bn(.42,.8,4).rotateX(Math.PI/2),n);t.position.z=.9,Rs.add(t);let e=new Dt(new Pe(.22,.12,.9),n);e.position.z=.15,Rs.add(e)}var Km=10,of=[],YS=new $e({color:"#ffe48a",transparent:!0,blending:mi,depthWrite:!1,fog:!1});for(let n=0;n<Km;n++){let t=new Dt(new Pe(.06,.06,1),YS);t.visible=!1,Ue.add(t),of.push({m:t,t:0})}var j0=0,tm=new se,ra=new se;function ZS(n,t){let e=of[j0=(j0+1)%Km];e.t=.06,e.m.visible=!0,e.m.position.copy(n).lerp(t,.5),e.m.scale.z=n.distanceTo(t),e.m.lookAt(t)}var $S=document.getElementById("shwood"),JS=document.getElementById("shstock"),em=document.getElementById("shhp"),KS=document.getElementById("shhptx"),QS=document.getElementById("shammo"),jS=document.getElementById("shmis"),tb=document.getElementById("shpanel"),nm="";function eb(){let n=Math.ceil(K.hp),t=he.st===1?Math.hypot(he.x-R.x,he.z-R.z):he.st===2?Math.max(0,Math.hypot(K.x-R.x,K.z-R.z)-K.R):0,e=he.st===1?`\u{1F4E6} Ambil supply \xB7 ${Math.round(t)} m`:he.st===2?`\u{1F3E0} Antar ke shelter \xB7 ${Math.round(t)} m`:K.ammo<40?"\u{1F4E6} Misi supply segera\u2026":"\u2714 Shelter aman",i=`${n}|${K.max}|${K.ammo}|${e}|${K.alarmT>0}|${Ke.car}|${K.wood}`;i!==nm&&(nm=i,em.style.width=n/K.max*100+"%",$S.textContent=`${Ke.car}/${Ke.cap}`,JS.textContent=K.wood,em.style.background=n/K.max>.5?"#7bc043":n/K.max>.25?"#f3c13a":"#e0412f",KS.textContent=n,QS.textContent=K.ammo,jS.textContent=e,tb.classList.toggle("alarm",K.alarmT>0))}function nb(n,t){let e=K.x,i=K.z;if(K.flag){let o=K.flag.geometry.attributes.position;for(let l=0;l<o.count;l++){let c=o.getX(l)+.7;o.setZ(l,Math.sin(t*6-c*3)*.12*c)}o.needsUpdate=!0,K.flag.geometry.computeVertexNormals()}K.fire&&be()<n*14&&Yo(K.fire[0],K.fire[1]+.1,K.fire[2],.25,1,.7,.7);for(let o of of)o.t>0&&(o.t-=n)<=0&&(o.m.visible=!1);if(ot.over){Rs.visible=!1;return}K.alarmT-=n;let s=0;for(let o of ln)o.on&&o.atk&&s++;for(let o of K.shooters){o.recoil=Math.max(0,o.recoil-n*6),o.arms.position.z=-o.recoil*.15,o.cd-=n;let l=o.g.position;if(!o.tgt||!o.tgt.on||o.tgt.st===2||Math.hypot(o.tgt.x-l.x,o.tgt.z-l.z)>28){o.tgt=null;let c=784;for(let u of ln){if(!u.on||u.st===2)continue;let d=(u.x-l.x)**2+(u.z-l.z)**2-(u.atk?60:0);d<c&&(c=d,o.tgt=u)}}if(o.tgt){let c=Math.atan2(o.tgt.x-l.x,o.tgt.z-l.z);if(o.g.rotation.y+=rr(c,o.g.rotation.y)*Math.min(1,n*8),o.cd<=0&&K.ammo>0&&Math.abs(rr(c,o.g.rotation.y))<.3){o.cd=U(.45,.8),K.ammo--,o.recoil=1;let u=o.tgt,d=be()<.78,h=l.x+Math.sin(o.g.rotation.y)*1,f=l.z+Math.cos(o.g.rotation.y)*1,m=l.y+1.25;if(tm.set(h,m,f),ra.set(u.x+(d?0:U(-1.5,1.5)),u.y+(d?1*u.s:U(.2,2)),u.z+(d?0:U(-1.5,1.5))),ZS(tm,ra),Vi(h,m,f,0,.5,0,.35,.06,1),Ph(h,m,f,2,2),ee.shot(Math.hypot(h-R.x,f-R.z)),d){let S=Math.hypot(u.x-l.x,u.z-l.z)||1,g=(u.x-l.x)/S,x=(u.z-l.z)/S;Te(u.x,u.y+1.1*u.s,u.z,.8,3,1.2,Im,.4),u.hp-=.75,u.hp<=.01?(u.st===1&&(u.st=0),Xo(u,g,x,1,!1,!0),K.kills++):u.st===0&&(u.cd=.25,u.x+=g*.25,u.z+=x*.25)}else Te(ra.x,jt(ra.x,ra.z)+.1,ra.z,.6,2,.8,ut.dust,.5)}}}if(s&&(K.hp-=n*s*.45*(1.2-.2*K.wallLv),K.alarmT<-6&&(K.alarmT=3,ee.alarm(),Ge("\u26A0 Shelter diserang! Bantu tabrak zombie di tembok"))),K.waveT-=n,K.waveT<=0){K.waveT=U(45,70);let o=Math.round(U(6,10)+Math.min(10,ot.time/60));for(let l=0;l<8;l++){let c=U(-3.14,3.14),u=U(28,38),d=e+Math.cos(c)*u,h=i+Math.sin(c)*u;if(Math.max(Math.abs(d),Math.abs(h))>ae-4)continue;let f=new Set(ln.filter(m=>m.on));vh(d,h,o);for(let m of ln)m.on&&!f.has(m)&&(m.sh=1);K.alarmT=3,ee.alarm(),Ge("\u26A0 Gerombolan zombie menuju shelter!");break}}if(he.st===0){if(he.t-=n,he.t<=0&&(K.ammo<90||he.n===0))for(let o=0;o<60;o++){let l=U(-3.14,3.14),c=U(55,100),u=e+Math.cos(l)*c,d=i+Math.sin(l)*c;if(!(!pa(u,d)||Math.max(Math.abs(u),Math.abs(d))>ae-10)){Object.assign(he,{st:1,x:u,z:d}),he.mark=qS(u,d),he.n++,Ge("\u{1F4E6} Misi: ambil supply amunisi (ikuti panah kuning)"),ee.ready(),vh(u+U(-6,6),d+U(-6,6),Math.round(U(4,8)));break}}}else if(he.st===1)Math.hypot(he.x-R.x,he.z-R.z)<3&&R.y-jt(he.x,he.z)<2.5&&(he.st=2,Be.remove(he.mark),he.mark=null,wh(!0),ee.pick("saw"),Te(he.x,jt(he.x,he.z)+.5,he.z,2,10,1.5,"#f3d36b",.7),Ge("\u{1F4E6} Supply diangkut! Bawa ke shelter"));else if(he.st===2&&Math.hypot(K.x-R.x,K.z-R.z)<K.R+4){he.st=0,he.t=U(20,35),wh(!1),K.ammo=Math.min(K.ammoMax,K.ammo+70),K.hp=Math.min(K.max,K.hp+20),ee.deliver();for(let o of K.shooters)Vi(o.g.position.x,o.g.position.y+2,o.g.position.z,0,2,0,.3,.8,2);Ge("\u2714 Supply terkirim! +70 amunisi, tembok diperbaiki")}let r=he.st===1?he.x:he.st===2?K.x:null,a=he.st===1?he.z:K.z;Rs.visible=r!==null&&Math.hypot(r-R.x,a-R.z)>9,Rs.visible&&(Rs.position.set(R.x,R.y+3.6+Math.sin(t*4)*.15,R.z),Rs.rotation.y=Math.atan2(r-R.x,a-R.z)),K.hp<=0&&(K.hp=0,ot.hp=0,ot.lost="shelter"),eb()}function ib(n){let[t,e]=zi(K.x,K.z);if(n.fillStyle="#1a1a1a",n.fillRect(t-7,e-7,14,14),n.fillStyle=K.alarmT>0?"#e0412f":"#7bc043",n.fillRect(t-5,e-5,10,10),he.st===1){let[i,s]=zi(he.x,he.z);n.fillStyle="#1a1a1a",n.beginPath(),n.arc(i,s,7,0,7),n.fill(),n.fillStyle="#ffd23a",n.beginPath(),n.arc(i,s,5,0,7),n.fill()}}tf.push(Jm);Jm();window.__SH=K;window.__MIS=he;var Ke={car:0,cap:60,dep:0},Hi={tower:100,wall:100},lf=[1.55,-1.55,Math.PI-.75,Math.PI+.75],Qm={jeep:[2.18,-.95],pickup:[1.02,-1.65],truck:[1.66,-1.45],police:[2.06,-.62]},sb=Bt("#6b4429"),im=Bt("#d8b07a"),rb=Bt("#553420"),Nh=new ie;Fn.add(Nh);var ab=[[-.3,0],[0,0],[.3,0],[-.15,.27],[.15,.27],[0,.54]].map(([n,t],e)=>{let i=new Dt(new yn(.15,.15,1.55+e%2*.12,7),[e%2?rb:sb,im,im]);return i.rotation.z=Math.PI/2,i.position.set((e%3-1)*.05,t,n),i.castShadow=!0,i.visible=!1,Nh.add(i),i}),cf=new Dt(new Pe(.06,.04,.9),Bt("#2a2c30"));cf.position.y=.17;Nh.add(cf);function Zo(){let[n,t]=Qm[Wn]||[2.1,-.8],e=Ke.car>0?Math.min(6,Math.ceil(Ke.car/10)):0;Nh.position.set(0,n+.15,t),ab.forEach((i,s)=>i.visible=s<e),cf.visible=e>0}Zo();function ob(n){if(ot.over)return;let t=n.type==="cactus"||n.s<1?5:n.s<1.25?10:15;if(Ke.car>=Ke.cap){lb("full",3)&&Ge(`\u{1FAB5} Bak kayu penuh (${Ke.cap}) \u2014 bawa ke shelter`);return}let e=Math.min(t,Ke.cap-Ke.car);Ke.car+=e,ee.wood(),Zo();for(let i=0;i<8;i++)Te(n.x,n.y+U(.3,1.4),n.z,1.8,1,1.2,i%2?"#8a5a32":"#d8b07a",.35);cb(`+${e} \u{1FAB5}`)}var sm={},lb=(n,t)=>{let e=performance.now();return e-(sm[n]||0)<t*1e3?!1:(sm[n]=e,!0)},Sd=document.getElementById("woodpop"),rm=0;function cb(n){Sd.textContent=`${n}  (${Ke.car}/${Ke.cap})`,Sd.hidden=!1,clearTimeout(rm),rm=setTimeout(()=>Sd.hidden=!0,1300)}function hb(n){let t=K.gate+lf[n],e=K.R+2.2,i=K.x+Math.cos(t)*e,s=K.z+Math.sin(t)*e,r=jt(i,s),a=4.2,o=new ie,l=Vt.wood,c=Vt.darkWood,u=Bt("#7a8a5a"),d=Bt("#6a7078");for(let[h,f]of[[.85,.85],[.85,-.85],[-.85,.85],[-.85,-.85]])Nt(o,dt(.26,a+1.6,.26,c),h,(a+1.6)/2-.3,f);for(let h of[1.2,2.6])for(let f of[0,Math.PI/2]){let m=new ie;m.rotation.y=f,m.position.y=h,o.add(m),Nt(m,dt(1.9,.12,.12,l),0,0,.86),Nt(m,dt(1.9,.12,.12,l),0,0,-.86)}Nt(o,dt(2.3,.2,2.3,l),0,a,0);for(let h of[0,Math.PI/2,Math.PI,-Math.PI/2]){let f=new ie;f.rotation.y=h,o.add(f),Nt(f,dt(2.3,.6,.1,d),0,a+.4,1.12)}return Nt(o,new Dt(new bn(1.9,1,4),u),0,a+2.3,0,0,Math.PI/4),o.position.set(i,r,s),o.traverse(h=>{h.isMesh&&(h.castShadow=h.receiveShadow=!0)}),Be.add(o),hs.push({x:i,z:s,r:1.4,h:r+a}),{g:o,x:i,y:r,z:s,H:a,t:0,done:!1}}function ub(n){let t=new ie,e=K.x,i=K.z,s=K.R,r=Bt("#7a8088"),a=Bt("#8a4a26"),o=Bt("#c9ccd1");for(let l=0;l<8;l++){if(l===7)continue;let c=K.gate+Math.PI/8+l*Math.PI/4,u=c+Math.PI/4,d=(c+u)/2,h=2*s*Math.sin(Math.PI/8),f=s*Math.cos(Math.PI/8)+.3,m=e+Math.cos(d)*f,S=i+Math.sin(d)*f,g=jt(m,S),x=new ie;if(x.position.set(m,g,S),x.rotation.y=-d+Math.PI/2,t.add(x),n===2){for(let y=0;y<3;y++)Nt(x,dt(h/3-.06,1.3,.08,y===1?a:r),-h/3+y*h/3,.85,0);for(let y=0;y<6;y++)Nt(x,dt(.06,.06,.06,Bt("#2f3235")),-h/2+.3+y*(h-.6)/5,1.4,.06)}else{for(let y=0;y<6;y++){let E=-h/2+.35+y*(h-.7)/5;Nt(x,new Dt(new bn(.1,1.3,4),o),E,.6,.55,Math.PI/2-.5),Nt(x,dt(.1,.5,.1,Vt.darkWood),E,.25,.2)}Nt(x,dt(h,.05,.05,Bt("#3a3c40")),0,.75,.5)}}ur(t);for(let l=0;l<16;l++){let c=l/16*6.28;Te(e+Math.cos(c)*s,K.y+1,i+Math.sin(c)*s,1.5,2,1,"#8a8682",.8)}}var jm=document.getElementById("buildpanel"),zd=document.getElementById("btower"),kd=document.getElementById("bwall"),db=document.getElementById("stock");function hf(){if(K.wood<Hi.tower){Ge(`\u{1FAB5} Kurang kayu: butuh ${Hi.tower}, gudang ${K.wood}`);return}let n=K.towers.length;if(n>=lf.length){Ge("\u{1F5FC} Semua slot menara sudah terbangun");return}K.wood-=Hi.tower,K.towers.push(hb(n)),ee.build(),Ge("\u{1F5FC} Membangun menara penembak\u2026"),df(!0)}function uf(){if(K.wallLv>=3){Ge("\u{1F9F1} Tembok sudah level maksimal");return}if(K.wood<Hi.wall){Ge(`\u{1FAB5} Kurang kayu: butuh ${Hi.wall}, gudang ${K.wood}`);return}K.wood-=Hi.wall,K.wallLv++,K.max+=50,K.hp=Math.min(K.max,K.hp+75),ub(K.wallLv),ee.build(),R.shake=Math.max(R.shake,.3),Ge(K.wallLv===2?"\u{1F9F1} Tembok dilapisi pelat baja! Nyawa maks 150":"\u{1F9F1} Duri pertahanan terpasang! Nyawa maks 200"),df(!0)}zd.onclick=hf;kd.onclick=uf;addEventListener("keydown",n=>{if(n.target.closest&&n.target.closest("input")||jm.hidden)return;let t=n.key.toLowerCase();t==="b"&&hf(),t==="u"&&uf()});var am="";function df(n){let t=!ot.over&&Math.hypot(K.x-R.x,K.z-R.z)<K.R+12,e=`${t}|${K.wood}|${K.towers.length}|${K.wallLv}`;if(e===am&&!n)return;am=e,jm.hidden=!t,db.textContent=K.wood;let i=K.towers.length>=lf.length,s=K.wallLv>=3;zd.textContent=i?"\u{1F5FC} Menara penuh":`\u{1F5FC} Menara ${K.towers.length+1}/4 \xB7 ${Hi.tower}\u{1FAB5} [B]`,kd.textContent=s?"\u{1F9F1} Tembok maks":`\u{1F9F1} Tembok Lv${K.wallLv+1} \xB7 ${Hi.wall}\u{1FAB5} [U]`,zd.disabled=i||K.wood<Hi.tower,kd.disabled=s||K.wood<Hi.wall}function fb(n){if(!ot.over&&Ke.car>0&&Math.hypot(K.x-R.x,K.z-R.z)<K.R+4.5&&(Ke.dep+=n,Ke.dep>.12)){Ke.dep=0;let t=Math.min(5,Ke.car);Ke.car-=t,K.wood+=t,Zo(),ee.knock(1.5);let[e,i]=ma(0,(Qm[Wn]||[0,-1])[1]);Vi(e,R.y+2.2,i,(K.x-e)*.6,3,(K.z-i)*.6,.12,.6,2),Ke.car===0&&Ge(`\u{1FAB5} Kayu disimpan \xB7 gudang ${K.wood}`)}for(let t of K.towers){if(t.done)continue;t.t+=n;let e=Math.min(1,t.t/1.4);t.g.scale.set(1,.05+.95*(1-(1-e)**3),1),be()<.5&&Te(t.x+U(-1.3,1.3),t.y+.3,t.z+U(-1.3,1.3),1.2,1,1,ut.dust,.8),e>=1&&(t.done=!0,K.shooters.push(Bd(t.x,t.y+t.H+.1,t.z,K.shooters.length)),Ge("\u{1F5FC} Menara selesai! Penembak baru siap"),ee.deliver())}df()}tf.push(()=>{Ke.car=0,Ke.dep=0,Zo()});window.__WOOD=Ke;window.__build={buildTower:hf,upgradeWall:uf};var tg=document.querySelectorAll("[data-theme]"),eg=()=>tg.forEach(n=>n.setAttribute("aria-pressed",n.dataset.theme===Cs));tg.forEach(n=>n.onclick=()=>{if(n.dataset.theme!==Cs){Gd(n.dataset.theme),qd();try{localStorage.setItem("zombie-theme",Cs)}catch{}Go(),ef(),eg()}});eg();var pb=15,ma=(n,t)=>{let e=Math.cos(R.hd),i=Math.sin(R.hd);return[R.x+n*e+t*i,R.z-n*i+t*e]};function mb(){let t=Math.hypot(R.vx,R.vz),e=(i,s,r)=>{R.x+=i*r,R.z+=s*r;let a=R.vx*i+R.vz*s;a<0&&(R.vx-=1.25*a*i,R.vz-=1.25*a*s,a<-5&&(ee.crash(-a),R.shake=Math.min(1,-a/14),R.suspV-=1.2))};for(let i of lr){if(i.st)continue;let s=R.x-i.x,r=R.z-i.z;if(Math.abs(s)>4||Math.abs(r)>4)continue;let a=Math.hypot(s,r),o=i.r+1.3;if(!(a>=o||a<1e-4||R.y-i.y>2.5))if(t>4.5){i.st=1,i.av=.5+t*.07,ee.tree(),ob(i),i.axis.set(R.vz,0,-R.vx).normalize(),L1(i),i.g=P1(i),i.q0=i.g.quaternion.clone(),R.vx*=.82,R.vz*=.82,R.shake=Math.max(R.shake,.45),R.suspV-=1;let l=i.cols[1]||"#3f8a3c";Te(i.x,i.y+2.2*i.s,i.z,2.5,16,.6,l),Te(i.x,i.y+2.8*i.s,i.z,2.5,8,.6,ut.snowCap?"#ffffff":l),Te(i.x,i.y,i.z,1.2,5,1,ut.dust)}else e(s/a,r/a,o-a)}for(let i of li){if(i.cd>0)continue;let s=i.o.position,r=s.x-R.x,a=s.z-R.z;if(Math.abs(r)>4||Math.abs(a)>4)continue;let o=Math.hypot(r,a);if(o>i.r+1.3||s.y-R.y>1.6)continue;let l=o>1e-4?r/o:Math.sin(R.hd),c=o>1e-4?a/o:Math.cos(R.hd),u=1/(.6+i.m);i.vx=R.vx*U(.8,1.25)*u+l*U(2,4),i.vz=R.vz*U(.8,1.25)*u+c*U(2,4),i.vy=(i.m>2?U(.3,.9):U(2,3.5))+t*U(.12,.3)*u,i.loot&&t>2&&(i.loot=0,eS(s.x,s.z)),i.w.set(U(-1,1),U(-1,1),U(-1,1)).multiplyScalar((4+t*.6)*u),i.fly=!0,i.cd=.35,ee.knock(i.m);let d=1-Math.min(.12,.05*i.m);R.vx*=d,R.vz*=d,R.suspV-=.4*i.m,i.m>.6&&(R.shake=Math.max(R.shake,.15)),Te(s.x,s.y,s.z,1.5,4,1,i.c)}for(let i of hs){let s=R.x-i.x,r=R.z-i.z,a=Math.hypot(s,r),o=i.r+1.3;a<o&&a>1e-4&&R.y<i.h&&e(s/a,r/a,o-a)}for(let i of ya){let s=Je(R.x,i.x0,i.x1),r=Je(R.z,i.z0,i.z1),a=R.x-s,o=R.z-r,l=Math.hypot(a,o);l<1.3&&R.y<i.h&&(l>1e-4?e(a/l,o/l,1.3-l):e(0,1,1.3))}Math.abs(R.x)>ae&&(R.x=Math.sign(R.x)*ae,R.vx*=-.4),Math.abs(R.z)>ae&&(R.z=Math.sign(R.z)*ae,R.vz*=-.4)}function gb(n,t){for(let e of li){if(e.cd>0&&(e.cd-=n),!e.fly)continue;let i=e.o.position;e.vy-=22*n,i.x+=e.vx*n,i.y+=e.vy*n,i.z+=e.vz*n;let s=e.w.length();s>.001&&(Ts.setFromAxisAngle(e.w.clone().divideScalar(s),s*n),e.o.quaternion.premultiply(Ts));let r=jt(i.x,i.z)+e.r*.6;i.y<r&&(i.y=r,e.vy<-2.5?(e.vy*=-.35,Te(i.x,r-e.r*.6,i.z,.8,3)):e.vy=0,e.vx*=.62,e.vz*=.62,e.w.multiplyScalar(.6),Math.hypot(e.vx,e.vz)<.4&&Math.abs(e.vy)<.5&&(e.fly=!1,e.w.set(0,0,0))),!ut.ice&&Math.hypot(i.x-Xe.x,i.z-Xe.z)<Xe.r&&i.y<.4&&e.vy<-1&&Te(i.x,.05,i.z,1.4,6,1.3,"#d3ecf6")}for(let e of lr)if(e.st===1){if(e.av+=3.2/e.s*Math.sin(e.ang+.08)*n,e.ang+=e.av*n,e.ang>=1.5)if(e.ang=1.5,e.av>.8){ee.thud(),e.av*=-.22;let i=-e.axis.z,s=e.axis.x;for(let r of[1.5,2.5,3.5])Te(e.x+i*r*e.s,e.y,e.z+s*r*e.s,1.8,5,.8);Te(e.x+i*3*e.s,e.y+.5,e.z+s*3*e.s,2,8,.6,e.cols[1]||ut.dust),R.shake=Math.max(R.shake,.12)}else e.av=0,e.st=2;e.g.quaternion.copy(e.q0).premultiply(Ts.setFromAxisAngle(e.axis,e.ang))}if(mh){let{mesh:e,d:i,rain:s}=mh,r=Ni.x,a=Ni.y,o=Ni.z;s?Qt.rotation.set(.06,0,-.1):Qt.rotation.set(0,0,0),Qt.scale.set(1,1,1),i.forEach((l,c)=>{s?(l.x+=2.5*n,l.y-=26*n,l.z+=1.2*n):(l.x+=(Math.sin(t*.9+l.ph)*.7-.4)*n,l.y-=2.3*n,l.z+=Math.cos(t*.7+l.ph)*.5*n),l.y<-2&&(l.y=U(18,26),l.x=U(-36,36),l.z=U(-36,36)),l.x>36&&(l.x-=72),l.x<-36&&(l.x+=72),l.z>36&&(l.z-=72),l.z<-36&&(l.z+=72),Qt.position.set(r+l.x,a+l.y,o+l.z),Qt.updateMatrix(),e.setMatrixAt(c,Qt.matrix)}),e.instanceMatrix.needsUpdate=!0}}function xb(n){let t=Math.sin(R.hd),e=Math.cos(R.hd),i=R.vx*t+R.vz*e,s=R.vx*e-R.vz*t,r=la(R.x,R.z).w>.5,a=Math.hypot(R.x-Xe.x,R.z-Xe.z)<Xe.r,o=oh.some(M=>Math.hypot(R.x-M.x,R.z-M.z)<M.r+.6);R.steer=Un(R.steer,ot.over?0:Je(Le.left-Le.right-Le.joy,-1,1),10,n);let l=!ot.over&&(Le.gas||Vo&&!Le.brake);if(R.grounded){l&&(i+=(i<-.5?26:14*(1-Je(i/26,0,1)*.6))*n),Le.brake&&!ot.over&&(i-=(i>.5?26:9)*n),!l&&!Le.brake&&(i-=Math.sign(i)*Math.min(Math.abs(i),2.5*n)),i-=i*(a&&!ut.ice?1.6:o?.8:r?.32:.45)*n,Le.hb&&(i-=i*.9*n),i=Je(i,-9,26);let M=(Le.hb?.9:r?4.2:5.8)*ut.grip;a&&(M=ut.ice?.5:2.5),s*=Math.exp(-M*n);let T=R.steer*2.3*Je(i/5,-1,1)*(1-.4*Je(Math.abs(i)/26,0,1))*(Le.hb?1.55:1);R.yawRate=Un(R.yawRate,T,(Le.hb?6:10)*(.6+.4*ut.grip),n)}else R.yawRate=Un(R.yawRate,R.yawRate*.6+R.steer*.5,1.2,n);R.vx=i*t+s*e,R.vz=i*e-s*t,R.hd+=R.yawRate*n,R.x+=R.vx*n,R.z+=R.vz*n,mb(),dS();let c=ha.map(([M,T])=>{let[_,p]=ma(M,T);return jt(_,p)}),u=(c[0]+c[1]+c[2]+c[3])/4;if(R.vy-=pb*n,R.y+=R.vy*n,R.y<=u){if(!R.grounded){let M=-R.vy;if(M>2.5){ee.land(M),R.suspV-=M*.13,R.shake=Math.min(.7,M/20);for(let[T,_]of ha){let[p,v]=ma(T,_);Te(p,u,v,2.6,Math.round(4+M),1.1,ut.dust,1.2)}}}R.y=u,R.vy=Je((u-R.prevG)/n,-16,16),R.grounded=!0,R.air=0}else R.grounded=R.y-u<.03,R.grounded||(R.air+=n);R.prevG=u;let d=(c[0]+c[1])/2,h=(c[2]+c[3])/2,f=(c[0]+c[2])/2,m=(c[1]+c[3])/2;if(R.grounded)R.pitch=Un(R.pitch,Math.atan2(h-d,2.6),12,n),R.roll=Un(R.roll,Math.atan2(f-m,2),12,n);else{let M=Math.atan2(-R.vy,Math.max(5,Math.abs(i)))*.75;R.pitch=Un(R.pitch,Je(M,-.45,.5),1.6,n),R.roll=Un(R.roll,0,1.5,n)}R.suspV+=(-55*R.susp-7.5*R.suspV)*n,R.susp+=R.suspV*n,R.susp=Je(R.susp,-.3,.2);let S=(i-R.lastVf)/n;R.lastVf=i,R.bodyP=Un(R.bodyP,Je(S*.006,-.08,.08),6,n),R.bodyR=Un(R.bodyR,Je(-R.yawRate*i*.012,-.12,.12),6,n),R.wheelRot+=i*n/As;let g=(d-h)/2.6,x=(f-m)/2;ua.forEach((M,T)=>{let _=R.grounded?Je(c[T]-(u+M.z*g+M.x*x),-.2,.2):-.16;M.off=Un(M.off,_,R.grounded?18:5,n),M.piv.position.y=As+M.off,M.piv.rotation.y=M.front?R.steer*.45:0,M.spin.rotation.x=R.wheelRot});let y=Math.hypot(R.vx,R.vz),E=ut.powder||r;if(R.grounded)for(let M of[2,3]){let[T,_]=ma(ha[M][0],ha[M][1]-.25);Math.abs(s)>2.2||Le.hb&&y>4?(Te(T,c[M],_,1.4,be()<.6?2:1,1,ut.dust,1.1),Math.hypot(T-R.skidX[M-2],_-R.skidZ[M-2])>.32&&(G1(T,_,R.hd),R.skidX[M-2]=T,R.skidZ[M-2]=_)):E&&y>5&&be()<y/22&&Te(T,c[M],_,.8,1,.8,ut.dust,.9),(a&&!ut.ice||o)&&y>2&&be()<.6&&Te(T,c[M],_,1.2+y*.08,2,1.7,"#d3ecf6")}if(R.x>ce.x0-2&&R.x<ce.x1+2&&R.z>ce.z0-2&&R.z<ce.z1+2&&y>1){let M=R.vx/y,T=R.vz/y;for(let _ of ca.base){if(_.f>.95)continue;let p=_.x-R.x,v=_.z-R.z;p*p+v*v<2.4&&(be()<.03&&Te(_.x,.4,_.z,1,1,1,ut.wheat[0],.6),_.f=1,_.dx=M,_.dz=T)}}return R.shake=Math.max(0,R.shake-n*2.5),{vf:i,vl:s,sp:y}}var _b=document.getElementById("spd"),bd=document.getElementById("air"),yb=document.getElementById("drift"),om=0,lm=performance.now(),aa=0,vb=matchMedia("(prefers-reduced-motion: reduce)").matches;function ng(n){let t=Math.min((n-lm)/1e3,.05);lm=n,aa+=t,or=Un(or,cm,8,t);let e;for(let i=0;i<2;i++)e=xb(t/2);gb(t,aa),mS(t,aa),kS(t),nb(t,aa),fb(t),ee.update(t,e.sp,e.vl,!ot.over&&(Le.gas||Vo&&!Le.brake),R.air,ot.over),Fn.position.set(R.x,R.y,R.z),Fn.rotation.set(R.pitch,R.hd,R.roll),xa.position.y=R.susp,xa.rotation.set(R.bodyP,0,R.bodyR),xm.forEach((i,s)=>{i.life<i.max&&(i.life+=t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.vx*=.95,i.vz*=.95,i.vy*=.96);let r=i.life/i.max,a=i.life<i.max?i.s*(.55+1.1*Math.min(1,r*3))*(1-r*r):0;Qt.position.set(i.x,i.y,i.z),Qt.rotation.set(r,r*.7,0),Qt.scale.setScalar(a+1e-4),Qt.updateMatrix(),Is.setMatrixAt(s,Qt.matrix)}),Is.instanceMatrix.needsUpdate=!0;for(let i=0;i<ca.base.length;i++){let s=ca.base[i],r=vb?0:1-s.f,a=s.f*1.35;Qt.position.set(s.x,0,s.z),Qt.rotation.set(Math.sin(aa*1.6+s.x*.5)*.12*r+s.dz*a,0,Math.cos(aa*1.3+s.z*.6)*.1*r-s.dx*a),Qt.scale.set(1,s.s,1),Qt.updateMatrix(),ca.mesh.setMatrixAt(i,Qt.matrix)}Qt.scale.set(1,1,1),ca.mesh.instanceMatrix.needsUpdate=!0,_b.textContent=Math.round(e.sp*3.6),R.air>.3?(om=Math.max(om,R.air),bd.textContent=`Melayang ${R.air.toFixed(1)} dtk`,bd.hidden=!1):bd.hidden=!0,yb.hidden=!(R.grounded&&Math.abs(e.vl)>3&&e.sp>6),Z1(t),J1(),U1(),requestAnimationFrame(ng)}Wo();requestAnimationFrame(ng);document.getElementById("loading")?.remove();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
