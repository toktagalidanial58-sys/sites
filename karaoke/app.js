var Qu=0,nh=1,ju=2;var wa=1,ed=2,wr=3,ms=0,_n=1,kn=2,Zi=0,Er=1,Ci=2,ih=3,sh=4,td=5;var Bs=100,nd=101,id=102,sd=103,rd=104,ad=200,od=201,ld=202,cd=203,rh=204,ah=205,hd=206,ud=207,dd=208,fd=209,pd=210,md=211,gd=212,xd=213,_d=214,Lo=0,Do=1,No=2,hr=3,Uo=4,Fo=5,Oo=6,Bo=7,oh=0,vd=1,yd=2,ai=0,lh=1,ch=2,hh=3,uh=4,dh=5,fh=6,ph=7;var mh=300,Ji=301,gs=302,Ea=303,Ta=304,ur=1e3,wi=1001,zo=1002,nn=1003,fl=1004;var gh=1005;var In=1006,Md=1007;var zs=1008;var Kn=1009,xh=1010,_h=1011,Tr=1012,pl=1013,xi=1014,Nn=1015,cn=1016,ml=1017,gl=1018,Hs=1020,vh=35902,yh=35899,Mh=1021,Sh=1022,_i=1023,Ei=1026,Pi=1027,xl=1028,_l=1029,xs=1030,vl=1031;var yl=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,Ml=35840,Sl=35841,bl=35842,wl=35843,El=36196,Tl=37492,Al=37496,Rl=37488,Cl=37489,Ia=37490,Pl=37491,Il=37808,Ll=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,Bl=37815,zl=37816,Hl=37817,kl=37818,Gl=37819,Vl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,$l=36283,Zl=36284,La=36285,Jl=36286;var Kr=2300,Ho=2301,Po=2302,qc=2303,Yc=2400,$c=2401,Zc=2402;var Sd=3200;var Kl=0,bd=1,Ki="",mn="srgb",Ds="srgb-linear",Qr="linear",Ot="srgb";var Io=7680;var wd=519,Ed=512,Td=513,Ad=514,bh=515,Rd=516,Cd=517,wh=518,Eh=519,Pd=35044;var Th="300 es",ti=2e3,jr=2001;function Jf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Kf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kf.Float16Array=Float16Array);function Qf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=ea("canvas");return i.style.display="block",i}var _u={},dr=null;function Ah(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function Ld(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=Ld(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=Ld(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){let e=i.join(" ");e in _u||(_u[e]=!0,at(...i))}function Dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nd={[Lo]:Lo,[No]:Oo,[Uo]:Uo,[hr]:Fo,[Do]:Do,[Oo]:No,[Bo]:Bo,[Fo]:hr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,ko=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function jf(i,e){return(i%e+e)%e}function Mc(i,e,t){return(1-t)*i+t*e}function Ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ep(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Nh=class Nh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nh.prototype.isVector2=!0;var ce=Nh,Ai=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*v;g<0&&(d=-d,f=-f,m=-m,v=-v,g=-g);let x=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);x=Math.sin(x*_)/b,o=Math.sin(o*_)/b,l=l*x+d*o,c=c*x+f*o,h=h*x+m*o,u=u*x+v*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+m*o,u=u*x+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class Uh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var N=Uh,Sc=new N,vu=new Ai,Fh=class Fh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],g=s[3],x=s[6],_=s[1],b=s[4],S=s[7],A=s[2],w=s[5],p=s[8];return r[0]=a*v+o*_+l*A,r[3]=a*g+o*b+l*w,r[6]=a*x+o*S+l*p,r[1]=c*v+h*_+u*A,r[4]=c*g+h*b+u*w,r[7]=c*x+h*S+u*p,r[2]=d*v+f*_+m*A,r[5]=d*g+f*b+m*w,r[8]=d*x+f*S+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var ht=Fh,bc=new ht,yu=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ot&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var At=np();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=ea("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ip=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wc(s[a].image)):r.push(wc(s[a]))}else r=wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var sp=0,Ec=new N,Ln=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=In,a=zs,o=_i,l=Kn,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ar(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=mh;Ln.DEFAULT_ANISOTROPY=1;var Oh=class Oh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(f+1)/2,A=(x+1)/2,w=(h+d)/4,p=(u+v)/4,E=(m+g)/4;return b>S&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=p/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=E/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oh.prototype.isVector4=!0;var kt=Oh,Vo=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dl=class dl{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,v,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,v,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),a=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rp,e,ap)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ls.crossVectors(n,Wn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ls.crossVectors(n,Wn)),ls.normalize(),ja.crossVectors(Wn,ls),s[0]=ls.x,s[4]=ja.x,s[8]=Wn.x,s[1]=ls.y,s[5]=ja.y,s[9]=Wn.y,s[2]=ls.z,s[6]=ja.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],x=n[14],_=n[3],b=n[7],S=n[11],A=n[15],w=s[0],p=s[4],E=s[8],L=s[12],R=s[1],D=s[5],O=s[9],B=s[13],z=s[2],k=s[6],J=s[10],q=s[14],ie=s[3],Z=s[7],ae=s[11],Ae=s[15];return r[0]=a*w+o*R+l*z+c*ie,r[4]=a*p+o*D+l*k+c*Z,r[8]=a*E+o*O+l*J+c*ae,r[12]=a*L+o*B+l*q+c*Ae,r[1]=h*w+u*R+d*z+f*ie,r[5]=h*p+u*D+d*k+f*Z,r[9]=h*E+u*O+d*J+f*ae,r[13]=h*L+u*B+d*q+f*Ae,r[2]=m*w+v*R+g*z+x*ie,r[6]=m*p+v*D+g*k+x*Z,r[10]=m*E+v*O+g*J+x*ae,r[14]=m*L+v*B+g*q+x*Ae,r[3]=_*w+b*R+S*z+A*ie,r[7]=_*p+b*D+S*k+A*Z,r[11]=_*E+b*O+S*J+A*ae,r[15]=_*L+b*B+S*q+A*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],x=e[15],_=l*f-c*d,b=o*f-c*u,S=o*d-l*u,A=a*f-c*h,w=a*d-l*h,p=a*u-o*h;return t*(v*_-g*b+x*S)-n*(m*_-g*A+x*w)+s*(m*b-v*A+x*p)-r*(m*S-v*w+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],x=e[15],_=t*o-n*a,b=t*l-s*a,S=t*c-r*a,A=n*l-s*o,w=n*c-r*o,p=s*c-r*l,E=h*v-u*m,L=h*g-d*m,R=h*x-f*m,D=u*g-d*v,O=u*x-f*v,B=d*x-f*g,z=_*B-b*O+S*D+A*R-w*L+p*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return e[0]=(o*B-l*O+c*D)*k,e[1]=(s*O-n*B-r*D)*k,e[2]=(v*p-g*w+x*A)*k,e[3]=(d*w-u*p-f*A)*k,e[4]=(l*R-a*B-c*L)*k,e[5]=(t*B-s*R+r*L)*k,e[6]=(g*S-m*p-x*b)*k,e[7]=(h*p-d*S+f*b)*k,e[8]=(a*O-o*R+c*E)*k,e[9]=(n*R-t*O-r*E)*k,e[10]=(m*w-v*S+x*_)*k,e[11]=(u*S-h*w-f*_)*k,e[12]=(o*L-a*D-l*E)*k,e[13]=(t*D-n*L+s*E)*k,e[14]=(v*b-m*A-g*_)*k,e[15]=(h*A-u*b+d*_)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,v=a*h,g=a*u,x=o*u,_=l*c,b=l*h,S=l*u,A=n.x,w=n.y,p=n.z;return s[0]=(1-(v+x))*A,s[1]=(f+S)*A,s[2]=(m-b)*A,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(d+x))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(m+b)*p,s[9]=(g-_)*p,s[10]=(1-(d+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===ti)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===jr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===ti)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===jr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};dl.prototype.isMatrix4=!0;var Bt=dl,Js=new N,di=new Bt,rp=new N(0,0,0),ap=new N(1,1,1),ls=new N,ja=new N,Wn=new N,Su=new Bt,bu=new Ai,Wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},op=0,wu=new N,Ks=new Ai,Bi=new Bt,eo=new N,Gr=new N,lp=new N,cp=new Ai,Eu=new N(1,0,0),Tu=new N(0,1,0),Au=new N(0,0,1),Ru={type:"added"},hp={type:"removed"},Qs={type:"childadded",child:null},Tc={type:"childremoved",child:null},Ac=!0,Rc=!0,yn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Wi,n=new Ai,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ht}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Rc,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Gr,eo,this.up):Bi.lookAt(eo,Gr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hp),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rc=e}};yn.DEFAULT_UP=new N(0,1,0);var Wt=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},up={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},As={h:0,s:0,l:0};function Cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=jf(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Cc(a,r,e+1/3),this.g=Cc(a,r,e),this.b=Cc(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=Ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return At.workingToColorSpace(wn.copy(this),e),Math.round(yt(wn.r*255,0,255))*65536+Math.round(yt(wn.g*255,0,255))*256+Math.round(yt(wn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=mn){At.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(As),fi.s===0&&(fi.h=As.h),As.s===0&&(As.h=fi.h);let n=Mc(fi.h,As.h,t),s=Mc(fi.s,As.s,t),r=Mc(fi.l,As.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Qe;Qe.NAMES=Ud;var Xi=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new N,zi=new N,Pc=new N,Hi=new N,js=new N,er=new N,Cu=new N,Ic=new N,Lc=new N,Dc=new N,Nc=new kt,Uc=new kt,Fc=new kt,ia=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),zi.subVectors(n,t),Pc.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(zi),l=pi.dot(Pc),c=zi.dot(zi),h=zi.dot(Pc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),zi.subVectors(e,t),pi.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),pi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),er.subVectors(r,n),Ic.subVectors(e,n);let l=js.dot(Ic),c=er.dot(Ic);if(l<=0&&c<=0)return t.copy(n);Lc.subVectors(e,s);let h=js.dot(Lc),u=er.dot(Lc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(js,a);Dc.subVectors(e,r);let f=js.dot(Dc),m=er.dot(Dc);if(m>=0&&f<=m)return t.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(er,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Cu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Cu,o);let x=1/(g+v+d);return a=v*x,o=d*x,t.copy(n).addScaledVector(js,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vr),no.subVectors(this.max,Vr),tr.subVectors(e.a,Vr),nr.subVectors(e.b,Vr),ir.subVectors(e.c,Vr),!Oc(dp,tr,nr,ir,no)))return!1;cs.subVectors(nr,tr),hs.subVectors(ir,nr),Rs.subVectors(tr,ir);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Rs.z,Rs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Rs.z,0,-Rs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Rs.y,Rs.x,0];return Oc(t,tr,nr,ir,no)?(io.crossVectors(cs,hs),t=[io.x,io.y,io.z],Oc(t,tr,nr,ir,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new N,new N,new N,new N,new N,new N,new N,new N],mi=new N,to=new Ri,tr=new N,nr=new N,ir=new N,cs=new N,hs=new N,Rs=new N,Vr=new N,no=new N,io=new N,Cs=new N,dp=[1,0,0,0,1,0,0,0,1];function Oc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dn=new N,so=new ce,fp=0,En=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pd,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?Rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ep(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tp(e,this.array)}};var mr=class extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gr=class extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Rt=class extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}},pp=new Ri,Wr=new N,Bc=new N,qi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(Bc)),this.expandByPoint(Wr.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mp=0,ei=new Bt,zc=new yn,sr=new N,Xn=new Ri,Xr=new Ri,Si=new N,ro=new N,ao=new N,an=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jf(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,Xn.min),ao.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(ao)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(ro.addVectors(Xn.min,Xr.min),ao.addVectors(Xn.max,Xr.max),Xn.expandByPoint(ro),Xn.expandByPoint(ao)):(Xn.expandByPoint(Xr.min),Xn.expandByPoint(Xr.max))}Xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Si));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Si.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(e,c),Si.add(sr)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new N,l[L]=new N;let h=new N,u=new N,d=new N,f=new ce,m=new ce,v=new ce,g=new N,x=new N;function _(L,R,D){c[L]=c[R]=c[D]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(O),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(O),o[L].add(g),o[R].add(g),o[D].add(g),l[L].add(x),l[R].add(x),l[D].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,R=b.length;L<R;++L){let D=b[L],O=D.start,B=D.count;for(let z=O,k=Math.min(e.count,O+B);z<k;z+=3)_(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new N,A=new N,w=new N,p=new N;function E(L){w.fromBufferAttribute(s,L),p.copy(w);let R=o[L];S.copy(R),S.sub(w.multiplyScalar(w.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),A.crossVectors(p,R);let O=A.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,O)}for(let L=0,R=n.count;L<R;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new En(d,h,u)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hc=new N,gp=new N,xp=new ht,qn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hc.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),s=this.coplanarPoint(Hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_p=0,Yi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Er,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ah,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gi=new N,kc=new N,oo=new N,lo=new N,sa=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(oo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,g=t.z-a.z,x=n.x-a.x,_=n.y-a.y,b=n.z-a.z,S=Math.abs(l),A=Math.abs(c),w=Math.abs(h),p,E,L,R,D,O,B,z,k,J,q,ie;if(S>=A&&S>=w?(L=l,O=u,k=m,ie=x,l>=0?(p=c,E=h,R=d,D=f,B=v,z=g,J=_,q=b):(p=h,E=c,R=f,D=d,B=g,z=v,J=b,q=_)):A>=w?(L=c,O=d,k=v,ie=_,c>=0?(p=h,E=l,R=f,D=u,B=g,z=m,J=b,q=x):(p=l,E=h,R=u,D=f,B=m,z=g,J=x,q=b)):(L=h,O=f,k=g,ie=b,h>=0?(p=l,E=c,R=u,D=d,B=m,z=v,J=x,q=_):(p=c,E=l,R=d,D=u,B=v,z=m,J=_,q=x)),L===0)return null;let Z=p/L,ae=E/L,Ae=1/L,Ue=R-Z*O,st=D-ae*O,j=B-Z*k,Re=z-ae*k,Oe=J-Z*ie,Ze=q-ae*ie,Ce=Oe*Re-Ze*j,qe=Ue*Ze-st*Oe,Gt=j*st-Re*Ue;if(s){if(Ce<0||qe<0||Gt<0)return null}else if((Ce<0||qe<0||Gt<0)&&(Ce>0||qe>0||Gt>0))return null;let je=Ce+qe+Gt;if(je===0)return null;let pt=Ae*(Ce*O+qe*k+Gt*ie);return(je>0?pt<0:pt>0)?null:this.at(pt/je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pu=new Bt,Ps=new sa,co=new qi,Iu=new N,ho=new N,uo=new N,fo=new N,Lu=new N,Du=new N,Nu=new N,po=new ce,mo=new ce,go=new ce,Gc=new kt,xo=new kt,Uu=new N,_o=new N,De=class extends yn{constructor(e=new an,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){xo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Gc.fromBufferAttribute(a[c],t),o?xo.addScaledVector(Gc,u):xo.addScaledVector(Gc.sub(n),u))}n.add(xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(co.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(co,Iu)===null||Ps.origin.distanceToSquared(Iu)>(e.far-e.near)**2))&&(Pu.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],x=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,A=b;S<A;S+=3){let w=o.getX(S),p=o.getX(S+1),E=o.getX(S+2);s=vo(this,x,e,n,c,h,u,w,p,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,x=v;g<x;g+=3){let _=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=vo(this,a,e,n,c,h,u,_,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],x=a[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=_,A=b;S<A;S+=3){let w=S,p=S+1,E=S+2;s=vo(this,x,e,n,c,h,u,w,p,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,x=v;g<x;g+=3){let _=g,b=g+1,S=g+2;s=vo(this,a,e,n,c,h,u,_,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function vp(i,e,t,n,s,r,a,o){let l;if(e.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;_o.copy(o),_o.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_o);return c<t.near||c>t.far?null:{distance:c,point:_o.clone(),object:i}}function vo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ho),i.getVertexAttribute("position",l,uo),i.getVertexAttribute("position",c,fo);let h=vp(i,e,t,n,ho,uo,fo,Uu);if(h){let u=new N;ia.getBarycoord(Uu,ho,uo,fo,u),s&&(i.getVertexAttribute("uv",o,po),i.getVertexAttribute("uv",l,mo),i.getVertexAttribute("uv",c,go),h.uv=new ce().addScaledVector(po,u.x).addScaledVector(mo,u.y).addScaledVector(go,u.z)),r&&(i.getVertexAttribute("uv1",o,po),i.getVertexAttribute("uv1",l,mo),i.getVertexAttribute("uv1",c,go),h.uv1=new ce().addScaledVector(po,u.x).addScaledVector(mo,u.y).addScaledVector(go,u.z)),a&&(i.getVertexAttribute("normal",o,Lu),i.getVertexAttribute("normal",l,Du),i.getVertexAttribute("normal",c,Nu),h.normal=new N().addScaledVector(Lu,u.x).addScaledVector(Du,u.y).addScaledVector(Nu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};ia.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}var ra=class extends Ln{constructor(e=null,t=1,n=1,s,r,a,o,l,c=nn,h=nn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xr=class extends En{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Bt,Fu=new Bt,yo=[],Ou=new Ri,yp=new Bt,qr=new De,Yr=new qi,ii=class extends De{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Ou.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Ou)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),Yr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Fu.multiplyMatrices(n,rr),qr.matrixWorld=Fu,qr.raycast(e,yo);for(let a=0,o=yo.length;a<o;a++){let l=yo[a];l.instanceId=r,l.object=this,t.push(l)}yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(s*this.count),s,this.count,xl,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new qi,Mp=new ce(.5,.5),Mo=new N,Ns=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],g=r[10],x=r[11],_=r[12],b=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,x-m,A-_).normalize(),s[1].setComponents(c+a,f+h,x+m,A+_).normalize(),s[2].setComponents(c+o,f+u,x+v,A+b).normalize(),s[3].setComponents(c-o,f-u,x-v,A-b).normalize(),n)s[4].setComponents(l,d,g,S).normalize(),s[5].setComponents(c-l,f-d,x-g,A-S).normalize();else if(s[4].setComponents(c-l,f-d,x-g,A-S).normalize(),t===ti)s[5].setComponents(c+l,f+d,x+g,A+S).normalize();else if(t===jr)s[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=Mp.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bu=new Bt,Xo=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(Bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var qo=class extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zu=new Bt,Jc=new sa,So=new qi,bo=new N,aa=class extends yn{constructor(e=new an,t=new qo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;zu.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(zu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){let g=c.getX(m);bo.fromBufferAttribute(u,g),Hu(bo,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)bo.fromBufferAttribute(u,m),Hu(bo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hu(i,e,t,n,s,r,a){let o=Jc.distanceSqToPoint(i);if(o<t){let l=new N;Jc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var oa=class extends Ln{constructor(e=[],t=Ji,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},si=class extends Ln{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Ln{constructor(e,t,n=xi,s,r,a,o=nn,l=nn,c,h=Ei,u=1){if(h!==Ei&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},la=class extends $i{constructor(e,t=xi,n=Ji,s,r,a=nn,o=nn,l,c=Ei){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ca=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function m(v,g,x,_,b,S,A,w,p,E,L){let R=S/p,D=A/E,O=S/2,B=A/2,z=w/2,k=p+1,J=E+1,q=0,ie=0,Z=new N;for(let ae=0;ae<J;ae++){let Ae=ae*D-B;for(let Ue=0;Ue<k;Ue++){let st=Ue*R-O;Z[v]=st*_,Z[g]=Ae*b,Z[x]=z,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[x]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Ue/p),u.push(1-ae/E),q+=1}}for(let ae=0;ae<E;ae++)for(let Ae=0;Ae<p;Ae++){let Ue=d+Ae+k*ae,st=d+Ae+k*(ae+1),j=d+(Ae+1)+k*(ae+1),Re=d+(Ae+1)+k*ae;l.push(Ue,st,Re),l.push(st,j,Re),ie+=6}o.addGroup(f,ie,L),f+=ie,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _r=class i extends an{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(o,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tn=class i extends an{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],g=n/2,x=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function _(){let S=new N,A=new N,w=0,p=(t-e)/n;for(let E=0;E<=r;E++){let L=[],R=E/r,D=R*(t-e)+e;for(let O=0;O<=s;O++){let B=O/s,z=B*l+o,k=Math.sin(z),J=Math.cos(z);A.x=D*k,A.y=-R*n+g,A.z=D*J,u.push(A.x,A.y,A.z),S.set(k,p,J).normalize(),d.push(S.x,S.y,S.z),f.push(B,1-R),L.push(m++)}v.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let R=v[L][E],D=v[L+1][E],O=v[L+1][E+1],B=v[L][E+1];(e>0||L!==0)&&(h.push(R,D,B),w+=3),(t>0||L!==r-1)&&(h.push(D,O,B),w+=3)}c.addGroup(x,w,0),x+=w}function b(S){let A=m,w=new ce,p=new N,E=0,L=S===!0?e:t,R=S===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let z=O/s*l+o,k=Math.cos(z),J=Math.sin(z);p.x=L*J,p.y=g*R,p.z=L*k,u.push(p.x,p.y,p.z),d.push(0,R,0),w.x=k*.5+.5,w.y=J*.5*R+.5,f.push(w.x,w.y),m++}for(let O=0;O<s;O++){let B=A+O,z=D+O;S===!0?h.push(z,z+1,B):h.push(z+1,z,B),E+=3}c.addGroup(x,E,S===!0?1:2),x+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new Bt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(yt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vr=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends vr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ku=new N,Gu=new N,Vc=new Ch,Wc=new Ch,Xc=new Ch,Zn=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gu.subVectors(s[0],s[1]).add(s[0]),c=Gu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ku),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Vc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),Wc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),Xc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Vc.calc(l),Wc.calc(l),Xc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Sp(i,e){let t=1-i;return t*t*e}function bp(i,e){return 2*(1-i)*i*e}function wp(i,e){return i*i*e}function Zr(i,e,t,n){return Sp(i,e)+bp(i,t)+wp(i,n)}function Ep(i,e){let t=1-i;return t*t*t*e}function Tp(i,e){let t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Rp(i,e){return i*i*i*e}function Jr(i,e,t,n,s){return Ep(i,e)+Tp(i,t)+Ap(i,n)+Rp(i,s)}var ha=class extends $n{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends $n{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y),Jr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends $n{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends $n{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends $n{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends $n{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y),Zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Vu(o,l.x,c.x,h.x,u.x),Vu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Jo=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Zn,CubicBezierCurve:ha,CubicBezierCurve3:$o,EllipseCurve:vr,LineCurve:ua,LineCurve3:Zo,QuadraticBezierCurve:da,QuadraticBezierCurve3:fa,SplineCurve:pa}),Ko=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Us=class extends Ko{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ua(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new da(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ha(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new vr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yr=class extends Us{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Us().fromJSON(s))}return this}};function Cp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Np(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ma(r,a,t,o,l,c,0),a}function Fd(i,e,t,n,s){let r;if(s===Xp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Wu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Wu(a/n|0,i[a],i[a+1],r);return r&&Mr(r,r.next)&&(xa(r),r=r.next),r}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mr(t,t.next)||tn(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ma(i,e,t,n,s,r,a){if(!i)return;!a&&r&&zp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ip(i,n,s,r):Pp(i)){e.push(l.i,i.i,c.i),xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lp(Fs(i),e),ma(i,e,t,n,s,r,2)):a===2&&Dp(i,e,t,n,s,r):ma(Fs(i),e,t,n,s,r,1);break}}}function Pp(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&$r(s,o,r,l,a,c,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ip(i,e,t,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),v=Math.max(o,l,c),g=Math.max(h,u,d),x=Kc(f,m,e,t,n),_=Kc(v,g,e,t,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=x&&S&&S.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&$r(o,h,l,u,c,d,b.x,b.y)&&tn(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&$r(o,h,l,u,c,d,S.x,S.y)&&tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&$r(o,h,l,u,c,d,b.x,b.y)&&tn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=_;){if(S.x>=f&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&$r(o,h,l,u,c,d,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Lp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mr(n,s)&&Bd(n,t,t.next,s)&&ga(n,s)&&ga(s,n)&&(e.push(n.i,t.i,s.i),xa(t),xa(t.next),t=i=s),t=t.next}while(t!==i);return Fs(t)}function Dp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gp(a,o)){let l=zd(a,o);a=Fs(a,a.next),l=Fs(l,l.next),ma(a,e,t,n,s,r,0),ma(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Np(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Fd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(kp(c))}s.sort(Up);for(let r=0;r<s.length;r++)t=Fp(s[r],t);return t}function Up(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fp(i,e){let t=Op(i,e);if(!t)return e;let n=zd(t,i);return Fs(n,n.next),Fs(t,t.next)}function Op(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Mr(i,t))return t;do{if(Mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Od(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ga(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Bp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Bp(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Kc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hp(s)}function Hp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Kc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Od(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function $r(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Od(i,e,t,n,s,r,a,o)}function Gp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vp(i,e)&&(ga(i,e)&&ga(e,i)&&Wp(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||Mr(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mr(i,e){return i.x===e.x&&i.y===e.y}function Bd(i,e,t,n){let s=Eo(tn(i,e,t)),r=Eo(tn(i,e,n)),a=Eo(tn(t,n,i)),o=Eo(tn(t,n,e));return!!(s!==r&&a!==o||s===0&&wo(i,t,e)||r===0&&wo(i,n,e)||a===0&&wo(t,i,n)||o===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Eo(i){return i>0?1:i<0?-1:0}function Vp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ga(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function Wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zd(i,e){let t=Qc(i.i,i.x,i.y),n=Qc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wu(i,e,t,n){let s=Qc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var jc=class{static triangulate(e,t,n=2){return Cp(e,t,n)}},Ls=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xu(e),qu(n,e);let a=e.length;t.forEach(Xu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,qu(n,t[l]);let o=jc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var _a=class i extends an{constructor(e=new yr([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:qp,b,S=!1,A,w,p,E;if(x){b=x.getSpacedPoints(h),S=!0,d=!1;let se=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,se),w=new N,p=new N,E=new N}d||(g=0,f=0,m=0,v=0);let L=o.extractPoints(c),R=L.shape,D=L.holes;!Ls.isClockWise(R)&&(R=R.reverse());for(let se=0,xe=D.length;se<xe;se++){let fe=D[se];Ls.isClockWise(fe)&&(D[se]=fe.reverse())}function B(se){let fe=10000000000000001e-36,Fe=se[0];for(let Me=1;Me<=se.length;Me++){let ot=Me%se.length,Xe=se[ot],mt=Xe.x-Fe.x,wt=Xe.y-Fe.y,It=mt*mt+wt*wt,F=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(Fe.x),Math.abs(Fe.y)),ln=fe*F*F;if(It<=ln){se.splice(ot,1),Me--;continue}Fe=Xe}}B(R),D.forEach(B);let z=D.length,k=R;for(let se=0;se<z;se++){let xe=D[se];R=R.concat(xe)}function J(se,xe,fe){return xe||it("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(xe,fe)}let q=R.length;function ie(se,xe,fe){let Fe,Me,ot,Xe=se.x-xe.x,mt=se.y-xe.y,wt=fe.x-se.x,It=fe.y-se.y,F=Xe*Xe+mt*mt,ln=Xe*It-mt*wt;if(Math.abs(ln)>Number.EPSILON){let gt=Math.sqrt(F),zt=Math.sqrt(wt*wt+It*It),_e=xe.x-mt/gt,qt=xe.y+Xe/gt,et=fe.x-It/zt,rt=fe.y+wt/zt,T=((et-_e)*It-(rt-qt)*wt)/(Xe*It-mt*wt);Fe=_e+Xe*T-se.x,Me=qt+mt*T-se.y;let y=Fe*Fe+Me*Me;if(y<=2)return new ce(Fe,Me);ot=Math.sqrt(y/2)}else{let gt=!1;Xe>Number.EPSILON?wt>Number.EPSILON&&(gt=!0):Xe<-Number.EPSILON?wt<-Number.EPSILON&&(gt=!0):Math.sign(mt)===Math.sign(It)&&(gt=!0),gt?(Fe=-mt,Me=Xe,ot=Math.sqrt(F)):(Fe=Xe,Me=mt,ot=Math.sqrt(F/2))}return new ce(Fe/ot,Me/ot)}let Z=[];for(let se=0,xe=k.length,fe=xe-1,Fe=se+1;se<xe;se++,fe++,Fe++)fe===xe&&(fe=0),Fe===xe&&(Fe=0),Z[se]=ie(k[se],k[fe],k[Fe]);let ae=[],Ae,Ue=Z.concat();for(let se=0,xe=z;se<xe;se++){let fe=D[se];Ae=[];for(let Fe=0,Me=fe.length,ot=Me-1,Xe=Fe+1;Fe<Me;Fe++,ot++,Xe++)ot===Me&&(ot=0),Xe===Me&&(Xe=0),Ae[Fe]=ie(fe[Fe],fe[ot],fe[Xe]);ae.push(Ae),Ue=Ue.concat(Ae)}let st;if(g===0)st=Ls.triangulateShape(k,D);else{let se=[],xe=[];for(let fe=0;fe<g;fe++){let Fe=fe/g,Me=f*Math.cos(Fe*Math.PI/2),ot=m*Math.sin(Fe*Math.PI/2)+v;for(let Xe=0,mt=k.length;Xe<mt;Xe++){let wt=J(k[Xe],Z[Xe],ot);qe(wt.x,wt.y,-Me),Fe===0&&se.push(wt)}for(let Xe=0,mt=z;Xe<mt;Xe++){let wt=D[Xe];Ae=ae[Xe];let It=[];for(let F=0,ln=wt.length;F<ln;F++){let gt=J(wt[F],Ae[F],ot);qe(gt.x,gt.y,-Me),Fe===0&&It.push(gt)}Fe===0&&xe.push(It)}}st=Ls.triangulateShape(se,xe)}let j=st.length,Re=m+v;for(let se=0;se<q;se++){let xe=d?J(R[se],Ue[se],Re):R[se];S?(p.copy(A.normals[0]).multiplyScalar(xe.x),w.copy(A.binormals[0]).multiplyScalar(xe.y),E.copy(b[0]).add(p).add(w),qe(E.x,E.y,E.z)):qe(xe.x,xe.y,0)}for(let se=1;se<=h;se++)for(let xe=0;xe<q;xe++){let fe=d?J(R[xe],Ue[xe],Re):R[xe];S?(p.copy(A.normals[se]).multiplyScalar(fe.x),w.copy(A.binormals[se]).multiplyScalar(fe.y),E.copy(b[se]).add(p).add(w),qe(E.x,E.y,E.z)):qe(fe.x,fe.y,u/h*se)}for(let se=g-1;se>=0;se--){let xe=se/g,fe=f*Math.cos(xe*Math.PI/2),Fe=m*Math.sin(xe*Math.PI/2)+v;for(let Me=0,ot=k.length;Me<ot;Me++){let Xe=J(k[Me],Z[Me],Fe);qe(Xe.x,Xe.y,u+fe)}for(let Me=0,ot=D.length;Me<ot;Me++){let Xe=D[Me];Ae=ae[Me];for(let mt=0,wt=Xe.length;mt<wt;mt++){let It=J(Xe[mt],Ae[mt],Fe);S?qe(It.x,It.y+b[h-1].y,b[h-1].x+fe):qe(It.x,It.y,u+fe)}}}Oe(),Ze();function Oe(){let se=s.length/3;if(d){let xe=0,fe=q*xe;for(let Fe=0;Fe<j;Fe++){let Me=st[Fe];Gt(Me[2]+fe,Me[1]+fe,Me[0]+fe)}xe=h+g*2,fe=q*xe;for(let Fe=0;Fe<j;Fe++){let Me=st[Fe];Gt(Me[0]+fe,Me[1]+fe,Me[2]+fe)}}else{for(let xe=0;xe<j;xe++){let fe=st[xe];Gt(fe[2],fe[1],fe[0])}for(let xe=0;xe<j;xe++){let fe=st[xe];Gt(fe[0]+q*h,fe[1]+q*h,fe[2]+q*h)}}n.addGroup(se,s.length/3-se,0)}function Ze(){let se=s.length/3,xe=0;Ce(k,xe),xe+=k.length;for(let fe=0,Fe=D.length;fe<Fe;fe++){let Me=D[fe];Ce(Me,xe),xe+=Me.length}n.addGroup(se,s.length/3-se,1)}function Ce(se,xe){let fe=se.length;for(;--fe>=0;){let Fe=fe,Me=fe-1;Me<0&&(Me=se.length-1);for(let ot=0,Xe=h+g*2;ot<Xe;ot++){let mt=q*ot,wt=q*(ot+1),It=xe+Fe+mt,F=xe+Me+mt,ln=xe+Me+wt,gt=xe+Fe+wt;je(It,F,ln,gt)}}}function qe(se,xe,fe){l.push(se),l.push(xe),l.push(fe)}function Gt(se,xe,fe){pt(se),pt(xe),pt(fe);let Fe=s.length/3,Me=_.generateTopUV(n,s,Fe-3,Fe-2,Fe-1);St(Me[0]),St(Me[1]),St(Me[2])}function je(se,xe,fe,Fe){pt(se),pt(xe),pt(Fe),pt(xe),pt(fe),pt(Fe);let Me=s.length/3,ot=_.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);St(ot[0]),St(ot[1]),St(ot[3]),St(ot[1]),St(ot[2]),St(ot[3])}function pt(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function St(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jo[s.type]().fromJSON(s)),new i(n,e.options)}},qp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-m),new ce(v,1-x)]:[new ce(o,1-l),new ce(h,1-u),new ce(f,1-m),new ce(g,1-x)]}};function Yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var va=class i extends an{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new N,d=new ce,f=new N,m=new N,v=new N,g=0,x=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-g,f.z=x*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,x=e[_+1].y-e[_].y,f.x=x*1,f.y=-g,f.z=x*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=t;_++){let b=n+_*h*s,S=Math.sin(b),A=Math.cos(b);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*S,u.y=e[w].y,u.z=e[w].x*A,a.push(u.x,u.y,u.z),d.x=_/t,d.y=w/(e.length-1),o.push(d.x,d.y);let p=l[3*w+0]*S,E=l[3*w+1],L=l[3*w+0]*A;c.push(p,E,L)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let S=b+_*e.length,A=S,w=S+e.length,p=S+e.length+1,E=S+1;r.push(A,w,E),r.push(p,E,w)}this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("uv",new Rt(o,2)),this.setAttribute("normal",new Rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Zt=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],v=[],g=[];for(let x=0;x<h;x++){let _=x*d-a;for(let b=0;b<c;b++){let S=b*u-r;m.push(S,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){let b=_+c*x,S=_+c*(x+1),A=_+1+c*(x+1),w=_+1+c*x;f.push(b,S,w),f.push(S,A,w)}this.setIndex(f),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Dn=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],m=[],v=[],g=[];for(let x=0;x<=n;x++){let _=[],b=x/n,S=a+b*o,A=e*Math.cos(S),w=Math.sqrt(e*e-A*A),p=0;x===0&&a===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let E=0;E<=t;E++){let L=E/t,R=s+L*r;u.x=-w*Math.cos(R),u.y=A,u.z=w*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(L+p,1-b),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<t;_++){let b=h[x][_+1],S=h[x][_],A=h[x+1][_],w=h[x+1][_+1];(x!==0||a>0)&&f.push(b,S,w),(x!==n-1||l<Math.PI)&&f.push(S,A,w)}this.setIndex(f),this.setAttribute("position",new Rt(m,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Os=class i extends an{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,f=new N,m=new N;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let x=0;x<=s;x++){let _=x/s*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let x=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,S=(s+1)*v+g;l.push(x,_,S),l.push(_,b,S)}this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ri=class i extends an{constructor(e=new fa(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new ce,h=new N,u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function v(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),_(),x()}function g(b){h=e.getPointAt(b/t,h);let S=a.normals[b],A=a.binormals[b];for(let w=0;w<=s;w++){let p=w/s*Math.PI*2,E=Math.sin(p),L=-Math.cos(p);l.x=L*S.x+E*A.x,l.y=L*S.y+E*A.y,l.z=L*S.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let b=1;b<=t;b++)for(let S=1;S<=s;S++){let A=(s+1)*(b-1)+(S-1),w=(s+1)*b+(S-1),p=(s+1)*b+S,E=(s+1)*(b-1)+S;m.push(A,w,E),m.push(w,p,E)}}function _(){for(let b=0;b<=t;b++)for(let S=0;S<=s;S++)c.x=b/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yu(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let s in n)e[s]=n[s]}return e}function Yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Qi={clone:ks,merge:An},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qo=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends gi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var jo=class extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function To(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=e,o=2*t-n;break;case Zc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=e,l=2*n-t;break;case Zc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,x=-d*g+2*d*v-d*m,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*v+.5*m,S=f*g-f*v;for(let A=0;A!==o;++A)r[A]=x*a[h+A]+_*a[c+A]+b*a[l+A]+S*a[u+A];return r}},nl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},il=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],x=f*d+m*2,_=u[x],b=u[x+1],S=e*d+m*2,A=h[S],w=h[S+1],p=Qp(n,t,_,A,s);r[m]=Hd(p,v,b,w,g)}return r}};function Hd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Qp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Hd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),To(e.settings)&&(n.settings={inTangents:ar(e.settings.inTangents,Array),outTangents:ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;To(this.settings)&&($u(this.settings.inTangents,e),$u(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;To(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Qf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $u(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ho;var fs=class extends Jn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Kr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="color";var al=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="number";var ol=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Jn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Kr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kd=new cl,hl=class{constructor(e){this.manager=e!==void 0?e:kd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=new N,Ro=new Ai,bi=new N,Sa=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ao,Ro,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Ro,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ao,Ro,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Ro,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},us=new N,Ju=new ce,Ku=new ce,Pn=class extends Sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ko*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Ku),t.subVectors(Ku,Ju)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Sr=class extends Sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var or=-90,lr=1,br=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(or,lr,e,t);s.layers=this.layers,this.add(s);let r=new Pn(or,lr,e,t);r.layers=this.layers,this.add(r);let a=new Pn(or,lr,e,t);a.layers=this.layers,this.add(a);let o=new Pn(or,lr,e,t);o.layers=this.layers,this.add(o);let l=new Pn(or,lr,e,t);l.layers=this.layers,this.add(l);let c=new Pn(or,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ul=class extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ba=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=jp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function jp(){this._document.hidden===!1&&this.reset()}var Ih="\\[\\]\\.:\\/",em=new RegExp("["+Ih+"]","g"),Lh="[^"+Ih+"]",tm="[^"+Ih.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",Lh),im=/(WCOD+)?/.source.replace("WCOD",tm),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),am=new RegExp("^"+nm+im+sm+rm+"$"),om=["material","materials","bones","map"],Co=["__proto__","constructor","prototype"],eh=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(em,"")}static parseTrackName(e){let t=am.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(Co.includes(n)||Co.includes(t.objectIndex)||Co.includes(s)||Co.includes(r)){it("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){it("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=eh;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var Bh=class Bh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Bh.prototype.isMatrix2=!0;var th=Bh;function Dh(i,e,t,n){let s=lm(n);switch(t){case Mh:return i*e;case xl:return i*e/s.components*s.byteLength;case _l:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case Sh:return i*e*3/s.components*s.byteLength;case _i:return i*e*4/s.components*s.byteLength;case yl:return i*e*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:case wl:return Math.max(i,16)*Math.max(e,8)/4;case Ml:case bl:return Math.max(i,8)*Math.max(e,8)/2;case El:case Tl:case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Al:case Ia:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lm(i){switch(i){case Kn:case xh:return{byteLength:1,components:1};case Tr:case _h:case cn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case xi:case pl:case Nn:return{byteLength:4,components:1};case vh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let v=d[f],g=d[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let g=d[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,pg=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,mg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,w0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,k0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,V0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,$0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:xm,alphahash_pars_fragment:_m,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:Mm,alphatest_pars_fragment:Sm,aomap_fragment:bm,aomap_pars_fragment:wm,batching_pars_vertex:Em,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Um,color_fragment:Fm,color_pars_fragment:Om,color_pars_vertex:Bm,color_vertex:zm,common:Hm,defaultnormal_vertex:km,displacementmap_pars_vertex:Gm,displacementmap_vertex:Vm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:$m,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Jm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:lg,envmap_vertex:Qm,fog_vertex:jm,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:sg,lights_lambert_fragment:rg,lights_lambert_pars_fragment:ag,lights_pars_begin:og,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:fg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:xg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:vg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:bg,map_pars_fragment:wg,map_particle_fragment:Eg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Rg,morphinstance_vertex:Cg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ng,normal_fragment_maps:Ug,normal_pars_fragment:Fg,normal_pars_vertex:Og,normal_vertex:Bg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Gg,iridescence_pars_fragment:Vg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:$g,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:jg,shadowmap_vertex:e0,shadowmask_pars_fragment:t0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:d0,uv_pars_vertex:f0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:x0,backgroundCube_vert:_0,backgroundCube_frag:v0,cube_vert:y0,cube_frag:M0,depth_vert:S0,depth_frag:b0,distance_vert:w0,distance_frag:E0,equirect_vert:T0,equirect_frag:A0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:P0,meshbasic_frag:I0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:N0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:z0,meshphysical_vert:H0,meshphysical_frag:k0,meshtoon_vert:G0,meshtoon_frag:V0,points_vert:W0,points_frag:X0,shadow_vert:q0,shadow_frag:Y0,sprite_vert:$0,sprite_frag:Z0},Ua=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Zi});r.uniforms.tEquirect.value=t;let a=new De(s,r),o=t.minFilter;return t.minFilter===zs&&(t.minFilter=In),new br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new br(1,10,null),this._boxMesh=new De(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ji||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(i,e,t){return new Ua(i,{minFilter:zs,generateMipmaps:e,type:cn,colorSpace:Ds,depthBuffer:t})}function Pr(i,e,t){return new Ut({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:_n,blending:Zi,depthTest:!1,depthWrite:!1})}function Gd(i){return Pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vd(i){return Pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var J0=256,Wd=256,K0=512,kh=class{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ql(6/r),16),J0),o=Math.min(2*a,Wd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nc(a,!1,!1),n.texture.minFilter=In);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Q0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ji||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ql(s),Wd),K0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Q0(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ne={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Li={basic:{uniforms:An([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:An([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:An([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:An([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:An([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:An([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:An([Ne.points,Ne.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:An([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:An([Ne.common,Ne.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:An([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:An([Ne.sprite,Ne.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:An([Ne.common,Ne.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:An([Ne.lights,Ne.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};Li.physical={uniforms:An([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var jl={r:0,b:0,g:0},j0=new Bt,uf=new ht;uf.set(-1,0,0,0,1,0,0,0,1);function ex(i,e,t,n,s,r){let a=new Qe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function v(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let p=w.mapping;(p===Ji||p===gs||p===Ea||p===Ta)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=e.get(w)}return w}function g(A){let w=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let E=A.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==E){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new kh(i)),p.renderTarget=m.fromTexture(w,E,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=E}return p.renderTarget.texture}function x(A){let w=!1,p=v(A);p===null?b(a,o):p&&p.isColor&&(b(p,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,w){let p=v(w);p&&p.isCubeTexture?(c===void 0&&(c=new De(new Yn(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ks(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uf),c.material.toneMapped=At.getTransfer(p.colorSpace)!==Ot,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new De(new Zt(2,2),new Ut({name:"BackgroundMaterial",uniforms:ks(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=At.getTransfer(p.colorSpace)!==Ot,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,w){A.getRGB(jl,Ph(i)),t.buffers.color.setClear(jl.r,jl.g,jl.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:x,addToRenderList:_,dispose:S}}function tx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,O,B,z,k){let J=!1,q=u(D,z,B,O);r!==q&&(r=q,c(r.object)),J=f(D,z,B,k),J&&m(D,z,B,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(D,O,B,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,O,B,z){let k=z.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let q=D.isInstancedMesh===!0?D.id:0,ie=J[q];ie===void 0&&(ie={},J[q]=ie);let Z=ie[B.id];Z===void 0&&(Z={},ie[B.id]=Z);let ae=Z[k];return ae===void 0&&(ae=d(l()),Z[k]=ae),ae}function d(D){let O=[],B=[],z=[];for(let k=0;k<t;k++)O[k]=0,B[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:z,object:D,attributes:{},index:null}}function f(D,O,B,z){let k=r.attributes,J=O.attributes,q=0,ie=B.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let Ae=k[Z],Ue=J[Z];if(Ue===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Ue=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Ue=D.instanceColor)),Ae===void 0||Ae.attribute!==Ue||Ue&&Ae.data!==Ue.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function m(D,O,B,z){let k={},J=O.attributes,q=0,ie=B.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let Ae=J[Z];Ae===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Ae=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Ae=D.instanceColor));let Ue={};Ue.attribute=Ae,Ae&&Ae.data&&(Ue.data=Ae.data),k[Z]=Ue,q++}r.attributes=k,r.attributesNum=q,r.index=z}function v(){let D=r.newAttributes;for(let O=0,B=D.length;O<B;O++)D[O]=0}function g(D){x(D,0)}function x(D,O){let B=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;B[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),k[D]!==O&&(i.vertexAttribDivisor(D,O),k[D]=O)}function _(){let D=r.newAttributes,O=r.enabledAttributes;for(let B=0,z=O.length;B<z;B++)O[B]!==D[B]&&(i.disableVertexAttribArray(B),O[B]=0)}function b(D,O,B,z,k,J,q){q===!0?i.vertexAttribIPointer(D,O,B,k,J):i.vertexAttribPointer(D,O,B,z,k,J)}function S(D,O,B,z){v();let k=z.attributes,J=B.getAttributes(),q=O.defaultAttributeValues;for(let ie in J){let Z=J[ie];if(Z.location>=0){let ae=k[ie];if(ae===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&(ae=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&(ae=D.instanceColor)),ae!==void 0){let Ae=ae.normalized,Ue=ae.itemSize,st=e.get(ae);if(st===void 0)continue;let j=st.buffer,Re=st.type,Oe=st.bytesPerElement,Ze=Re===i.INT||Re===i.UNSIGNED_INT||ae.gpuType===pl;if(ae.isInterleavedBufferAttribute){let Ce=ae.data,qe=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Gt=ae.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let je=0;je<Z.locationSize;je++)x(Z.location+je,Ce.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let je=0;je<Z.locationSize;je++)g(Z.location+je);i.bindBuffer(i.ARRAY_BUFFER,j);for(let je=0;je<Z.locationSize;je++)b(Z.location+je,Ue/Z.locationSize,Re,Ae,qe*Oe,(Gt+Ue/Z.locationSize*je)*Oe,Ze)}else{if(ae.isInstancedBufferAttribute){for(let Ce=0;Ce<Z.locationSize;Ce++)x(Z.location+Ce,ae.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ce=0;Ce<Z.locationSize;Ce++)g(Z.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ce=0;Ce<Z.locationSize;Ce++)b(Z.location+Ce,Ue/Z.locationSize,Re,Ae,Ue*Oe,Ue/Z.locationSize*Ce*Oe,Ze)}}else if(q!==void 0){let Ae=q[ie];if(Ae!==void 0)switch(Ae.length){case 2:i.vertexAttrib2fv(Z.location,Ae);break;case 3:i.vertexAttrib3fv(Z.location,Ae);break;case 4:i.vertexAttrib4fv(Z.location,Ae);break;default:i.vertexAttrib1fv(Z.location,Ae)}}}}_()}function A(){L();for(let D in n){let O=n[D];for(let B in O){let z=O[B];for(let k in z){let J=z[k];for(let q in J)h(J[q].object),delete J[q];delete z[k]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let B in O){let z=O[B];for(let k in z){let J=z[k];for(let q in J)h(J[q].object),delete J[q];delete z[k]}}delete n[D.id]}function p(D){for(let O in n){let B=n[O];for(let z in B){let k=B[z];if(k[D.id]===void 0)continue;let J=k[D.id];for(let q in J)h(J[q].object),delete J[q];delete k[D.id]}}}function E(D){for(let O in n){let B=n[O],z=D.isInstancedMesh===!0?D.id:0,k=B[z];if(k!==void 0){for(let J in k){let q=k[J];for(let ie in q)h(q[ie].object),delete q[ie];delete k[J]}delete B[z],Object.keys(B).length===0&&delete n[O]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function nx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ix(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==_i&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let E=p===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Kn&&p!==Nn&&!E&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:A,samples:w}}function sx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new qn,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,b=_*4,S=x.clippingState||null;l.value=S,S=h(m,d,b,f);for(let A=0;A!==b;++A)S[A]=t[A];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let x=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,S=f;b!==v;++b,S+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Xd=256,rx=3,ax=20,df=256,ff=16,ox=3,lx=new N,cx=new Qe,Cr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=lx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(cx));let g=new br(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xd,Ql(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===gs?this._setSize(e.image.length===0?Xd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nc(e,!1,!1),n=Math.log2(e)-rx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hx(),this._integrationMaterial=ux());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ff);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ox)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(df*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hx(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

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
	`)}function ux(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ff}},`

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
	`)}function dx(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ax}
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
	`)}function fx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ea||f===Ta)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Ua(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Ea||f===Ta,v=f===Ji||f===gs;if(m||v){let g=t.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Cr(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Cr(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ea?d.mapping=Ji:f===Ta&&(d.mapping=gs),d}function l(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function px(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function mx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,b=g.count>=65535?gr:mr,S=new b(Math.ceil(_/3)*6,1),A=S.array;if(v!==null){let p=v.array;x=v.version;for(let E=0,L=0;E<_;E+=3){let R=p[E+0],D=p[E+1],O=p[E+2];A[L++]=R,A[L++]=D,A[L++]=D,A[L++]=O,A[L++]=O,A[L++]=R}}else{x=g.version;for(let p=0,E=0;p<_;p+=3){let L=p+0,R=p+1,D=p+2;A[E++]=L,A[E++]=R,A[E++]=R,A[E++]=D,A[E++]=D,A[E++]=L}}S.version=x;let w=r.get(m);w&&e.remove(w),r.set(m,S)}function d(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function gx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _x(i,e,t){let n=new WeakMap,s=new kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let S=o.attributes.position.count*b,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*A*4*u),p=new ta(w,S,A,u);p.type=Nn,p.needsUpdate=!0;let E=b*4;for(let R=0;R<u;R++){let D=g[R],O=x[R],B=_[R],z=S*A*4*R;for(let k=0;k<D.count;k++){let J=k*E;f===!0&&(s.fromBufferAttribute(D,k),w[z+J+0]=s.x,w[z+J+1]=s.y,w[z+J+2]=s.z,w[z+J+3]=0),m===!0&&(s.fromBufferAttribute(O,k),w[z+J+4]=s.x,w[z+J+5]=s.y,w[z+J+6]=s.z,w[z+J+7]=0),v===!0&&(s.fromBufferAttribute(B,k),w[z+J+8]=s.x,w[z+J+9]=s.y,w[z+J+10]=s.z,w[z+J+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new ce(S,A)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var yx={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[fh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[dh]:"CUSTOM_TONE_MAPPING"};function Mx(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new an;h.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let u=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new De(h,u),f=new Sr(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,_=null,b=[],S=!1,A=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let E=0;E<b.length;E++){let L=b[E];L.setSize&&L.setSize(w,p)}},this.setEffects=function(w){b=w,S=b.length>0&&b[0].isRenderPass===!0;let p=a.width,E=a.height;b.length>0&&o===null&&(o=new sn(p,E,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(p,E,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&b.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new $i(p,E),r===!0&&(c.format=Pi,c.type=Hs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<b.length;R++){let D=b[R];D.setSize&&D.setSize(p,E),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(w,p){if(g||w.toneMapping===ai&&b.length===0)return!1;if(_=p,p!==null){let E=p.width,L=p.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return S===!1&&w.setRenderTarget(a),x=w.toneMapping,w.toneMapping=ai,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=x,g=!0;let p=performance.now(),E=(p-A)/1e3;A=p;let L=a,R=o;for(let D=0;D<b.length;D++){let O=b[D];O.enabled!==!1&&(O.render(w,R,L,E),O.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,u.defines={},At.getTransfer(m)===Ot&&(u.defines.SRGB_TRANSFER="");let D=yx[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(_),w.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var pf=new Ln,mf=new $i(1,1),gf=new la(1),xf=new ta,_f=new Wo,vf=new oa,qd=[],Yd=[],$d=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sc(i,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),xn(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),xn(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;$d.set(n),i.uniformMatrix4fv(this.addr,!1,$d),xn(t,n)}}function Cx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function rc(i){return i.version===0&&(i.compareFunction=Eh,i.needsUpdate=!0),i}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(mf):r=pf,t.setTexture2D(e||r,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_f,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc(gf):r=vf,t.setTextureCube(e||r,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xf,s)}function kx(i){switch(i){case 5126:return Sx;case 35664:return bx;case 35665:return wx;case 35666:return Ex;case 35674:return Tx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Gx(i,e){i.uniform1fv(this.addr,e)}function Vx(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function Wx(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function Xx(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function qx(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yx(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $x(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zx(i,e){i.uniform1iv(this.addr,e)}function Jx(i,e){i.uniform2iv(this.addr,e)}function Kx(i,e){i.uniform3iv(this.addr,e)}function Qx(i,e){i.uniform4iv(this.addr,e)}function jx(i,e){i.uniform1uiv(this.addr,e)}function e_(i,e){i.uniform2uiv(this.addr,e)}function t_(i,e){i.uniform3uiv(this.addr,e)}function n_(i,e){i.uniform4uiv(this.addr,e)}function i_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rc(mf):a=pf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function s_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_f,r[a])}function r_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rc(gf):a=vf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function a_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xf,r[a])}function o_(i){switch(i){case 5126:return Gx;case 35664:return Vx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return $x;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return Kx;case 35669:case 35673:return Qx;case 5125:return jx;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},Wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function Kd(i,e){i.seq.push(e),i.map[e.id]=e}function l_(i,e,t){let n=i.name,s=n.length;for(zh.lastIndex=0;;){let r=zh.exec(n),a=zh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kd(t,c===void 0?new Gh(o,i,e):new Vh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Wh(o),Kd(t,u)),t=u}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);l_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var c_=37297,h_=0;function u_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var jd=new ht;function d_(i){At._getMatrix(jd,At.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+u_(i.getShaderSource(e),o)}else return r}function f_(i,e){let t=d_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[uh]:"ACESFilmic",[fh]:"AgX",[ph]:"Neutral",[dh]:"Custom"};function m_(i,e){let t=p_[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ec=new N;function g_(){At.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),e=ec.y.toFixed(4),t=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function __(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function v_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Na(i){return i!==""}function tf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(y_,M_)}function M_(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xh(t)}var S_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(S_,b_)}function b_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var w_={[wa]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function E_(i){return w_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T_={[gs]:"ENVMAP_MODE_REFRACTION"};function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":T_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[oh]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function C_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":R_[i.combine]||"ENVMAP_BLENDING_NONE"}function P_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=E_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A_(t),u=C_(t),d=x_(t),f=__(r),m=s.createProgram(),v,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),g.length>0&&(g+=`
`)):(v=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),g=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Mt.tonemapping_pars_fragment:"",t.toneMapping!==ai?m_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),g_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=Xh(a),a=tf(a,t),a=nf(a,t),o=Xh(o),o=tf(o,t),o=nf(o,t),a=sf(a),o=sf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+v+a,b=x+g+o,S=Qd(s,s.VERTEX_SHADER,_),A=Qd(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(A)||"",z=D.trim(),k=O.trim(),J=B.trim(),q=!0,ie=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,A);else{let Z=ef(s,S,"vertex"),ae=ef(s,A,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+Z+`
`+ae)}else z!==""?at("WebGLProgram: Program Info Log:",z):(k===""||J==="")&&(ie=!1);ie&&(R.diagnostics={runnable:q,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:J,prefix:g}})}s.deleteShader(S),s.deleteShader(A),p=new Rr(s,m),E=v_(s,m)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,c_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}var I_=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yh(e),t.set(e,n)),n}},Yh=class{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}};function L_(i){return i===xs||i===Ia||i===La}function D_(i,e,t,n,s,r){let a=new na,o=new qh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,E,L,R,D,O){let B=R.fog,z=D.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,q=e.get(p.envMap||k,J),ie=d[p.type],Z=n.precision;p.precision!==null&&(Z=n.getMaxPrecision(p.precision),Z!==p.precision&&at("WebGLProgram.getParameters:",p.precision,"not supported, using",Z,"instead."));let ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ae=ae!==void 0?ae.length:0,Ue=0;z.morphAttributes.position!==void 0&&(Ue=1),z.morphAttributes.normal!==void 0&&(Ue=2),z.morphAttributes.color!==void 0&&(Ue=3);let st,j,Re,Oe;if(ie){let ue=Li[ie];st=ue.vertexShader,j=ue.fragmentShader}else{st=p.vertexShader,j=p.fragmentShader;let ue=o.getVertexShaderStage(p),ft=o.getFragmentShaderStage(p);o.update(p,ue,ft),Re=ue.id,Oe=ft.id}let Ze=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),qe=D.isInstancedMesh===!0,Gt=D.isBatchedMesh===!0,je=!!p.map,pt=!!p.matcap,St=!!q,se=St&&q.isPMREMTexture===!0,xe=!!p.aoMap,fe=!!p.lightMap,Fe=!!p.bumpMap&&p.wireframe===!1,Me=!!p.normalMap,ot=!!p.displacementMap,Xe=!!p.emissiveMap,mt=!!p.metalnessMap,wt=!!p.roughnessMap,It=p.anisotropy>0,F=p.clearcoat>0,ln=p.diffuseRoughness>0,gt=p.dispersion>0,zt=p.retroreflectivity>0,_e=p.iridescence>0,qt=p.sheen>0,et=p.transmission>0,rt=It&&!!p.anisotropyMap,T=F&&!!p.clearcoatMap,y=F&&!!p.clearcoatNormalMap,H=F&&!!p.clearcoatRoughnessMap,le=ln&&!!p.diffuseRoughnessMap,W=_e&&!!p.iridescenceMap,ge=_e&&!!p.iridescenceThicknessMap,Te=qt&&!!p.sheenColorMap,ee=qt&&!!p.sheenRoughnessMap,te=!!p.specularMap,be=!!p.specularColorMap,Be=!!p.specularIntensityMap,I=et&&!!p.transmissionMap,K=et&&!!p.thicknessMap,oe=!!p.gradientMap,pe=!!p.alphaMap,Pe=p.alphaTest>0,Le=!!p.alphaHash,Je=!!p.extensions,re=ai;p.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(re=i.toneMapping);let dt=se?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,He={shaderID:ie,shaderType:p.type,shaderName:p.name,vertexShader:st,fragmentShader:j,defines:p.defines,customVertexShaderID:Re,customFragmentShaderID:Oe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Z,batching:Gt,batchingColor:Gt&&D._colorsTexture!==null,instancing:qe,instancingColor:qe&&D.instanceColor!==null,instancingMorph:qe&&D.morphTexture!==null,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:je,matcap:pt,envMap:St,envMapMode:St&&q.mapping,envMapPMREM:se,envMapMaxLod:se?dt.length-1:null,envMapSize:se?dt[0].width:null,aoMap:xe,lightMap:fe,bumpMap:Fe,normalMap:Me,displacementMap:ot,emissiveMap:Xe,normalMapObjectSpace:Me&&p.normalMapType===bd,normalMapTangentSpace:Me&&p.normalMapType===Kl,packedNormalMap:Me&&p.normalMapType===Kl&&L_(p.normalMap.format),metalnessMap:mt,roughnessMap:wt,anisotropy:It,anisotropyMap:rt,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:ln,diffuseRoughnessMap:le,dispersion:gt,retroreflection:zt,iridescence:_e,iridescenceMap:W,iridescenceThicknessMap:ge,sheen:qt,sheenColorMap:Te,sheenRoughnessMap:ee,specularMap:te,specularColorMap:be,specularIntensityMap:Be,transmission:et,transmissionMap:I,thicknessMap:K,gradientMap:oe,opaque:p.transparent===!1&&p.blending===Er&&p.alphaToCoverage===!1,alphaMap:pe,alphaTest:Pe,alphaHash:Le,combine:p.combine,mapUv:je&&f(p.map.channel),aoMapUv:xe&&f(p.aoMap.channel),lightMapUv:fe&&f(p.lightMap.channel),bumpMapUv:Fe&&f(p.bumpMap.channel),normalMapUv:Me&&f(p.normalMap.channel),displacementMapUv:ot&&f(p.displacementMap.channel),emissiveMapUv:Xe&&f(p.emissiveMap.channel),metalnessMapUv:mt&&f(p.metalnessMap.channel),roughnessMapUv:wt&&f(p.roughnessMap.channel),anisotropyMapUv:rt&&f(p.anisotropyMap.channel),clearcoatMapUv:T&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:W&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(p.sheenRoughnessMap.channel),specularMapUv:te&&f(p.specularMap.channel),specularColorMapUv:be&&f(p.specularColorMap.channel),specularIntensityMapUv:Be&&f(p.specularIntensityMap.channel),transmissionMapUv:I&&f(p.transmissionMap.channel),thicknessMapUv:K&&f(p.thicknessMap.channel),alphaMapUv:pe&&f(p.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Me||It),vertexNormals:!!z.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(je||pe),fog:!!B,useFog:p.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||z.attributes.normal===void 0&&Me===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ue,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:je&&p.map.isVideoTexture===!0&&At.getTransfer(p.map.colorSpace)===Ot,decodeVideoTextureEmissive:Xe&&p.emissiveMap.isVideoTexture===!0&&At.getTransfer(p.emissiveMap.colorSpace)===Ot,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===kn,flipSided:p.side===_n,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Je&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&p.extensions.multiDraw===!0||Gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function v(p){let E=[];if(p.shaderID?E.push(p.shaderID):(E.push(p.customVertexShaderID),E.push(p.customFragmentShaderID)),p.defines!==void 0)for(let L in p.defines)E.push(L),E.push(p.defines[L]);return p.isRawShaderMaterial===!1&&(g(E,p),x(E,p)),E.push(p.customProgramCacheKey),E.join()}function g(p,E){p.push(E.precision),p.push(E.outputColorSpace),p.push(E.envMapMode),p.push(E.envMapPMREM),p.push(E.envMapMaxLod),p.push(E.envMapSize),p.push(E.mapUv),p.push(E.alphaMapUv),p.push(E.lightMapUv),p.push(E.aoMapUv),p.push(E.bumpMapUv),p.push(E.normalMapUv),p.push(E.displacementMapUv),p.push(E.emissiveMapUv),p.push(E.metalnessMapUv),p.push(E.roughnessMapUv),p.push(E.anisotropyMapUv),p.push(E.clearcoatMapUv),p.push(E.clearcoatNormalMapUv),p.push(E.clearcoatRoughnessMapUv),p.push(E.diffuseRoughnessMapUv),p.push(E.iridescenceMapUv),p.push(E.iridescenceThicknessMapUv),p.push(E.sheenColorMapUv),p.push(E.sheenRoughnessMapUv),p.push(E.specularMapUv),p.push(E.specularColorMapUv),p.push(E.specularIntensityMapUv),p.push(E.transmissionMapUv),p.push(E.thicknessMapUv),p.push(E.combine),p.push(E.fogExp2),p.push(E.sizeAttenuation),p.push(E.morphTargetsCount),p.push(E.numSunLights),p.push(E.numDirLights),p.push(E.numPointLights),p.push(E.numSpotLights),p.push(E.numSpotLightMaps),p.push(E.numHemiLights),p.push(E.numRectAreaLights),p.push(E.numSunLightShadows),p.push(E.numDirLightShadows),p.push(E.numPointLightShadows),p.push(E.numSpotLightShadows),p.push(E.numSpotLightShadowsWithMaps),p.push(E.numLightProbeGrids),p.push(E.shadowMapType),p.push(E.toneMapping),p.push(E.numClippingPlanes),p.push(E.numClipIntersection),p.push(E.depthPacking)}function x(p,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let E=d[p.type],L;if(E){let R=Li[E];L=Qi.clone(R.uniforms)}else L=p.uniforms;return L}function b(p,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new P_(i,E,p,s),c.push(L),h.set(E,L)),L}function S(p){if(--p.usedTimes===0){let E=c.indexOf(p);c[E]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:w}}function N_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function af(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function of(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,g,x){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:x},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=x),e++,_}function l(d,f,m,v,g,x,_){_.reversedDepth===!0&&(g=-g);let b=o(d,f,m,v,g,x);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function c(d,f,m,v,g,x){let _=o(d,f,m,v,g,x);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||U_),n.length>1&&n.sort(f||af),s.length>1&&s.sort(f||af)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function F_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new of,i.set(n,[a])):s>=r.length?(a=new of,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function O_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Qe};break;case"SpotLight":t={position:new N,direction:new N,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function B_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var z_=0;function H_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function k_(i){let e=new O_,t=B_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Bt,a=new Bt;function o(c){let h=0,u=0,d=0,f=0,m=0,v=0,g=0,x=0,_=0,b=0,S=0,A=0,w=0,p=0,E=0,L=0;c.sort(H_);for(let D=0,O=c.length;D<O;D++){let B=c[D],z=B.color,k=B.intensity,J=B.distance,q=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===xs?q=B.shadow.map.texture:q=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=z.r*k,u+=z.g*k,d+=z.b*k;else if(B.isSunLight){let ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,ae=t.get(B);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=ae,n.sunShadowMap[m]=q;let Ae=Z.getViewportCount();for(let Ue=0;Ue<Ae;Ue++)n.sunShadowMatrix[v+Ue]=Z.getMatrix(Ue),n.sunShadowCascade[v+Ue]=Z._cascadeData[Ue];v+=Ae,m++}n.sun[f]=ie,f++}else if(B.isDirectionalLight){let ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,ae=t.get(B);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,n.directionalShadow[g]=ae,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=B.shadow.matrix,A++}n.directional[g]=ie,g++}else if(B.isSpotLight){let ie=e.get(B);ie.position.setFromMatrixPosition(B.matrixWorld),ie.color.copy(z).multiplyScalar(k),ie.distance=J,ie.coneCos=Math.cos(B.angle),ie.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ie.decay=B.decay,n.spot[_]=ie;let Z=B.shadow;if(B.map&&(n.spotLightMap[E]=B.map,E++,Z.updateMatrices(B),B.castShadow&&L++),n.spotLightMatrix[_]=Z.matrix,B.castShadow){let ae=t.get(B);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,n.spotShadow[_]=ae,n.spotShadowMap[_]=q,p++}_++}else if(B.isRectAreaLight){let ie=e.get(B);ie.color.copy(z).multiplyScalar(k),ie.halfWidth.set(B.width*.5,0,0),ie.halfHeight.set(0,B.height*.5,0),n.rectArea[b]=ie,b++}else if(B.isPointLight){let ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),ie.distance=B.distance,ie.decay=B.decay,B.castShadow){let Z=B.shadow,ae=t.get(B);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,ae.shadowCameraNear=Z.camera.near,ae.shadowCameraFar=Z.camera.far,n.pointShadow[x]=ae,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=B.shadow.matrix,w++}n.point[x]=ie,x++}else if(B.isHemisphereLight){let ie=e.get(B);ie.skyColor.copy(B.color).multiplyScalar(k),ie.groundColor.copy(B.groundColor).multiplyScalar(k),n.hemi[S]=ie,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==w||R.numSpotShadows!==p||R.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=x,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=g,R.pointLength=x,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=w,R.numSpotShadows=p,R.numSpotMaps=E,n.version=z_++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,g=0,x=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let S=c[_];if(S.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),u++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),d++}else if(S.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function lf(i){let e=new k_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function G_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lf(i),e.set(s,[o])):r>=a.length?(o=new lf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,X_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],q_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],cf=new Bt,Da=new N,Hh=new N;function Y_(i,e,t){let n=new Ns,s=new ce,r=new ce,a=new kt,o=new jo,l=new el,c={},h=t.maxTextureSize,u={[ms]:_n,[_n]:ms,[kn]:kn},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:V_,fragmentShader:W_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new an;m.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new De(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let x=this.type;this.render=function(w,p,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===ed&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Zi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=x!==this.type;B&&p.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=w.length;z<k;z++){let J=w[z],q=J.shadow;if(q===void 0){at("WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ie=q.getFrameExtents();s.multiply(ie),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,q.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Z,q.map===null||B===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===wr){if(J.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new sn(s.x,s.y,{format:xs,type:cn,minFilter:In,magFilter:In,generateMipmaps:!1}),q.map.texture.name=J.name+".shadowMap",q.map.depthTexture=new $i(s.x,s.y,Nn),q.map.depthTexture.name=J.name+".shadowMapDepth",q.map.depthTexture.format=Ei,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn}else J.isPointLight?(q.map=new Ua(s.x),q.map.depthTexture=new la(s.x,xi)):(q.map=new sn(s.x,s.y),q.map.depthTexture=new $i(s.x,s.y,xi)),q.map.depthTexture.name=J.name+".shadowMap",q.map.depthTexture.format=Ei,this.type===wa?(q.map.depthTexture.compareFunction=Z?wh:bh,q.map.depthTexture.minFilter=In,q.map.depthTexture.magFilter=In):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=nn,q.map.depthTexture.magFilter=nn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ae=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();J.isPointLight!==!0&&q.updateMatrices(J,E);let Ae=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let Ue=0;Ue<ae;Ue++){let st=q.getCamera(Ue);if(J.isPointLight){let j=q.camera,Re=q.matrix,Oe=J.distance||j.far;Oe!==j.far&&(j.far=Oe,j.updateProjectionMatrix()),Da.setFromMatrixPosition(J.matrixWorld),j.position.copy(Da),Hh.copy(j.position),Hh.add(X_[Ue]),j.up.copy(q_[Ue]),j.lookAt(Hh),j.updateMatrixWorld(),Re.makeTranslation(-Da.x,-Da.y,-Da.z),cf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q._frustum.setFromProjectionMatrix(cf,j.coordinateSystem,j.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Ue),i.clear();else{Ue===0&&(i.setRenderTarget(q.map),i.clear());let j=q.getViewport(Ue);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(a)}n=q.getFrustum(Ue),S(p,E,st,J,Ae,this.type)}q.isPointLightShadow!==!0&&this.type===wr&&_(q,E),q.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(L,R,D)};function _(w,p){let E=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new sn(s.x,s.y,{format:xs,type:cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,E,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,E,f,v,null)}function b(w,p,E,L){let R=null,D=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=R.uuid,B=p.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let k=z[B];k===void 0&&(k=R.clone(),z[B]=k,p.addEventListener("dispose",A)),R=k}if(R.visible=p.visible,R.wireframe=p.wireframe,L===wr?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=E}return R}function S(w,p,E,L,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===wr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let z=e.update(w),k=w.material;if(Array.isArray(k)){let J=z.groups;for(let q=0,ie=J.length;q<ie;q++){let Z=J[q],ae=k[Z.materialIndex];if(ae&&ae.visible){let Ae=b(w,ae,L,D);w.onBeforeShadow(i,w,p,E,z,Ae,Z),i.renderBufferDirect(E,null,z,Ae,w,Z),w.onAfterShadow(i,w,p,E,z,Ae,Z)}}}else if(k.visible){let J=b(w,k,L,D);w.onBeforeShadow(i,w,p,E,z,J,null),i.renderBufferDirect(E,null,z,J,w,null),w.onAfterShadow(i,w,p,E,z,J,null)}}let B=w.children;for(let z=0,k=B.length;z<k;z++)S(B[z],p,E,L,R,D)}function A(w){w.target.removeEventListener("dispose",A);for(let E in c){let L=c[E],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function $_(i,e){function t(){let I=!1,K=new kt,oe=null,pe=new kt(0,0,0,0);return{setMask:function(Pe){oe!==Pe&&!I&&(i.colorMask(Pe,Pe,Pe,Pe),oe=Pe)},setLocked:function(Pe){I=Pe},setClear:function(Pe,Le,Je,re,dt){dt===!0&&(Pe*=re,Le*=re,Je*=re),K.set(Pe,Le,Je,re),pe.equals(K)===!1&&(i.clearColor(Pe,Le,Je,re),pe.copy(K))},reset:function(){I=!1,oe=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,K=!1,oe=null,pe=null,Pe=null;return{setReversed:function(Le){if(K!==Le){let Je=e.get("EXT_clip_control");Le?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),K=Le;let re=Pe;Pe=null,this.setClear(re)}},getReversed:function(){return K},setTest:function(Le){Le?Ce(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(Le){oe!==Le&&!I&&(i.depthMask(Le),oe=Le)},setFunc:function(Le){if(K&&(Le=Nd[Le]),pe!==Le){switch(Le){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Le}},setLocked:function(Le){I=Le},setClear:function(Le){Pe!==Le&&(Pe=Le,K&&(Le=1-Le),i.clearDepth(Le))},reset:function(){I=!1,oe=null,pe=null,Pe=null,K=!1}}}function s(){let I=!1,K=null,oe=null,pe=null,Pe=null,Le=null,Je=null,re=null,dt=null;return{setTest:function(He){I||(He?Ce(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(He){K!==He&&!I&&(i.stencilMask(He),K=He)},setFunc:function(He,ue,ft){(oe!==He||pe!==ue||Pe!==ft)&&(i.stencilFunc(He,ue,ft),oe=He,pe=ue,Pe=ft)},setOp:function(He,ue,ft){(Le!==He||Je!==ue||re!==ft)&&(i.stencilOp(He,ue,ft),Le=He,Je=ue,re=ft)},setLocked:function(He){I=He},setClear:function(He){dt!==He&&(i.clearStencil(He),dt=He)},reset:function(){I=!1,K=null,oe=null,pe=null,Pe=null,Le=null,Je=null,re=null,dt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,g=!1,x=null,_=null,b=null,S=null,A=null,w=null,p=null,E=new Qe(0,0,0),L=0,R=!1,D=null,O=null,B=null,z=null,k=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ie=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=ie>=1):Z.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=ie>=2);let ae=null,Ae={},Ue=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),j=new kt().fromArray(Ue),Re=new kt().fromArray(st);function Oe(I,K,oe,pe){let Pe=new Uint8Array(4),Le=i.createTexture();i.bindTexture(I,Le),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<oe;Je++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(K+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Le}let Ze={};Ze[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(i.DEPTH_TEST),a.setFunc(hr),Me(!1),ot(nh),Ce(i.CULL_FACE),fe(Zi);function Ce(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function qe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Gt(I,K){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[I]===K?!1:(i.bindFramebuffer(I,K),d[I]=K,!0)}function je(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function pt(I,K){let oe=m,pe=!1;if(I){oe=f.get(K),oe===void 0&&(oe=[],f.set(K,oe));let Pe=I.textures;if(oe.length!==Pe.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,Je=Pe.length;Le<Je;Le++)oe[Le]=i.COLOR_ATTACHMENT0+Le;oe.length=Pe.length,pe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,pe=!0);pe&&i.drawBuffers(oe)}function St(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let se={[Bs]:i.FUNC_ADD,[nd]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};se[sd]=i.MIN,se[rd]=i.MAX;let xe={[ad]:i.ZERO,[od]:i.ONE,[ld]:i.SRC_COLOR,[rh]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[hd]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(I,K,oe,pe,Pe,Le,Je,re,dt,He){if(I===Zi){g===!0&&(qe(i.BLEND),g=!1);return}if(g===!1&&(Ce(i.BLEND),g=!0),I!==td){if(I!==x||He!==R){if((_!==Bs||A!==Bs)&&(i.blendEquation(i.FUNC_ADD),_=Bs,A=Bs),He)switch(I){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFunc(i.ONE,i.ONE);break;case ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",I);break}else switch(I){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ih:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",I);break}b=null,S=null,w=null,p=null,E.set(0,0,0),L=0,x=I,R=He}return}Pe=Pe||K,Le=Le||oe,Je=Je||pe,(K!==_||Pe!==A)&&(i.blendEquationSeparate(se[K],se[Pe]),_=K,A=Pe),(oe!==b||pe!==S||Le!==w||Je!==p)&&(i.blendFuncSeparate(xe[oe],xe[pe],xe[Le],xe[Je]),b=oe,S=pe,w=Le,p=Je),(re.equals(E)===!1||dt!==L)&&(i.blendColor(re.r,re.g,re.b,dt),E.copy(re),L=dt),x=I,R=!1}function Fe(I,K){I.side===kn?qe(i.CULL_FACE):Ce(i.CULL_FACE);let oe=I.side===_n;K&&(oe=!oe),Me(oe),I.blending===Er&&I.transparent===!1?fe(Zi):fe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pe=I.stencilWrite;o.setTest(pe),pe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ce(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function ot(I){I!==Qu?(Ce(i.CULL_FACE),I!==O&&(I===nh?i.cullFace(i.BACK):I===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),O=I}function Xe(I){I!==B&&(q&&i.lineWidth(I),B=I)}function mt(I,K,oe){I?(Ce(i.POLYGON_OFFSET_FILL),(z!==K||k!==oe)&&(z=K,k=oe,a.getReversed()&&(K=-K,oe=-oe),i.polygonOffset(K,oe))):qe(i.POLYGON_OFFSET_FILL)}function wt(I){I?Ce(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function It(I){I===void 0&&(I=i.TEXTURE0+J-1),ae!==I&&(i.activeTexture(I),ae=I)}function F(I,K,oe){oe===void 0&&(ae===null?oe=i.TEXTURE0+J-1:oe=ae);let pe=Ae[oe];pe===void 0&&(pe={type:void 0,texture:void 0},Ae[oe]=pe),(pe.type!==I||pe.texture!==K)&&(ae!==oe&&(i.activeTexture(oe),ae=oe),i.bindTexture(I,K||Ze[I]),pe.type=I,pe.texture=K)}function ln(){let I=Ae[ae];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function _e(){try{i.texSubImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function qt(){try{i.texSubImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function T(){try{i.texStorage2D(...arguments)}catch(I){it("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){it("WebGLState:",I)}}function H(){try{i.texImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function le(){try{i.texImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function W(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ge(I,K){u[I]!==K&&(i.pixelStorei(I,K),u[I]=K)}function Te(I){j.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function ee(I){Re.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Re.copy(I))}function te(I,K){let oe=c.get(K);oe===void 0&&(oe=new WeakMap,c.set(K,oe));let pe=oe.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(K,I.name),i.uniformBlockBinding(K,pe,pe),oe.set(I,pe))}function be(I,K,oe){let Pe=c.get(K).get(I);l[Pe]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,oe),l[Pe]=oe)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ae=null,Ae={},d={},l={},f=new WeakMap,m=[],v=null,g=!1,x=null,_=null,b=null,S=null,A=null,w=null,p=null,E=new Qe(0,0,0),L=0,R=!1,D=null,O=null,B=null,z=null,k=null,j.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ce,disable:qe,bindFramebuffer:Gt,getBoundFramebuffer:je,drawBuffers:pt,useProgram:St,setBlending:fe,setMaterial:Fe,setFlipSided:Me,setCullFace:ot,setLineWidth:Xe,setPolygonOffset:mt,setScissorTest:wt,activeTexture:It,bindTexture:F,unbindTexture:ln,compressedTexImage2D:gt,compressedTexImage3D:zt,texImage2D:H,texImage3D:le,pixelStorei:ge,getParameter:W,updateUBOMapping:te,uniformBlockBinding:be,texStorage2D:T,texStorage3D:y,texSubImage2D:_e,texSubImage3D:qt,compressedTexSubImage2D:et,compressedTexSubImage3D:rt,scissor:Te,viewport:ee,reset:Be}}function Z_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(T=>m.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,y){return g?new OffscreenCanvas(T,y):ea("canvas")}function _(T,y,H){let le=1,W=rt(T);if((W.width>H||W.height>H)&&(le=H/Math.max(W.width,W.height)),le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ge=Math.floor(le*W.width),Te=Math.floor(le*W.height);d===void 0&&(d=x(ge,Te));let ee=y?x(ge,Te):d;return ee.width=ge,ee.height=Te,ee.getContext("2d").drawImage(T,0,0,ge,Te),at("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+ge+"x"+Te+")."),ee}else return"data"in T&&at("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),T;return T}function b(T){return T.type===Nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function S(T){i.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,y,H,le,W,ge=!1){if(T!==null){if(i[T]!==void 0)return i[T];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Te;le&&(Te=e.get("EXT_texture_norm16"),Te||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=y;if(y===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8),H===i.UNSIGNED_SHORT&&Te&&(ee=Te.R16_EXT),H===i.SHORT&&Te&&(ee=Te.R16_SNORM_EXT)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),y===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8),H===i.UNSIGNED_SHORT&&Te&&(ee=Te.RG16_EXT),H===i.SHORT&&Te&&(ee=Te.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_SHORT&&Te&&(ee=Te.RGB16_EXT),H===i.SHORT&&Te&&(ee=Te.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),y===i.RGBA){let te=ge?Qr:At.getTransfer(W);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=te===Ot?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Te&&(ee=Te.RGBA16_EXT),H===i.SHORT&&Te&&(ee=Te.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function p(T,y){let H;return T?y===null||y===xi||y===Hs?H=i.DEPTH24_STENCIL8:y===Nn?H=i.DEPTH32F_STENCIL8:y===Tr&&(H=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xi||y===Hs?H=i.DEPTH_COMPONENT24:y===Nn?H=i.DEPTH_COMPONENT32F:y===Tr&&(H=i.DEPTH_COMPONENT16),H}function E(T,y){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==nn&&T.minFilter!==In?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function L(T){let y=new WeakRef(T);n.get(T).__ref=y,m.add(y),v.register(T,y,y)}function R(T){let y=n.get(T).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function D(T){B(T.target)}function O(T){z(T.target)}function B(T){T.removeEventListener("dispose",D),R(T),J(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function z(T){T.removeEventListener("dispose",O),R(T),ie(T)}function k(){for(let T of m){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?z(y):B(y))}m.clear(),u.clear()}function J(T){let y=n.get(T);if(y.__webglInit===void 0)return;let H=T.source,le=f.get(H);if(le){let W=le[y.__cacheKey];W.usedTimes--,W.usedTimes===0&&q(T),Object.keys(le).length===0&&f.delete(H)}n.remove(T)}function q(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let H=T.source,le=f.get(H);delete le[y.__cacheKey],a.memory.textures--}function ie(T){let y=n.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&B(H),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let ge=0;ge<y.__webglFramebuffer[W].length;ge++)i.deleteFramebuffer(y.__webglFramebuffer[W][ge]);else i.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)i.deleteFramebuffer(y.__webglFramebuffer[W]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let le=T.textures;for(let W=0,ge=le.length;W<ge;W++){let Te=n.get(le[W]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(le[W])}n.remove(T)}let Z=0;function ae(){Z=0}function Ae(){return Z}function Ue(T){Z=T}function st(){let T=Z;return T>=s.maxTextures&&at("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,T}function j(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function Re(T,y){let H=n.get(T);if(T.isVideoTexture&&qt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let le=T.image;if(le===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(H,T,y);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function Oe(T,y){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){fe(H,T,y);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function Ze(T,y){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){fe(H,T,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function Ce(T,y){let H=n.get(T);if(T.version>0&&H.__version!==T.version){Fe(H,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let qe={[ur]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},Gt={[nn]:i.NEAREST,[fl]:i.NEAREST_MIPMAP_NEAREST,[gh]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Md]:i.LINEAR_MIPMAP_NEAREST,[zs]:i.LINEAR_MIPMAP_LINEAR},je={[Ed]:i.NEVER,[Eh]:i.ALWAYS,[Td]:i.LESS,[bh]:i.LEQUAL,[Ad]:i.EQUAL,[wh]:i.GEQUAL,[Rd]:i.GREATER,[Cd]:i.NOTEQUAL};function pt(T,y){let H=y.magFilter,le=y.minFilter;if(y.type===Nn&&y.format!==Ei&&y.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((H!==nn||le!==nn&&le!==fl)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=nn,le=le!==nn&&le!==In&&y.mipmaps.length>0?fl:nn),i.texParameteri(T,i.TEXTURE_WRAP_S,qe[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,qe[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,qe[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Gt[H]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Gt[le]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,je[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==gh&&y.minFilter!==zs||y.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function St(T,y){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",D),L(y));let le=y.source,W=f.get(le);W===void 0&&(W={},f.set(le,W));let ge=j(y);if(ge!==T.__cacheKey){W[ge]===void 0&&(W[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),W[ge].usedTimes++;let Te=W[T.__cacheKey];Te!==void 0&&(W[T.__cacheKey].usedTimes--,Te.usedTimes===0&&q(y)),T.__cacheKey=ge,T.__webglTexture=W[ge].texture}return H}function se(T,y,H){return Math.floor(Math.floor(T/H)/y)}function xe(T,y,H,le){let ge=T.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,le,y.data);else{ge.sort((Be,I)=>Be.start-I.start);let Te=0;for(let Be=1;Be<ge.length;Be++){let I=ge[Te],K=ge[Be],oe=I.start+I.count,pe=se(K.start,y.width,4),Pe=se(I.start,y.width,4);K.start<=oe+1&&pe===Pe&&se(K.start+K.count-1,y.width,4)===pe?I.count=Math.max(I.count,K.start+K.count-I.start):(++Te,ge[Te]=K)}ge.length=Te+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Be=0,I=ge.length;Be<I;Be++){let K=ge[Be],oe=Math.floor(K.start/4),pe=Math.ceil(K.count/4),Pe=oe%y.width,Le=Math.floor(oe/y.width),Je=pe,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,Pe,Le,Je,re,H,le,y.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function fe(T,y,H){let le=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=i.TEXTURE_3D);let W=St(T,y),ge=y.source;t.bindTexture(le,T.__webglTexture,i.TEXTURE0+H);let Te=n.get(ge);if(ge.version!==Te.__version||W===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let re=At.getPrimaries(At.workingColorSpace),dt=y.colorSpace===Ki?null:At.getPrimaries(y.colorSpace),He=y.colorSpace===Ki||re===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let te=_(y.image,!1,s.maxTextureSize);te=et(y,te);let be=r.convert(y.format,y.colorSpace),Be=r.convert(y.type),I=w(y.internalFormat,be,Be,y.normalized,y.colorSpace,y.isVideoTexture);pt(le,y);let K,oe=y.mipmaps,pe=y.isVideoTexture!==!0,Pe=Te.__version===void 0||W===!0,Le=ge.dataReady,Je=E(y,te);if(y.isDepthTexture)I=p(y.format===Pi,y.type),Pe&&(pe?t.texStorage2D(i.TEXTURE_2D,1,I,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,be,Be,null));else if(y.isDataTexture)if(oe.length>0){pe&&Pe&&t.texStorage2D(i.TEXTURE_2D,Je,I,oe[0].width,oe[0].height);for(let re=0,dt=oe.length;re<dt;re++)K=oe[re],pe?Le&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,be,Be,K.data):t.texImage2D(i.TEXTURE_2D,re,I,K.width,K.height,0,be,Be,K.data);y.generateMipmaps=!1}else pe?(Pe&&t.texStorage2D(i.TEXTURE_2D,Je,I,te.width,te.height),Le&&xe(y,te,be,Be)):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,be,Be,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pe&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,oe[0].width,oe[0].height,te.depth);for(let re=0,dt=oe.length;re<dt;re++)if(K=oe[re],y.format!==_i)if(be!==null)if(pe){if(Le)if(y.layerUpdates.size>0){let He=Dh(K.width,K.height,y.format,y.type);for(let ue of y.layerUpdates){let ft=K.data.subarray(ue*He/K.data.BYTES_PER_ELEMENT,(ue+1)*He/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ue,K.width,K.height,1,be,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,te.depth,be,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,I,K.width,K.height,te.depth,0,K.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,te.depth,be,Be,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,I,K.width,K.height,te.depth,0,be,Be,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pe&&Pe&&t.texStorage2D(i.TEXTURE_2D,Je,I,oe[0].width,oe[0].height);for(let re=0,dt=oe.length;re<dt;re++)K=oe[re],y.format!==_i?be!==null?pe?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,be,K.data):t.compressedTexImage2D(i.TEXTURE_2D,re,I,K.width,K.height,0,K.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Le&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,be,Be,K.data):t.texImage2D(i.TEXTURE_2D,re,I,K.width,K.height,0,be,Be,K.data)}else if(y.isDataArrayTexture)if(pe){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,te.width,te.height,te.depth),Le)if(y.layerUpdates.size>0){let re=Dh(te.width,te.height,y.format,y.type);for(let dt of y.layerUpdates){let He=te.data.subarray(dt*re/te.data.BYTES_PER_ELEMENT,(dt+1)*re/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,te.width,te.height,1,be,Be,He)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,be,Be,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,te.width,te.height,te.depth,0,be,Be,te.data);else if(y.isData3DTexture)pe?(Pe&&t.texStorage3D(i.TEXTURE_3D,Je,I,te.width,te.height,te.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,be,Be,te.data)):t.texImage3D(i.TEXTURE_3D,0,I,te.width,te.height,te.depth,0,be,Be,te.data);else if(y.isFramebufferTexture){if(Pe)if(pe)t.texStorage2D(i.TEXTURE_2D,Je,I,te.width,te.height);else{let re=te.width,dt=te.height;for(let He=0;He<Je;He++)t.texImage2D(i.TEXTURE_2D,He,I,re,dt,0,be,Be,null),re>>=1,dt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==re){re.appendChild(te),u.add(y),re.onpaint=ft=>{let Kt=ft.changedElements;for(let Fn of u)Kt.includes(Fn.image)&&(Fn.needsUpdate=!0)},re.requestPaint();return}let dt;try{dt=re.getElementImageDefaultSize(te)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;re.requestPaint();return}let He=Math.ceil(dt.width),ue=Math.ceil(dt.height);if(He===0||ue===0)return;(Pe||T.__width!==He||T.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=He,T.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:He,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(pe&&Pe){let re=rt(oe[0]);t.texStorage2D(i.TEXTURE_2D,Je,I,re.width,re.height)}for(let re=0,dt=oe.length;re<dt;re++)K=oe[re],pe?Le&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,be,Be,K):t.texImage2D(i.TEXTURE_2D,re,I,be,Be,K);y.generateMipmaps=!1}else if(pe){if(Pe){let re=rt(te);t.texStorage2D(i.TEXTURE_2D,Je,I,re.width,re.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Be,te)}else t.texImage2D(i.TEXTURE_2D,0,I,be,Be,te);b(y)&&y.mipmapsAutoUpdate===!0&&S(le),Te.__version=ge.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Fe(T,y,H){if(y.image.length!==6)return;let le=St(T,y),W=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);let ge=n.get(W);if(W.version!==ge.__version||le===!0){t.activeTexture(i.TEXTURE0+H);let Te=At.getPrimaries(At.workingColorSpace),ee=y.colorSpace===Ki?null:At.getPrimaries(y.colorSpace),te=y.colorSpace===Ki||Te===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let be=y.isCompressedTexture||y.image[0].isCompressedTexture,Be=y.image[0]&&y.image[0].isDataTexture,I=[];for(let ue=0;ue<6;ue++)!be&&!Be?I[ue]=_(y.image[ue],!0,s.maxCubemapSize):I[ue]=Be?y.image[ue].image:y.image[ue],I[ue]=et(y,I[ue]);let K=I[0],oe=r.convert(y.format,y.colorSpace),pe=r.convert(y.type),Pe=w(y.internalFormat,oe,pe,y.normalized,y.colorSpace),Le=y.isVideoTexture!==!0,Je=ge.__version===void 0||le===!0,re=W.dataReady,dt=E(y,K);pt(i.TEXTURE_CUBE_MAP,y);let He;if(y.isDepthTexture){if(Pe=p(y.format===Pi,y.type),Je)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,K.width,K.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Pe,K.width,K.height,0,oe,pe,null)}else if(be){Le&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Pe,K.width,K.height);for(let ue=0;ue<6;ue++){He=I[ue].mipmaps;for(let ft=0;ft<He.length;ft++){let Kt=He[ft];y.format!==_i?oe!==null?Le?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ft,0,0,Kt.width,Kt.height,oe,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ft,Pe,Kt.width,Kt.height,0,Kt.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ft,0,0,Kt.width,Kt.height,oe,pe,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ft,Pe,Kt.width,Kt.height,0,oe,pe,Kt.data)}}}else{if(He=y.mipmaps,Le&&Je){He.length>0&&dt++;let ue=rt(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Pe,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Be){Le?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,I[ue].width,I[ue].height,oe,pe,I[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Pe,I[ue].width,I[ue].height,0,oe,pe,I[ue].data);for(let ft=0;ft<He.length;ft++){let Fn=He[ft].image[ue].image;Le?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ft+1,0,0,Fn.width,Fn.height,oe,pe,Fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ft+1,Pe,Fn.width,Fn.height,0,oe,pe,Fn.data)}}else{Le?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,oe,pe,I[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Pe,oe,pe,I[ue]);for(let ft=0;ft<He.length;ft++){let Kt=He[ft];Le?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ft+1,0,0,oe,pe,Kt.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ft+1,Pe,oe,pe,Kt.image[ue])}}}b(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ge.__version=W.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Me(T,y,H,le,W,ge){let Te=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),te=w(H.internalFormat,Te,ee,H.normalized,H.colorSpace),be=n.get(y),Be=n.get(H);if(Be.__renderTarget=y,!be.__hasExternalTextures){let I=Math.max(1,y.width>>ge),K=Math.max(1,y.height>>ge);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?t.texImage3D(W,ge,te,I,K,y.depth,0,Te,ee,null):t.texImage2D(W,ge,te,I,K,0,Te,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),_e(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,W,Be.__webglTexture,0,zt(y)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,W,Be.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(T,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let le=y.depthTexture,W=le&&le.isDepthTexture?le.type:null,ge=p(y.stencilBuffer,W),Te=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(y),ge,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(y),ge,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ge,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,T)}else{let le=y.textures;for(let W=0;W<le.length;W++){let ge=le[W],Te=r.convert(ge.format,ge.colorSpace),ee=r.convert(ge.type),te=w(ge.internalFormat,Te,ee,ge.normalized,ge.colorSpace);_e(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(y),te,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(y),te,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,te,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(T,y,H){let le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(y.depthTexture);W.__renderTarget=y;let ge=le?y.depthTexture.image[0]:y.depthTexture.image;(!W.__webglTexture||ge.width!==y.width||ge.height!==y.height)&&(ge.width=y.width,ge.height=y.height,y.depthTexture.needsUpdate=!0),le?Ce(y.depthTexture,0):Re(y.depthTexture,0);let Te=W.__webglTexture,ee=zt(y),te=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,be=y.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ei)_e(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,te,Te,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,be,te,Te,0);else if(y.depthTexture.format===Pi)_e(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,te,Te,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,be,te,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(T){let y=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let W=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",W)};le.addEventListener("dispose",W),y.__depthDisposeCallback=W}y.__boundDepthTexture=le}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let le=0;le<6;le++)Xe(y.__webglFramebuffer[le],T,le);else T.texture.mipmaps.length>0?Xe(y.__webglFramebuffer[0],T,0):Xe(y.__webglFramebuffer,T,0);else if(H){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=i.createRenderbuffer(),ot(y.__webglDepthbuffer[le],T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,ge)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ot(y.__webglDepthbuffer,T,!1);else{let W=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(T,y,H){let le=n.get(T);y!==void 0&&Me(le.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&mt(T)}function It(T){let y=T.texture,H=n.get(T),le=n.get(y);T.addEventListener("dispose",O),L(T);let W=T.textures,ge=T.isWebGLCubeRenderTarget===!0,Te=W.length>1;if(Te||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=y.version,a.memory.textures++),ge){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let te=0;te<y.mipmaps.length;te++)H.__webglFramebuffer[ee][te]=i.createFramebuffer()}else H.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<y.mipmaps.length;ee++)H.__webglFramebuffer[ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ee=0,te=W.length;ee<te;ee++){let be=n.get(W[ee]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&_e(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<W.length;ee++){let te=W[ee];H.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let be=r.convert(te.format,te.colorSpace),Be=r.convert(te.type),I=w(te.internalFormat,be,Be,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),K=zt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,I,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),pt(i.TEXTURE_CUBE_MAP,y);for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)Me(H.__webglFramebuffer[ee][te],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Me(H.__webglFramebuffer[ee],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);b(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ee=0,te=W.length;ee<te;ee++){let be=W[ee],Be=n.get(be),I=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Be.__webglTexture),pt(I,be),Me(H.__webglFramebuffer,T,be,i.COLOR_ATTACHMENT0+ee,I,0),b(be)&&S(I)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,le.__webglTexture),pt(ee,y),y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)Me(H.__webglFramebuffer[te],T,y,i.COLOR_ATTACHMENT0,ee,te);else Me(H.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,ee,0);b(y)?S(ee):y.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&mt(T)}function F(T){let y=T.textures;for(let H=0,le=y.length;H<le;H++){let W=y[H];if(b(W)&&W.mipmapsAutoUpdate===!0){let ge=A(T),Te=n.get(W).__webglTexture;t.bindTexture(ge,Te),S(ge),t.unbindTexture()}}}let ln=[];function gt(T){if(T.samples>0){if(_e(T)===!1){let y=T.textures,H=T.width,le=T.height,W=i.COLOR_BUFFER_BIT,ge=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(T),ee=y.length>1;if(ee)for(let be=0;be<y.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<y.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let Be=n.get(y[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,H,le,0,0,H,le,W,i.NEAREST),l===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ln.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let be=0;be<y.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let Be=n.get(y[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function zt(T){return Math.min(s.maxSamples,T.samples)}function _e(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function qt(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function et(T,y){let H=T.colorSpace,le=T.format,W=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Ds&&H!==Ki&&(At.getTransfer(H)===Ot?(le!==_i||W!==Kn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",H)),y}function rt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=ae,this.getTextureUnits=Ae,this.setTextureUnits=Ue,this.setTexture2D=Re,this.setTexture2DArray=Oe,this.setTexture3D=Ze,this.setTextureCube=Ce,this.rebindTextures=wt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=_e,this.dispose=k}function J_(i,e){function t(n,s=Ki){let r,a=At.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===_i)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===xl)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(a===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===bl||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Ia||n===Pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Tl)return a===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Hl||n===kl||n===Gl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===ql||n===Yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return a===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Zl||n===La||n===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:K_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new $h,x={},_=t.getContextAttributes(),b=null,S=null,A=[],w=[],p=new ce,E=null,L=null,R=new Pn;R.viewport=new kt;let D=new Pn;D.viewport=new kt;let O=[R,D],B=new ul,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Re=A[j];return Re===void 0&&(Re=new pr,A[j]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(j){let Re=A[j];return Re===void 0&&(Re=new pr,A[j]=Re),Re.getGripSpace()},this.getHand=function(j){let Re=A[j];return Re===void 0&&(Re=new pr,A[j]=Re),Re.getHandSpace()};function J(j){let Re=w.indexOf(j.inputSource);if(Re===-1)return;let Oe=A[Re];Oe!==void 0&&(Oe.update(j.inputSource,j.frame,c||a),Oe.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ie);for(let j=0;j<A.length;j++){let Re=w[j];Re!==null&&(w[j]=null,A[j].disconnect(Re))}z=null,k=null,g.reset();for(let j in x)delete x[j];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,S=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(p.width,p.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Ze=null,Ce=null;_.depth&&(Ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=_.stencil?Pi:Ei,Ze=_.stencil?Hs:xi);let qe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new sn(d.textureWidth,d.textureHeight,{format:_i,type:Kn,depthTexture:new $i(d.textureWidth,d.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new sn(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(j){for(let Re=0;Re<j.removed.length;Re++){let Oe=j.removed[Re],Ze=w.indexOf(Oe);Ze>=0&&(w[Ze]=null,A[Ze].disconnect(Oe))}for(let Re=0;Re<j.added.length;Re++){let Oe=j.added[Re],Ze=w.indexOf(Oe);if(Ze===-1){for(let qe=0;qe<A.length;qe++)if(qe>=w.length){w.push(Oe),Ze=qe;break}else if(w[qe]===null){w[qe]=Oe,Ze=qe;break}if(Ze===-1)break}let Ce=A[Ze];Ce&&Ce.connect(Oe)}}function Z(j,Re){Re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Re=j.near,Oe=j.far;g.texture!==null&&(g.depthNear>0&&(Re=g.depthNear),g.depthFar>0&&(Oe=g.depthFar)),B.near=D.near=R.near=Re,B.far=D.far=R.far=Oe,(z!==B.near||k!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),z=B.near,k=B.far),B.layers.mask=j.layers.mask|6,R.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let Ze=j.parent,Ce=B.cameras;Z(B,Ze);for(let qe=0;qe<Ce.length;qe++)Z(Ce[qe],Ze);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),ae(j,B,Ze)};function ae(j,Re,Oe){Oe===null?j.matrix.copy(Re.matrixWorld):(j.matrix.copy(Oe.matrixWorld),j.matrix.invert(),j.matrix.multiply(Re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Re.projectionMatrix),j.projectionMatrixInverse.copy(Re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ko*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(j){return x[j]};let Ae=null;function Ue(j,Re){if(h=Re.getViewerPose(c||a),m=Re,h!==null){let Oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ze=!1;Oe.length!==B.cameras.length&&(B.cameras.length=0,Ze=!0);for(let je=0;je<Oe.length;je++){let pt=Oe[je],St=null;if(f!==null)St=f.getViewport(pt);else{let xe=u.getViewSubImage(d,pt);St=xe.viewport,je===0&&(e.setRenderTargetTextures(S,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(S))}let se=O[je];se===void 0&&(se=new Pn,se.layers.enable(je),se.viewport=new kt,O[je]=se),se.matrix.fromArray(pt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(pt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(St.x,St.y,St.width,St.height),je===0&&(B.matrix.copy(se.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ze===!0&&B.cameras.push(se)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let je=u.getDepthInformation(Oe[0]);je&&je.isValid&&je.texture&&g.init(je,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let je=0;je<Oe.length;je++){let pt=Oe[je].camera;if(pt){let St=x[pt];St||(St=new ca,x[pt]=St);let se=u.getCameraImage(pt);St.sourceTexture=se}}}}for(let Oe=0;Oe<A.length;Oe++){let Ze=w[Oe],Ce=A[Oe];Ze!==null&&Ce!==void 0&&Ce.update(Ze,Re,c||a)}Ae&&Ae(j,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),m=null}let st=new hf;st.setAnimationLoop(Ue),this.setAnimationLoop=function(j){Ae=j},this.dispose=function(){}}},j_=new Bt,yf=new ht;yf.set(-1,0,0,0,1,0,0,0,1);function ev(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Ph(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,b,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,S)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,_,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===_n&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===_n&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=e.get(x),b=_.envMap,S=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(yf),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=b*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===_n&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let _=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tv(i,e,t,n){let s={},r={};function a(_,b){let S=b.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,b){let S=s[_.id];S===void 0&&(m(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));let A=b.program;n.updateUBOMapping(_,A);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let b=i.createBuffer(),S=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],S=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,p=S.length;w<p;w++){let E=S[w];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)h(E[L],w,L,A);else h(E,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,S,A){if(d(_,b,S,A)===!0){let w=_.__offset,p=_.value;if(Array.isArray(p)){let E=0;for(let L=0;L<p.length;L++){let R=p[L],D=v(R,!0);u(R,_.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function u(_,b,S){typeof _=="number"||typeof _=="boolean"?b[S]=_:_.isMatrix3?(b[S]=_.elements[0],b[S+1]=_.elements[1],b[S+2]=_.elements[2],b[S+3]=0,b[S+4]=_.elements[3],b[S+5]=_.elements[4],b[S+6]=_.elements[5],b[S+7]=0,b[S+8]=_.elements[6],b[S+9]=_.elements[7],b[S+10]=_.elements[8],b[S+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-S),S):_.toArray(b,S)}function d(_,b,S,A){let w=_.value,p=b+"_"+S;if(Array.isArray(w)){A[p]===void 0&&(A[p]=[]);let E=A[p],L=!1;for(let R=0;R<w.length;R++)f(w[R],E,R)===!0&&(L=!0);return L}return f(w,A,p)}function f(_,b,S){if(b[S]===void 0)return typeof _=="number"||typeof _=="boolean"?b[S]=_:ArrayBuffer.isView(_)?b[S]=_.slice():b[S]=_.clone(),!0;{let A=b[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){let b=_.uniforms,S=0,A=16;for(let p=0,E=b.length;p<E;p++){let L=Array.isArray(b[p])?b[p]:[b[p]];for(let R=0,D=L.length;R<D;R++){let O=L[R],B=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(b[p])||Array.isArray(O.value),k=S;for(let q=0,ie=B.length;q<ie;q++){let Z=B[q],ae=v(Z,z),Ae=S%A,Ue=Ae%ae.boundary,st=Ae+Ue;S+=Ue,st!==0&&A-st<ae.storage&&(S+=A-st),q===0&&(k=S),S+=ae.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((S-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let w=S%A;return w>0&&(S+=A-w),_.__size=S,_.__cache={},this}function v(_,b){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):at("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:x}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function iv(){return Ii===null&&(Ii=new ra(nv,16,16,xs,cn),Ii.name="DFG_LUT",Ii.minFilter=In,Ii.magFilter=In,Ii.wrapS=wi,Ii.wrapT=wi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var ic=class{constructor(e={}){let{canvas:t=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Kn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,g=new Set([yl,vl,_l]),x=new Set([Kn,xi,Tr,Hs,ml,gl]),_=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,p=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,B=null,z=null,k=null;this._outputColorSpace=mn;let J=0,q=0,ie=null,Z=-1,ae=null,Ae=new kt,Ue=new kt,st=null,j=new Qe(0),Re=0,Oe=t.width,Ze=t.height,Ce=1,qe=null,Gt=null,je=new kt(0,0,Oe,Ze),pt=new kt(0,0,Oe,Ze),St=!1,se=new Ns,xe=new Xo,fe=!1,Fe=!1,Me=new Bt,ot=new N,Xe=new kt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function It(){return ie===null?Ce:1}let F=n;function ln(M,U){return t.getContext(M,U)}let gt,zt,_e,qt,et,rt,T,y,H,le,W,ge,Te,ee,te,be,Be,I,K,oe,pe,Pe,Le;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",ue,!1),F===null){let U="webgl2";if(F=ln(U,M),F===null)throw ln(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(M){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),it("WebGLRenderer: "+M.message),M}function Je(){gt=new px(F),gt.init(),pe=new J_(F,gt),zt=new ix(F,gt,e,pe),_e=new $_(F,gt),zt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),B=F.createFramebuffer(),z=F.createFramebuffer(),k=F.createFramebuffer(),qt=new xx(F),et=new N_,rt=new Z_(F,gt,_e,et,zt,pe,qt),T=new fx(R),y=new gm(F),Pe=new tx(F,y),H=new mx(F,y,qt,Pe),le=new vx(F,H,y,Pe,qt),I=new _x(F,zt,rt),te=new sx(et),W=new D_(R,T,gt,zt,Pe,te),ge=new ev(R,et),Te=new F_,ee=new G_(gt),Be=new ex(R,T,_e,le,m,l),be=new Y_(R,le,zt),Le=new tv(F,qt,zt,_e),K=new nx(F,gt,qt),oe=new gx(F,gt,qt),qt.programs=W.programs,R.capabilities=zt,R.extensions=gt,R.properties=et,R.renderLists=Te,R.shadowMap=be,R.state=_e,R.info=qt}v!==Kn&&(L=new Mx(v,t.width,t.height,o,s,r));let re=new Zh(R,F);this.xr=re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(M){M===void 0||M===Ce||(Ce=M,this.setSize(Oe,Ze,!1))},this.getSize=function(M){return M.set(Oe,Ze)},this.setSize=function(M,U,$=!0){if(re.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=M,Ze=U,t.width=Math.floor(M*Ce),t.height=Math.floor(U*Ce),$===!0&&(t.style.width=M+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Oe*Ce,Ze*Ce).floor()},this.setDrawingBufferSize=function(M,U,$){Oe=M,Ze=U,Ce=$,t.width=Math.floor(M*$),t.height=Math.floor(U*$),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(v===Kn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Ae)},this.getViewport=function(M){return M.copy(je)},this.setViewport=function(M,U,$,G){M.isVector4?je.set(M.x,M.y,M.z,M.w):je.set(M,U,$,G),_e.viewport(Ae.copy(je).multiplyScalar(It()).round())},this.getScissor=function(M){return M.copy(pt)},this.setScissor=function(M,U,$,G){M.isVector4?pt.set(M.x,M.y,M.z,M.w):pt.set(M,U,$,G),_e.scissor(Ue.copy(pt).multiplyScalar(It()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(M){_e.setScissorTest(St=M)},this.setOpaqueSort=function(M){qe=M},this.setTransparentSort=function(M){Gt=M},this.getClearColor=function(M){return M.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,$=!0){let G=0;if(M){let V=!1;if(ie!==null){let ve=ie.texture.format;V=g.has(ve)}if(V){let ve=ie.texture.type,ze=x.has(ve),Se=Be.getClearColor(),ye=Be.getClearAlpha(),Ye=Se.r,tt=Se.g,xt=Se.b;ze?(_[0]=Ye,_[1]=tt,_[2]=xt,_[3]=ye,F.clearBufferuiv(F.COLOR,0,_)):(b[0]=Ye,b[1]=tt,b[2]=xt,b[3]=ye,F.clearBufferiv(F.COLOR,0,b))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),L!==null&&L.dispose(),Be.dispose(),Te.dispose(),ee.dispose(),rt.dispose(),et.dispose(),T.dispose(),le.dispose(),H.dispose(),Pe.dispose(),Le.dispose(),W.dispose(),re.dispose(),re.removeEventListener("sessionstart",$a),re.removeEventListener("sessionend",is),Oi.stop()};function dt(M){M.preventDefault(),Ah("WebGLRenderer: Context Lost."),D=!0}function He(){Ah("WebGLRenderer: Context Restored."),D=!1;let M=qt.autoReset,U=be.enabled,$=be.autoUpdate,G=be.needsUpdate,V=be.type;Je(),qt.autoReset=M,be.enabled=U,be.autoUpdate=$,be.needsUpdate=G,be.type=V}function ue(M){it("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ft(M){let U=M.target;U.removeEventListener("dispose",ft),Kt(U)}function Kt(M){Fn(M),et.remove(M)}function Fn(M){let U=et.get(M).programs;U!==void 0&&(U.forEach(function($){W.releaseProgram($)}),(M.isShaderMaterial||M.isNodeMaterial)&&W.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,$,G,V,ve){U===null&&(U=mt);let ze=V.isMesh&&V.matrixWorld.determinantAffine()<0,Se=Xs(M,U,$,G,V);_e.setMaterial(G,ze);let ye=$.index,Ye=1;if(G.wireframe===!0){if(ye=H.getWireframeAttribute($),ye===void 0)return;Ye=2}let tt=$.drawRange,xt=$.attributes.position,We=tt.start*Ye,lt=(tt.start+tt.count)*Ye;ve!==null&&(We=Math.max(We,ve.start*Ye),lt=Math.min(lt,(ve.start+ve.count)*Ye)),ye!==null?(We=Math.max(We,0),lt=Math.min(lt,ye.count)):xt!=null&&(We=Math.max(We,0),lt=Math.min(lt,xt.count));let Yt=lt-We;if(Yt<0||Yt===1/0)return;Pe.setup(V,G,Se,$,ye);let Ht,Nt=K;if(ye!==null&&(Ht=y.get(ye),Nt=oe,Nt.setIndex(Ht)),V.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*It()),Nt.setMode(F.LINES)):Nt.setMode(F.TRIANGLES);else if(V.isLine){let rn=G.linewidth;rn===void 0&&(rn=1),_e.setLineWidth(rn*It()),V.isLineSegments?Nt.setMode(F.LINES):V.isLineLoop?Nt.setMode(F.LINE_LOOP):Nt.setMode(F.LINE_STRIP)}else V.isPoints?Nt.setMode(F.POINTS):V.isSprite&&Nt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let rn=V._multiDrawStarts,ke=V._multiDrawCounts,un=V._multiDrawCount,Lt=ye?y.get(ye).bytesPerElement:1,On=et.get(G).currentProgram.getUniforms();for(let pn=0;pn<un;pn++)On.setValue(F,"_gl_DrawID",pn),Nt.render(rn[pn]/Lt,ke[pn])}else if(V.isInstancedMesh)Nt.renderInstances(We,Yt,V.count);else if($.isInstancedBufferGeometry){let rn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ke=Math.min($.instanceCount,rn);Nt.renderInstances(We,Yt,ke)}else Nt.render(We,Yt)};function Rn(M,U,$,G){O!==null&&M.isNodeMaterial&&O.setObject(G,M),fe===!0&&te.setState(M,$,!1),M.transparent===!0&&M.side===kn&&M.forceSinglePass===!1?(M.side=_n,M.needsUpdate=!0,bs(M,U,G),M.side=ms,M.needsUpdate=!0,bs(M,U,G),M.side=kn):bs(M,U,G)}this.compile=function(M,U,$=null){$===null&&($=M),O!==null&&O.renderStart(M,U,$),w=ee.get($),w.init(U),E.push(w),$.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),M!==$&&M.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Fe=this.localClippingEnabled,fe=te.init(this.clippingPlanes,Fe),fe===!0&&te.setGlobalState(this.clippingPlanes,U),O!==null&&be.render(w.state.shadowsArray,$,U);let G=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ve=V.material;if(ve)if(Array.isArray(ve))for(let ze=0;ze<ve.length;ze++){let Se=ve[ze];Rn(Se,$,U,V),G.add(Se)}else Rn(ve,$,U,V),G.add(ve)}),w=E.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(M,U,$=null){let G=this.compile(M,U,$);return new Promise(V=>{function ve(){if(G.forEach(function(ze){let ye=et.get(ze).currentProgram;(ye===void 0||ye.isReady())&&G.delete(ze)}),G.size===0){V(M);return}setTimeout(ve,10)}gt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Hr=null;function Ya(M){Hr&&Hr(M)}function $a(){Oi.stop()}function is(){Oi.start()}let Oi=new hf;Oi.setAnimationLoop(Ya),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(M){Hr=M,re.setAnimationLoop(M),M===null?Oi.stop():Oi.start()},re.addEventListener("sessionstart",$a),re.addEventListener("sessionend",is),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(M,U);let $=re.enabled===!0&&re.isPresenting===!0,G=L!==null&&(ie===null||$)&&L.begin(R,ie);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,U,ie),w=ee.get(M,E.length),w.init(U),w.state.textureUnits=rt.getTextureUnits(),E.push(w),Me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?xe.setFromArrayCamera(U):se.setFromProjectionMatrix(Me,ti,U.reversedDepth),Fe=this.localClippingEnabled,fe=te.init(this.clippingPlanes,Fe),A=Te.get(M,p.length),A.init(),p.push(A),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let ze=R.xr.getDepthSensingMesh();ze!==null&&ci(ze,U,-1/0,R.sortObjects)}ci(M,U,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(qe,Gt),wt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,wt&&Be.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),fe===!0&&te.beginShadows();let V=w.state.shadowsArray;if(be.render(V,M,U),fe===!0&&te.endShadows(),(G&&L.hasRenderPass())===!1){let ze=A.opaque,Se=A.transmissive;if(w.setupLights(),U.isArrayCamera){let ye=U.cameras;if(Se.length>0)for(let Ye=0,tt=ye.length;Ye<tt;Ye++){let xt=ye[Ye];hi(ze,Se,M,xt)}wt&&Be.render(M);for(let Ye=0,tt=ye.length;Ye<tt;Ye++){let xt=ye[Ye];yi(A,M,xt,xt.viewport)}}else Se.length>0&&hi(ze,Se,M,U),wt&&Be.render(M),yi(A,M,U)}ie!==null&&q===0&&(rt.updateMultisampleRenderTarget(ie),rt.updateRenderTargetMipmap(ie)),G&&L.end(R),M.isScene===!0&&M.onAfterRender(R,M,U),Pe.resetDefaultState(),Z=-1,ae=null,E.pop(),E.length>0?(w=E[E.length-1],rt.setTextureUnits(w.state.textureUnits),fe===!0&&te.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,O!==null&&O.renderEnd()};function ci(M,U,$,G){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let ze=U.isArrayCamera?xe:se;if(!M.frustumCulled||M.intersectsFrustum(ze)){G&&Xe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Me);let Se=le.update(M),ye=M.material;ye.visible&&A.push(M,Se,ye,$,Xe.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let ze=U.isArrayCamera?xe:se;if(!M.frustumCulled||M.intersectsFrustum(ze)){let Se=le.update(M),ye=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Xe.copy(M.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Xe.copy(Se.boundingSphere.center)),Xe.applyMatrix4(M.matrixWorld).applyMatrix4(Me)),Array.isArray(ye)){let Ye=Se.groups;for(let tt=0,xt=Ye.length;tt<xt;tt++){let We=Ye[tt],lt=ye[We.materialIndex];lt&&lt.visible&&A.push(M,Se,lt,$,Xe.z,We,U)}}else ye.visible&&A.push(M,Se,ye,$,Xe.z,null,U)}}}let ve=M.children;for(let ze=0,Se=ve.length;ze<Se;ze++)ci(ve[ze],U,$,G)}function yi(M,U,$,G){let{opaque:V,transmissive:ve,transparent:ze}=M;w.setupLightsView($),fe===!0&&te.setGlobalState(R.clippingPlanes,$),G&&_e.viewport(Ae.copy(G)),V.length>0&&ss(V,U,$),ve.length>0&&ss(ve,U,$),ze.length>0&&ss(ze,U,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function hi(M,U,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let We=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new sn(1,1,{generateMipmaps:!0,type:We?cn:Kn,minFilter:zs,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let ve=w.state.transmissionRenderTarget[G.id],ze=G.viewport||Ae;ve.setSize(ze.z*R.transmissionResolutionScale,ze.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),ye=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(ve),R.getClearColor(j),Re=R.getClearAlpha(),Re<1&&R.setClearColor(16777215,.5),R.clear(),wt&&Be.render($);let tt=R.toneMapping;R.toneMapping=ai;let xt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),fe===!0&&te.setGlobalState(R.clippingPlanes,G),ss(M,$,G),rt.updateMultisampleRenderTarget(ve),rt.updateRenderTargetMipmap(ve),gt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let lt=0,Yt=U.length;lt<Yt;lt++){let Ht=U[lt],{object:Nt,geometry:rn,material:ke,group:un}=Ht;if(ke.side===kn&&Nt.layers.test(G.layers)){let Lt=ke.side;ke.side=_n,ke.needsUpdate=!0,Ct(Nt,$,G,rn,ke,un),ke.side=Lt,ke.needsUpdate=!0,We=!0}}We===!0&&(rt.updateMultisampleRenderTarget(ve),rt.updateRenderTargetMipmap(ve))}R.setRenderTarget(Se,ye,Ye),R.setClearColor(j,Re),xt!==void 0&&(G.viewport=xt),R.toneMapping=tt}function ss(M,U,$){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,ve=M.length;V<ve;V++){let ze=M[V],{object:Se,geometry:ye,group:Ye}=ze,tt=ze.material;tt.allowOverride===!0&&G!==null&&(tt=G),Se.layers.test($.layers)&&Ct(Se,U,$,ye,tt,Ye)}}function Ct(M,U,$,G,V,ve){O!==null&&V.isNodeMaterial&&O.setObject(M,V),M.onBeforeRender(R,U,$,G,V,ve),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(R,U,$,G,M,ve),V.transparent===!0&&V.side===kn&&V.forceSinglePass===!1?(V.side=_n,V.needsUpdate=!0,R.renderBufferDirect($,U,G,V,M,ve),V.side=ms,V.needsUpdate=!0,R.renderBufferDirect($,U,G,V,M,ve),V.side=kn):R.renderBufferDirect($,U,G,V,M,ve),M.onAfterRender(R,U,$,G,V,ve)}function hn(M){let U=0;for(let $ of M)$.texture!==null&&U++;return U}function bs(M,U,$){U.isScene!==!0&&(U=mt);let G=et.get(M),V=w.state.lights,ve=w.state.shadowsArray,ze=V.state.version,Se=W.getParameters(M,V.state,ve,U,$,w.state.lightProbeGridArray),ye=W.getProgramCacheKey(Se),Ye=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let tt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=T.get(M.envMap||G.environment,tt),G.envMapRotation=G.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ye===void 0&&(M.addEventListener("dispose",ft),Ye=new Map,G.programs=Ye,G.programVariants=new Map);let xt=Ye.get(ye);if(xt!==void 0){if(G.currentProgram===xt&&G.lightsStateVersion===ze)return Qt(M,Se),xt}else Se.uniforms=W.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,$,Se),M.onBeforeCompile(Se,R),xt=W.acquireProgram(Se,ye),Ye.set(ye,xt),G.uniforms=Se.uniforms;let We=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(We.clippingPlanes=te.uniform),Qt(M,Se),G.needsLights=xc(M),G.lightsStateVersion=ze,G.needsLights&&(We.ambientLightColor.value=V.state.ambient,We.sunLights.value=V.state.sun,We.sunLightShadows.value=V.state.sunShadow,We.directionalLights.value=V.state.directional,We.directionalLightShadows.value=V.state.directionalShadow,We.spotLights.value=V.state.spot,We.spotLightShadows.value=V.state.spotShadow,We.rectAreaLights.value=V.state.rectArea,We.ltc_1.value=V.state.rectAreaLTC1,We.ltc_2.value=V.state.rectAreaLTC2,We.pointLights.value=V.state.point,We.pointLightShadows.value=V.state.pointShadow,We.hemisphereLights.value=V.state.hemi,We.sunShadowMatrix.value=V.state.sunShadowMatrix,We.sunShadowCascade.value=V.state.sunShadowCascade,We.directionalShadowMatrix.value=V.state.directionalShadowMatrix,We.spotLightMatrix.value=V.state.spotLightMatrix,We.spotLightMap.value=V.state.spotLightMap,We.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=hn(w.state.lightProbeGridArray),G.currentProgram=xt,G.uniformsList=null,xt}function mc(M,U,$,G,V){let ve=et.get(M),ze=ve.currentProgram.id+","+G+","+V,Se=ve.programVariants.get(ze);return Se===void 0?(Se=bs(M,U,$),ve.programVariants.set(ze,Se)):(ve.currentProgram=Se,ve.uniformsList=null,ve.outputColorSpace=G,ve.toneMapping=V),Se}function ws(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Rr.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Qt(M,U){let $=et.get(M);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function Xs(M,U,$,G,V){U.isScene!==!0&&(U=mt),rt.resetTextureUnits();let ve=U.fog,ze=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,Se=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:At.workingColorSpace,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ye=T.get(G.envMap||ze,ye),tt=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,xt=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),We=!!$.morphAttributes.position,lt=!!$.morphAttributes.normal,Yt=!!$.morphAttributes.color,Ht=ai;G.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ht=R.toneMapping);let Nt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,rn=Nt!==void 0?Nt.length:0,ke=et.get(G),un=w.state.lights;if(fe===!0&&(Fe===!0||M!==ae)){let Ie=M===ae&&G.id===Z;te.setState(G,M,Ie)}let Lt=!1,On=!1;G.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==un.state.version||V.isBatchedMesh&&ke.batching===!1||!V.isBatchedMesh&&ke.batching===!0||V.isBatchedMesh&&ke.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&ke.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&ke.instancing===!1||!V.isInstancedMesh&&ke.instancing===!0||V.isSkinnedMesh&&ke.skinning===!1||!V.isSkinnedMesh&&ke.skinning===!0||V.isInstancedMesh&&ke.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ke.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ke.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ke.instancingMorph===!1&&V.morphTexture!==null||ke.envMap!==Ye||G.fog===!0&&ke.fog!==ve||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==te.numPlanes||ke.numIntersection!==te.numIntersection)||ke.vertexAlphas!==tt||ke.vertexTangents!==xt||ke.morphTargets!==We||ke.morphNormals!==lt||ke.morphColors!==Yt||ke.morphTargetsCount!==rn||ke.numLightProbeGrids!==hn(w.state.lightProbeGridArray)?Lt=!0:(ke.outputColorSpace!==Se||ke.toneMapping!==Ht)&&(On=!0):(Lt=!0,ke.__version=G.version);let pn=ke.currentProgram;(Lt===!0||On===!0)&&(pn=On===!0?mc(G,U,V,Se,Ht):bs(G,U,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,pn,ke));let rs=!1,Gn=!1,Bn=!1,vt=pn.getUniforms(),$e=ke.uniforms;if(_e.useProgram(pn.program)&&(rs=!0,Gn=!0,Bn=!0),G.id!==Z&&(Z=G.id,Gn=!0),rs||ae!==M){_e.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),vt.setValue(F,"projectionMatrix",M.projectionMatrix),vt.setValue(F,"viewMatrix",M.matrixWorldInverse);let Xt=vt.map.cameraPosition;Xt!==void 0&&Xt.setValue(F,ot.setFromMatrixPosition(M.matrixWorld)),zt.logarithmicDepthBuffer&&vt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&vt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),ae!==M&&(ae=M,Gn=!0,Bn=!0)}if(ke.needsLights&&(un.state.sunShadowMap.length>0&&vt.setValue(F,"sunShadowMap",un.state.sunShadowMap,rt),un.state.directionalShadowMap.length>0&&vt.setValue(F,"directionalShadowMap",un.state.directionalShadowMap,rt),un.state.spotShadowMap.length>0&&vt.setValue(F,"spotShadowMap",un.state.spotShadowMap,rt),un.state.pointShadowMap.length>0&&vt.setValue(F,"pointShadowMap",un.state.pointShadowMap,rt)),V.isSkinnedMesh){vt.setOptional(F,V,"bindMatrix"),vt.setOptional(F,V,"bindMatrixInverse");let Ie=V.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),vt.setValue(F,"boneTexture",Ie.boneTexture,rt))}V.isBatchedMesh&&(vt.setOptional(F,V,"batchingTexture"),vt.setValue(F,"batchingTexture",V._matricesTexture,rt),vt.setOptional(F,V,"batchingIdTexture"),vt.setValue(F,"batchingIdTexture",V._indirectTexture,rt),vt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&vt.setValue(F,"batchingColorTexture",V._colorsTexture,rt));let Cn=$.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&I.update(V,$,pn),(Gn||ke.receiveShadow!==V.receiveShadow)&&(ke.receiveShadow=V.receiveShadow,vt.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&($e.envMapIntensity.value=U.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=iv()),Gn){if(vt.setValue(F,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&gc($e,Bn),ve&&G.fog===!0&&ge.refreshFogUniforms($e,ve),ge.refreshMaterialUniforms($e,G,Ce,Ze,w.state.transmissionRenderTarget[M.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Ie=S,Xt=0;for(let jt of w.state.lightProbeGridArray)jt.texture!==null&&(Ie.textures[Xt]=jt.texture,Ie.min[Xt]=jt.boundingBox.min,Ie.max[Xt]=jt.boundingBox.max,Ie.resolution[Xt]=jt.resolution,Ie.intensity[Xt]=jt.intensity,Xt++);for(let jt in Ie)Ie[jt].length=Xt;$e.probesSH.value=Ie.textures,$e.probesMin.value=Ie.min,$e.probesMax.value=Ie.max,$e.probesResolution.value=Ie.resolution,$e.probesIntensity.value=Ie.intensity}Rr.upload(F,ws(ke),$e,rt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Rr.upload(F,ws(ke),$e,rt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&vt.setValue(F,"center",V.center),vt.setValue(F,"modelViewMatrix",V.modelViewMatrix),vt.setValue(F,"normalMatrix",V.normalMatrix),vt.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Ie=G.uniformsGroups;for(let Xt=0,jt=Ie.length;Xt<jt;Xt++){let _c=Ie[Xt];Le.update(_c,pn),Le.bind(_c,pn)}}return pn}function gc(M,U){M.ambientLightColor.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function xc(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(M,U,$){let G=et.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),et.get(M.texture).__webglTexture=U,et.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let $=et.get(M);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,$=0){ie=M,J=U,q=$;let G=null,V=!1,ve=!1;if(M){let Se=et.get(M);if(Se.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),Ae.copy(M.viewport),Ue.copy(M.scissor),st=M.scissorTest,_e.viewport(Ae),_e.scissor(Ue),_e.setScissorTest(st),Z=-1;return}else if(Se.__webglFramebuffer===void 0)rt.setupRenderTarget(M);else if(Se.__hasExternalTextures)rt.rebindTextures(M,et.get(M.texture).__webglTexture,et.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let tt=M.depthTexture;if(Se.__boundDepthTexture!==tt){if(tt!==null&&et.has(tt)&&(M.width!==tt.image.width||M.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(M)}}let ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ve=!0);let Ye=et.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ye[U])?G=Ye[U][$]:G=Ye[U],V=!0):M.samples>0&&rt.useMultisampledRTT(M)===!1?G=et.get(M).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[$]:G=Ye,Ae.copy(M.viewport),Ue.copy(M.scissor),st=M.scissorTest}else Ae.copy(je).multiplyScalar(Ce).round(),Ue.copy(pt).multiplyScalar(Ce).round(),st=St;if($!==0&&(G=B),_e.bindFramebuffer(F.FRAMEBUFFER,G)&&_e.drawBuffers(M,G),_e.viewport(Ae),_e.scissor(Ue),_e.setScissorTest(st),V){let Se=et.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,$)}else if(ve){let Se=U;for(let ye=0;ye<M.textures.length;ye++){let Ye=et.get(M.textures[ye]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ye,Ye.__webglTexture,$,Se)}}else if(M!==null&&$!==0){let Se=et.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,$)}Z=-1};function Es(M){let U=et.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=zt.textureFormatReadable(M.format),U.__typeReadable=zt.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,$,G,V,ve,ze,Se=0){if(!(M&&M.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=et.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ze!==void 0&&(ye=ye[ze]),Array.isArray(ye)&&(ye=ye[0]),ye){let Ye=_e.getBoundFramebuffer(F.READ_FRAMEBUFFER);_e.bindFramebuffer(F.READ_FRAMEBUFFER,ye);try{let tt=M.textures[Se],xt=tt.format,We=tt.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let lt=Es(tt);if(lt.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-G&&$>=0&&$<=M.height-V&&F.readPixels(U,$,G,V,pe.convert(xt),pe.convert(We),ve)}finally{_e.bindFramebuffer(F.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(M,U,$,G,V,ve,ze,Se=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=et.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ze!==void 0&&(ye=ye[ze]),Array.isArray(ye)&&(ye=ye[0]),ye)if(U>=0&&U<=M.width-G&&$>=0&&$<=M.height-V){let Ye=_e.getBoundFramebuffer(F.READ_FRAMEBUFFER);_e.bindFramebuffer(F.READ_FRAMEBUFFER,ye);let tt=M.textures[Se],xt=tt.format,We=tt.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let lt=Es(tt);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.bufferData(F.PIXEL_PACK_BUFFER,ve.byteLength,F.STREAM_READ),F.readPixels(U,$,G,V,pe.convert(xt),pe.convert(We),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(F.READ_FRAMEBUFFER,Ye);let Ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Dd(F,Ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ve),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Yt),F.deleteSync(Ht),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,$=0){let G=Math.pow(2,-$),V=Math.floor(M.image.width*G),ve=Math.floor(M.image.height*G),ze=U!==null?U.x:0,Se=U!==null?U.y:0;rt.setTexture2D(M,0),_e.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,ze,Se,V,ve),_e.unbindTexture()},this.copyTextureToTexture=function(M,U,$=null,G=null,V=0,ve=0){let ze,Se,ye,Ye,tt,xt,We,lt,Yt,Ht=M.isCompressedTexture?M.mipmaps[ve]:M.image;if($!==null)ze=$.max.x-$.min.x,Se=$.max.y-$.min.y,ye=$.isBox3?$.max.z-$.min.z:1,Ye=$.min.x,tt=$.min.y,xt=$.isBox3?$.min.z:0;else{let vt=Math.pow(2,-V);ze=Math.floor(M.width*vt),Se=Math.floor(M.height*vt),M.isDataArrayTexture?ye=Ht.depth:M.isData3DTexture?ye=Math.floor(Ht.depth*vt):ye=1,Ye=0,tt=0,xt=0}G!==null?(We=G.x,lt=G.y,Yt=G.z):(We=0,lt=0,Yt=0);let Nt=pe.convert(U.format),rn=pe.convert(U.type),ke;U.isData3DTexture?(rt.setTexture3D(U,0),ke=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(rt.setTexture2DArray(U,0),ke=F.TEXTURE_2D_ARRAY):(rt.setTexture2D(U,0),ke=F.TEXTURE_2D),_e.activeTexture(F.TEXTURE0),_e.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),_e.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_e.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let un=_e.getParameter(F.UNPACK_ROW_LENGTH),Lt=_e.getParameter(F.UNPACK_IMAGE_HEIGHT),On=_e.getParameter(F.UNPACK_SKIP_PIXELS),pn=_e.getParameter(F.UNPACK_SKIP_ROWS),rs=_e.getParameter(F.UNPACK_SKIP_IMAGES);_e.pixelStorei(F.UNPACK_ROW_LENGTH,Ht.width),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht.height),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,Ye),_e.pixelStorei(F.UNPACK_SKIP_ROWS,tt),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,xt);let Gn=M.isDataArrayTexture||M.isData3DTexture,Bn=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let vt=et.get(M),$e=et.get(U),Cn=et.get(vt.__renderTarget),Ie=et.get($e.__renderTarget);_e.bindFramebuffer(F.READ_FRAMEBUFFER,Cn.__webglFramebuffer),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Xt=0;Xt<ye;Xt++)Gn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.get(M).__webglTexture,V,xt+Xt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.get(U).__webglTexture,ve,Yt+Xt)),F.blitFramebuffer(Ye,tt,Ye+ze,tt+Se,We,lt,We+ze,lt+Se,F.DEPTH_BUFFER_BIT,F.NEAREST);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||et.has(M)){let vt=et.get(M),$e=et.get(U);_e.bindFramebuffer(F.READ_FRAMEBUFFER,z),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let Cn=0;Cn<ye;Cn++)Gn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,V,xt+Cn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,V),Bn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,ve,Yt+Cn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,ve),V!==0?F.blitFramebuffer(Ye,tt,Ye+ze,tt+Se,We,lt,We+ze,lt+Se,F.COLOR_BUFFER_BIT,F.NEAREST):Bn?F.copyTexSubImage3D(ke,ve,We,lt,Yt+Cn,Ye,tt,ze,Se):F.copyTexSubImage2D(ke,ve,We,lt,Ye,tt,ze,Se);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Bn?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(ke,ve,We,lt,Yt,ze,Se,ye,Nt,rn,Ht.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(ke,ve,We,lt,Yt,Ht.width,Ht.height,ye,Nt,Ht.data):F.texSubImage3D(ke,ve,We,lt,Yt,ze,Se,ye,Nt,rn,Ht):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ve,We,lt,ze,Se,Nt,rn,Ht.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ve,We,lt,Ht.width,Ht.height,Nt,Ht.data):F.texSubImage2D(F.TEXTURE_2D,ve,We,lt,ze,Se,Nt,rn,Ht);_e.pixelStorei(F.UNPACK_ROW_LENGTH,un),_e.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Lt),_e.pixelStorei(F.UNPACK_SKIP_PIXELS,On),_e.pixelStorei(F.UNPACK_SKIP_ROWS,pn),_e.pixelStorei(F.UNPACK_SKIP_IMAGES,rs),ve===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(ke),_e.unbindTexture()},this.initRenderTarget=function(M){et.get(M).__webglFramebuffer===void 0&&rt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?rt.setTextureCube(M,0):M.isData3DTexture?rt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?rt.setTexture2DArray(M,0):rt.setTexture2D(M,0),_e.unbindTexture()},this.resetState=function(){J=0,q=0,ie=null,_e.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Lr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rv=new Sr(-1,1,1,-1,0,1),Jh=class extends an{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}},av=new Jh,Dr=class{constructor(e){this._mesh=new De(av,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Nr=class extends vi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qi.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Dr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fa=class extends vi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ac=class extends vi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var oc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nr(Lr),this.copyPass.material.blending=Zi,this.timer=new ba}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fa!==void 0&&(a instanceof Fa?n=!0:a instanceof ac&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var lc=class extends vi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Mf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ur=class i extends vi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,a,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new sn(r,a,{type:cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new sn(r,a,{type:cn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Mf;this.highPassUniforms=Qi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qi.clone(Lr.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:Lr.vertexShader,fragmentShader:Lr.fragmentShader,premultipliedAlpha:!0,blending:Ci,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qe,this._oldClearAlpha=1,this._basic=new Jt,this._fsQuad=new Dr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ut({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ur.BlurDirectionX=new ce(1,0);Ur.BlurDirectionY=new ce(0,1);var Oa=new N;function oi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Oa.copy(e),Oa[n]=0,Oa.normalize();let c=.5*a/(a+o),h=1-Oa.angleTo(i)/l;return Math.sign(Oa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Un=class i extends Yn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,h=new N(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,v=new N,g=.5/a;for(let x=0,_=0;x<u.length;x+=3,_+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*r,u[x+1]=h.y*Math.sign(l.y)+c.y*r,u[x+2]=h.z*Math.sign(l.z)+c.z*r,d[x+0]=c.x,d[x+1]=c.y,d[x+2]=c.z,Math.floor(x/m)){case 0:v.set(1,0,0),f[_+0]=oi(v,c,"z","y",r,n),f[_+1]=1-oi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-oi(v,c,"z","y",r,n),f[_+1]=1-oi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-oi(v,c,"x","z",r,e),f[_+1]=oi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-oi(v,c,"x","z",r,e),f[_+1]=1-oi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-oi(v,c,"x","y",r,e),f[_+1]=1-oi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=oi(v,c,"x","y",r,e),f[_+1]=1-oi(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Gs=class i extends De{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Qe(t.color):new Qe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new qn,u=new N,d=new N,f=new N,m=new Bt,v=new N(0,0,-1),g=new kt,x=new N,_=new N,b=new kt,S=new Bt,A=new sn(r,a,{samples:c,type:cn}),w=new Ut({name:l.name!==void 0?l.name:"unspecified",uniforms:Qi.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=A.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=S,this.material=w,this.onBeforeRender=function(p,E,L){let R=this.getReflectionCamera(L);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),x.subVectors(d,f),x.dot(u)>0===!0&&this.forceUpdate===!1)return;x.reflect(u).negate(),x.add(d),m.extractRotation(L.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(f),_.subVectors(d,v),_.reflect(u).negate(),_.add(d),R.position.copy(x),R.up.set(0,1,0),R.up.applyMatrix4(m),R.up.reflect(u),R.lookAt(_),R.far=L.far,R.updateMatrixWorld(),R.projectionMatrix.copy(L.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(R.projectionMatrix),S.multiply(R.matrixWorldInverse),S.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(R.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let O=R.projectionMatrix;R.isOrthographicCamera?(b.x=(Math.sign(g.x)+O.elements[8])/O.elements[0],b.y=(Math.sign(g.y)+O.elements[9])/O.elements[5],b.z=-L.far,b.w=1):(b.x=(Math.sign(g.x)+O.elements[8])/O.elements[0],b.y=(Math.sign(g.y)+O.elements[9])/O.elements[5],b.z=-1,b.w=(1+O.elements[10])/O.elements[14]),g.multiplyScalar(2/g.dot(b)),O.elements[2]=g.x,O.elements[6]=g.y,R.isOrthographicCamera?(O.elements[10]=g.z-o,O.elements[14]=g.w-1):(O.elements[10]=g.z+1-o,O.elements[14]=g.w),n.visible=!1;let B=p.getRenderTarget(),z=p.xr.enabled,k=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(A),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(E,R),p.xr.enabled=z,p.shadowMap.autoUpdate=k,p.setRenderTarget(B);let J=L.viewport;J!==void 0&&p.state.viewport(J),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(p){let E=this._reflectionCameras.get(p);return E===void 0&&(E=p.clone(),this._reflectionCameras.set(p,E)),E}}};Gs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function bf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new an;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);let m=Sf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Sf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Nn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new En(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let v=h.getComponent(d,m);o.setComponent(d+u,m,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var ov=new Float64Array(1),nb=new Int32Array(ov.buffer);var Pt=N,on=i=>new Qe(i),Fr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Tt=(i,e,t)=>i+(e-i)*t,za=i=>(i=Fr(i),i*i*(3-2*i)),li=(i,e,t)=>za((t-i)/(e-i)),wf=7,Ba=()=>(wf=wf*16807%2147483647)/2147483647,vn=[{a:"#ff2a3d",b:"#ff9a3c",wall:"#7a0c1c",sofa:"#8a1024",w:4.6,d:5.6,spot:.55},{a:"#7a5cff",b:"#22d6ff",wall:"#12121c",sofa:"#34364a",w:5.6,d:6.6,spot:0},{a:"#ffb040",b:"#ffcf85",wall:"#5a2f14",sofa:"#0d5f52",w:6.4,d:7.2,spot:.1},{a:"#ff3f8e",b:"#ff8a3a",wall:"#1d1a20",sofa:"#5d1a35",w:9.4,d:10.6,spot:.8}],Di=3.1,_s=i=>/[әғқңөұүһ]/i.test(i||"")?'"Kar Kz","Arial Narrow",sans-serif':'"Sofia Sans Extra Condensed Variable","Kar Kz","Arial Narrow",sans-serif';function Ef(i,e){let t=e.phone,n=new ic({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1});n.toneMapping=ai,n.outputColorSpace=Ds,n.setClearColor(328196,1);let s=Math.min(window.devicePixelRatio||1,t?1.6:1.75),r=new Pn(45,1,.02,400),a={uT:{value:0},uBeat:{value:0},uA:{value:on(vn[0].a)},uB:{value:on(vn[0].b)},uWall:{value:on(vn[0].wall)},uSofa:{value:on(vn[0].sofa)},uSt:{value:0},uOrn:{value:null},uDim:{value:new Pt(vn[0].w,Di,vn[0].d)},uBall:{value:new Pt(0,2.35,0)},uRot:{value:0},uSpot:{value:1},uGain:{value:1}},o=(()=>{let C=new Xi,P=new Cr(n);C.add(new De(new Dn(20,24,16),new Jt({color:722183,side:_n})));let X=(de,Q,Y,we,me,he,ut)=>{let Et=new De(new Zt(de,Q),new Jt({color:on(he).multiplyScalar(ut),side:kn}));Et.position.set(Y,we,me),Et.lookAt(0,0,0),C.add(Et)};X(2.2,14,-9,1,5,"#ff2f42",8),X(2,15,-5,2,9,"#fff6ea",15),X(2.4,14,10,0,3,"#2f52ff",10),X(.7,14,7,2,8,"#bcd0ff",14),X(12,2,0,11,2,"#ffd9a8",9),X(8,3,0,-9,4,"#ff7a3c",2),X(5,8,0,2,-11,"#ff3a55",1.5);let ne=P.fromScene(C,.02).texture;return P.dispose(),ne})();{let C=document.createElement("canvas");C.width=512,C.height=256;let P=C.getContext("2d");P.fillStyle="#000",P.fillRect(0,0,512,256),P.strokeStyle="#fff",P.lineCap="round",P.lineWidth=17;let X=(de,Q,Y,we)=>{P.save(),P.translate(Y,we),P.scale(de,Q),P.beginPath(),P.moveTo(0,92),P.bezierCurveTo(0,30,14,-8,52,-26),P.bezierCurveTo(98,-46,122,-8,104,20),P.bezierCurveTo(90,42,56,36,58,12),P.stroke(),P.restore()};[[256,1],[0,-1],[512,-1]].forEach(([de,Q])=>{[-1,1].forEach(Y=>X(Y,Q,de,128+(Q>0?8:-8))),P.fillStyle="#fff",P.beginPath(),P.moveTo(de,128+Q*-72),P.lineTo(de+17,128+Q*-46),P.lineTo(de,128+Q*-20),P.lineTo(de-17,128+Q*-46),P.fill()}),P.fillRect(0,0,512,9),P.fillRect(0,247,512,9);let ne=new si(C);ne.wrapS=ur,ne.anisotropy=8,ne.generateMipmaps=!0,a.uOrn.value=ne}let l=`
    varying vec3 vWp; uniform vec3 uA,uB,uDim,uBall,uWall,uSofa; uniform float uT,uRot,uSpot,uBeat,uGain,uSt;uniform sampler2D uOrn;
    vec4 hexg(vec2 p){vec2 r=vec2(1.,1.7320508),h=r*.5;vec2 a=mod(p,r)-h,b=mod(p-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;vec2 q=abs(g);float e=.5-max(dot(q,normalize(r)),q.x);return vec4(e,p-g,0.);}
    float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    vec3 strips(vec3 p){float dw=min(uDim.x*.5-abs(p.x),uDim.z*.5-abs(p.z));dw=max(dw,0.);float t=uDim.y-p.y,b=p.y;
      float a=1./(1.+13.*(t*t+dw*dw*.7)),c=1./(1.+20.*(b*b+dw*dw*.8));vec3 o=uA*a*2.3*(1.+uBeat*.35)+uB*c*1.35+uA*.030+uB*.016;
      if(uSt<.5||(uSt>1.5&&uSt<2.5)){for(int i=0;i<4;i++){vec3 q=vec3((i<2?-1.:1.)*(uDim.x*.5-.16),1.86,(i==0||i==2?-.12:.20)*uDim.z);vec3 e=p-q;float l=dot(e,e);o+=vec3(1.,.56,.24)*.95/(1.+l*5.5);}}
      return o;}
    vec3 disco(vec3 p,vec3 n){vec3 q=p-uBall;float L=length(q);vec3 d=q/L;float s=sin(uRot),c=cos(uRot);d.xz=mat2(c,-s,s,c)*d.xz;
      float la=acos(clamp(d.y,-1.,1.))/3.14159*19.;float li=floor(la);float m=max(4.,floor(34.*sin((li+.5)/19.*3.14159)));float lo=(atan(d.z,d.x)/6.28318+.5)*m;
      vec2 f=vec2(fract(lo),fract(la))-.5;float k=h21(vec2(floor(lo),li));f+=(k-.5)*.35;float o=smoothstep(.21,.12,length(f*vec2(.8,1.)))*step(.52,k);
      float ndl=max(0.,dot(n,-q/L));vec3 col=k>.8?vec3(1.):k>.61?uB:uA;return col*o*ndl*uSpot*4.2/(1.+L*L*.10);}
  `;function c(C,P){return C.onBeforeCompile=X=>{Object.assign(X.uniforms,a),X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 w_=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          w_=instanceMatrix*w_;
        #endif
        vWp=(modelMatrix*w_).xyz; }`);let ne=X.fragmentShader.replace("#include <common>",`#include <common>
`+l);ne=ne.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 gN=cross(dFdx(vWp),dFdy(vWp));gN/=max(1e-12,length(gN)); ${P==="wall"?`
        bool side_=abs(gN.x)>.5; float s_=(side_?vWp.z:vWp.x)*4.6; float fl_=fract(s_)*2.-1.; float ar_=sqrt(max(0.,1.-fl_*fl_));
        diffuseColor.rgb=uWall*mix(.05,1.,ar_*ar_)*(.84+.32*h21(floor(vec2(s_*46.,vWp.y*220.)))); float tr_=smoothstep(.02,.012,abs(vWp.y-1.02)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.62,.28),tr_);
        vec3 ad_=vec3(0.); float wx_=side_?vWp.z:vWp.x;
        if(uSt>.5&&uSt<1.5){ vec4 hx=hexg(vec2(wx_,vWp.y-.1)*1.75); float k_=h21(floor(hx.yz*7.)); float ln_=smoothstep(.050,.020,hx.x),gw_=exp(-hx.x*13.); vec3 lc_=mix(uB,uA,smoothstep(.5,2.6,vWp.y+sin(wx_*.8+uT*.5)*.6));
          diffuseColor.rgb=mix(uWall*(.55+.9*k_),vec3(.02),ln_)*(.9+.2*h21(floor(vWp.xy*160.+vWp.z*90.))); float on_=step(.80,k_)*(.5+.5*sin(uT*.8+k_*50.)); ad_=lc_*(ln_*1.35+gw_*.12+on_*.28*smoothstep(.0,.35,hx.x)); ar_=1.; fl_=0.; tr_=1.; }
        else if(uSt>1.5&&uSt<2.5){ float s2_=wx_*7.; float f2_=fract(s2_); float gp_=smoothstep(.0,.10,f2_)*smoothstep(1.,.82,f2_); float gr_=h21(vec2(floor(s2_),floor(vWp.y*3.+h21(vec2(floor(s2_),3.))*9.))); float fb_=.5+.5*sin(vWp.y*42.+sin(vWp.y*7.+floor(s2_)*3.)*4.+f2_*7.); diffuseColor.rgb=uWall*(.55+.55*gr_+.22*fb_)*mix(.08,1.,gp_);
          float bd_=(vWp.y-1.98)/.52; if(bd_>0.&&bd_<1.){ float o_=texture2D(uOrn,vec2(wx_/1.04,bd_)).r; diffuseColor.rgb=mix(vec3(.055,.028,.016),vec3(1.,.66,.26),o_); ad_=vec3(1.,.58,.20)*o_*.34; gp_=1.; } fl_=0.; ar_=mix(.4,1.,gp_); tr_=1.; }
        else if(uSt>2.5){ vec2 bk_=vec2(wx_*2.1,vWp.y*4.2); float rw_=floor(bk_.y); bk_.x+=mod(rw_,2.)*.5; vec2 fb2_=fract(bk_); float mr_=smoothstep(.0,.05,min(fb2_.x,1.-fb2_.x)*2.)*smoothstep(.0,.09,min(fb2_.y,1.-fb2_.y)); diffuseColor.rgb=uWall*mix(.35,1.,mr_)*(.7+.6*h21(vec2(floor(bk_.x),rw_)));
          float bx_=abs(fract(wx_/1.9+.5)-.5)*1.9; float yv_=smoothstep(.12,.2,vWp.y)*smoothstep(2.95,2.86,vWp.y); vec3 tc_=mix(uB,uA,smoothstep(.3,2.8,vWp.y)); ad_=tc_*(smoothstep(.022,.014,bx_)*3.2+exp(-bx_*5.5)*.20)*yv_*(1.+uBeat*.7); fl_=0.; ar_=1.; tr_=1.; }`:P==="sofa"?"float ns_=h21(floor(vWp.xz*260.)+floor(vWp.y*260.));diffuseColor.rgb=uSofa*(.80+.4*ns_)*mix(.30,1.,smoothstep(.16,.62,vWp.y));":""}`),ne=ne.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${P==="wall"?"vec3 tv_=(viewMatrix*vec4(side_?vec3(0.,0.,1.):vec3(1.,0.,0.),0.)).xyz; if(tr_<.5) normal=normalize(normal*max(ar_,.12)+tv_*fl_*.9);":""}${P==="sofa"?"vec3 wv_=vec3(sin(vWp.x*17.+vWp.z*9.)+sin(vWp.z*23.-vWp.y*11.),0.,sin(vWp.z*19.+vWp.x*7.)+sin(vWp.x*29.+vWp.y*13.))*.045; normal=normalize(normal+(viewMatrix*vec4(wv_,0.)).xyz);":""}`),ne=ne.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { vec3 wn=inverseTransformDirection(normal,viewMatrix); vec3 al=diffuseColor.rgb; float up_=.55+.45*wn.y;
          vec3 E=strips(vWp); ${P==="wall"?"E*=mix(.35,1.,ar_)*(.75+.25*fl_*sin(uT*.0+1.));":"E*=up_*1.2;"}
          totalEmissiveRadiance+=al*E*3.1*uGain;${P==="wall"?"totalEmissiveRadiance+=ad_*uGain;":""}${P==="ceil"?"if(uSt>.5&&uSt<1.5){vec4 hc=hexg(vWp.xz*1.05);float q=smoothstep(.052,.034,hc.x)*step(.0,1.);vec2 ed=abs(vWp.xz)/(uDim.xz*.5);float inb=smoothstep(.93,.86,max(ed.x,ed.y));totalEmissiveRadiance+=mix(vec3(.75,.85,1.),mix(uA,uB,.5+.5*sin(vWp.x+uT)),.35)*(q*2.6+exp(-hc.x*10.)*.10)*inb*uGain;}":""}
          totalEmissiveRadiance+=(al*1.6+.045)*disco(vWp,${P==="wall"?"gN*sign(dot(gN,cameraPosition-vWp))":"wn"})*uGain;
          ${P==="wall"||P==="sofa"?"float fr_=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.4); totalEmissiveRadiance+=al*(E+.15*uA)*fr_*3.4*uGain;":""} }`),X.fragmentShader=ne},C.customProgramCacheKey=()=>"lit"+P,C}let h=(C,P,X,ne="obj")=>c(new gi({color:C,roughness:P,metalness:X,envMap:o,envMapIntensity:ne==="wall"?0:ne==="sofa"?.12:.8}),ne),u=(C,P)=>{let X=new Jt({color:on(C).multiplyScalar(P)});return X.userData.k=P,X};function d(C,P,X,ne){let de=[],Y=(nt,en)=>{let Ft=Math.hypot(nt,en),Vt=Ft*1.86,ui=Ft<1e-5?1.86:Math.sin(Vt)/Ft;return new Pt(nt*ui,Math.cos(Vt),en*ui)};for(let nt=0;nt<2;nt++)for(let en=0;en<=C;en++){let Ft=en/C*2-1,Vt=Math.sqrt(Math.max(0,1-Ft*Ft));if(Vt<.12)continue;let ui=[];for(let os=0;os<=P;os++){let Ys=Tt(-Vt,Vt,os/P),Qa=nt?Y(Ft,Ys):Y(Ys,Ft),$s=Math.sin((Ys+1)*C/2*Math.PI+(en+nt)*Math.PI)*ne*.75;ui.push(Qa.multiplyScalar(1+$s))}de.push(new ri(new Zn(ui),P,ne,X,!1))}let we=Math.cos(1.86),me=Math.sin(1.86),he=-1.12,ut=.56,Et=Math.round(C*1.5),Ke=(nt,en)=>{let Ft=en,Vt=Tt(me,ut,Ft)+Math.sin(Ft*Math.PI)*.05;return new Pt(Math.cos(nt)*Vt,Tt(we-.1,he,Ft),Math.sin(nt)*Vt)};for(let nt=0;nt<Et;nt++){let en=nt/Et*Math.PI*2,Ft=[];for(let Vt=0;Vt<=8;Vt++)Ft.push(Ke(en,Vt/8));de.push(new ri(new Zn(Ft),10,ne,X,!1))}for(let nt=1;nt<9;nt++){let en=[];for(let Ft=0;Ft<40;Ft++)en.push(Ke(Ft/40*Math.PI*2,nt/9));de.push(new ri(new Zn(en,!0),60,ne,X,!0))}return bf(de)}let f=new gi({color:14277860,roughness:.2,metalness:1,envMap:o,envMapIntensity:1.35}),m=new ya({color:1381146,roughness:.42,metalness:.7,clearcoat:1,clearcoatRoughness:.14,envMap:o,envMapIntensity:1.2}),v=new gi({color:16758629,roughness:.18,metalness:1,envMap:o,envMapIntensity:1.5}),g=(C,P=64)=>new va(C.map(X=>new ce(X[0],X[1])),P);function x(){let C=new Wt,P=Math.cos(1.86),X=Math.sin(1.86);C.add(new De(g([[X-.02,P+.1],[X+.035,P+.085],[X+.05,P+.02],[X+.05,P-.06],[X+.03,P-.12],[X-.04,P-.13]]),f)),C.add(new De(g([[.52,-1.06],[.62,-1.1],[.64,-1.2],[.6,-1.27],[.55,-1.28]]),v)),C.add(new De(g([[.55,-1.27],[.6,-1.36],[.58,-1.6],[.53,-2.4],[.46,-3.6],[.41,-4.7],[.4,-5.15],[.37,-5.24],[0,-5.26]]),m)),C.add(new De(g([[.4,-4.72],[.435,-4.74],[.435,-4.82],[.4,-4.84]]),v));let ne=new De(new Un(.16,.46,.1,3,.04),f);return ne.position.set(0,-2.1,.55),C.add(ne),C}let _=new Xi;_.environment=null;let b=new Wt;_.add(b),b.add(new De(d(t?30:34,t?70:100,t?5:6,.0195),f),x());let S={uT:a.uT,uK:{value:.3},uC:{value:on("#ff4a2a")},uD:{value:on("#ffd9a0")}},A=new De(new Dn(.9,48,32),new Ut({uniforms:S,vertexShader:"varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-normalize(p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform float uK;uniform vec3 uC,uD;void main(){float f=max(0.,dot(normalize(n),normalize(v)));gl_FragColor=vec4(mix(vec3(.012,.004,.006),mix(uC,uD,pow(f,5.))*(.25+pow(f,3.)*2.2),clamp(uK,0.,1.))*(1.+max(0.,uK-1.)*3.),1.);}"}));A.scale.set(1,1,1),b.add(A);let w=120,p=new ii(new Un(.075,1,.075,2,.035),new Jt({color:16777215}),w);p.frustumCulled=!1;let E=[on("#ff2f42").multiplyScalar(2.6),on("#3355ff").multiplyScalar(3),on("#ffb45e").multiplyScalar(2.4)];_.add(p);for(let C=0;C<w;C++){let P=C/w,X=new Qe,ne=.5+.5*Math.sin(P*6.283+.8);X.copy(E[0]).lerp(E[1],za(ne)),C%15===0&&X.copy(E[2]),p.setColorAt(C,X)}let L=(C,P,X,ne,de,Q)=>{let Y=new an,we=new Float32Array(C*3),me=new Float32Array(C);for(let Et=0;Et<C;Et++)we[Et*3]=(Ba()-.5)*P,we[Et*3+1]=(Ba()-.5)*X,we[Et*3+2]=(Ba()-.5)*ne,me[Et]=Ba();Y.setAttribute("position",new En(we,3)),Y.setAttribute("k",new En(me,1));let he=new Ut({uniforms:{uT:a.uT,uS:{value:de},uC:{value:on(Q)}},transparent:!0,depthWrite:!1,blending:Ci,vertexShader:"attribute float k;uniform float uT,uS;varying float a;void main(){vec3 p=position;p.x+=sin(uT*.2+k*40.)*.3;p.y+=sin(uT*.16+k*70.)*.3;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(26.,uS*(.4+k)/max(.2,-q.z));a=(.25+.75*k)*smoothstep(.2,1.2,-q.z);}",fragmentShader:"uniform vec3 uC;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(uC*a*smoothstep(.5,.0,d)*.5,1.);}"}),ut=new aa(Y,he);return ut.frustumCulled=!1,ut};_.add(L(t?160:320,16,12,10,60,"#ffb98a"));let R=new Xi,D=new Wt;R.add(D);let O=new Zt(1,1),B=h(16777215,.85,0,"wall"),z=[0,1,2,3].map(()=>{let C=new De(O,B);return D.add(C),C}),k=new De(O,h(1708054,.5,.2,"ceil"));k.rotation.x=Math.PI/2,D.add(k);let J=new Gs(O,{textureWidth:t?384:768,textureHeight:t?512:768,clipBias:.002,multisample:0,shader:{name:"fl",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vWp;void main(){vUv=textureMatrix*vec4(position,1.);vWp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;varying vec4 vUv;"+l+`
      void main(){vec2 u=vUv.xy/vUv.w;vec3 V=normalize(cameraPosition-vWp);float f=.10+.75*pow(clamp(1.-V.y,0.,1.),2.6);vec3 c=vec3(0.);float w=0.;
      for(int i=-3;i<=3;i++){float g=exp(-float(i*i)*.18);c+=texture2D(tDiffuse,u+vec2(float(i)*.0012,float(i)*.0042)).rgb*g;w+=g;}c/=w;if(!(c.r>=0.&&c.g>=0.&&c.b>=0.))c=vec3(0.);
      vec2 t=vWp.xz/.8;vec2 e=abs(fract(t)-.5);float ln=smoothstep(.488,.497,max(e.x,e.y));float mv=h21(floor(t));
      vec3 b=vec3(.045,.03,.04)*(.7+.6*mv);vec3 o=b*strips(vWp)*3.*uGain+(b*2.+.03)*disco(vWp,vec3(0.,1.,0.))*uGain+min(c,vec3(3.))*f*(1.-ln*.6);gl_FragColor=vec4(o,1.);}`}});Object.assign(J.material.uniforms,a),J.rotation.x=-Math.PI/2,D.add(J);let q=new De(O,h(1313552,.25,.4));q.rotation.x=-Math.PI/2,q.visible=!1,D.add(q);let ie=u(vn[0].a,3.2),Z=u(vn[0].b,2.2),ae=new Yn(1,1,1),Ae=[...Array(8)].map((C,P)=>{let X=new De(ae,P<4?ie:Z);return D.add(X),X}),Ue=(C,P,X,ne)=>{let de=[],Q=(Y,we,me)=>{for(let he=0;he<=8;he++){let ut=me+he/8*Math.PI/2;de.push(new Pt(Y+Math.cos(ut)*X,0,we+Math.sin(ut)*X))}};return Q(C/2-X,P/2-X,0),Q(-C/2+X,P/2-X,Math.PI/2),Q(-C/2+X,-P/2+X,Math.PI),Q(C/2-X,-P/2+X,Math.PI*1.5),new ri(new Zn(de,!0,"centripetal"),160,ne,6,!0)},st=[1,.7,.4].map((C,P)=>{let X=new De(Ue(3*C,3.6*C,.5*C,.022),P===1?Z.clone():ie.clone());return X.userData.b=P===1,X.position.y=Di-.16-P*.11,D.add(X),X}),j,Re=[0,1,2,3].map(()=>{let C=new Wt;return D.add(C),C}),Oe=()=>{let C=new Wt,P=new De(new Dn(.085,24,16),new Jt({color:on("#ffc98a").multiplyScalar(2.1)}));C.add(P,new De(g([[0,-.13],[.03,-.13],[.045,-.1],[.075,-.075],[.08,-.06]],24),v));let X=new De(new ri(new Zn([new Pt(0,-.12,0),new Pt(0,-.19,.03),new Pt(0,-.17,.13),new Pt(0,-.1,.155)]),14,.009,8),v),ne=new De(new Tn(.05,.05,.014,24),v);return ne.rotation.x=Math.PI/2,ne.position.set(0,-.1,.155),C.add(X,ne),C},Ze=[0,2].map(C=>[0,1,2,3].map(P=>{let X=Oe();return X.userData.i=P,Re[C].add(X),X})).flat(),Ce=new Wt;Re[2].add(Ce);{let C=h(10115622,.5,.05),P=new De(new Os(1.05,.075,14,80),C);P.rotation.x=Math.PI/2;let X=new De(new Os(1.17,.018,8,90),u("#ffc070",2.6));X.rotation.x=Math.PI/2;let ne=new De(new _r(1.03,48),new Jt({color:on("#ffd9a0").multiplyScalar(.55)}));ne.rotation.x=Math.PI/2,ne.position.y=.13,Ce.add(P,X,ne),[0,Math.PI/2].forEach(de=>[-.2,0,.2].forEach(Q=>{let Y=[];for(let me=0;me<=16;me++){let he=me/16*2-1,ut=Math.sqrt(1.05*1.05-Q*Q)*he;Y.push(new Pt(ut,-.17*(1-he*he),Q))}let we=new De(new ri(new Zn(Y),24,.03,8),C);we.rotation.y=de,Ce.add(we)}));for(let de=0;de<40;de++){let Q=de/40*Math.PI*2,Y=new De(new Tn(.018,.022,1,6).translate(0,.5,0),C);Y.position.set(Math.cos(Q)*1.1,0,Math.sin(Q)*1.1),Y.lookAt(Math.cos(Q)*3,-.22,Math.sin(Q)*3),Y.rotateX(Math.PI/2),Y.scale.y=1.35,Ce.add(Y)}}let qe=new Wt;Re[3].add(qe);{let C=new De(new Un(5.6,.26,2.3,3,.03),h(1708052,.16,.4));C.position.y=.13;let P=new De(Ue(5.62,2.32,.05,.014),Z);P.position.y=.24;let X=new De(Ue(5.62,2.32,.05,.01),ie);X.position.y=.05,qe.add(C,P,X)}let Gt=[];{let C=h(9079442,.35,.9),P=(X,ne,de)=>{let Q=ne.clone().sub(X),Y=new De(new Tn(de,de,Q.length(),8),C);return Y.position.copy(X).addScaledVector(Q,.5),Y.quaternion.setFromUnitVectors(new Pt(0,1,0),Q.normalize()),Y};[-1,1].forEach(X=>{let ne=new Wt,de=7.6,Q=.13;[[-Q,-Q],[Q,-Q],[-Q,Q],[Q,Q]].forEach(([Y,we])=>ne.add(P(new Pt(-de/2,Y,we),new Pt(de/2,Y,we),.018)));for(let Y=0;Y<20;Y++){let we=-de/2+Y*de/20,me=Y%2?1:-1;ne.add(P(new Pt(we,-Q*me,Q),new Pt(we+de/20,Q*me,Q),.009),P(new Pt(we,-Q,-Q*me),new Pt(we+de/20,-Q,Q*me),.009))}for(let Y=0;Y<4;Y++){let we=new Wt,me=new De(new Un(.17,.22,.17,3,.04),h(789520,.3,.5)),he=new De(new _r(.062,24),Y%2?Z:ie);he.rotation.x=Math.PI/2,he.position.y=-.113,we.add(me,he),we.position.set((Y-1.5)*1.9,-.32,0),we.userData.i=Y,ne.add(we),Gt.push(we)}ne.userData.k=X,qe.userData["t"+X]=ne,Re[3].add(ne)})}let je=()=>{let C=new Dn(1,40,28),P=C.attributes.position;for(let X=0;X<P.count;X++){let ne=P.getX(X),de=P.getY(X),Q=P.getZ(X),Y=Math.max(Math.abs(ne),Math.abs(de),1e-4),we=Math.hypot(ne,de),me=we/Y,he=1-.045*Math.pow(1-Math.min(Math.abs(ne),Math.abs(de))/Y,1.5)*we;P.setXYZ(X,ne*me*.225*he,de*me*.215*he,Q*.115*(1+.05*Math.sin(ne*9)*Math.sin(de*7)))}return C.computeVertexNormals(),C},pt=h(16777215,.8,0,"sofa"),St=34,se=new ii(new Un(1,.3,.82,4,.1),pt,St),xe=new ii(new Yn(1,.16,.7),h(1182222,.4,.5),St),fe=new ii(new Un(.33,.62,.24,4,.11),pt,St*3);[se,xe,fe].forEach(C=>{C.frustumCulled=!1,D.add(C)});let Fe=new ii(je(),j=h(12088370,.8,0),6);Fe.frustumCulled=!1,D.add(Fe);let Me=new Wt;D.add(Me);let ot=new De(new Un(1,.07,1,3,.03),h(788748,.08,.6)),Xe=new De(Ue(1,1,.02,.009),Z),mt=new De(new Un(1,.5,1,2,.04),h(2364956,.25,.8));Me.add(ot,Xe,mt);let wt=c(new gi({color:16777215,roughness:.04,metalness:.1,transparent:!0,opacity:.22,envMap:o,envMapIntensity:.45,side:kn,depthWrite:!1}),"obj"),It=g([[0,0],[.036,0],[.038,.008],[.045,.17],[.043,.17],[.036,.014],[0,.014]],20),F=new Wt;Me.add(F);let gt=["#ff5a2a","#ffc02e","#ff2f6a","#38d1b0","#ff5a2a","#ffc02e"].map((C,P)=>{let X=new Wt,ne=new De(new Tn(.04,.036,.12,18),new Ut({uniforms:{c:{value:on(C)}},vertexShader:"varying float y;varying vec3 n,v;void main(){y=position.y/.12+.5;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-normalize(p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float y;varying vec3 n,v;uniform vec3 c;void main(){float f=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*mix(.10,.52,y)*(.45+.65*f)+vec3(1.,.9,.75)*pow(f,18.)*.12+c*smoothstep(.96,1.,y)*.25,1.);}"}));ne.position.y=.075;let de=new De(new Tn(.005,.005,.24,6),new Jt({color:16771536}));return de.position.set(.012,.15,0),de.rotation.z=-.2,X.add(ne,de,new De(It,wt)),X.scale.setScalar(1.15),F.add(X),X}),zt=(()=>{let C=document.createElement("canvas");C.width=C.height=128;let P=C.getContext("2d"),X=P.createRadialGradient(64,64,6,64,64,64);return X.addColorStop(0,"rgba(0,0,0,.92)"),X.addColorStop(.6,"rgba(0,0,0,.55)"),X.addColorStop(1,"rgba(0,0,0,0)"),P.fillStyle=X,P.fillRect(0,0,128,128),new si(C)})(),_e=(C,P,X)=>{let ne=new De(new Zt(C,P),new Jt({map:zt,transparent:!0,depthWrite:!1}));return ne.rotation.x=-Math.PI/2,ne.position.y=X,ne},qt=_e(1,1,.006);Me.add(qt),gt.forEach(C=>{let P=_e(.16,.16,.002);P.renderOrder=1,C.add(P)});let et=(()=>{let C=document.createElement("canvas");C.width=256,C.height=360;let P=C.getContext("2d");P.fillStyle="#12060c",P.fillRect(0,0,256,360),P.fillStyle="#ffd23e",P.fillRect(18,20,150,22);for(let Y=0;Y<8;Y++)P.fillStyle=Y===2?"#ff2f42":"rgba(255,240,225,.16)",P.fillRect(14,62+Y*36,228,28),P.fillStyle="rgba(255,240,225,.85)",P.fillRect(26,72+Y*36,70+Y*37%90,8);let X=new Wt,ne=new De(new Un(.27,.016,.37,3,.007),h(657932,.25,.7)),de=new si(C);de.colorSpace=mn;let Q=new De(new Zt(.25,.345),new Jt({map:de}));return Q.rotation.x=-Math.PI/2,Q.position.y=.0092,X.add(ne,Q),X.rotation.y=.35,F.add(X),X})(),rt=(()=>{let C=new Wt,P=new De(g([[0,0],[.12,0],[.19,.022],[.2,.03],[.12,.012],[0,.012]],40),h(15327960,.2,.05));C.add(P);let X=[["#e8641b",.042,5],["#7a1b3d",.021,22],["#8fae2c",.021,14],["#d6263a",.026,9]],ne=11,de=()=>(ne=ne*16807%2147483647)/2147483647;return X.forEach(([Q,Y,we],me)=>{let he=new ii(new Dn(Y,14,10),h(on(Q),.32,0),we),ut=new yn;for(let Et=0;Et<we;Et++){let Ke=me*Math.PI/2+(de()-.5)*1.3,nt=.035+de()*.1;ut.position.set(Math.cos(Ke)*nt,.014+Y+(Et>we*.55?Y*1.35:0),Math.sin(Ke)*nt),ut.updateMatrix(),he.setMatrixAt(Et,ut.matrix)}C.add(he)}),F.add(C),C})(),T=(()=>{let C=new Wt;return C.add(new De(d(16,26,4,.034),f),x(),new De(new Dn(.93,24,16),new gi({color:789520,roughness:.9}))),C.scale.setScalar(.036),C})(),y=[0,1].map(C=>{let P=T.clone();return P.rotation.set(Math.PI/2,0,C?.9:-.5),F.add(P),P}),H=new Wt;D.add(H);let le=document.createElement("canvas");le.width=1024,le.height=576;let W=le.getContext("2d"),ge=new si(le);ge.colorSpace=mn,ge.anisotropy=4;let Te=new Jt({map:ge});Te.color.setScalar(.92);let ee=new De(new Zt(2.72,1.53),Te),te=new De(new Un(2.84,1.65,.07,3,.03),h(394503,.2,.7));te.position.z=-.045,H.add(te,ee);let be=new Ut({uniforms:a,transparent:!0,depthWrite:!1,blending:Ci,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 uA;uniform float uBeat,uGain;void main(){vec2 q=max(abs(u)-vec2(.70,.56),0.);float d=length(q*vec2(1.7,1.));gl_FragColor=vec4(uA*exp(-d*7.)*smoothstep(1.,.72,max(abs(u.x),abs(u.y)))*(.55+uBeat*.35)*uGain,1.);}"}),Be=new De(new Zt(4.1,3),be);Be.position.z=-.07,H.add(Be);let I=[],K=[-1,1].map(C=>{let P=new Wt;return P.add(new De(new Un(.42,1.35,.36,3,.03),h(657419,.3,.4))),P.userData.s=C,[[-.36,.165],[.06,.165],[.46,.085]].forEach(([X,ne])=>{let de=new De(g([[0,.02],[ne*.32,.05],[ne*.36,0],[ne*.86,.07],[ne*.95,.09],[ne,.07],[ne*1.06,.06]],32),h(2760999,.45,.5));de.rotation.x=Math.PI/2,de.position.set(0,X,.125);let Q=new De(new Os(ne*1.1,.008,8,48),Z);Q.position.set(0,X,.185),P.add(de,Q),I.push(de)}),D.add(P),P}),oe=new Wt;D.add(oe);{let P=[];for(let Q=0;Q<22;Q++){let Y=(Q+.5)/22*Math.PI,we=Math.max(4,Math.round(44*Math.sin(Y)));for(let me=0;me<we;me++)P.push([Y,me/we*Math.PI*2])}let X=new ii(new Yn(.036,.036,.012),new gi({color:16777215,metalness:1,roughness:.05,envMap:o,envMapIntensity:.55,flatShading:!0}),P.length),ne=new yn;P.forEach(([Q,Y],we)=>{ne.position.set(Math.sin(Q)*Math.cos(Y)*.27,Math.cos(Q)*.27,Math.sin(Q)*Math.sin(Y)*.27),ne.lookAt(0,0,0),ne.rotateX((Ba()-.5)*.1),ne.updateMatrix(),X.setMatrixAt(we,ne.matrix)}),oe.add(X,new De(new Dn(.27-.008,24,16),m));let de=new De(new Tn(.008,.008,1,6),v);de.position.y=.7,oe.add(de)}let pe=C=>new Ut({uniforms:{uC:{value:on(C)},uK:{value:.2},uT:a.uT},transparent:!0,depthWrite:!1,side:kn,blending:Ci,vertexShader:"varying vec3 n,v;varying float y;void main(){y=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-normalize(p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;varying float y;uniform vec3 uC;uniform float uK;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(uC*f*uK*pow(clamp(y,0.,1.),1.7),1.);}"}),Pe=new Tn(.03,.52,3.4,28,1,!0);Pe.translate(0,-1.7,0);let Le=[0,1,2,3].map(C=>{let P=new De(Pe,pe(C%2?vn[0].b:vn[0].a));return P.userData.i=C,D.add(P),P}),Je=document.createElement("canvas");Je.width=1024,Je.height=256;let re=Je.getContext("2d"),dt=new si(Je),He=new De(new Zt(2.8,.7),new Jt({map:dt,transparent:!0,depthWrite:!1,blending:Ci}));He.rotation.y=Math.PI,D.add(He),D.add(L(t?90:180,6,3,6,9,"#ffcfa6")),D.children.at(-1).position.y=1.5;let ue=new yn,ft=0,Kt=0;function Fn(C,P){if(Math.abs(C-ft)<.002&&Math.abs(P-Kt)<.002)return;ft=C,Kt=P,a.uDim.value.set(C,Di,P);let X=Di/2;[[0,-P/2,0,C],[0,P/2,Math.PI,C],[-C/2,0,Math.PI/2,P],[C/2,0,-Math.PI/2,P]].forEach((Ke,nt)=>{z[nt].position.set(Ke[0],X,Ke[1]),z[nt].rotation.y=Ke[2],z[nt].scale.set(Ke[3],Di,1)}),k.position.y=Di,k.scale.set(C,P,1),J.scale.set(C,P,1),q.scale.set(C,P,1),[Di-.05,.03].forEach((Ke,nt)=>{[[0,-P/2+.05,C,.025],[0,P/2-.05,C,.025],[-C/2+.05,0,.025,P],[C/2-.05,0,.025,P]].forEach((Vt,ui)=>{let os=Ae[nt*4+ui];os.position.set(Vt[0],Ke,Vt[1]),os.scale.set(Vt[2],.025,Vt[3])})}),st.forEach(Ke=>Ke.scale.set(C/4.6,1,P/5.4));let ne=0,de=(Ke,nt,en)=>{let Ft=Math.max(1,Math.round(Ke/.95)),Vt=Ke/Ft;for(let ui=0;ui<Ft&&ne<St;ui++,ne++){let os=(ui+.5)*Vt-Ke/2,[Ys,Qa]=nt(os);ue.rotation.set(0,en,0),ue.position.set(Ys,.33,Qa),ue.scale.set(Vt*.985,1,1),ue.updateMatrix(),se.setMatrixAt(ne,ue.matrix),ue.position.y=.1,ue.scale.set(Vt,1,1),ue.updateMatrix(),xe.setMatrixAt(ne,ue.matrix);for(let $s=0;$s<3;$s++){let pu=($s-1)*Vt/3,mu=Math.sin(en),gu=Math.cos(en),xu=-.34;ue.position.set(Ys+pu*gu+xu*mu,.72,Qa-pu*mu+xu*gu),ue.rotation.set(0,en,0),ue.rotateX(-.14),ue.scale.set(Vt/3/.33*.985,1,1),ue.updateMatrix(),fe.setMatrixAt(ne*3+$s,ue.matrix)}}},Q=.5;de(C-.12,Ke=>[Ke,P/2-Q],Math.PI);let Y=P-3.2,we=P/2-.94-Y/2;de(Y,Ke=>[-C/2+Q,we+Ke],Math.PI/2),de(Y,Ke=>[C/2-Q,we+Ke],-Math.PI/2),se.count=xe.count=ne,fe.count=ne*3,[se,xe,fe].forEach(Ke=>Ke.instanceMatrix.needsUpdate=!0),[[-C*.3,P/2-.62,Math.PI+.2],[C*.12,P/2-.62,Math.PI-.25],[-C/2+.62,we-.3,Math.PI/2+.2],[C/2-.62,we+.3,-Math.PI/2-.25],[C*.34,P/2-.62,Math.PI+.3],[-C/2+.62,we+.9,Math.PI/2-.3]].forEach((Ke,nt)=>{ue.position.set(Ke[0],.655,Ke[1]),ue.rotation.set(-.3,Ke[2],.12,"YXZ"),ue.scale.setScalar(1),ue.updateMatrix(),Fe.setMatrixAt(nt,ue.matrix)}),ue.rotation.order="XYZ",Fe.instanceMatrix.needsUpdate=!0;let me=Math.min(1.9,C*.23),he=Math.min(3,Math.max(1.2,P-4.1));Me.position.set(0,0,P/2-1.6-he/2),ot.scale.set(me,1,he),Xe.scale.set(me*1,1,he*1),mt.scale.set(me*.5,1,he*.7),ot.position.y=.58,Xe.position.y=.535,mt.position.y=.27,gt.forEach((Ke,nt)=>Ke.position.set((nt%2?.3:-.3)*me+nt%3*.05,.615,(nt/5-.5)*he*.78+nt%2*.09)),qt.scale.set(me*1.5,he*1.25,1),et.position.set(-.06*me,.625,he*.02),rt.position.set(.02*me,.616,he*.36),y[0].position.set(.05*me,.65,-he*.2),y[1].position.set(-.02,.65,he*.24);let ut=C>8;H.position.set(0,ut?1.8:1.62,-P/2+.13),H.scale.set(ut?1.95:Tt(1,1.16,Fr((C-4.6)/2)),ut?1.34:Tt(1,1.16,Fr((C-4.6)/2)),1),Ze.forEach(Ke=>{let nt=Ke.userData.i;Ke.position.set((nt<2?-1:1)*(C/2-.16),1.86,(nt===0||nt===2?-.12:.2)*P),Ke.rotation.y=nt<2?-Math.PI/2:Math.PI/2}),Ce.position.set(0,Di-.26,P*.02),qe.position.set(0,0,-P/2+1.2),[-1,1].forEach(Ke=>qe.userData["t"+Ke].position.set(0,Di-.24,Ke<0?-P*.27:P*.1));let Et=1.42*H.scale.x+.36;K.forEach(Ke=>Ke.position.set(Ke.userData.s*Math.min(Et,C/2-.28),ut?.95:.69,-P/2+.3)),a.uBall.value.set(0,2.38,-P*.06),oe.position.copy(a.uBall.value),He.position.set(0,1.78,P/2-.03),He.scale.setScalar(Tt(1,1.5,Fr((C-4.6)/5))),Le.forEach((Ke,nt)=>Ke.position.set((nt<2?-1:1)*C*.33,Di-.12,(nt%2?.26:-.26)*P))}Fn(vn[0].w,vn[0].d);let Rn=new Xi,Hr=new De(new Dn(300,24,16),new Ut({side:_n,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){float h=max(0.,normalize(p).y);gl_FragColor=vec4(mix(vec3(.050,.026,.052),vec3(.008,.009,.030),smoothstep(0.,.5,h)),1.);}"}));Rn.add(Hr);{let C=new Zt(420,90,200,40);C.rotateX(-Math.PI/2);let P=C.attributes.position,X=(de,Q)=>{let Y=0,we=1,me=.021;for(let he=0;he<6;he++)Y+=we*(1-Math.abs(Math.sin(de*me+he*1.7+Math.sin(Q*me*1.3+he)*1.4))),we*=.5,me*=2.03;return Y};for(let de=0;de<P.count;de++){let Q=P.getX(de),Y=P.getZ(de);P.setY(de,za((45-Y)/62)*(X(Q,Y)*30+8))}C.computeVertexNormals();let ne=new De(C,new Ut({vertexShader:"varying vec3 n,p;void main(){n=normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 n,p;void main(){vec3 N=normalize(n);float l=max(0.,dot(N,normalize(vec3(-.6,.55,.5))));float s=smoothstep(26.,44.,p.y+N.y*10.);vec3 c=mix(vec3(.018,.020,.045),vec3(.17,.21,.36),s)*(.14+l*1.05);gl_FragColor=vec4(mix(vec3(.045,.024,.05),c,smoothstep(4.,34.,p.y)),1.);}"}));ne.position.set(0,-4,-150),Rn.add(ne)}let Ya=`uniform float uT;varying vec3 w;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
    vec3 pt(vec3 p,vec3 n,vec3 q,vec3 c,float r){vec3 d=q-p;float l=dot(d,d);return c*(max(0.,dot(n,d/sqrt(l)))*.85+.15)/(1.+l*r);}
    vec3 seg(vec3 p,vec3 n,vec3 a,vec3 b,vec3 c,float r){vec3 k=b-a;return pt(p,n,a+k*clamp(dot(p-a,k)/dot(k,k),0.,1.),c,r);}
    vec3 street(vec3 p,vec3 n){return seg(p,n,vec3(-3.1,4.3,1.5),vec3(3.1,4.3,1.5),vec3(3.6,2.1,.9),.42)+seg(p,n,vec3(-2.6,3.32,1.0),vec3(2.6,3.32,1.0),vec3(3.2,1.9,.85),.75)+pt(p,n,vec3(0.,1.4,.9),vec3(2.6,.22,.16),.5)+seg(p,n,vec3(5.2,3.,1.1),vec3(5.2,7.,1.1),vec3(3.2,.35,.45),.5)+pt(p,n,vec3(-4.35,3.25,.55),vec3(1.9,1.7,1.35),1.3)+pt(p,n,vec3(-11.,6.,6.),vec3(1.5,1.05,.6),.045)+vec3(.010,.011,.022);}`,$a="varying vec3 w,nn;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;nn=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",is=C=>new Ut({uniforms:{uT:a.uT},vertexShader:$a,fragmentShader:Ya+"varying vec3 nn;void main(){vec3 n=normalize(nn),V=normalize(cameraPosition-w),a=vec3(.2);float g=0.;"+C+"vec3 c=a*street(w,n)*1.1;vec3 r=reflect(-V,n);c+=g*(vec3(3.,1.8,.8)*pow(max(0.,dot(r,normalize(vec3(0.,4.,1.6)-w))),18.)+vec3(2.4,.3,.3)*pow(max(0.,dot(r,normalize(vec3(5.2,5.,1.2)-w))),18.));gl_FragColor=vec4(c,1.);}"}),Oi=is("vec2 u=vec2(w.x,w.y)*vec2(3.7,12.);float rw=floor(u.y);u.x+=mod(rw,2.)*.5;vec2 f=fract(u),i=floor(u);float e=min(min(f.x,1.-f.x)*3.2,min(f.y,1.-f.y));float m=smoothstep(.03,.13,e);float k=h2(i);a=mix(vec3(.060,.054,.052),mix(vec3(.17,.062,.043),vec3(.27,.105,.07),k)*(.75+.5*n2(w.xy*34.)),m);n=normalize(n+vec3((k-.5)*.10+(f.x<.5?-1.:1.)*(1.-smoothstep(.0,.16,min(f.x,1.-f.x)))*.5,(f.y<.5?-1.:1.)*(1.-smoothstep(.05,.24,min(f.y,1.-f.y)))*.7,0.));a*=mix(.55,1.,smoothstep(0.,1.2,w.y));"),ci=is("a=vec3(.115,.105,.10)*(.8+.4*n2(w.xy*7.+w.z*5.));g=.12;"),yi=is("a=vec3(.035,.03,.032);g=.5;"),hi=is("a=vec3(.62,.36,.14);g=1.3;"),ss=is("a=vec3(.50,.02,.045)*(.7+.5*pow(1.-abs(dot(n,V)),2.));"),Ct=(C,P,X,ne,de,Q=Rn)=>{let Y=new De(C,P);return Y.position.set(X,ne,de),Q.add(Y),Y},hn=(C,P,X)=>new Yn(C,P,X);{let C=new yr([[-15,0],[15,0],[15,11],[-15,11]].map(Y=>new ce(...Y))),P=(Y,we,me,he)=>{let ut=new Us([[Y-me/2,we],[Y-me/2,we+he],[Y+me/2,we+he],[Y+me/2,we]].map(Et=>new ce(...Et)));C.holes.push(ut)};P(0,.16,2.7,2.75),[-10.5,-7.2,-3.6,0,3,8.2,11.4].forEach(Y=>P(Y,6.7,1.5,2.3)),[-11,-8].forEach(Y=>P(Y,1.1,2.1,2.2)),[9,12].forEach(Y=>P(Y,1.1,2.1,2.2));let X=new De(new _a(C,{depth:.35,bevelEnabled:!1}),Oi);X.position.z=-.35,Rn.add(X);let ne=Y=>new Ut({uniforms:{uT:a.uT},vertexShader:"varying vec2 u;varying vec3 w;void main(){u=uv;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;varying vec3 w;uniform float uT;void main(){float c=pow(.5+.5*sin(u.x*70.),.7);vec3 k=${Y?"mix(vec3(.55,.24,.08),vec3(.9,.5,.2),u.y)*(.22+.35*c)*smoothstep(.0,.25,abs(u.x-.5))":"vec3(.012,.012,.02)+vec3(.05,.03,.04)*u.y"};gl_FragColor=vec4(k,1.);}`}),de=ne(1),Q=ne(0);[-10.5,-7.2,-3.6,0,3,8.2,11.4].forEach((Y,we)=>{Ct(new Zt(1.5,2.3),we%3===1?de:Q,Y,7.85,-.24),Ct(hn(1.8,.14,.5),ci,Y,6.62,.08),Ct(hn(1.8,.2,.3),ci,Y,9.12,.05),Ct(hn(.05,2.3,.06),yi,Y,7.85,-.2),Ct(hn(1.5,.05,.06),yi,Y,8.2,-.2)}),[-11,-8,9,12].forEach((Y,we)=>{Ct(new Zt(2.1,2.2),we%2?de:Q,Y,2.2,-.24),Ct(hn(2.4,.14,.5),ci,Y,1.03,.08),Ct(hn(.05,2.2,.06),yi,Y,2.2,-.2)}),Ct(hn(30,.3,.5),ci,0,5.75,.06),Ct(hn(30,.5,.8),ci,0,11.1,.1),Ct(hn(30,.7,.22),ci,0,.35,.06).visible=!1,Ct(hn(10,.16,3.4),ci,0,.08,1.35)}let bs=new Ut({uniforms:{uT:a.uT},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uT;void main(){float o=smoothstep(.10,.34,abs(u.x-.5)-.05*pow(1.-u.y,2.));float c=pow(.5+.5*sin(u.x*62.+sin(u.y*5.)*.6),1.4);vec3 v=vec3(.95,.045,.07)*(.10+.9*c)*(.35+.9*u.y);vec3 i=mix(vec3(2.6,1.15,.42),vec3(1.3,.25,.12),abs(u.x-.5)*5.)*(.55+.6*u.y+.12*sin(uT*2.1));gl_FragColor=vec4(mix(i,v,o),1.);}"});Ct(new Zt(2.7,2.75),bs,0,1.535,-.33),[-1.35,0,1.35].forEach(C=>Ct(hn(C?.12:.07,2.8,.14),hi,C,1.56,-.1)),Ct(hn(2.8,.12,.16),hi,0,2.95,-.1),[-.13,.13].forEach(C=>Ct(new Tn(.022,.022,.9,12),hi,C,1.35,.04)),Ct(hn(2.3,.02,7.2),ss,0,.175,3.2).visible=!1;let mc=Ct(new Zt(2.2,7.5),ss,0,.172,3);mc.rotation.x=-Math.PI/2,[-1,1].forEach(C=>{let P=[1,2.7];P.forEach(ne=>{Ct(g([[.17,0],[.17,.03],[.06,.06],[.027,.09],[.027,.86],[.045,.87],[.045,.91],[.06,.95],[.045,1],[0,1.02]],28),hi,C*1.45,.16,ne)});let X=[];for(let ne=0;ne<=20;ne++){let de=ne/20;X.push(new Pt(C*1.45,.16+.86-Math.sin(de*Math.PI)*.3,Tt(P[0],P[1],de)))}Rn.add(new De(new ri(new Zn(X),30,.032,10),ss))}),Ct(hn(6.5,1.75,1.5),yi,0,4.35,.74),[3.42,5.28].forEach(C=>Ct(hn(6.7,.12,1.62),hi,0,C,.76));let ws=document.createElement("canvas");ws.width=2048,ws.height=540;let Qt=ws.getContext("2d"),Xs=new si(ws);Xs.anisotropy=8;let gc=Ct(new Zt(6.2,1.63),new Jt({map:Xs}),0,4.35,1.515),xc=Ct(hn(.34,4.3,1.25),yi,5.2,5,.85),Es=document.createElement("canvas");Es.width=256,Es.height=900;let M=Es.getContext("2d"),U=new si(Es);U.anisotropy=4;let $=new Jt({map:U});[-1,1].forEach(C=>{let P=Ct(new Zt(1.15,4.1),$,5.2+C*.176,5,.85);P.rotation.y=C*Math.PI/2});let G=Ct(new Zt(.95,3.4),$,5.2,5,1.49);G.scale.set(.32,1.2,1),G.visible=!1,xc.rotation.y=0;let V=[];for(let C=0;C<40;C++)[3.42,5.28].forEach(P=>V.push([Tt(-3.2,3.2,C/39),P,1.6]));for(let C=1;C<9;C++)[-3.2,3.2].forEach(P=>V.push([P,Tt(3.42,5.28,C/9),1.56]));for(let C=0;C<12;C++)for(let P=0;P<4;P++)V.push([Tt(-2.9,2.9,C/11),3.35,Tt(.25,1.35,P/3)]);let ve=new ii(new Dn(.043,10,8),new Jt({color:16777215}),V.length),ze=new Qe;V.forEach((C,P)=>{let X=new yn;X.position.set(...C),X.updateMatrix(),ve.setMatrixAt(P,X.matrix),ve.setColorAt(P,ze.set(1,.7,.3))}),ve.frustumCulled=!1,Rn.add(ve);let Se=document.createElement("canvas");Se.width=1024,Se.height=512;let ye=Se.getContext("2d"),Ye=new si(Se);Ye.colorSpace=mn,Ye.anisotropy=8,Ct(new Un(2.46,1.26,.07,3,.03),hi,-4.35,2.35,.05),Ct(new Zt(2.38,1.19),new Jt({map:Ye,color:on("#ffffff").multiplyScalar(.5)}),-4.35,2.35,.092);{let C=Ct(new Tn(.07,.15,.2,24,1,!0),hi,-4.35,3.42,.5);C.rotation.x=-.5,Ct(new Dn(.055,12,8),new Jt({color:on("#ffedc8").multiplyScalar(4)}),-4.35,3.36,.5);let P=new Zn([new Pt(-4.35,3.25,0),new Pt(-4.35,3.62,.12),new Pt(-4.35,3.62,.42),new Pt(-4.35,3.5,.5)]);Rn.add(new De(new ri(P,20,.018,8),hi))}let tt=new Gs(new Zt(60,34),{textureWidth:t?420:900,textureHeight:t?640:700,clipBias:.002,multisample:0,shader:{name:"rd",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uT:{value:0}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 w;void main(){vUv=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;varying vec4 vUv;"+Ya+"void main(){vec2 u=vUv.xy/vUv.w;vec3 V=normalize(cameraPosition-w);float gr=n2(w.xz*46.),pd=smoothstep(.42,.66,n2(w.xz*.42+3.)*.65+n2(w.xz*1.3)*.35);vec2 rp=(vec2(n2(w.xz*18.),n2(w.xz*18.+9.))-.5)*mix(.030,.006,pd);vec3 c=vec3(0.);float W=0.;for(int i=-3;i<=3;i++){float g=exp(-float(i*i)*.16);c+=texture2D(tDiffuse,u+rp+vec2(0.,float(i)*mix(.017,.003,pd))).rgb*g;W+=g;}c/=W;if(!(c.r>=0.&&c.g>=0.&&c.b>=0.))c=vec3(0.);float f=mix(.10,.22,pd)+.7*pow(clamp(1.-V.y,0.,1.),3.);vec3 a=vec3(.050,.048,.052)*(.55+.9*gr)*mix(1.,.45,pd);gl_FragColor=vec4(a*street(w,vec3(0.,1.,0.))*1.3+min(c,vec3(3.))*f*mix(.62,1.,pd),1.);}"}});tt.material.uniforms.uT=a.uT,tt.rotation.x=-Math.PI/2,tt.position.set(0,0,14),Rn.add(tt),Ct(new Tn(.05,.08,6.4,12),yi,-11,3.2,6),Ct(new Dn(.2,16,12),new Jt({color:on("#ffcf8a").multiplyScalar(3.4)}),-11,6.45,6),[[-21,8,11],[21.5,9.5,12.5]].forEach(C=>Ct(hn(11,C[1]*1.6,10),yi,C[0],C[1]*.8,-5));let xt=L(t?420:800,26,12,22,34,"#ffe9d6");xt.position.set(0,6,7),xt.material.vertexShader=xt.material.vertexShader.replace("vec3 p=position;","vec3 p=position;p.y=mod(p.y+6.-uT*(.5+k*.7),12.)-6.;p.x+=sin(uT*.5+k*30.)*.4;"),Rn.add(xt);function We(C,P,X,ne){let Y=Qt.createLinearGradient(0,0,0,540);Y.addColorStop(0,"#1a0306"),Y.addColorStop(1,"#070102"),Qt.fillStyle=Y,Qt.fillRect(0,0,2048,540);let we=430,me=()=>Qt.font=`italic 900 ${we}px ${_s(C)}`;for(me();Qt.measureText(C).width>1788&&we>80;)we-=10,me();Qt.textAlign="center",Qt.textBaseline="middle",Qt.lineJoin="round";let he=540/2+we*.03;Qt.shadowColor="#ff3a1e",Qt.shadowBlur=90,Qt.fillStyle="rgba(255,70,30,.35)",Qt.fillText(C,2048/2,he),Qt.fillText(C,2048/2,he),Qt.shadowBlur=26,Qt.lineWidth=we*.055,Qt.strokeStyle="#ff5a26",Qt.strokeText(C,2048/2,he),Qt.shadowBlur=0,Qt.fillStyle="#fff1d2",Qt.fillText(C,2048/2,he),Xs.colorSpace=mn,Xs.needsUpdate=!0,gc.material.color.setScalar(.86),M.fillStyle="#12020a",M.fillRect(0,0,256,900),M.textAlign="center",M.textBaseline="middle",M.font=`italic 900 140px ${_s(ne)}`,[...ne].forEach((Et,Ke)=>{let nt=64+(Ke+.5)*(772/ne.length);M.shadowColor="#ff1f4a",M.shadowBlur=40,M.fillStyle="#ff5b78",M.fillText(Et,122,nt),M.fillText(Et,122,nt),M.shadowBlur=0,M.fillStyle="#ffe6ea",M.fillText(Et,122,nt)}),U.colorSpace=mn,U.needsUpdate=!0,$.color.setScalar(.95),Y=ye.createLinearGradient(0,0,1024,512),Y.addColorStop(0,"#1b4fae"),Y.addColorStop(.5,"#164392"),Y.addColorStop(1,"#0e2f6e"),ye.fillStyle=Y,ye.fillRect(0,0,1024,512),ye.strokeStyle="#fff",ye.lineWidth=9,ye.beginPath(),ye.roundRect(24,24,976,464,34),ye.stroke(),ye.fillStyle="#fff",ye.textAlign="center",ye.textBaseline="middle";let ut=(Et,Ke,nt,en)=>{let Ft=nt,Vt=()=>ye.font=`${en} ${Ft}px "Golos",Arial,sans-serif`;for(Vt();ye.measureText(Et).width>880&&Ft>34;)Ft-=3,Vt();ye.fillText(Et,512,Ke)};X?(ut(P,138,108,600),ut(X,332,250,800)):ut(P,262,120,700),Ye.needsUpdate=!0}let lt=new Xi,Yt={uT:a.uT,uX:{value:0},uC:a.uA},Ht=new De(new Zt(26,12),new Ut({uniforms:Yt,vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"varying vec3 w;uniform float uT,uX;uniform vec3 uC;void main(){float x=w.x*2.5+sin(w.x*.9)*1.3+sin(w.y*.5+w.x)*.16+sin(uT*.3+w.x)*.05;float a=sin(x*2.6),f=.5+.5*a;float d=cos(x*2.6);vec3 b=mix(vec3(.030,.003,.006),vec3(.46,.022,.04),pow(f,1.5));float l=exp(-pow((w.x-uX)*.62,2.))*exp(-pow((w.y-1.5)*.36,2.));vec3 c=b*(.05+l*1.9)+vec3(1.,.28,.2)*pow(max(0.,d*.8+.2),6.)*f*(.012+l*.20);c*=smoothstep(-.2,1.2,w.y);gl_FragColor=vec4(c,1.);}"}));Ht.position.set(0,5,-2.6),lt.add(Ht);let Nt=new Gs(new Zt(26,14),{textureWidth:t?420:900,textureHeight:t?560:600,clipBias:.002,multisample:0,shader:{name:"sg",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uX:{value:0}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 w;void main(){vUv=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;varying vec4 vUv;varying vec3 w;uniform float uX;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}void main(){vec2 u=vUv.xy/vUv.w;float pl=w.x*4.2,id=floor(pl),e=min(fract(pl),1.-fract(pl));float gr=n2(vec2(w.x*60.+id*9.,w.z*3.+id*5.));vec3 a=mix(vec3(.10,.042,.018),vec3(.23,.105,.045),gr*.7+h2(vec2(id,3.))*.3)*smoothstep(0.,.03,e);vec3 c=vec3(0.);float W=0.;for(int i=-3;i<=3;i++){float g=exp(-float(i*i)*.18);c+=texture2D(tDiffuse,u+vec2((gr-.5)*.006,float(i)*.0065)).rgb*g;W+=g;}c/=W;if(!(c.r>=0.&&c.g>=0.&&c.b>=0.))c=vec3(0.);float d=length((w.xz-vec2(uX,0.))*vec2(1.,1.15));float s=smoothstep(.98,.80,d);gl_FragColor=vec4(a*(.035+s*2.6+exp(-d*1.1)*.35)+min(c,vec3(2.))*(.26+.1*gr),1.);}"}});Nt.rotation.x=-Math.PI/2,Nt.position.set(0,0,3),lt.add(Nt);let rn=[-1.75,0,1.75],ke=rn.map((C,P)=>{let X=new Wt;X.position.x=C;let ne=[f,m,v].map(me=>{let he=me.clone();return he.envMapRotation=me.envMapRotation,he}),de=new De(g([[.24,0],[.25,.015],[.24,.035],[.05,.05],[.02,.08],[.014,1.42],[.024,1.43],[.024,1.5],[0,1.5]],40),ne[1]),Q=new De(new Tn(.021,.021,.1,16),ne[2]);Q.position.y=.82;let Y=T.clone();Y.traverse(me=>{me.isMesh&&(me.material=me.material===f?ne[0]:me.material===m?ne[1]:me.material===v?ne[2]:me.material)}),Y.scale.setScalar(.062),Y.position.set(0,1.76,.1),Y.rotation.x=.55;let we=_e(.8,.8,.004);return X.add(de,Q,Y,we),X.userData={m:Y,mt:ne,on:P===0?1:0},lt.add(X),X}),un=new De(new Tn(.1,.92,7,40,1,!0).translate(0,-3.5,0),pe("#ffe2b8"));un.position.set(0,7,0),lt.add(un),lt.add(L(t?90:160,8,5,4,8,"#ffdcb0")),lt.children.at(-1).position.y=2.4;let Lt=new sn(4,4,{type:cn,samples:t?2:4}),On=new oc(n,Lt),pn=new lc(_,r),rs=new Ur(new ce(256,256),.62,.72,.92),Gn=new Nr({uniforms:{tDiffuse:{value:null},uT:{value:0},uFlash:{value:0},uFade:{value:1},uAsp:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uT,uFlash,uFade,uAsp;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 d=u-.5;float r2=dot(d,d);vec2 o=d*r2*.010;vec3 c=vec3(texture2D(tDiffuse,u-o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u+o).b);
      c*=1.-smoothstep(.12,.75,r2*1.3)*.55;c=aces(c*.80);float l_=dot(c,vec3(.3,.59,.11));c=mix(vec3(l_),c,.95);c=mix(c,vec3(1.,.80,.56),uFlash);c=pow(c,vec3(1./2.2));c=c*c*(3.-2.*c)*.38+c*.62;
      c+=(fract(sin(dot(gl_FragCoord.xy+fract(uT)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;gl_FragColor=vec4(c*uFade,1.);}`});On.addPass(pn),On.addPass(rs),On.addPass(Gn);let Bn=1,vt=1,$e=!1;function Cn(){Bn=i.clientWidth||innerWidth,vt=i.clientHeight||innerHeight,$e=Bn/vt<.85,n.setPixelRatio(s),n.setSize(Bn,vt,!1),On.setPixelRatio(s),On.setSize(Bn,vt),rs.setSize(Bn*s*.5,vt*s*.5),r.aspect=Bn/vt}Cn();let Ie={p:0,view:"story",mood:0,size:0,yaw:0,lvl:0,beat:0,mx:0,my:0,sing:0,name:"",line:null,lineP:0,big:""},Xt=vn[0].w,jt=vn[0].d,_c=null,zn={a:on(vn[0].a),b:on(vn[0].b)},Za=new Pt(0,0,9),Ja=new Pt,Sn=new Pt,Vn=new Pt,Hn=0,Ts=1,qs=rn[0],cu=-1,vc="story",as=1,Mi=_,hu=new Pt,uu=new Pt,du=45;function qf(C){re.clearRect(0,0,1024,256);let P=170,X=()=>re.font=`italic 900 ${P}px ${_s(C)}`;for(X();re.measureText(C).width>900&&P>40;)P-=6,X();re.textAlign="center",re.textBaseline="middle",re.lineJoin="round",re.shadowColor="#ff8a4a",re.shadowBlur=38,re.strokeStyle="rgba(255,120,60,.55)",re.lineWidth=9,re.strokeText(C,512,132),re.shadowBlur=14,re.strokeStyle="#ffe9c8",re.lineWidth=4.5,re.strokeText(C,512,132),re.shadowBlur=0,dt.needsUpdate=!0}let fu=-1;function Yf(C){if(C-fu<.06)return;fu=C;let P=1024,X=576,ne=W.createLinearGradient(0,0,P,X),de="#"+zn.a.getHexString(),Q="#"+zn.b.getHexString();ne.addColorStop(0,"#0a0410"),ne.addColorStop(1,"#1d0712"),W.globalCompositeOperation="source-over",W.fillStyle=ne,W.fillRect(0,0,P,X),W.globalCompositeOperation="lighter";for(let me=0;me<5;me++){W.beginPath(),W.moveTo(0,X);for(let he=0;he<=P;he+=32)W.lineTo(he,X*.6+me*26+Math.sin(he*.006*(1+me*.3)+C*(.7+me*.22)+me)*(34+Ie.lvl*70+Ie.beat*16));W.lineTo(P,X),W.globalAlpha=.13,W.fillStyle=me%2?de:Q,W.fill()}W.globalAlpha=1,W.globalCompositeOperation="source-over",W.textAlign="center",W.textBaseline="middle";let Y=_s(Ie.line||Ie.name),we=_s(Ie.name);if(Ie.line){let me=128;for(W.font=`italic 900 ${me}px ${Y}`;W.measureText(Ie.line).width>P-110;)me-=4,W.font=`italic 900 ${me}px ${Y}`;let he=W.measureText(Ie.line).width,ut=P/2-he/2;W.lineWidth=12,W.lineJoin="round",W.strokeStyle="rgba(0,0,0,.7)",W.strokeText(Ie.line,P/2,X*.45),W.fillStyle="#fff",W.fillText(Ie.line,P/2,X*.45),W.save(),W.beginPath(),W.rect(ut-6,0,(he+12)*Ie.lineP,X),W.clip(),W.fillStyle="#ffd23e",W.fillText(Ie.line,P/2,X*.45),W.restore(),W.font=`800 54px ${we}`,W.fillStyle="rgba(255,255,255,.62)",W.fillText(Ie.name,P/2,X*.16)}else{let me=210;for(W.font=`italic 900 ${me}px ${Y}`;W.measureText(Ie.name).width>P-120&&me>40;)me-=6,W.font=`italic 900 ${me}px ${Y}`;W.fillStyle="#fff",W.fillText(Ie.name,P/2,X*.44),W.font=`800 58px ${Y}`,W.fillStyle="#ffd23e",W.fillText(Ie.sub||"",P/2,X*.7)}ge.needsUpdate=!0}function $f(C,P,X){let ne=Math.sin(X*.22)*.12,de=Math.sin(X*.31)*.05,Q=R,Y=$e?66:50,we=0,me=1;if(C==="story")if(P<.52){Q=_;let he=Math.pow(li(.06,.52,P),1.6),ut=$e?10.6:9;Sn.set(Tt($e?.1:.4,0,he)+Ie.mx*.4*(1-he),Tt(.1,0,he)+Ie.my*.25*(1-he),Tt(ut,.93,he)),Vn.set(Tt($e?0:-1.4,0,li(0,.38,P)),Tt($e?-.7:0,0,li(0,.38,P)),0),he>.8&&(Vn.z=-2),Y=Tt($e?46:42,70,li(.32,.52,P)),we=li(.47,.518,P)}else{let he=Fr((P-.52)/.48);we=1-li(0,.13,he),me=1;let ut=li(.05,.95,he),Et=0,Ke=[new Pt(.2,1.25,jt*.1),new Pt(-Xt*.33,1.75,-jt*.34),new Pt(0,1.55,jt*.24)],nt=[new Pt(0,1.45,-jt*.5),new Pt(Xt*.16,.85,jt*.5),new Pt(0,1.62,-jt*.5)];Sn.copy(Ke[0]).lerp(Ke[1],ut).lerp(Ke[2],Et),Vn.copy(nt[0]);let en=0,Ft=Tt(0,Math.PI*.86,ut)*(1-Et);Vn.set(Sn.x+Math.sin(Ft)*3,Tt(1.45,.95,ut*(1-Et)),Sn.z-Math.cos(Ft)*3),Et>0&&Vn.lerp(nt[2],Et),Y=Tt($e?78:62,$e?72:52,li(0,.5,he)),$e&&(Y=Tt(Y,80,Et))}else if(C==="free"){let he=Ie.cam;Q={mic:_,room:R,street:Rn,stage:lt}[he.sc||"room"],Sn.set(...he.p),Vn.set(...he.l),Y=he.f}else if(C==="rooms"&&Hn===3){let he=Ie.yaw+Math.sin(X*.12)*.07;Sn.set(Xt*.3,1.95,jt*.27);let ut=-.42+he;Vn.set(Sn.x+Math.sin(ut)*3,$e?1.35:1.62,Sn.z-Math.cos(ut)*3),Y=$e?82:66}else if(C==="rooms"){let he=Ie.yaw+Math.sin(X*.12)*.1;Sn.set(-Xt*.3,1.72,-jt*.36);let ut=Math.PI*($e?.855:.8)+he;Vn.set(Sn.x+Math.sin(ut)*3,$e?.72:1.12,Sn.z-Math.cos(ut)*3),Y=$e?80:62}else if(C==="sing")Sn.set(ne*2,1.5+de,jt*.3),Vn.set(0,$e?.62:1.35,-jt*.5),Y=$e?80:56;else if(C==="says"){Q=lt;let he=rn[Ie.rev||0];Sn.set(Tt(0,he,$e?.92:.55)+ne*1.5+Ie.mx*.3,1.55+de,$e?3.7:4.1),Vn.set(Tt(0,he,$e?.92:.8)+($e?0:-1.15),$e?.92:1.42,0),Y=$e?60:44}else if(C==="where"){Q=Rn;let he=li(.3,.72,P);Sn.set(Tt($e?.6:2.2,$e?-2.9:-1,he)+Ie.mx*.4+ne,Tt(1.9,2.05,he)+de,Tt($e?16.5:13.6,$e?9:9.4,he)),Vn.set(Tt($e?0:.2,$e?-3.35:-1.2,he),Tt($e?1.9:3.6,$e?.75:2.35,he),0),Y=$e?58:46}return{sc:Q,fov:Y,fl:we,gain:me}}let kr=new yn,Ka=new Qe;function Zf(C,P){if(a.uT.value=C,Ie.mood!==Hn){if(Ts-=P*4.5,Ts<=0||Ie.snap){Ts=0,Hn=Ie.mood;let Q=vn[Hn];Xt=Q.w,jt=Q.d,zn.a.set(Q.a),zn.b.set(Q.b),a.uWall.value.set(Q.wall),a.uSofa.value.set(Q.sofa),a.uSt.value=Hn,j.color.set(["#b87432","#5a48c8","#c98a2c","#c23a5e"][Hn])}}else Ts=Math.min(1,Ts+P*3.2);Ie.snap&&(Ts=1);let X=vn[Hn],ne=1-Math.exp(-P*4);if(Re.forEach((Q,Y)=>Q.visible=Y===Hn),st.forEach(Q=>Q.visible=Hn===0),oe.visible=Hn===0||Hn===3,He.visible=Hn!==1||!0,Ie.beat*=Math.exp(-P*6),zn.a.lerp(Ka.set(X.a),ne),zn.b.lerp(Ka.set(X.b),ne),a.uA.value.copy(zn.a),a.uB.value.copy(zn.b),a.uWall.value.lerp(Ka.set(X.wall),ne),a.uSofa.value.lerp(Ka.set(X.sofa),ne),ie.color.copy(zn.a).multiplyScalar(3+Ie.beat*1.6),Z.color.copy(zn.b).multiplyScalar(1.9+Ie.lvl*2),st.forEach((Q,Y)=>Q.material.color.copy(Q.userData.b?zn.b:zn.a).multiplyScalar(2.2+1.2*Math.sin(C*1.6-Y*1.1)+Ie.beat*2+Ie.lvl*3)),a.uBeat.value=Ie.beat+Ie.lvl*.8,a.uRot.value+=P*(.16+Ie.lvl*1.3),oe.rotation.y=-a.uRot.value,a.uSpot.value=Tt(a.uSpot.value,X.spot*(Ie.view==="sing"?1.2+Ie.lvl*1.2:1),ne),Ie.view!==vc){let Q=vc;hu.copy(Za),uu.copy(Ja),du=r.fov,vc=Ie.view,as=Ie.cut?1:0,Ie.cut=0}let de=$f(Ie.view,Ie.p,C);if(Mi!==de.sc&&(as=1),Mi=de.sc,as<1&&Mi===_&&(as=1),as<1){as=Math.min(1,as+P/1.15);let Q=za(as);Za.lerpVectors(hu,Sn,Q),Ja.lerpVectors(uu,Vn,Q),r.fov=Tt(du,de.fov,Q)}else Za.copy(Sn),Ja.copy(Vn),r.fov=de.fov;if(a.uGain.value=Tt(a.uGain.value,de.gain,ne),r.position.copy(Za),r.lookAt(Ja),r.updateProjectionMatrix(),Mi===_){let Q=li(.05,.38,Ie.p);b.rotation.set(Tt(.62,Math.PI/2,Q),Math.sin(C*.28)*.7+.35,0,"ZXY"),b.rotation.z=Tt($e?-.42:-.5,0,Q),b.position.set(Tt($e?.35:1.25,0,Q),Tt($e?1.35:.55,0,Q),0).addScaledVector(new Pt(0,Math.sin(C*.8)*.06,0),1-Q),b.scale.setScalar(Tt($e?1.02:1.2,1,Q)),S.uK.value=.015+.012*Math.sin(C*2)+Ie.beat*.2+li(.12,.44,Ie.p)*.42+li(.42,.52,Ie.p)*1.6,f.envMapRotation.set(0,C*.22,0),m.envMapRotation.set(0,C*.22,0),v.envMapRotation.set(0,C*.22,0);let Y=$e?2.55:3.5;for(let we=0;we<w;we++){let me=we/w*Math.PI*2,he=.1+Math.pow(.5+.5*Math.sin(we*.55+C*3.1)*Math.sin(we*.21-C*2.3),2.2)*1.25*(.7+.5*Math.sin(C*1.7+we*.05)),ut=Y+he*.5;kr.position.set(b.position.x+Math.cos(me)*ut,b.position.y*.8+Math.sin(me)*ut,-2.2),kr.rotation.z=me-Math.PI/2,kr.scale.set(1,he,1),kr.updateMatrix(),p.setMatrixAt(we,kr.matrix)}p.instanceMatrix.needsUpdate=!0}else if(Mi===R)Fn(Xt,jt),Yf(C),I.forEach(Q=>Q.scale.set(1,1+Ie.beat*.35+Ie.lvl*.3,1)),Gt.forEach((Q,Y)=>{Q.rotation.set(Math.sin(C*.7+Y)*.5,0,Math.cos(C*.5+Y*2)*.5)}),Le.forEach((Q,Y)=>{Q.visible=Hn===0||Hn===3,Q.rotation.set(Math.sin(C*.7+Y*1.7)*.42,0,Math.cos(C*.53+Y*2.1)*.5*(Y<2?-1:1)),Q.material.uniforms.uC.value.copy(Y%2?zn.b:zn.a),Q.material.uniforms.uK.value=(Ie.view==="sing"?.2:.11)*a.uGain.value+Ie.beat*.1+Ie.lvl*.55});else if(Mi===lt){let Q=rn[Ie.rev||0];qs=Tt(qs,Q,1-Math.exp(-P*5)),Yt.uX.value=qs,Nt.material.uniforms.uX.value=qs,un.position.x=qs,un.material.uniforms.uK.value=.2+Ie.beat*.03;let Y=Math.sin(C*.3)*.3;ke.forEach((we,me)=>{let he=we.userData,ut=Fr(1-Math.abs(qs-rn[me])/1.1);he.on=Tt(he.on,ut,.5),he.mt.forEach((Et,Ke)=>Et.envMapIntensity=.1+he.on*[1.15,1.1,1.4][Ke]),he.m.rotation.z=Math.sin(C*.8+me)*.03*he.on,he.m.rotation.y=Y*he.on})}else{let Q=Math.floor(C*7);if(Q!==cu){cu=Q;for(let Y=0;Y<V.length;Y++){let we=Y<96?((Y>>(Y<80,1))+Q)%4!==0:!0,me=Y<96?we?2:.35:1.15;ve.setColorAt(Y,ze.setRGB(me,me*.62,me*.25))}ve.instanceColor.needsUpdate=!0}}pn.scene=Mi,Gn.uniforms.uT.value=C,Gn.uniforms.uFlash.value=de.fl,Gn.uniforms.uFade.value=Mi===R?za(Ts):1,rs.strength=Mi===Rn?.34:.3,On.render(P)}return{S:Ie,frame:Zf,size:Cn,drawSign:qf,drawStreet:We,lower(){return s>1.01?(s=Math.max(1,s-.25),Cn(),!0):J.visible?(J.visible=!1,q.visible=!0,!0):!1},info:()=>n.info.render}}var cc=i=>440*Math.pow(2,(i-69)/12);var ji=.6521739130434783,Ni=4,lv=4,cv=[0,2,4,7,7,9,7,4,2,4],hv=[7,9,7,4,2,4,2,-3,0,0];function Tf(i){let e=[];return i.forEach((t,n)=>{let s=n?hv:cv;t.forEach((r,a)=>{let o=a===t.length-1;e.push({t:Ni+n*8+a*.64,d:o?1.35:.56,m:69+s[Math.min(a,o?9:8)],s:r,l:n,i:a})})}),e}var Af=Ni+16.4;function Rf(){let i,e,t,n,s,r,a,o,l,c=0,h=0,u=()=>{if(i)return;i=new(window.AudioContext||window.webkitAudioContext);let _=i.createDynamicsCompressor();e=i.createGain(),e.gain.value=.8,e.connect(_),_.connect(i.destination),t=i.createGain(),t.connect(e),s=i.createGain(),s.gain.value=0,r=i.createBiquadFilter(),r.type="lowpass",r.frequency.value=1900,r.Q.value=2,n=[0,7].map((E,L)=>{let R=i.createOscillator();R.type=L?"triangle":"sawtooth",R.detune.value=E;let D=i.createGain();return D.gain.value=L?.5:.16,R.connect(D),D.connect(r),R.start(),R});let b=i.createOscillator(),S=i.createGain();b.frequency.value=5.4,S.gain.value=9,b.connect(S),n.forEach(E=>S.connect(E.detune)),b.start(),r.connect(s),s.connect(e);let A=i.createDelay(1),w=i.createGain(),p=i.createGain();A.delayTime.value=ji*.75,w.gain.value=.32,p.gain.value=.28,s.connect(A),A.connect(w),w.connect(A),A.connect(p),p.connect(e)},d=(_,b,S,A,w)=>{_.gain.setValueAtTime(1e-4,b),_.gain.linearRampToValueAtTime(A,b+S),_.gain.exponentialRampToValueAtTime(1e-4,b+w)},f=(_,b,S,A,w,p,E)=>{let L=i.createOscillator(),R=i.createGain();L.type=_,L.frequency.setValueAtTime(b,S),E&&L.frequency.exponentialRampToValueAtTime(E,S+.12),d(R,S,A,w,p),L.connect(R),R.connect(t),L.start(S),L.stop(S+p+.05)},m,v=(_,b,S,A)=>{if(!m){m=i.createBuffer(1,i.sampleRate*.3,i.sampleRate);let L=m.getChannelData(0);for(let R=0;R<L.length;R++)L[R]=Math.random()*2-1}let w=i.createBufferSource(),p=i.createGain(),E=i.createBiquadFilter();w.buffer=m,E.type="highpass",E.frequency.value=A,d(p,_,.002,b,S),w.connect(E),E.connect(p),p.connect(t),w.start(_),w.stop(_+S+.02)},g=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]];function x(){for(let _=0;_<Ni+lv*4+1;_++){let b=h+_*ji;if(_<Ni){f("square",_===0?1320:990,b,.002,.05,.07);continue}let S=_-Ni,A=Math.min(3,Math.floor(S/4)),w=g[A];f("sine",130,b,.002,.55,.28,46),S%2&&v(b,.22,.14,1500),v(b+ji/2,.1,.05,7e3),v(b+ji*.75,.04,.04,8e3),[0,.5].forEach(p=>f("triangle",cc(w[0]-12),b+p*ji,.01,p?.16:.26,ji*.45)),S%4===0&&w.forEach(p=>{f("sawtooth",cc(p),b,.25,.018,ji*4.1),f("triangle",cc(p+12),b,.3,.035,ji*4.1)})}}return{get on(){return!!i},now:()=>i?(i.currentTime-h)/ji:0,async start(_){u(),await i.resume(),t.gain.value=_?.28:.85,h=i.currentTime+.12,x()},stop(){if(!i)return;s.gain.setTargetAtTime(0,i.currentTime,.05),t.gain.setTargetAtTime(0,i.currentTime,.08),l&&(l.getTracks().forEach(b=>b.stop()),l=null,a=null);let _=t;setTimeout(()=>_.disconnect(),600),t=i.createGain(),t.connect(e)},note(_){if(i){if(_==null)return s.gain.setTargetAtTime(0,i.currentTime,.05);n.forEach(b=>b.frequency.setTargetAtTime(cc(_),i.currentTime,.018)),s.gain.setTargetAtTime(.34,i.currentTime,.02)}},async mic(){u(),l=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!1,autoGainControl:!0}}),await i.resume(),a=i.createAnalyser(),a.fftSize=2048,o=new Float32Array(2048),i.createMediaStreamSource(l).connect(a)},listen(){if(!a)return{v:0,m:null};a.getFloatTimeDomainData(o);let _=0;for(let O=0;O<2048;O++)_+=o[O]*o[O];let b=Math.sqrt(_/2048);if(b<.012)return{v:b,m:null};let S=i.sampleRate,A=Math.floor(S/900),w=Math.min(1e3,Math.floor(S/75)),p=0,E=0,L=0,R=!1,D=[];for(let O=A;O<=w;O++){let B=0,z=0;for(let k=0;k<1e3;k+=2)B+=o[k]*o[k+O],z+=o[k]*o[k]+o[k+O]*o[k+O];D[O]=2*B/(z||1),D[O]>p&&(p=D[O])}if(p<.55)return{v:b,m:null};for(let O=A+1;O<w;O++)if(D[O]>p*.92&&D[O]>=D[O-1]&&D[O]>=D[O+1]){E=O;break}return E?{v:b,m:69+12*Math.log2(S/E/440)}:{v:b,m:null}}}}var Kh={ru:{nCert:"\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442",nRev:"\u041E\u0442\u0437\u044B\u0432\u044B",nQa:"\u0412\u043E\u043F\u0440\u043E\u0441\u044B",nWhy:"\u041F\u043E\u0447\u0435\u043C\u0443 \u043C\u044B",menu:"\u041C\u0435\u043D\u044E",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",look:"\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F",price0:i=>`\u043E\u0442 ${i} \u20B8 \u0432 \u0447\u0430\u0441`,take:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C",drag:"\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F",facts:["\u0410\u0434\u0440\u0435\u0441","\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u043C","\u0427\u0430\u0441 \u0432 \u043A\u0430\u0431\u0438\u043D\u043A\u0435","\u041E\u0446\u0435\u043D\u043A\u0430 \u0432 2\u0413\u0418\u0421"],f3:i=>`\u043E\u0442 ${i} \u20B8`,f4:(i,e)=>`${i} \u0438\u0437 5, \u043E\u0446\u0435\u043D\u043E\u043A: ${e}`,yH:"\u041F\u043E\u0447\u0435\u043C\u0443 \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u043D\u0430\u0441",yB:[["\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u044B, \u0432 \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0441\u043B\u044B\u0448\u043D\u043E \u0432\u0430\u0441","\u0414\u0432\u0430 \u0431\u0435\u0441\u043F\u0440\u043E\u0432\u043E\u0434\u043D\u044B\u0445 \u0432 \u043A\u0430\u0436\u0434\u043E\u0439 \u043A\u0430\u0431\u0438\u043D\u043A\u0435. \u041F\u0440\u043E\u0442\u0438\u0440\u0430\u0435\u043C \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043F\u0435\u0440\u0435\u0434 \u043A\u0430\u0436\u0434\u043E\u0439 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0435\u0439."],["\u0417\u0432\u0443\u043A \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D \u043F\u043E\u0434 \u043A\u0430\u0431\u0438\u043D\u043A\u0443","\u041C\u0443\u0437\u044B\u043A\u0430 \u043D\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u0438\u043A\u0438\u0432\u0430\u0435\u0442 \u0433\u043E\u043B\u043E\u0441, \u0430 \u0441\u043E\u0441\u0435\u0434\u0435\u0439 \u043D\u0435 \u0441\u043B\u044B\u0448\u043D\u043E."],["\u041F\u0435\u0441\u043D\u0438 \u043D\u0430 \u0442\u0440\u0451\u0445 \u044F\u0437\u044B\u043A\u0430\u0445","\u041A\u0430\u0437\u0430\u0445\u0441\u043A\u0438\u0435, \u0440\u0443\u0441\u0441\u043A\u0438\u0435 \u0438 \u0430\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0435. \u0421\u043B\u043E\u0432\u0430 \u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u043E\u043C \u044D\u043A\u0440\u0430\u043D\u0435."],["\u0415\u0434\u0430 \u0438 \u043D\u0430\u043F\u0438\u0442\u043A\u0438 \u0432 \u043A\u0430\u0431\u0438\u043D\u043A\u0443","\u0417\u0430\u043A\u0430\u0436\u0438\u0442\u0435 \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430, \u043F\u0440\u0438\u043D\u0435\u0441\u0451\u043C \u043F\u0440\u044F\u043C\u043E \u043A \u0441\u0442\u043E\u043B\u0443."],["\u0414\u043E 06:00","\u041F\u043E\u0451\u043C \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C, \u0438 \u0432 \u043F\u0440\u0430\u0437\u0434\u043D\u0438\u043A\u0438 \u0442\u043E\u0436\u0435."]],gH:"\u041F\u043E\u0434\u0430\u0440\u0438\u0442\u0435 \u0432\u0435\u0447\u0435\u0440 \u0441 \u043F\u0435\u0441\u043D\u044F\u043C\u0438",gP:"\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442 \u043D\u0430 \u043B\u044E\u0431\u0443\u044E \u043A\u0430\u0431\u0438\u043D\u043A\u0443. \u041F\u0440\u0438\u0448\u043B\u0451\u043C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u043E\u0439 \u0432 WhatsApp, \u0435\u0451 \u043C\u043E\u0436\u043D\u043E \u0441\u0440\u0430\u0437\u0443 \u043F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C.",gCard:"\u041F\u043E\u0434\u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442",gFor:"\u041A\u043E\u043C\u0443",gWho:"\u0414\u043B\u044F \u0432\u0430\u0441",gSum:"\u0421\u0443\u043C\u043C\u0430",gTo:"\u0418\u043C\u044F \u0442\u043E\u0433\u043E, \u043A\u043E\u043C\u0443 \u0434\u0430\u0440\u0438\u0442\u0435",gBtn:"\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442",gN:"\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 3 \u043C\u0435\u0441\u044F\u0446\u0430, \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u0438\u0439\u0442\u0438 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438.",gMsg:(i,e,t)=>`\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0425\u043E\u0447\u0443 \u0437\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u043E\u0434\u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442${i?" \u0432 \xAB"+i+"\xBB":""} \u043D\u0430 ${e} \u20B8.${t?" \u041A\u043E\u043C\u0443: "+t+".":""}`,title:"\u043A\u0430\u0440\u0430\u043E\u043A\u0435 \u0432 \u0410\u043B\u043C\u0430\u0442\u044B",nRooms:"\u041A\u0430\u0431\u0438\u043D\u043A\u0438",nSing:"\u0421\u043F\u0435\u0442\u044C",nPrice:"\u0426\u0435\u043D\u044B",nWhere:"\u0410\u0434\u0440\u0435\u0441",nBook:"\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C",kara:"\u043A\u0430\u0440\u0430\u043E\u043A\u0435",h1:"\u041A\u0430\u0440\u0430\u043E\u043A\u0435, \u0433\u0434\u0435 \u043F\u043E\u044E\u0442 \u0432\u0441\u0435",sub:"\u0427\u0435\u0442\u044B\u0440\u0435 \u043A\u0430\u0431\u0438\u043D\u043A\u0438 \u0432 \u0410\u043B\u043C\u0430\u0442\u044B: \u043E\u0442 \u0443\u044E\u0442\u043D\u043E\u0439 \u043D\u0430 \u0448\u0435\u0441\u0442\u0435\u0440\u044B\u0445 \u0434\u043E \u0437\u0430\u043B\u0430 \u0441\u043E \u0441\u0446\u0435\u043D\u043E\u0439. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0432\u043E\u044E \u0438 \u0437\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u0443\u0439\u0442\u0435 \u0432 WhatsApp.",book:"\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C",trySing:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0430\u0431\u0438\u043D\u043A\u0438",rate:(i,e)=>`${i} \u0438\u0437 5 \u0432 2\u0413\u0418\u0421, \u043E\u0446\u0435\u043D\u043E\u043A: ${e}`,tip:"\u041B\u0438\u0441\u0442\u0430\u0439\u0442\u0435 \u0432\u043D\u0438\u0437",c1h:"\u0417\u0430\u0445\u043E\u0434\u0438\u0442\u0435 \u0432\u043D\u0443\u0442\u0440\u044C",c2h:"\u041A\u0430\u0431\u0438\u043D\u043A\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u0448\u0430",c2p:"\u0421\u0432\u043E\u0439 \u044D\u043A\u0440\u0430\u043D, \u0441\u0432\u043E\u0439 \u0437\u0432\u0443\u043A \u0438 \u0441\u0432\u043E\u0438 \u043F\u0435\u0441\u043D\u0438. \u0427\u0443\u0436\u0438\u0445 \u0432\u043D\u0443\u0442\u0440\u0438 \u043D\u0435\u0442.",c3h:"\u0421\u043B\u043E\u0432\u0430 \u043F\u043E\u0434\u0441\u043A\u0430\u0436\u0435\u0442 \u044D\u043A\u0440\u0430\u043D",c3p:"\u041F\u043E\u0451\u043C \u043D\u0430 \u043A\u0430\u0437\u0430\u0445\u0441\u043A\u043E\u043C, \u0440\u0443\u0441\u0441\u043A\u043E\u043C \u0438 \u0430\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u043E\u043C. \u0421\u0432\u043E\u044E \u043F\u0435\u0441\u043D\u044E \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0435 \u043F\u0440\u044F\u043C\u043E \u0438\u0437 \u043A\u0430\u0431\u0438\u043D\u043A\u0438.",rH:"\u041D\u0430\u0448\u0438 \u043A\u0430\u0431\u0438\u043D\u043A\u0438",rP:"\u041A\u0430\u0436\u0434\u0430\u044F \u0441\u043E \u0441\u0432\u043E\u0438\u043C \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u043E\u043C. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F\xBB, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u043A\u0430\u0431\u0438\u043D\u043A\u0443 \u0432 3D.",sizes:["\u0434\u043E 6","\u0434\u043E 10","\u0434\u043E 12","\u0434\u043E 25"],sizeL:"\u0413\u043E\u0441\u0442\u0435\u0439",moodL:"\u0421\u0432\u0435\u0442",moods:["\u0411\u0430\u0440\u0445\u0430\u0442","\u041F\u043E\u043B\u043D\u043E\u0447\u044C","\u0422\u043E\u0439","\u0420\u0430\u0441\u0441\u0432\u0435\u0442"],sizeN:["\u0411\u0430\u0440\u0445\u0430\u0442","\u0421\u043E\u0442\u044B","\u0428\u0430\u04A3\u044B\u0440\u0430\u049B","\u0421\u0446\u0435\u043D\u0430"],rD:["\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0432\u0435\u043B\u044E\u0440, \u043C\u044F\u0433\u043A\u0438\u0439 \u0441\u0432\u0435\u0442 \u0431\u0440\u0430 \u0438 \u0437\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0448\u0430\u0440. \u0414\u043B\u044F \u0432\u0435\u0447\u0435\u0440\u0430 \u0441\u0432\u043E\u0435\u0439 \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0435\u0439.","\u0421\u0442\u0435\u043D\u044B \u0438 \u043F\u043E\u0442\u043E\u043B\u043E\u043A \u0438\u0437 \u0441\u0432\u0435\u0442\u044F\u0449\u0438\u0445\u0441\u044F \u0441\u043E\u0442. \u0421\u0430\u043C\u044B\u0435 \u044F\u0440\u043A\u0438\u0435 \u0432\u0438\u0434\u0435\u043E \u0441\u043D\u0438\u043C\u0430\u044E\u0442 \u0437\u0434\u0435\u0441\u044C.","\u0414\u0435\u0440\u0435\u0432\u043E, \u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u043E\u0440\u043D\u0430\u043C\u0435\u043D\u0442 \u0438 \u0448\u0430\u04A3\u044B\u0440\u0430\u049B \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C. \u0414\u043B\u044F \u0441\u0435\u043C\u044C\u0438 \u0438 \u0442\u0435\u0445, \u043A\u0442\u043E \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0441 \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u044F\u043C\u0438.","\u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0430\u044F \u0441\u0446\u0435\u043D\u0430, \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u044D\u043A\u0440\u0430\u043D \u0438 \u0434\u0432\u0438\u0436\u0443\u0449\u0438\u0439\u0441\u044F \u0441\u0432\u0435\u0442. \u0414\u043B\u044F \u043A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432\u0430, \u0434\u043D\u044F \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u0438 \u0442\u043E\u044F."],pick:"\u0411\u0435\u0440\u0443 \u044D\u0442\u0443",sH:"\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0433\u043E\u043B\u043E\u0441 \u0434\u043E \u0431\u0440\u043E\u043D\u0438",sP:"\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0430\u044F \u0438\u0433\u0440\u0430: \u0434\u0435\u0441\u044F\u0442\u044C \u0441\u0435\u043A\u0443\u043D\u0434, \u0434\u0432\u0435 \u0441\u0442\u0440\u043E\u0447\u043A\u0438. \u0421\u043A\u043E\u043B\u044C\u043A\u043E \u0431\u0430\u043B\u043B\u043E\u0432 \u043D\u0430\u0431\u0435\u0440\u0451\u0442\u0435?",finger:"\u041F\u0435\u0442\u044C \u043F\u0430\u043B\u044C\u0446\u0435\u043C",voice:"\u041F\u0435\u0442\u044C \u0433\u043E\u043B\u043E\u0441\u043E\u043C",priv:"\u0417\u0432\u0443\u043A \u0441\u043B\u044B\u0448\u0438\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u0448 \u0442\u0435\u043B\u0435\u0444\u043E\u043D, \u0437\u0430\u043F\u0438\u0441\u044C \u043D\u0438\u043A\u0443\u0434\u0430 \u043D\u0435 \u0443\u0445\u043E\u0434\u0438\u0442.",howF:"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u043F\u0430\u043B\u0435\u0446 \u043D\u0430 \u043F\u043E\u043B\u0435 \u0438 \u0432\u0435\u0434\u0438\u0442\u0435 \u0435\u0433\u043E \u0437\u0430 \u043D\u043E\u0442\u0430\u043C\u0438",howV:"\u041F\u043E\u0439\u0442\u0435 \u0441\u0442\u0440\u043E\u0447\u043A\u0443, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D\u0430 \u0437\u0430\u043A\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442\u0441\u044F",stop:"\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C",again:"\u0415\u0449\u0451 \u0440\u0430\u0437",noMic:"\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u043D\u0435 \u0432\u043A\u043B\u044E\u0447\u0438\u043B\u0441\u044F. \u041C\u043E\u0436\u043D\u043E \u0441\u043F\u0435\u0442\u044C \u043F\u0430\u043B\u044C\u0446\u0435\u043C.",pts:"\u0431\u0430\u043B\u043B\u043E\u0432",res:["\u0413\u043E\u043B\u043E\u0441 \u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u043E\u0441\u043D\u0443\u043B\u0441\u044F. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437, \u044D\u0442\u043E \u0431\u044B\u0441\u0442\u0440\u043E.","\u0414\u043B\u044F \u0440\u0430\u0437\u043E\u0433\u0440\u0435\u0432\u0430 \u043E\u0442\u043B\u0438\u0447\u043D\u043E. \u0412\u0442\u043E\u0440\u0430\u044F \u043F\u043E\u043F\u044B\u0442\u043A\u0430 \u043E\u0431\u044B\u0447\u043D\u043E \u0433\u0440\u043E\u043C\u0447\u0435.","\u041E\u0447\u0435\u043D\u044C \u0434\u0430\u0436\u0435. \u0421 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u043E\u043C \u0432 \u043A\u0430\u0431\u0438\u043D\u043A\u0435 \u0431\u0443\u0434\u0435\u0442 \u0435\u0449\u0451 \u043B\u0443\u0447\u0448\u0435.","\u0412\u0430\u043C \u0442\u043E\u0447\u043D\u043E \u043D\u0443\u0436\u043D\u0430 \u0441\u0446\u0435\u043D\u0430. \u0411\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0437\u0435\u0439 \u0438 \u043F\u0440\u0438\u0435\u0437\u0436\u0430\u0439\u0442\u0435."],sBook:"\u0414\u043E\u043F\u0435\u0442\u044C \u0432 \u043A\u0430\u0431\u0438\u043D\u043A\u0435",ready:"\u0413\u043E\u0442\u043E\u0432\u044B?",lines:[["\u0413\u043E","\u0440\u043E\u0434 ","\u0443\u0441","\u043D\u0443\u043B, ","\u0430 ","\u043C\u044B ","\u0435","\u0449\u0451 ","\u043F\u043E","\u0451\u043C"],["\u0421\u0432\u0435\u0442 ","\u043D\u0435 ","\u0433\u0430","\u0441\u0438, ","\u043C\u044B ","\u0442\u043E\u043B\u044C","\u043A\u043E ","\u043D\u0430\u0447","\u043D\u0451\u043C"]],pH:"\u0426\u0435\u043D\u044B \u043F\u043E \u0447\u0430\u0441\u0430\u043C",pP:"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u0430\u0431\u0438\u043D\u043A\u0443 \u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E \u0441\u0442\u043E\u043B\u0431\u0438\u043A\u0430\u043C. \u0427\u0435\u043C \u043D\u0438\u0436\u0435 \u0441\u0442\u043E\u043B\u0431\u0438\u043A, \u0442\u0435\u043C \u0434\u0435\u0448\u0435\u0432\u043B\u0435 \u0447\u0430\u0441.",wd:["\u0412\u0441 \u2013 \u0427\u0442","\u041F\u0442 \u2013 \u0421\u0431"],dur:"\u041D\u0430 \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0447\u0430\u0441\u043E\u0432",h:i=>i+" \u0447",total:"\u0410\u0440\u0435\u043D\u0434\u0430 \u043A\u0430\u0431\u0438\u043D\u043A\u0438",per:(i,e)=>`\u0415\u0441\u043B\u0438 \u0432\u0430\u0441 ${i}, \u044D\u0442\u043E \u043F\u043E ${e} \u20B8 \u0441 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430`,pN:"\u0426\u0435\u043D\u044B \u0441\u0442\u043E\u044F\u0442 \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430, \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043C \u0432\u0430\u0448\u0438.",pBook:"\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043D\u0430 \u044D\u0442\u043E \u0432\u0440\u0435\u043C\u044F",from:i=>`\u0434\u043E ${i}`,plate:"\u0412\u0430\u0448 \u0430\u0434\u0440\u0435\u0441",copy:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0434\u043B\u044F \u0442\u0430\u043A\u0441\u0438",copied:"\u0410\u0434\u0440\u0435\u0441 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D",cnt:i=>`\u043E\u0446\u0435\u043D\u043E\u043A \u0432 2\u0413\u0418\u0421: ${i}`,revW:["\u041F\u0440\u0438\u0448\u043B\u0438 \u0432\u0434\u0432\u043E\u0451\u043C","\u0414\u0435\u043D\u044C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u043C\u0430\u043C\u044B","\u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432"],revP:"\u041F\u0440\u0438\u043C\u0435\u0440\u044B \u043E\u0442\u0437\u044B\u0432\u043E\u0432. \u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0438\u0435 \u0447\u0438\u0442\u0430\u0439\u0442\u0435 \u0432 2\u0413\u0418\u0421.",revH:"\u041E\u0442\u0437\u044B\u0432\u044B \u0433\u043E\u0441\u0442\u0435\u0439",rev:[["\u041F\u0440\u0438\u0448\u043B\u0438 \u0432\u0434\u0432\u043E\u0451\u043C","\u041F\u0440\u0438\u0448\u043B\u0438 \u043D\u0430 \u0447\u0430\u0441, \u0443\u0448\u043B\u0438 \u0447\u0435\u0440\u0435\u0437 \u0447\u0435\u0442\u044B\u0440\u0435. \u0413\u043E\u043B\u043E\u0441 \u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0441\u0440\u0435\u0434\u0443."],["\u0414\u0435\u043D\u044C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u043C\u0430\u043C\u044B","\u041C\u0430\u043C\u0430 \u0441\u0442\u0435\u0441\u043D\u044F\u043B\u0430\u0441\u044C \u043F\u0435\u0440\u0432\u044B\u0435 \u0434\u0435\u0441\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442. \u041F\u043E\u0442\u043E\u043C \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u0443 \u043D\u0435\u0451 \u0443\u0436\u0435 \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0437\u0430\u0431\u0440\u0430\u043B."],["\u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432","\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0438\u043A \u043E\u0442\u043A\u0430\u0437\u044B\u0432\u0430\u043B\u0441\u044F \u043F\u0435\u0442\u044C \u0432\u0435\u0441\u044C \u0432\u0435\u0447\u0435\u0440. \u0412 \u0438\u0442\u043E\u0433\u0435 \u0438\u043C\u0435\u043D\u043D\u043E \u043E\u043D \u043F\u0435\u043B \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u043C."],["\u0414\u0435\u0432\u0438\u0447\u043D\u0438\u043A","\u0412\u0437\u044F\u043B\u0438 \u043A\u0430\u0431\u0438\u043D\u043A\u0443 \u0441 \u0441\u043E\u0442\u0430\u043C\u0438. \u0412\u0438\u0434\u0435\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0438\u0441\u044C \u0442\u0430\u043A\u0438\u0435, \u0447\u0442\u043E \u043F\u043E\u0434\u0440\u0443\u0433\u0438 \u0440\u0435\u0448\u0438\u043B\u0438: \u043C\u044B \u0441\u043D\u0438\u043C\u0430\u043B\u0438 \u043A\u043B\u0438\u043F."],["\u0421\u0435\u043C\u044C\u044F","\u0414\u0435\u0434\u0443\u0448\u043A\u0430 \u043D\u0430\u0448\u0451\u043B \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u043F\u0435\u0441\u043D\u044E \u0441\u0432\u043E\u0435\u0439 \u043C\u043E\u043B\u043E\u0434\u043E\u0441\u0442\u0438 \u0438 \u0441\u043F\u0435\u043B \u0435\u0451 \u0442\u0440\u0438 \u0440\u0430\u0437\u0430 \u043F\u043E\u0434\u0440\u044F\u0434."],["\u0414\u0440\u0443\u0437\u044C\u044F","\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043B\u0438 \u0432 WhatsApp \u0437\u0430 \u043F\u0430\u0440\u0443 \u043C\u0438\u043D\u0443\u0442. \u041F\u0440\u0438\u0435\u0445\u0430\u043B\u0438, \u0430 \u0441\u0432\u0435\u0442 \u0438 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u044B \u0443\u0436\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B."]],revT:"\u041F\u0440\u0438\u043C\u0435\u0440 \u043E\u0442\u0437\u044B\u0432\u0430",revA:"\u0427\u0438\u0442\u0430\u0442\u044C \u043E\u0442\u0437\u044B\u0432\u044B \u0432 2\u0413\u0418\u0421",next:"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439",prev:"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439",qH:"\u0427\u0430\u0441\u0442\u044B\u0435 \u0432\u043E\u043F\u0440\u043E\u0441\u044B",qa:[["\u041C\u043E\u0436\u043D\u043E \u043B\u0438 \u043F\u0440\u0438\u0439\u0442\u0438 \u0441\u043E \u0441\u0432\u043E\u0438\u043C \u0442\u043E\u0440\u0442\u043E\u043C?","\u0414\u0430, \u043D\u0430 \u0434\u0435\u043D\u044C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u043F\u0440\u0438\u043D\u043E\u0441\u0438\u0442\u0435. \u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043E\u0431 \u044D\u0442\u043E\u043C \u0432 \u0431\u0440\u043E\u043D\u0438, \u043C\u044B \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u043C \u0442\u0430\u0440\u0435\u043B\u043A\u0438 \u0438 \u0441\u0432\u0435\u0447\u0438."],["\u0415\u0441\u0442\u044C \u043B\u0438 \u043A\u0430\u0437\u0430\u0445\u0441\u043A\u0438\u0435 \u043F\u0435\u0441\u043D\u0438?","\u0415\u0441\u0442\u044C, \u0438 \u043D\u0430\u0440\u043E\u0434\u043D\u044B\u0435, \u0438 \u043D\u043E\u0432\u044B\u0435. \u0415\u0441\u043B\u0438 \u043D\u0443\u0436\u043D\u043E\u0439 \u043D\u0435 \u043D\u0430\u0448\u043B\u043E\u0441\u044C, \u043F\u0440\u0438\u0448\u043B\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0440\u0430\u043D\u0435\u0435."],["\u0427\u0442\u043E \u0435\u0441\u043B\u0438 \u043C\u044B \u043E\u043F\u043E\u0437\u0434\u0430\u0435\u043C?","\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u0432 WhatsApp. \u0415\u0441\u043B\u0438 \u043A\u0430\u0431\u0438\u043D\u043A\u0430 \u0434\u0430\u043B\u044C\u0448\u0435 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0430, \u043F\u0440\u043E\u0441\u0442\u043E \u0441\u0434\u0432\u0438\u043D\u0435\u043C \u0432\u0440\u0435\u043C\u044F."],["\u041C\u044B \u0445\u043E\u0442\u0438\u043C \u0443\u043A\u0440\u0430\u0441\u0438\u0442\u044C \u043A\u0430\u0431\u0438\u043D\u043A\u0443. \u041C\u043E\u0436\u043D\u043E?","\u041C\u043E\u0436\u043D\u043E. \u041F\u0440\u0438\u0435\u0437\u0436\u0430\u0439\u0442\u0435 \u0447\u0443\u0442\u044C \u0440\u0430\u043D\u044C\u0448\u0435 \u0438\u043B\u0438 \u0441\u043A\u0430\u0436\u0438\u0442\u0435, \u0447\u0442\u043E \u043D\u0443\u0436\u043D\u043E, \u0438 \u043C\u044B \u043F\u043E\u043C\u043E\u0436\u0435\u043C."]],wH:"\u041A\u0430\u043A \u043D\u0430\u0441 \u043D\u0430\u0439\u0442\u0438",wL:["\u041E\u0442\u043A\u0440\u044B\u0442\u044B","\u0411\u0440\u043E\u043D\u044C"],noAddr:"\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0435\u0442 \u0432\u0430\u0448 \u0430\u0434\u0440\u0435\u0441",hours:"\u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u0441 14:00 \u0434\u043E 06:00",wB:"\u0432 WhatsApp",go:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 2\u0413\u0418\u0421",bH:"\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u0430\u0431\u0438\u043D\u043A\u0443",bP:"\u041E\u0442\u0432\u0435\u0442\u044C\u0442\u0435 \u043D\u0430 \u043F\u0430\u0440\u0443 \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432. \u041C\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u043C \u0432\u0440\u0435\u043C\u044F \u0438 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043C \u0431\u0440\u043E\u043D\u044C.",msgT:"\u0422\u0430\u043A \u0432\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u0432\u0430\u0448\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435",fD:"\u041A\u043E\u0433\u0434\u0430",days:["\u0421\u0435\u0433\u043E\u0434\u043D\u044F","\u0417\u0430\u0432\u0442\u0440\u0430","\u0412 \u043F\u044F\u0442\u043D\u0438\u0446\u0443","\u0412 \u0441\u0443\u0431\u0431\u043E\u0442\u0443","\u0414\u0440\u0443\u0433\u043E\u0439 \u0434\u0435\u043D\u044C"],fT:"\u0412\u0440\u0435\u043C\u044F",fG:"\u041A\u0430\u0431\u0438\u043D\u043A\u0430",fO:"\u041F\u043E\u0432\u043E\u0434",occ:["\u041F\u0440\u043E\u0441\u0442\u043E \u043F\u043E\u043F\u0435\u0442\u044C","\u0414\u0435\u043D\u044C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F","\u0414\u0435\u0432\u0438\u0447\u043D\u0438\u043A","\u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432","\u0422\u043E\u0439"],fN:"\u041A\u0430\u043A \u0432\u0430\u0441 \u0437\u043E\u0432\u0443\u0442",send:"\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0432 WhatsApp",cons:"\u041D\u0430\u0436\u0438\u043C\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0443, \u0432\u044B \u0441\u043E\u0433\u043B\u0430\u0448\u0430\u0435\u0442\u0435\u0441\u044C \u043D\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445.",msg:i=>`\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435! \u0425\u043E\u0447\u0443 \u0437\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u0430\u0440\u0430\u043E\u043A\u0435${i.n?" \u0432 \xAB"+i.n+"\xBB":""}. ${i.d}, ${i.t}, \u043D\u0430 ${i.h} \u0447. \u041A\u0430\u0431\u0438\u043D\u043A\u0430 \xAB${i.g}\xBB, ${i.gs} \u0433\u043E\u0441\u0442\u0435\u0439. \u041F\u043E\u0432\u043E\u0434: ${i.o.toLowerCase()}.${i.who?" \u041C\u0435\u043D\u044F \u0437\u043E\u0432\u0443\u0442 "+i.who+".":""}${i.s?` \u041D\u0430 \u0441\u0430\u0439\u0442\u0435 \u044F \u043D\u0430\u0431\u0440\u0430\u043B(\u0430) ${i.s} \u0431\u0430\u043B\u043B\u043E\u0432 \u{1F642}`:""}`,noWa:"\u041D\u043E\u043C\u0435\u0440 \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D",demo:"\u042D\u0442\u043E \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A \u0441\u0430\u0439\u0442\u0430. \u041A\u0430\u0431\u0438\u043D\u043A\u0438, \u0446\u0435\u043D\u044B, \u0447\u0430\u0441\u044B \u0440\u0430\u0431\u043E\u0442\u044B, \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0438 \u043E\u0442\u0437\u044B\u0432\u044B \u0441\u0442\u043E\u044F\u0442 \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430. \u041D\u0430 \u0433\u043E\u0442\u043E\u0432\u043E\u043C \u0441\u0430\u0439\u0442\u0435 \u0431\u0443\u0434\u0443\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0432\u0430\u0448\u0435\u0433\u043E \u043A\u0430\u0440\u0430\u043E\u043A\u0435 \u0438 \u0444\u043E\u0442\u043E \u0432\u0430\u0448\u0438\u0445 \u043A\u0430\u0431\u0438\u043D\u043E\u043A."},kz:{nCert:"\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442",nRev:"\u041F\u0456\u043A\u0456\u0440\u043B\u0435\u0440",nQa:"\u0421\u04B1\u0440\u0430\u049B\u0442\u0430\u0440",nWhy:"\u041D\u0435\u0433\u0435 \u0431\u0456\u0437",menu:"\u041C\u04D9\u0437\u0456\u0440",close:"\u0416\u0430\u0431\u0443",look:"\u0410\u0439\u043D\u0430\u043B\u0430 \u049B\u0430\u0440\u0430\u0443",price0:i=>`\u0441\u0430\u0493\u0430\u0442\u044B\u043D\u0430 ${i}\xA0\u20B8-\u0434\u0435\u043D`,take:"\u0422\u0430\u04A3\u0434\u0430\u0443",drag:"\u0410\u0439\u043D\u0430\u043B\u0430\u043D\u044B \u043A\u04E9\u0440\u0443 \u04AF\u0448\u0456\u043D \u0431\u04AF\u0439\u0456\u0440\u0433\u0435 \u0442\u0430\u0440\u0442\u044B\u04A3\u044B\u0437",facts:["\u041C\u0435\u043A\u0435\u043D\u0436\u0430\u0439","\u0416\u04B1\u043C\u044B\u0441 \u0443\u0430\u049B\u044B\u0442\u044B","\u041A\u0430\u0431\u0438\u043D\u0430\u043D\u044B\u04A3 \u0441\u0430\u0493\u0430\u0442\u044B","2GIS \u0431\u0430\u0493\u0430\u0441\u044B"],f3:i=>`${i}\xA0\u20B8-\u0434\u0435\u043D`,f4:(i,e)=>`5-\u0442\u0435\u043D ${i}, \u0431\u0430\u0493\u0430 \u0441\u0430\u043D\u044B: ${e}`,yH:"\u041D\u0435\u0433\u0435 \u0431\u0456\u0437\u0434\u0456 \u0442\u0430\u04A3\u0434\u0430\u0439\u0434\u044B",yB:[["\u0414\u0430\u0443\u044B\u0441\u044B\u04A3\u044B\u0437\u0434\u044B \u0436\u0435\u0442\u043A\u0456\u0437\u0435\u0442\u0456\u043D \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D","\u04D8\u0440 \u043A\u0430\u0431\u0438\u043D\u0430\u0434\u0430 \u0435\u043A\u0456 \u0441\u044B\u043C\u0441\u044B\u0437 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D. \u04D8\u0440 \u0442\u043E\u043F\u0442\u044B\u04A3 \u0430\u043B\u0434\u044B\u043D\u0434\u0430 \u0441\u04AF\u0440\u0442\u0456\u043F, \u0442\u0435\u043A\u0441\u0435\u0440\u0435\u043C\u0456\u0437."],["\u0414\u044B\u0431\u044B\u0441 \u043A\u0430\u0431\u0438\u043D\u0430\u0493\u0430 \u0431\u0430\u043F\u0442\u0430\u043B\u0493\u0430\u043D","\u041C\u0443\u0437\u044B\u043A\u0430 \u0434\u0430\u0443\u044B\u0441\u0442\u044B \u0431\u0430\u0441\u043F\u0430\u0439\u0434\u044B, \u043A\u04E9\u0440\u0448\u0456\u043B\u0435\u0440 \u0434\u0435 \u0435\u0441\u0442\u0456\u043B\u043C\u0435\u0439\u0434\u0456."],["\u04AE\u0448 \u0442\u0456\u043B\u0434\u0435\u0433\u0456 \u04D9\u043D\u0434\u0435\u0440","\u049A\u0430\u0437\u0430\u049B\u0448\u0430, \u043E\u0440\u044B\u0441\u0448\u0430, \u0430\u0493\u044B\u043B\u0448\u044B\u043D\u0448\u0430. \u0421\u04E9\u0437\u0456 \u04AF\u043B\u043A\u0435\u043D \u044D\u043A\u0440\u0430\u043D\u0434\u0430."],["\u0422\u0430\u043C\u0430\u049B \u043F\u0435\u043D \u0441\u0443\u0441\u044B\u043D \u043A\u0430\u0431\u0438\u043D\u0430\u0493\u0430","\u0422\u0435\u043B\u0435\u0444\u043E\u043D\u043D\u0430\u043D \u0442\u0430\u043F\u0441\u044B\u0440\u044B\u0441 \u0431\u0435\u0440\u0456\u04A3\u0456\u0437, \u04AF\u0441\u0442\u0435\u043B\u0433\u0435 \u04D9\u043A\u0435\u043B\u0435\u043C\u0456\u0437."],["06:00-\u0433\u0435 \u0434\u0435\u0439\u0456\u043D","\u041A\u04AF\u043D \u0441\u0430\u0439\u044B\u043D, \u043C\u0435\u0440\u0435\u043A\u0435 \u043A\u04AF\u043D\u0434\u0435\u0440\u0456 \u0434\u0435 \u04D9\u043D \u0441\u0430\u043B\u0430\u043C\u044B\u0437."]],gH:"\u04D8\u043D \u0442\u043E\u043B\u044B \u043A\u0435\u0448 \u0441\u044B\u0439\u043B\u0430\u04A3\u044B\u0437",gP:"\u041A\u0435\u0437 \u043A\u0435\u043B\u0433\u0435\u043D \u043A\u0430\u0431\u0438\u043D\u0430\u0493\u0430 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442. WhatsApp-\u049B\u0430 \u0441\u0443\u0440\u0435\u0442 \u0435\u0442\u0456\u043F \u0436\u0456\u0431\u0435\u0440\u0435\u043C\u0456\u0437, \u0431\u0456\u0440\u0434\u0435\u043D \u0436\u043E\u043B\u0434\u0430\u0439 \u0441\u0430\u043B\u0430\u0441\u044B\u0437.",gCard:"\u0421\u044B\u0439\u043B\u044B\u049B \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u044B",gFor:"\u041A\u0456\u043C\u0433\u0435",gWho:"\u0421\u0456\u0437\u0433\u0435",gSum:"\u0421\u043E\u043C\u0430\u0441\u044B",gTo:"\u041A\u0456\u043C\u0433\u0435 \u0441\u044B\u0439\u043B\u0430\u0439\u0441\u044B\u0437, \u0430\u0442\u044B",gBtn:"\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u049B\u0430 \u0442\u0430\u043F\u0441\u044B\u0440\u044B\u0441 \u0431\u0435\u0440\u0443",gN:"3 \u0430\u0439 \u0436\u0430\u0440\u0430\u043C\u0434\u044B, \u0434\u043E\u0441\u0442\u0430\u0440\u044B\u04A3\u044B\u0437\u0431\u0435\u043D \u043A\u0435\u043B\u0443\u0433\u0435 \u0431\u043E\u043B\u0430\u0434\u044B.",gMsg:(i,e,t)=>`\u0421\u04D9\u043B\u0435\u043C\u0435\u0442\u0441\u0456\u0437 \u0431\u0435! ${i?"\xAB"+i+"\xBB \u043A\u0430\u0440\u0430\u043E\u043A\u0435\u0441\u0456\u043D\u0435\u043D":""} ${e} \u20B8 \u0441\u044B\u0439\u043B\u044B\u049B \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u044B\u043D\u0430 \u0442\u0430\u043F\u0441\u044B\u0440\u044B\u0441 \u0431\u0435\u0440\u0433\u0456\u043C \u043A\u0435\u043B\u0435\u0434\u0456.${t?" \u041A\u0456\u043C\u0433\u0435: "+t+".":""}`,title:"\u0410\u043B\u043C\u0430\u0442\u044B\u0434\u0430\u0493\u044B \u043A\u0430\u0440\u0430\u043E\u043A\u0435",nRooms:"\u041A\u0430\u0431\u0438\u043D\u0430\u043B\u0430\u0440",nSing:"\u04D8\u043D \u0441\u0430\u043B\u0443",nPrice:"\u0411\u0430\u0493\u0430\u0441\u044B",nWhere:"\u041C\u0435\u043A\u0435\u043D\u0436\u0430\u0439",nBook:"\u0411\u0440\u043E\u043D\u0434\u0430\u0443",kara:"\u043A\u0430\u0440\u0430\u043E\u043A\u0435",h1:"\u0411\u04D9\u0440\u0456 \u04D9\u043D \u0441\u0430\u043B\u0430\u0442\u044B\u043D \u043A\u0430\u0440\u0430\u043E\u043A\u0435",sub:"\u0410\u043B\u043C\u0430\u0442\u044B\u0434\u0430 \u0442\u04E9\u0440\u0442 \u043A\u0430\u0431\u0438\u043D\u0430: \u0430\u043B\u0442\u044B \u0430\u0434\u0430\u043C\u0493\u0430 \u0430\u0440\u043D\u0430\u043B\u0493\u0430\u043D \u0436\u0430\u0439\u043B\u044B\u0441\u044B\u043D\u0430\u043D \u0441\u0430\u0445\u043D\u0430\u0441\u044B \u0431\u0430\u0440 \u0437\u0430\u043B\u0493\u0430 \u0434\u0435\u0439\u0456\u043D. \u0422\u0430\u04A3\u0434\u0430\u043F, WhatsApp-\u0442\u0430 \u0431\u0440\u043E\u043D\u0434\u0430\u04A3\u044B\u0437.",book:"\u0411\u0440\u043E\u043D\u0434\u0430\u0443",trySing:"\u041A\u0430\u0431\u0438\u043D\u0430\u043B\u0430\u0440\u0434\u044B \u043A\u04E9\u0440\u0443",rate:(i,e)=>`2GIS-\u0442\u0435 5-\u0442\u0435\u043D ${i}, \u0431\u0430\u0493\u0430 \u0441\u0430\u043D\u044B: ${e}`,tip:"\u0422\u04E9\u043C\u0435\u043D \u049B\u0430\u0440\u0430\u0439 \u0436\u044B\u043B\u0436\u044B\u0442\u044B\u04A3\u044B\u0437",c1h:"\u0406\u0448\u043A\u0435 \u043A\u0456\u0440\u0456\u04A3\u0456\u0437",c2h:"\u041A\u0430\u0431\u0438\u043D\u0430 \u0442\u0435\u043A \u0441\u0456\u0437\u0434\u0456\u043A\u0456",c2p:"\u04E8\u0437 \u044D\u043A\u0440\u0430\u043D\u044B\u04A3\u044B\u0437, \u04E9\u0437 \u0434\u044B\u0431\u044B\u0441\u044B\u04A3\u044B\u0437, \u04E9\u0437 \u04D9\u043D\u0434\u0435\u0440\u0456\u04A3\u0456\u0437. \u0406\u0448\u0456\u043D\u0434\u0435 \u0431\u04E9\u0442\u0435\u043D \u0430\u0434\u0430\u043C \u0436\u043E\u049B.",c3h:"\u0421\u04E9\u0437\u0456\u043D \u044D\u043A\u0440\u0430\u043D \u0430\u0439\u0442\u044B\u043F \u0431\u0435\u0440\u0435\u0434\u0456",c3p:"\u049A\u0430\u0437\u0430\u049B\u0448\u0430, \u043E\u0440\u044B\u0441\u0448\u0430, \u0430\u0493\u044B\u043B\u0448\u044B\u043D\u0448\u0430 \u04D9\u043D \u0441\u0430\u043B\u0430\u043C\u044B\u0437. \u041A\u0435\u0440\u0435\u043A \u04D9\u043D\u0434\u0456 \u043A\u0430\u0431\u0438\u043D\u0430\u0434\u0430 \u043E\u0442\u044B\u0440\u044B\u043F \u0442\u0430\u0431\u0430\u0441\u044B\u0437.",rH:"\u0411\u0456\u0437\u0434\u0456\u04A3 \u043A\u0430\u0431\u0438\u043D\u0430\u043B\u0430\u0440",rP:"\u04D8\u0440\u049B\u0430\u0439\u0441\u044B\u0441\u044B\u043D\u044B\u04A3 \u04E9\u0437 \u043C\u0456\u043D\u0435\u0437\u0456 \u0431\u0430\u0440. \u041A\u0430\u0431\u0438\u043D\u0430\u043D\u044B 3D-\u0434\u0435 \u0430\u0439\u043D\u0430\u043B\u0434\u044B\u0440\u044B\u043F \u043A\u04E9\u0440\u0443 \u04AF\u0448\u0456\u043D \xAB\u0410\u0439\u043D\u0430\u043B\u0430 \u049B\u0430\u0440\u0430\u0443\xBB \u0431\u0430\u0442\u044B\u0440\u043C\u0430\u0441\u044B\u043D \u0431\u0430\u0441\u044B\u04A3\u044B\u0437.",sizes:["6-\u0493\u0430 \u0434\u0435\u0439\u0456\u043D","10-\u0493\u0430 \u0434\u0435\u0439\u0456\u043D","12-\u0433\u0435 \u0434\u0435\u0439\u0456\u043D","25-\u043A\u0435 \u0434\u0435\u0439\u0456\u043D"],sizeL:"\u049A\u043E\u043D\u0430\u049B \u0441\u0430\u043D\u044B",moodL:"\u0416\u0430\u0440\u044B\u049B",moods:["\u0411\u0430\u0440\u049B\u044B\u0442","\u0422\u04AF\u043D \u043E\u0440\u0442\u0430\u0441\u044B","\u0422\u043E\u0439","\u0422\u0430\u04A3"],sizeN:["\u0411\u0430\u0440\u049B\u044B\u0442","\u04B0\u044F","\u0428\u0430\u04A3\u044B\u0440\u0430\u049B","\u0421\u0430\u0445\u043D\u0430"],rD:["\u049A\u044B\u0437\u044B\u043B \u0432\u0435\u043B\u044E\u0440, \u0436\u04B1\u043C\u0441\u0430\u049B \u0448\u0430\u043C \u0436\u0430\u0440\u044B\u0493\u044B \u0436\u04D9\u043D\u0435 \u0430\u0439\u043D\u0430\u043B\u044B \u0448\u0430\u0440. \u04E8\u0437 \u043E\u0440\u0442\u0430\u04A3\u044B\u0437\u0431\u0435\u043D \u04E9\u0442\u0435\u0442\u0456\u043D \u043A\u0435\u0448\u043A\u0435.","\u049A\u0430\u0431\u044B\u0440\u0493\u0430\u0441\u044B \u043C\u0435\u043D \u0442\u04E9\u0431\u0435\u0441\u0456 \u0436\u0430\u0440\u049B\u044B\u0440\u0430\u0493\u0430\u043D \u04B1\u044F\u0434\u0430\u0439. \u0415\u04A3 \u04D9\u0434\u0435\u043C\u0456 \u0432\u0438\u0434\u0435\u043E\u043B\u0430\u0440 \u043E\u0441\u044B\u043D\u0434\u0430 \u0442\u04AF\u0441\u0456\u0440\u0456\u043B\u0435\u0434\u0456.","\u0410\u0493\u0430\u0448, \u0430\u043B\u0442\u044B\u043D \u043E\u044E \u0436\u04D9\u043D\u0435 \u04AF\u0441\u0442\u0435\u043B \u04AF\u0441\u0442\u0456\u043D\u0434\u0435\u0433\u0456 \u0448\u0430\u04A3\u044B\u0440\u0430\u049B. \u041E\u0442\u0431\u0430\u0441\u044B\u043C\u0435\u043D, \u0430\u0442\u0430-\u0430\u043D\u0430\u043C\u0435\u043D \u043A\u0435\u043B\u0433\u0435\u043D\u0434\u0435\u0440\u0433\u0435.","\u041D\u0430\u0493\u044B\u0437 \u0441\u0430\u0445\u043D\u0430, \u04AF\u043B\u043A\u0435\u043D \u044D\u043A\u0440\u0430\u043D \u0436\u04D9\u043D\u0435 \u049B\u043E\u0437\u0493\u0430\u043B\u0430\u0442\u044B\u043D \u0436\u0430\u0440\u044B\u049B. \u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432\u043A\u0435, \u0442\u0443\u0493\u0430\u043D \u043A\u04AF\u043D\u0433\u0435, \u0442\u043E\u0439\u0493\u0430."],pick:"\u041E\u0441\u044B\u043D\u044B \u0430\u043B\u0430\u043C\u044B\u043D",sH:"\u0414\u0430\u0443\u044B\u0441\u044B\u04A3\u044B\u0437\u0434\u044B \u0442\u0435\u043A\u0441\u0435\u0440\u0456\u04A3\u0456\u0437",sP:"\u0428\u0430\u0493\u044B\u043D \u043E\u0439\u044B\u043D: \u043E\u043D \u0441\u0435\u043A\u0443\u043D\u0434, \u0435\u043A\u0456 \u0436\u043E\u043B. \u041D\u0435\u0448\u0435 \u04B1\u043F\u0430\u0439 \u0436\u0438\u043D\u0430\u0439\u0441\u044B\u0437?",finger:"\u0421\u0430\u0443\u0441\u0430\u049B\u043F\u0435\u043D \u0441\u0430\u043B\u0443",voice:"\u0414\u0430\u0443\u044B\u0441\u043F\u0435\u043D \u0441\u0430\u043B\u0443",priv:"\u0414\u044B\u0431\u044B\u0441\u0442\u044B \u0442\u0435\u043A \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u044B\u04A3\u044B\u0437 \u0435\u0441\u0442\u0438\u0434\u0456, \u0436\u0430\u0437\u0431\u0430 \u0435\u0448\u049B\u0430\u0439\u0434\u0430 \u0436\u0456\u0431\u0435\u0440\u0456\u043B\u043C\u0435\u0439\u0434\u0456.",howF:"\u0421\u0430\u0443\u0441\u0430\u0493\u044B\u04A3\u044B\u0437\u0434\u044B \u0430\u043B\u0430\u04A3\u0434\u0430 \u04B1\u0441\u0442\u0430\u043F, \u043D\u043E\u0442\u0430\u043B\u0430\u0440\u0434\u044B\u04A3 \u0441\u043E\u04A3\u044B\u043D\u0430\u043D \u0436\u04AF\u0440\u0433\u0456\u0437\u0456\u04A3\u0456\u0437",howV:"\u0416\u043E\u043B \u0431\u043E\u044F\u043B\u0493\u0430\u043D \u043A\u0435\u0437\u0434\u0435 \u0430\u0439\u0442\u044B\u04A3\u044B\u0437",stop:"\u0410\u044F\u049B\u0442\u0430\u0443",again:"\u0422\u0430\u0493\u044B \u0431\u0456\u0440 \u0440\u0435\u0442",noMic:"\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u049B\u043E\u0441\u044B\u043B\u043C\u0430\u0434\u044B. \u0421\u0430\u0443\u0441\u0430\u049B\u043F\u0435\u043D \u0441\u0430\u043B\u0443\u0493\u0430 \u0431\u043E\u043B\u0430\u0434\u044B.",pts:"\u04B1\u043F\u0430\u0439",res:["\u0414\u0430\u0443\u044B\u0441\u044B\u04A3\u044B\u0437 \u04D9\u043B\u0456 \u043E\u044F\u043D\u0430 \u049B\u043E\u0439\u0493\u0430\u043D \u0436\u043E\u049B. \u0422\u0430\u0493\u044B \u0431\u0456\u0440 \u0440\u0435\u0442 \u043A\u04E9\u0440\u0456\u04A3\u0456\u0437, \u0442\u0435\u0437 \u04E9\u0442\u0435\u0434\u0456.","\u049A\u044B\u0437\u0434\u044B\u0440\u044B\u043D\u0443\u0493\u0430 \u0436\u0430\u049B\u0441\u044B. \u0415\u043A\u0456\u043D\u0448\u0456 \u0440\u0435\u0442 \u04D9\u0434\u0435\u0442\u0442\u0435 \u049B\u0430\u0442\u0442\u044B\u0440\u0430\u049B \u0448\u044B\u0493\u0430\u0434\u044B.","\u04E8\u0442\u0435 \u0436\u0430\u049B\u0441\u044B. \u041A\u0430\u0431\u0438\u043D\u0430\u0434\u0430 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u043C\u0435\u043D \u0431\u04B1\u0434\u0430\u043D \u0434\u0430 \u043A\u0435\u0440\u0435\u043C\u0435\u0442 \u0431\u043E\u043B\u0430\u0434\u044B.","\u0421\u0456\u0437\u0433\u0435 \u0441\u0430\u0445\u043D\u0430 \u043A\u0435\u0440\u0435\u043A. \u0414\u043E\u0441\u0442\u0430\u0440\u044B\u04A3\u044B\u0437\u0434\u044B \u0430\u043B\u044B\u043F \u043A\u0435\u043B\u0456\u04A3\u0456\u0437."],sBook:"\u041A\u0430\u0431\u0438\u043D\u0430\u0434\u0430 \u0436\u0430\u043B\u0493\u0430\u0441\u0442\u044B\u0440\u0443",ready:"\u0414\u0430\u0439\u044B\u043D\u0441\u044B\u0437 \u0431\u0430?",lines:[["\u049A\u0430","\u043B\u0430 ","\u04B1\u0439","\u044B\u049B","\u0442\u0430\u043F, ","\u0431\u0456\u0437 ","\u04D9\u043D ","\u0441\u0430","\u043B\u0430","\u043C\u044B\u0437"],["\u0416\u0430","\u0440\u044B\u049B ","\u0441\u04E9\u043D","\u0431\u0435","\u0441\u0456\u043D, ","\u0431\u0430\u0441","\u0442\u0430\u0439","\u044B\u049B ","\u04D9\u043D","\u0434\u0456"]],pH:"\u0421\u0430\u0493\u0430\u0442\u0442\u044B\u049B \u0431\u0430\u0493\u0430",pP:"\u041A\u0430\u0431\u0438\u043D\u0430\u043D\u044B \u0442\u0430\u04A3\u0434\u0430\u043F, \u0431\u0430\u0493\u0430\u043D\u0434\u0430\u0440\u0434\u044B \u0441\u0438\u043F\u0430\u043F \u04E9\u0442\u0456\u04A3\u0456\u0437. \u0411\u0430\u0493\u0430\u043D \u0430\u043B\u0430\u0441\u0430 \u0431\u043E\u043B\u0441\u0430, \u0441\u0430\u0493\u0430\u0442\u044B \u0430\u0440\u0437\u0430\u043D.",wd:["\u0416\u0441 \u2013 \u0411\u0441","\u0416\u043C \u2013 \u0421\u0431"],dur:"\u041D\u0435\u0448\u0435 \u0441\u0430\u0493\u0430\u0442\u049B\u0430",h:i=>i+" \u0441\u0430\u0493",total:"\u041A\u0430\u0431\u0438\u043D\u0430\u043D\u044B \u0436\u0430\u043B\u0493\u0430 \u0430\u043B\u0443",per:(i,e)=>`${i} \u0430\u0434\u0430\u043C \u0431\u043E\u043B\u0441\u0430\u04A3\u044B\u0437, \u04D9\u0440\u049B\u0430\u0439\u0441\u044B\u04A3\u044B\u0437\u0493\u0430 ${e} \u20B8`,pN:"\u0411\u0430\u0493\u0430\u043B\u0430\u0440 \u043C\u044B\u0441\u0430\u043B \u04AF\u0448\u0456\u043D \u0442\u04B1\u0440, \u0441\u0456\u0437\u0434\u0456\u043A\u0456\u043D \u049B\u043E\u044F\u043C\u044B\u0437.",pBook:"\u041E\u0441\u044B \u0443\u0430\u049B\u044B\u0442\u049B\u0430 \u0431\u0440\u043E\u043D\u0434\u0430\u0443",from:i=>`${i}-\u0433\u0435 \u0434\u0435\u0439\u0456\u043D`,plate:"\u041C\u0435\u043A\u0435\u043D\u0436\u0430\u0439\u044B\u04A3\u044B\u0437",copy:"\u0422\u0430\u043A\u0441\u0438 \u04AF\u0448\u0456\u043D \u043A\u04E9\u0448\u0456\u0440\u0443",copied:"\u041C\u0435\u043A\u0435\u043D\u0436\u0430\u0439 \u043A\u04E9\u0448\u0456\u0440\u0456\u043B\u0434\u0456",cnt:i=>`2GIS-\u0442\u0435\u0433\u0456 \u0431\u0430\u0493\u0430 \u0441\u0430\u043D\u044B: ${i}`,revW:["\u0415\u043A\u0435\u0443\u043C\u0456\u0437 \u043A\u0435\u043B\u0434\u0456\u043A","\u0410\u043D\u0430\u043C\u043D\u044B\u04A3 \u0442\u0443\u0493\u0430\u043D \u043A\u04AF\u043D\u0456","\u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432"],revP:"\u041F\u0456\u043A\u0456\u0440 \u04AF\u043B\u0433\u0456\u043B\u0435\u0440\u0456. \u041D\u0430\u0493\u044B\u0437 \u043F\u0456\u043A\u0456\u0440\u043B\u0435\u0440\u0434\u0456 2GIS-\u0442\u0435\u043D \u043E\u049B\u044B\u04A3\u044B\u0437.",revH:"\u049A\u043E\u043D\u0430\u049B\u0442\u0430\u0440\u0434\u044B\u04A3 \u043F\u0456\u043A\u0456\u0440\u0456",rev:[["\u0415\u043A\u0435\u0443\u043C\u0456\u0437 \u043A\u0435\u043B\u0434\u0456\u043A","\u0411\u0456\u0440 \u0441\u0430\u0493\u0430\u0442\u049B\u0430 \u043A\u0435\u043B\u0456\u043F, \u0442\u04E9\u0440\u0442 \u0441\u0430\u0493\u0430\u0442\u0442\u0430\u043D \u043A\u0435\u0439\u0456\u043D \u043A\u0435\u0442\u0442\u0456\u043A. \u0414\u0430\u0443\u044B\u0441\u044B\u043C \u0441\u04D9\u0440\u0441\u0435\u043D\u0431\u0456\u0434\u0435 \u0493\u0430\u043D\u0430 \u049B\u0430\u0439\u0442\u0442\u044B."],["\u0410\u043D\u0430\u043C\u043D\u044B\u04A3 \u0442\u0443\u0493\u0430\u043D \u043A\u04AF\u043D\u0456","\u0410\u043D\u0430\u043C \u0430\u043B\u0493\u0430\u0448\u049B\u044B \u043E\u043D \u043C\u0438\u043D\u0443\u0442\u0442\u0430 \u04B1\u044F\u043B\u0434\u044B. \u041A\u0435\u0439\u0456\u043D \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0434\u044B \u043E\u0434\u0430\u043D \u0435\u0448\u043A\u0456\u043C \u0430\u043B\u0430 \u0430\u043B\u043C\u0430\u0434\u044B."],["\u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432","\u0411\u0430\u0441\u0442\u044B\u049B \u043A\u0435\u0448 \u0431\u043E\u0439\u044B \u04D9\u043D \u0441\u0430\u043B\u043C\u0430\u0439\u043C\u044B\u043D \u0434\u0435\u0434\u0456. \u0410\u049B\u044B\u0440\u044B\u043D\u0434\u0430 \u0435\u04A3 \u0441\u043E\u04A3\u0493\u044B \u0431\u043E\u043B\u044B\u043F \u0441\u043E\u043B \u0430\u0439\u0442\u0442\u044B."],["\u049A\u044B\u0437\u0434\u0430\u0440 \u043A\u0435\u0448\u0456","\u04B0\u044F \u043A\u0430\u0431\u0438\u043D\u0430\u0441\u044B\u043D \u0430\u043B\u0434\u044B\u049B. \u0412\u0438\u0434\u0435\u043E\u043B\u0430\u0440\u044B\u043C\u044B\u0437\u0434\u044B \u043A\u04E9\u0440\u0433\u0435\u043D\u0434\u0435\u0440 \u043A\u043B\u0438\u043F \u0442\u04AF\u0441\u0456\u0440\u0433\u0435\u043D \u0435\u043A\u0435\u043D\u0441\u0456\u04A3\u0434\u0435\u0440 \u0434\u0435\u0434\u0456."],["\u041E\u0442\u0431\u0430\u0441\u044B","\u0410\u0442\u0430\u043C \u0442\u0456\u0437\u0456\u043C\u043D\u0435\u043D \u0436\u0430\u0441 \u043A\u0435\u0437\u0456\u043D\u0434\u0435\u0433\u0456 \u04D9\u043D\u0456\u043D \u0442\u0430\u0443\u044B\u043F, \u04AF\u0448 \u0440\u0435\u0442 \u049B\u0430\u0442\u0430\u0440\u044B\u043D\u0430\u043D \u0430\u0439\u0442\u0442\u044B."],["\u0414\u043E\u0441\u0442\u0430\u0440","WhatsApp-\u0442\u0430 \u0435\u043A\u0456 \u043C\u0438\u043D\u0443\u0442\u0442\u0430 \u0431\u0440\u043E\u043D\u0434\u0430\u0434\u044B\u049B. \u041A\u0435\u043B\u0441\u0435\u043A, \u0436\u0430\u0440\u044B\u049B \u043F\u0435\u043D \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u049B\u043E\u0441\u0443\u043B\u044B \u0442\u04B1\u0440 \u0435\u043A\u0435\u043D."]],revT:"\u041F\u0456\u043A\u0456\u0440 \u04AF\u043B\u0433\u0456\u0441\u0456",revA:"2GIS-\u0442\u0435\u0433\u0456 \u043F\u0456\u043A\u0456\u0440\u043B\u0435\u0440\u0434\u0456 \u043E\u049B\u0443",next:"\u041A\u0435\u043B\u0435\u0441\u0456",prev:"\u0410\u043B\u0434\u044B\u04A3\u0493\u044B",qH:"\u0416\u0438\u0456 \u049B\u043E\u0439\u044B\u043B\u0430\u0442\u044B\u043D \u0441\u04B1\u0440\u0430\u049B\u0442\u0430\u0440",qa:[["\u04E8\u0437 \u0442\u043E\u0440\u0442\u044B\u043C\u044B\u0437\u0431\u0435\u043D \u043A\u0435\u043B\u0443\u0433\u0435 \u0431\u043E\u043B\u0430 \u043C\u0430?","\u0418\u04D9, \u0442\u0443\u0493\u0430\u043D \u043A\u04AF\u043D\u0433\u0435 \u04D9\u043A\u0435\u043B\u0456\u04A3\u0456\u0437. \u0411\u0440\u043E\u043D\u0434\u0430\u0493\u0430\u043D\u0434\u0430 \u0436\u0430\u0437\u044B\u04A3\u044B\u0437, \u0442\u04D9\u0440\u0435\u043B\u043A\u0435 \u043C\u0435\u043D \u0448\u0430\u043C \u0434\u0430\u0439\u044B\u043D\u0434\u0430\u0439\u043C\u044B\u0437."],["\u049A\u0430\u0437\u0430\u049B\u0448\u0430 \u04D9\u043D\u0434\u0435\u0440 \u0431\u0430\u0440 \u043C\u0430?","\u0411\u0430\u0440, \u0445\u0430\u043B\u044B\u049B \u04D9\u043D\u0434\u0435\u0440\u0456 \u0434\u0435, \u0436\u0430\u04A3\u0430\u043B\u0430\u0440\u044B \u0434\u0430. \u041A\u0435\u0440\u0435\u043A \u04D9\u043D \u0442\u0430\u0431\u044B\u043B\u043C\u0430\u0441\u0430, \u0430\u0442\u044B\u043D \u0430\u043B\u0434\u044B\u043D \u0430\u043B\u0430 \u0436\u0456\u0431\u0435\u0440\u0456\u04A3\u0456\u0437."],["\u041A\u0435\u0448\u0456\u0433\u0456\u043F \u049B\u0430\u043B\u0441\u0430\u049B \u0448\u0435?","WhatsApp-\u049B\u0430 \u0436\u0430\u0437\u044B\u04A3\u044B\u0437. \u041A\u0430\u0431\u0438\u043D\u0430 \u0431\u043E\u0441 \u0431\u043E\u043B\u0441\u0430, \u0443\u0430\u049B\u044B\u0442\u044B\u043D \u0436\u044B\u043B\u0436\u044B\u0442\u0430 \u0441\u0430\u043B\u0430\u043C\u044B\u0437."],["\u041A\u0430\u0431\u0438\u043D\u0430\u043D\u044B \u0431\u0435\u0437\u0435\u043D\u0434\u0456\u0440\u0443\u0433\u0435 \u0431\u043E\u043B\u0430 \u043C\u0430?","\u0411\u043E\u043B\u0430\u0434\u044B. \u0421\u04D9\u043B \u0435\u0440\u0442\u0435\u0440\u0435\u043A \u043A\u0435\u043B\u0456\u04A3\u0456\u0437 \u043D\u0435\u043C\u0435\u0441\u0435 \u043D\u0435 \u043A\u0435\u0440\u0435\u0433\u0456\u043D \u0430\u0439\u0442\u044B\u04A3\u044B\u0437, \u043A\u04E9\u043C\u0435\u043A\u0442\u0435\u0441\u0435\u043C\u0456\u0437."]],wH:"\u0411\u0456\u0437\u0434\u0456 \u049B\u0430\u043B\u0430\u0439 \u0442\u0430\u0431\u0443\u0493\u0430 \u0431\u043E\u043B\u0430\u0434\u044B",wL:["\u0410\u0448\u044B\u049B","\u0411\u0440\u043E\u043D\u044C"],noAddr:"\u041C\u04B1\u043D\u0434\u0430 \u0441\u0456\u0437\u0434\u0456\u04A3 \u043C\u0435\u043A\u0435\u043D\u0436\u0430\u0439\u044B\u04A3\u044B\u0437 \u0431\u043E\u043B\u0430\u0434\u044B",hours:"\u043A\u04AF\u043D \u0441\u0430\u0439\u044B\u043D 14:00-\u0434\u0435\u043D 06:00-\u0433\u0435 \u0434\u0435\u0439\u0456\u043D",wB:"WhatsApp \u0430\u0440\u049B\u044B\u043B\u044B",go:"2GIS-\u0442\u0435 \u0430\u0448\u0443",bH:"\u041A\u0430\u0431\u0438\u043D\u0430 \u0431\u0440\u043E\u043D\u0434\u0430\u0443",bP:"\u0411\u0456\u0440\u043D\u0435\u0448\u0435 \u0441\u04B1\u0440\u0430\u049B\u049B\u0430 \u0436\u0430\u0443\u0430\u043F \u0431\u0435\u0440\u0456\u04A3\u0456\u0437. \u0423\u0430\u049B\u044B\u0442\u044B\u043D \u0442\u0435\u043A\u0441\u0435\u0440\u0456\u043F, \u0431\u0440\u043E\u043D\u044C\u0434\u044B \u0440\u0430\u0441\u0442\u0430\u0439\u043C\u044B\u0437.",msgT:"\u0425\u0430\u0431\u0430\u0440\u043B\u0430\u043C\u0430\u04A3\u044B\u0437 \u043E\u0441\u044B\u043B\u0430\u0439 \u043A\u04E9\u0440\u0456\u043D\u0435\u0434\u0456",fD:"\u049A\u0430\u0448\u0430\u043D",days:["\u0411\u04AF\u0433\u0456\u043D","\u0415\u0440\u0442\u0435\u04A3","\u0416\u04B1\u043C\u0430\u0434\u0430","\u0421\u0435\u043D\u0431\u0456\u0434\u0435","\u0411\u0430\u0441\u049B\u0430 \u043A\u04AF\u043D\u0456"],fT:"\u0423\u0430\u049B\u044B\u0442\u044B",fG:"\u041A\u0430\u0431\u0438\u043D\u0430",fO:"\u0421\u0435\u0431\u0435\u0431\u0456",occ:["\u0416\u0430\u0439 \u04D9\u043D \u0441\u0430\u043B\u0443","\u0422\u0443\u0493\u0430\u043D \u043A\u04AF\u043D","\u049A\u044B\u0437\u0434\u0430\u0440 \u043A\u0435\u0448\u0456","\u041A\u043E\u0440\u043F\u043E\u0440\u0430\u0442\u0438\u0432","\u0422\u043E\u0439"],fN:"\u0410\u0442\u044B\u04A3\u044B\u0437 \u043A\u0456\u043C",send:"WhatsApp-\u049B\u0430 \u0436\u0456\u0431\u0435\u0440\u0443",cons:"\u0411\u0430\u0442\u044B\u0440\u043C\u0430\u043D\u044B \u0431\u0430\u0441\u0443 \u0430\u0440\u049B\u044B\u043B\u044B \u0436\u0435\u043A\u0435 \u0434\u0435\u0440\u0435\u043A\u0442\u0435\u0440\u0434\u0456 \u04E9\u04A3\u0434\u0435\u0443\u0433\u0435 \u043A\u0435\u043B\u0456\u0441\u0435\u0441\u0456\u0437.",msg:i=>`\u0421\u04D9\u043B\u0435\u043C\u0435\u0442\u0441\u0456\u0437 \u0431\u0435! ${i.n?"\xAB"+i.n+"\xBB \u043A\u0430\u0440\u0430\u043E\u043A\u0435\u0441\u0456\u043D\u0435\u043D":"\u041A\u0430\u0440\u0430\u043E\u043A\u0435\u0434\u0435\u043D"} \u043A\u0430\u0431\u0438\u043D\u0430 \u0431\u0440\u043E\u043D\u0434\u0430\u0493\u044B\u043C \u043A\u0435\u043B\u0435\u0434\u0456. ${i.d}, \u0441\u0430\u0493\u0430\u0442 ${i.t}, ${i.h} \u0441\u0430\u0493\u0430\u0442\u049B\u0430. \u041A\u0430\u0431\u0438\u043D\u0430 \xAB${i.g}\xBB, \u049B\u043E\u043D\u0430\u049B \u0441\u0430\u043D\u044B ${i.gs}. \u0421\u0435\u0431\u0435\u0431\u0456: ${i.o.toLowerCase()}.${i.who?" \u0410\u0442\u044B\u043C "+i.who+".":""}${i.s?` \u0421\u0430\u0439\u0442\u0442\u0430 ${i.s} \u04B1\u043F\u0430\u0439 \u0436\u0438\u043D\u0430\u0434\u044B\u043C \u{1F642}`:""}`,noWa:"\u041D\u04E9\u043C\u0456\u0440 \u04D9\u043B\u0456 \u049B\u043E\u0441\u044B\u043B\u043C\u0430\u0493\u0430\u043D",demo:"\u0411\u04B1\u043B \u0441\u0430\u0439\u0442\u0442\u044B\u04A3 \u04AF\u043B\u0433\u0456\u0441\u0456. \u041A\u0430\u0431\u0438\u043D\u0430\u043B\u0430\u0440, \u0431\u0430\u0493\u0430\u043B\u0430\u0440, \u0436\u04B1\u043C\u044B\u0441 \u0443\u0430\u049B\u044B\u0442\u044B, \u0448\u0430\u0440\u0442\u0442\u0430\u0440 \u043C\u0435\u043D \u043F\u0456\u043A\u0456\u0440\u043B\u0435\u0440 \u043C\u044B\u0441\u0430\u043B \u04AF\u0448\u0456\u043D. \u0414\u0430\u0439\u044B\u043D \u0441\u0430\u0439\u0442\u0442\u0430 \u0441\u0456\u0437\u0434\u0456\u04A3 \u043A\u0430\u0440\u0430\u043E\u043A\u0435\u04A3\u0456\u0437\u0434\u0456\u04A3 \u0434\u0435\u0440\u0435\u043A\u0442\u0435\u0440\u0456 \u043C\u0435\u043D \u043A\u0430\u0431\u0438\u043D\u0430\u043B\u0430\u0440\u044B\u04A3\u044B\u0437\u0434\u044B\u04A3 \u0444\u043E\u0442\u043E\u0441\u044B \u0431\u043E\u043B\u0430\u0434\u044B."}};var Ee=(i,e=document)=>e.querySelector(i),jn=(i,e=document)=>[...e.querySelectorAll(i)],Dt=(i,e,t)=>{let n=document.createElement(i);return e!=null&&(n.textContent=e),t&&(n.className=t),n},fn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Qh=(i,e,t)=>{let n=fn((t-i)/(e-i));return n*n*(3-2*n)},Ui=new URLSearchParams(location.search),dc=(i,e)=>String(i||"").replace(/[<>"'`*_~\\]/g,"").replace(/\s+/g," ").trim().slice(0,e),Ga=dc(Ui.get("n"),26),Ws=Ga||"\u0414\u0430\u0443\u044B\u0441",Br=/^7\d{10}$/.test(Ui.get("wa")||"")?Ui.get("wa"):"",Vs=/^[1-5]([.,]\d)?$/.test(Ui.get("r")||"")?Ui.get("r").replace(".",","):"",vs=/^\d{1,5}$/.test(Ui.get("c")||"")?Ui.get("c"):"",es=dc(Ui.get("a"),70),Ms=matchMedia("(prefers-reduced-motion: reduce)").matches,au=matchMedia("(pointer:coarse)").matches||innerWidth<720,Uf="https://2gis.kz/almaty/search/"+encodeURIComponent(Ga?Ga+" \u043A\u0430\u0440\u0430\u043E\u043A\u0435":"\u043A\u0430\u0440\u0430\u043E\u043A\u0435"),Ss="ru";try{Ss=localStorage.getItem("kar-l")==="kz"?"kz":"ru"}catch{}Ui.get("l")&&(Ss=Ui.get("l")==="kz"?"kz":"ru");var Ve=Kh[Ss],Ge={room:0,hour:5,we:0,dur:2,day:0,occ:0,who:"",score:0,sum:2e4,to:""},Va=[...Array(16)].map((i,e)=>String((14+e)%24).padStart(2,"0")+":00"),Ff=[3,3,3,3.5,4.5,6,7,8,8,7.5,7,6,5,4,3.5,3],ou=[1,1.5,1.8,3],Cf=[6,10,12,25],jh=[1e4,2e4,3e4,5e4],Pf=["mic","sound","screen","table"],ts=i=>String(Math.round(i/100)*100).replace(/\B(?=(\d{3})+(?!\d))/g," "),uv=i=>Ff[i]*(Ge.we?1.4:1)*ou[Ge.room]*1e3;function dv(i,e){i.textContent="",i.setAttribute("aria-label",e),e.split(" ").forEach((t,n,s)=>{let r=Dt("span",t,"w");r.setAttribute("aria-hidden","true"),i.append(r),n<s.length-1&&i.append(" ")}),i._w=jn(".w",i),i._n=i._w.map(t=>t.textContent.length),i._s=i._n.reduce((t,n)=>t+n,0),Xa(i,Ms?1:i._p||0)}function Xa(i,e){i._p=e;let t=0,n=e*i._s;i._w.forEach((s,r)=>{let a=fn((n-t)/i._n[r]);t+=i._n[r],s._k!==a&&(s._k=a,s.style.setProperty("--k",(100-a*100).toFixed(1)+"%"),s.classList.toggle("now",a>0&&a<1))})}var fv=new IntersectionObserver(i=>i.forEach(e=>{if(e.isIntersecting&&!e.target._on){let t=e.target;t._on=1;let n=performance.now(),s=380+t._s*42,r=a=>{let o=fn((a-n)/s);Xa(t,o),o<1&&requestAnimationFrame(r)};requestAnimationFrame(r)}}),{threshold:.6}),Mn=null;try{Mn=Ef(Ee("#gl"),{phone:au})}catch{document.documentElement.classList.add("nogl")}var bt=Mn?Mn.S:{};bt.name=Ws;var ns=Rf();function ys(i,e,t,n){i.textContent="",e.forEach((s,r)=>{let a=Dt("button",s,"chip");a.type="button",a.setAttribute("role","radio"),a.setAttribute("aria-checked",t()===r),a.onclick=()=>{n(r),Fi()},i.append(a)}),i._get=t}var pv=i=>jn(".chip",i).forEach((e,t)=>e.setAttribute("aria-checked",i._get()===t));function Of(){document.documentElement.lang=Ss==="kz"?"kk":"ru",document.title=`${Ws}: ${Ve.title}`,jn("[data-l]").forEach(h=>h.setAttribute("aria-pressed",h.dataset.l===Ss)),jn("[data-n]").forEach(h=>{h.textContent=Ws,h.style.fontFamily=_s(Ws)}),jn("[data-t]").forEach(h=>{let u=Ve[h.dataset.t];u!=null&&(h.classList.contains("sung")?dv(h,u):h.textContent=u)}),jn(".sung[data-t]").forEach(h=>{h.closest(".cap")||fv.observe(h)});let i=Ee("#rate");i.hidden=!(Vs&&vs),i.textContent=Vs&&vs?Ve.rate(Vs,vs):"";let e=h=>Ve.sizeN[h];ys(Ee("#cSize"),Ve.sizeN,()=>Ge.room,h=>Ge.room=h),ys(Ee("#vRooms"),Ve.sizeN,()=>Ge.room,h=>{Ge.room=h,bt.yaw=0});let t=Ee("#cards");t.textContent="",Ve.sizeN.forEach((h,u)=>{let d=Dt("article",null,"card"),f=Dt("img");f.src=`img/room${u}.webp`,f.alt=h,f.loading="lazy",f.width=1200,f.height=900;let m=Dt("button",null,"ph3");m.type="button",m.setAttribute("aria-label",`${Ve.look}: ${h}`);let v=Dt("span",Ve.look,"lk");m.append(f,v),m.onclick=()=>Hf(u);let g=Dt("div",null,"cb"),x=Dt("div",null,"ch");x.append(Dt("h3",h),Dt("span",`${Ve.sizeL}: ${Ve.sizes[u]}`));let _=Dt("div",null,"cf"),b=Dt("a",Ve.take,"btn sm");b.href="#price",b.onclick=()=>{Ge.room=u,Fi()},_.append(Dt("b",Ve.price0(ts(3e3*ou[u]))),b),g.append(x,Dt("p",Ve.rD[u]),_),d.append(m,g),t.append(d)});let n=Ee("#bento");n.textContent="",Ve.yB.forEach(([h,u],d)=>{let f=Dt("div",null,"tile t"+d);if(Pf[d]){let v=Dt("img");v.src=`img/${Pf[d]}.webp`,v.alt="",v.loading="lazy",f.append(v)}let m=Dt("div");m.append(Dt("h3",h),Dt("p",u)),f.append(m),n.append(f)});let s=Ee("#revs");s.textContent="",Ve.rev.forEach(([h,u])=>{let d=Dt("figure");d.append(Dt("blockquote",u),Dt("figcaption",h)),s.append(d)});let r=Ee("#facts");r.textContent="",[[es||Ve.noAddr,"#where"],[Ve.hours,""],[Ve.f3(ts(3e3)),"#price"],Vs&&vs?[Ve.f4(Vs,vs),"#revs_"]:null].forEach((h,u)=>{if(!h)return;let d=Dt("div");d.append(Dt("dt",Ve.facts[u]),Dt("dd",h[0])),r.append(d)}),ys(Ee("#cCert"),jh.map(h=>ts(h)+" \u20B8"),()=>jh.indexOf(Ge.sum),h=>Ge.sum=jh[h]),Ee("#bar b").textContent=Ve.price0(ts(3e3)),ys(Ee("#cWe"),Ve.wd,()=>Ge.we,h=>Ge.we=h),ys(Ee("#cDur"),[1,2,3,4].map(Ve.h),()=>Ge.dur-1,h=>Ge.dur=h+1),ys(Ee("#fD"),Ve.days,()=>Ge.day,h=>{Ge.day=h,Ge.we=h===2||h===3?1:Ge.we}),ys(Ee("#fG"),Ve.sizeN.map((h,u)=>`${h}, ${Ve.sizes[u]}`),()=>Ge.room,h=>Ge.room=h),ys(Ee("#fO"),Ve.occ,()=>Ge.occ,h=>Ge.occ=h);let a=Ee("#fT");a.textContent="",Va.forEach((h,u)=>{let d=Dt("option",h);d.value=u,a.append(d)});let o=Ee("#qa");o.textContent="",Ve.qa.forEach(([h,u],d)=>{let f=Dt("details"),m=Dt("summary",h);f.append(m,Dt("p",u)),d||(f.open=!0),o.append(f)});let l=Ee("#wl");l.textContent="",Ee("#waddr").textContent=es||Ve.noAddr,[Ve.hours,Br?"+"+Br.replace(/^7(\d{3})(\d{3})(\d{2})(\d{2})$/,"7 $1 $2 $3 $4"):Ve.wB].forEach((h,u)=>l.append(Dt("dt",Ve.wL[u]),Dt("dd",h))),bt.sub=Ve.kara;{let h=es.lastIndexOf(","),u=h>0?es.slice(h+1).trim():"",d=u&&u.length<9;Mn&&Mn.drawStreet(Ws,d?es.slice(0,h).trim():es||Ve.plate,d?u:"",Ve.kara.toUpperCase())}let c=Ee("#rnum");c.hidden=!(Vs&&vs),Ee("#rbig").textContent=Vs,Ee("#rcnt").textContent=vs?Ve.cnt(vs):"",Fi()}var Bf=()=>Ve.msg({n:Ga,d:Ve.days[Ge.day],t:Va[Ge.hour],h:Ge.dur,g:Ve.sizeN[Ge.room],gs:Ve.sizes[Ge.room],o:Ve.occ[Ge.occ],who:Ge.who,s:Ge.score}),eu=-1;function Fi(){jn("[role=radiogroup]").forEach(pv),Mn&&(bt.mood=Ge.room),document.documentElement.dataset.mood=Ge.room,Ee("#vName").textContent=Ve.sizeN[Ge.room],Ee("#vInfo").textContent=`${Ve.sizeL}: ${Ve.sizes[Ge.room]}, ${Ve.price0(ts(3e3*ou[Ge.room]))}`,Ee("#gS").textContent=ts(Ge.sum)+" \u20B8",Ee("#gW").textContent=Ge.to||Ve.gWho;let i=[...Array(Ge.dur)].reduce((n,s,r)=>n+uv(Math.min(15,Ge.hour+r)),0);Ee("#sum").textContent=ts(i)+" \u20B8",Ee("#per").textContent=Ve.per(Cf[Ge.room],ts(i/Cf[Ge.room])),Ee("#hr").textContent=Va[Ge.hour],Ee("#hrT").textContent=Ve.from(String((14+Ge.hour+Ge.dur)%24).padStart(2,"0")+":00");let e=8*1.4;jn("#eq i").forEach((n,s)=>{n.style.setProperty("--h",(Ff[s]*(Ge.we?1.4:1)/e*100).toFixed(1)+"%"),n.className=s>=Ge.hour&&s<Ge.hour+Ge.dur?"on":""});let t=Ee("#eq");t.setAttribute("aria-valuenow",Ge.hour),t.setAttribute("aria-valuetext",Va[Ge.hour]),Ee("#fT").value=Ge.hour,Ee("#msg").textContent=Bf(),eu!==Ge.hour&&eu>=0&&Mn&&(bt.beat=.6),eu=Ge.hour}{let i=Ee("#eq");Va.forEach((n,s)=>{let r=Dt("i");if(r.style.setProperty("--i",s),i.append(r),s%3===0){let a=Dt("span",n.slice(0,2));a.style.left=(s+.5)/16*100+"%",Ee("#eqL").append(a)}});let e=0,t=n=>{let s=i.getBoundingClientRect(),r=fn(Math.floor((n-s.left)/s.width*16),0,15);r!==Ge.hour&&(Ge.hour=r,Fi())};i.addEventListener("pointerdown",n=>{e=1,i.setPointerCapture(n.pointerId),t(n.clientX)}),i.addEventListener("pointermove",n=>e&&t(n.clientX)),["pointerup","pointercancel"].forEach(n=>i.addEventListener(n,()=>e=0)),i.addEventListener("keydown",n=>{let s={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[n.key];s&&(n.preventDefault(),Ge.hour=fn(Ge.hour+s,0,15),Fi())})}{let i=Ee("#cert"),e=Ee(".gc");Ee("#gTo").addEventListener("input",t=>{Ge.to=dc(t.target.value,28),Fi()}),Ee("#gForm").addEventListener("submit",t=>{t.preventDefault(),Vf(Ve.gMsg(Ga,ts(Ge.sum),Ge.to),Ee("#gForm .btn"))}),Ms||(e.addEventListener("pointermove",t=>{if(t.pointerType!=="mouse")return;let n=e.getBoundingClientRect(),s=(t.clientX-n.left)/n.width-.5,r=(t.clientY-n.top)/n.height-.5;i.style.transform=`rotateY(${s*22}deg) rotateX(${-r*18}deg)`,i.style.setProperty("--sh",50+s*90+"%")}),e.addEventListener("pointerleave",()=>{i.style.transform=""}),addEventListener("scroll",()=>{if(!au)return;let t=e.getBoundingClientRect(),n=fn((t.top+t.height/2)/innerHeight)-.5;i.style.transform=`rotateX(${n*26}deg) rotateY(${n*-16}deg)`,i.style.setProperty("--sh",50+n*120+"%")},{passive:!0}))}var Wa=!1,su=null,zf=Ee("#view");function Hf(i){if(!Mn){location.hash="price";return}ct.on&&zr(!1),su=document.activeElement,Wa=!0,Ge.room=i,bt.yaw=0,bt.snap=1,bt.view="rooms",zf.hidden=!1,document.documentElement.classList.add("v3"),Ee("main").inert=!0,Ee(".nav").inert=!0,Fi(),Ee("#vX").focus({preventScroll:!0}),setTimeout(()=>bt.snap=0,300)}function fc(){Wa&&(Wa=!1,zf.hidden=!0,document.documentElement.classList.remove("v3"),Ee("main").inert=!1,Ee(".nav").inert=!1,qa(),su&&su.focus({preventScroll:!0}))}Ee("#vX").onclick=fc;Ee("#vBook").onclick=()=>{fc(),Ee("#price").scrollIntoView()};addEventListener("keydown",i=>{i.key==="Escape"&&(fc(),lu(0))});var lu=i=>{let e=Ee("#menu"),t=i==null?e.hidden:!!i;e.hidden=!t,Ee("#burger").setAttribute("aria-expanded",t),document.documentElement.classList.toggle("mo",t)};Ee("#burger").onclick=()=>lu();jn("#menu a").forEach(i=>i.addEventListener("click",()=>lu(0)));{let i=Ee("#drag"),e=null,t=0;i.addEventListener("pointerdown",n=>{e=n.clientX,t=bt.yaw||0,i.setPointerCapture(n.pointerId)}),i.addEventListener("pointermove",n=>{e!=null&&(bt.yaw=fn(t-(n.clientX-e)/innerWidth*(au?2.2:1.6),-2.4,.75))}),["pointerup","pointercancel"].forEach(n=>i.addEventListener(n,()=>e=null))}var ct={on:0,voice:0,N:[],f:null,sum:0,max:0,trail:[],good:0,lt:0},Qn=Ee("#lane"),_t=Qn.getContext("2d"),ka=64,ru=81;function kf(){let i=Math.min(2,devicePixelRatio||1);Qn.width=Qn.clientWidth*i,Qn.height=Qn.clientHeight*i}var tu=i=>Ve.lines[i].join("");async function pc(i){if(Ee("#sErr").textContent="",i)try{await ns.mic()}catch{Ee("#sErr").textContent=Ve.noMic;return}Object.assign(ct,{on:1,voice:i,N:Tf(Ve.lines),f:null,sum:0,max:0,trail:[],good:0,lt:0}),Ee("#sing").dataset.s="play",Ee("#how").textContent=i?Ve.howV:Ve.howF,Ee("#live").textContent="0",kf(),await ns.start(i),Ee("#sing").scrollIntoView({block:"start",behavior:"auto"})}function zr(i){if(!ct.on)return;if(ct.on=0,ns.note(null),ns.stop(),bt.line=null,bt.lvl=0,!i){Ee("#sing").dataset.s="idle";return}let e=fn(ct.max?ct.sum/ct.max:0),t=Math.round(100*Math.pow(e,.72));Ge.score=t>=40?t:0,Ee("#sing").dataset.s="done",Ee("#res").textContent=Ve.res[t<40?0:t<65?1:t<85?2:3];let n=Ee("#pts"),s=performance.now(),r=a=>{let o=Ms?1:fn((a-s)/1100);n.textContent=Math.round(t*(1-Math.pow(1-o,3))),o<1&&requestAnimationFrame(r)};requestAnimationFrame(r),bt.beat=2,Fi()}Ee("#bF").onclick=()=>pc(0);Ee("#bV").onclick=()=>pc(1);Ee("#bA").onclick=()=>pc(ct.voice);Ee("#bS").onclick=()=>zr(ct.sum>0);{let i=e=>{let t=Qn.getBoundingClientRect();ct.f=ka+(1-fn((e.clientY-t.top)/t.height))*(ru-ka)};Qn.addEventListener("pointerdown",e=>{!ct.on||ct.voice||(Qn.setPointerCapture(e.pointerId),i(e))}),Qn.addEventListener("pointermove",e=>{ct.on&&!ct.voice&&ct.f!=null&&i(e)}),["pointerup","pointercancel"].forEach(e=>Qn.addEventListener(e,()=>{ct.f=null}))}var If=-1;function Gf(i){let e=ns.now();if(e>Af)return zr(!0);let t=Math.floor(e);t!==If&&(If=t,bt.beat=1);let n=0,s=ct.f;if(ct.voice){let _=ns.listen();n=fn(_.v*7),s=_.m}else n=s!=null?.7:0;let r=ct.N.find(_=>e>=_.t&&e<_.t+_.d),a=0;if(!ct.voice&&s!=null){let _=r&&Math.abs(s-r.m)<1.3?s+(r.m-s)*.65:s;ns.note(_),s=_}else ct.voice||ns.note(null);if(r)if(ct.max+=i,s!=null){let _=Math.abs(s-r.m);ct.voice?(_=((s-r.m)%12+18)%12-6,_=Math.abs(_),a=.55+.45*fn(1.35-_/3)):a=fn(1.25-_/2.6),ct.sum+=a*i}else ct.voice&&n>.1&&(a=.45,ct.sum+=a*i);ct.good+=(a-ct.good)*Math.min(1,i*8),bt.lvl=(bt.lvl||0)+(n*(.35+ct.good*.75)-(bt.lvl||0))*Math.min(1,i*9),ct.max>.3&&(Ee("#live").textContent=Math.round(100*Math.pow(fn(ct.sum/ct.max),.72)));let o=e<Ni+7.6?0:1,l=ct.N.filter(_=>_.l===o),c=0,h=0;l.forEach(_=>{let b=_.s.length;h+=b,c+=b*fn((e-_.t)/Math.max(.1,_.d))}),bt.line=e<Ni-.1?Ve.ready+" "+Math.max(1,Math.ceil(Ni-e)):tu(o),bt.lineP=e<Ni-.1?0:c/h;let u=Qn.width,d=Qn.height,f=_=>u*.24+(_-e)*(Qn.clientWidth<520?.205:.12)*u,m=_=>d*(1-(_-ka)/(ru-ka));_t.clearRect(0,0,u,d);let v=d*.062;_t.lineCap="round",_t.lineJoin="round",_t.strokeStyle="rgba(255,255,255,.09)",_t.lineWidth=1;for(let _=66;_<81;_+=3)_t.beginPath(),_t.moveTo(0,m(_)),_t.lineTo(u,m(_)),_t.stroke();_t.fillStyle="rgba(255,255,255,.28)",_t.fillRect(u*.24-1,0,2,d);let g=Math.round(Math.min(d*.115,u*.062));_t.font=`italic 900 ${g}px ${_s(tu(0)+tu(1))}`,_t.textAlign="left",ct.N.forEach(_=>{let b=f(_.t),S=f(_.t+_.d);if(S<-20||b>u+20)return;let A=m(_.m),w=fn((e-_.t)/_.d);_t.lineWidth=v,_t.strokeStyle="rgba(255,255,255,.26)",_t.beginPath(),_t.moveTo(b+v/2,A),_t.lineTo(Math.max(b+v/2+1,S-v/2),A),_t.stroke(),w>0&&(_t.strokeStyle="#ffd23e",_t.beginPath(),_t.moveTo(b+v/2,A),_t.lineTo(b+v/2+Math.max(1,(S-b-v)*w),A),_t.stroke()),_t.fillStyle=w>0?"#ffd23e":"#fff",_t.fillText(_.s.trim(),b,A-v*.95)}),ct.trail.push([e,s,a]),ct.trail.length>90&&ct.trail.shift();let x=_=>{for(;_<ka;)_+=12;for(;_>ru;)_-=12;return _};for(let _=1;_<ct.trail.length;_++){let b=ct.trail[_-1],S=ct.trail[_];if(b[1]==null||S[1]==null)continue;let A=m(x(b[1])),w=m(x(S[1]));Math.abs(A-w)>d*.4||(_t.globalAlpha=_/ct.trail.length,_t.strokeStyle=S[2]>.5?"#fff":"#ff5a4a",_t.lineWidth=v*.42,_t.beginPath(),_t.moveTo(f(b[0]),A),_t.lineTo(f(S[0]),w),_t.stroke())}if(_t.globalAlpha=1,s!=null){let _=m(x(s)),b=_t.createRadialGradient(u*.24,_,0,u*.24,_,v*2.6);b.addColorStop(0,a>.5?"rgba(255,220,120,.9)":"rgba(255,90,74,.7)"),b.addColorStop(1,"rgba(0,0,0,0)"),_t.fillStyle=b,_t.fillRect(u*.24-v*3,_-v*3,v*6,v*6),_t.fillStyle="#fff",_t.beginPath(),_t.arc(u*.24,_,v*.55,0,7),_t.fill()}}function Vf(i,e){if(Br)return window.open(`https://wa.me/${Br}?text=${encodeURIComponent(i)}`,"_blank","noopener");let t=e.textContent;e.textContent=Ve.noWa,setTimeout(()=>e.textContent=t,2400)}var mv=i=>Vf(Bf(),i);Ee("#form").addEventListener("submit",i=>{i.preventDefault(),mv(Ee("#form .btn"))});Ee("#fName").addEventListener("input",i=>{Ge.who=dc(i.target.value,40),Fi()});Ee("#fT").addEventListener("change",i=>{Ge.hour=+i.target.value,Fi()});Ee("#go").href=Uf;Ee("#revA").href=Uf;var Lf=Ee("#fwa");Br?Lf.href=`https://wa.me/${Br}`:Lf.hidden=!0;Ee("#fad").textContent=es;Ee("#copy").onclick=async i=>{let e=i.currentTarget;try{await navigator.clipboard.writeText("\u0410\u043B\u043C\u0430\u0442\u044B, "+(es||Ws)),e.textContent=Ve.copied}catch{e.textContent=es||Ve.noAddr}setTimeout(()=>e.textContent=Ve.copy,2200)};jn("[data-l]").forEach(i=>i.onclick=()=>{ct.on&&zr(!1),Ss=i.dataset.l,Ve=Kh[Ss];try{localStorage.setItem("kar-l",Ss)}catch{}jn(".sung").forEach(e=>e._p=e.closest(".cap")?e._p:1),Of()});var gv=jn(".cap"),xv=[[-1,.12],[.6,2]],Df=jn("[data-v]"),_v=Ee(".nav");var Wf=!0;function qa(){if(Wa)return;let i=innerHeight,e=null,t=0,n=0;Df.forEach(a=>{let o=a.getBoundingClientRect(),l=Math.min(o.bottom,i)-Math.max(o.top,0);if(l>0&&(n=1),l>t&&(t=l,e=a),a.dataset.v==="story"){let c=fn(-o.top/Math.max(1,o.height-i));a._p=c}else a._p=fn((i-o.top)/(i+o.height))}),Wf=!!n,e&&(bt.view!==e.dataset.v&&ct.on&&e.dataset.v!=="sing"&&zr(!1),bt.view=e.dataset.v,bt.p=e._p);let s=Df[0]._p;gv.forEach((a,o)=>{let[l,c]=xv[o],h=Math.min(o?Qh(l,l+.035,s):1,1-Qh(c-.035,c,s));a.style.opacity=h,a.style.visibility=h>.01?"visible":"hidden";let u=Ee(".sung",a);o&&u._w&&Xa(u,Ms?1:fn((s-l-.02)/Math.max(.05,Math.min(c,1)-l-.09)))}),Ee("#tip").style.opacity=1-Qh(.01,.05,s),_v.classList.toggle("scr",scrollY>i*.5);let r=Ee("#book").getBoundingClientRect();Ee("#bar").classList.toggle("up",s>.9&&r.top>i*.75&&Ee("#sing").dataset.s!=="play")}addEventListener("scroll",qa,{passive:!0});addEventListener("resize",()=>{Mn&&Mn.size(),ct.on&&kf(),qa()});addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(bt.mx=i.clientX/innerWidth-.5,bt.my=.5-i.clientY/innerHeight)},{passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden&&ct.on&&zr(!1)});var nu=0,iu=0,hc=0;var Ha=0,uc=0;function Or(i){Ha+=i,(bt.view==="story"||bt.view==="where")&&(uc+=(bt.p-uc)*(Ms?1:1-Math.exp(-i*9)),Or.v!==bt.view&&(uc=bt.p)),Or.v=bt.view;let e=bt.p;(bt.view==="story"||bt.view==="where")&&(bt.p=uc),!ct.on&&!Ms&&Math.floor(Ha*1.53)!==Or.b&&(Or.b=Math.floor(Ha*1.53),bt.beat=Math.max(bt.beat,.5)),Mn.frame(Ms?3:Ha,i),bt.p=e}function Xf(i){requestAnimationFrame(Xf);let e=Math.min(.05,(i-nu)/1e3||.016),t=i-nu;nu=i,ct.on&&Gf(e),!(!Mn||!(Wf||Wa)||document.hidden)&&(Or(e),t<250&&(iu+=t,hc++),hc>=45&&(iu/hc>27&&Ha>2&&Mn.lower(),iu=hc=0))}var vv=Ee(".cap .sung");function Nf(){if(Of(),Mn&&(Mn.drawSign(Ws),Mn.size()),qa(),document.documentElement.classList.add("on"),!Ms){let i=performance.now()+350,e=1500,t=n=>{let s=fn((n-i)/e);Xa(vv,s),s<1&&requestAnimationFrame(t)};requestAnimationFrame(t)}window.__still||requestAnimationFrame(Xf)}window.__k={S:bt,G:ct,B:Ge,view:Hf,shut:fc,step:Or,play:Gf,fill:Xa,begin:pc,scroll:qa,au:ns,W:Mn};Promise.race([Promise.all([document.fonts.load('italic 900 60px "Kar Kz"',"\u0414\u0430\u0443\u044B\u0441"),document.fonts.load('italic 900 60px "Kar Kz"',"\u04D8\u04A3\u0493\u0456\u049B\u04E9"),...["\u0414\u0430\u0443\u044B\u0441","Dauys","\u0414\u04D9"].map(i=>document.fonts.load('italic 900 60px "Sofia Sans Extra Condensed Variable"',i))]),new Promise(i=>setTimeout(i,1800))]).then(Nf,Nf);document.fonts.ready.then(()=>Ve&&void 0);
