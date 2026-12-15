(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var mf=0,fh=1,gf=2;var Fs=1,xf=2,Ir=3,hs=0,Mn=1,An=2,Pi=0,Pr=1,Ca=2,dh=3,ph=4,_f=5;var Os=100,vf=101,yf=102,Mf=103,bf=104,Sf=200,wf=201,Tf=202,Af=203,mh=204,gh=205,Ef=206,Cf=207,Rf=208,If=209,Pf=210,Lf=211,Df=212,Uf=213,Nf=214,wo=0,To=1,Ao=2,gr=3,Eo=4,Co=5,Ro=6,Io=7,xh=0,Ff=1,Of=2,xi=0,_h=1,vh=2,yh=3,Mh=4,bh=5,Sh=6,wh=7;var Th=300,us=301,Bs=302,Lr=303,hl=304,Ra=306,xr=1e3,Ei=1001,Po=1002,Ze=1003,Bf=1004;var Ia=1005;var en=1006,ul=1007;var fs=1008;var zn=1009,Ah=1010,Eh=1011,Dr=1012,fl=1013,Zn=1014,_i=1015,Jn=1016,dl=1017,pl=1018,Ur=1020,Ch=35902,Rh=35899,Ih=1021,Ph=1022,ni=1023,Ci=1026,ds=1027,Lh=1028,ml=1029,ps=1030,gl=1031;var xl=1033,Pa=33776,La=33777,Da=33778,Ua=33779,_l=35840,vl=35841,yl=35842,Ml=35843,bl=36196,Sl=37492,wl=37496,Tl=37488,Al=37489,Na=37490,El=37491,Cl=37808,Rl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Ul=37814,Nl=37815,Fl=37816,Ol=37817,Bl=37818,kl=37819,zl=37820,Vl=37821,Gl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,Fa=36285,Yl=36286;var sa=2300,Lo=2301,bo=2302,eh=2303,nh=2400,ih=2401,sh=2402;var kf=3200;var Zl=0,zf=1,Xi="",hn="srgb",ra="srgb-linear",aa="linear",Me="srgb";var So=7680;var Vf=519,Gf=512,Hf=513,Wf=514,Jl=515,Xf=516,qf=517,Kl=518,Yf=519,Dh=35044;var Uh="300 es",di=2e3,_r=2001;function Vp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=oa("canvas");return i.style.display="block",i}var Uu={},vr=null;function la(...i){let t="THREE."+i.shift();vr?vr("log",t,...i):console.log(t,...i)}function Jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=Jf(i);let t="THREE."+i.shift();if(vr)vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=Jf(i);let t="THREE."+i.shift();if(vr)vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Cs(...i){let t=i.join(" ");t in Uu||(Uu[t]=!0,Gt(...i))}function Kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $f={[wo]:To,[Ao]:Ro,[Eo]:Io,[gr]:Co,[To]:wo,[Ro]:Ao,[Io]:Eo,[Co]:gr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,ca=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Hp(i,t){return(i%t+t)%t}function Cc(i,t,e){return(1-e)*i+e*t}function Ai(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var zh=class zh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zh.prototype.isVector2=!0;var Tt=zh,qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==p||u!==d){let g=l*f+c*p+u*d+h*x;g<0&&(f=-f,p=-p,d=-d,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,l=l*m+f*o,c=c*m+p*o,u=u*m+d*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+p*o,u=u*m+d*o,h=h*m+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+u*h+l*p-c*f,t[e+1]=l*d+u*f+c*h-o*p,t[e+2]=c*d+u*p+o*f-l*h,t[e+3]=u*d-o*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"YXZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"ZXY":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"ZYX":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"YZX":this._x=f*u*h+c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h-f*p*d;break;case"XZY":this._x=f*u*h-c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h+f*p*d;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vh=class Vh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vh.prototype.isVector3=!0;var U=Vh,Rc=new U,Nu=new qn,Gh=class Gh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],d=n[8],x=s[0],g=s[3],m=s[6],_=s[1],w=s[4],M=s[7],S=s[2],b=s[5],E=s[8];return r[0]=a*x+o*_+l*S,r[3]=a*g+o*w+l*b,r[6]=a*m+o*M+l*E,r[1]=c*x+u*_+h*S,r[4]=c*g+u*w+h*b,r[7]=c*m+u*M+h*E,r[2]=f*x+p*_+d*S,r[5]=f*g+p*w+d*b,r[8]=f*m+p*M+d*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,d=e*h+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gh.prototype.isMatrix3=!0;var jt=Gh,Ic=new jt,Fu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wp(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:t,whitePoint:n,transfer:aa,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var de=Wp();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=oa("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pc(s[a].image)):r.push(Pc(s[a]))}else r=Pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var qp=0,Lc=new U,Un=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=en,a=fs,o=ni,l=zn,c=i.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=es(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Th;Un.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],d=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(p+1)/2,S=(m+1)/2,b=(u+f)/4,E=(h+x)/4,v=(d+g)/4;return w>M&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=E/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=v/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-d)*(g-d)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var Ne=Hh,Uo=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Un(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Uo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cl=class cl{constructor(t,e,n,s,r,a,o,l,c,u,h,f,p,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,p,d,x,g)}set(t,e,n,s,r,a,o,l,c,u,h,f,p,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),a=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*h,d=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,d=c*u,x=c*h;e[0]=f+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-d,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,d=c*u,x=c*h;e[0]=f-x*o,e[4]=-a*h,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*h,d=o*u,x=o*h;e[0]=l*u,e[4]=d*c-p,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*u,e[4]=x-f*h,e[8]=d*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+d,e[10]=f-x*h}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=a*u,e[9]=p*h-d,e[2]=d*h-p,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,Zp)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ki.crossVectors(n,Wn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ki.crossVectors(n,Wn)),Ki.normalize(),Ja.crossVectors(Wn,Ki),s[0]=Ki.x,s[4]=Ja.x,s[8]=Wn.x,s[1]=Ki.y,s[5]=Ja.y,s[9]=Wn.y,s[2]=Ki.z,s[6]=Ja.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],d=n[2],x=n[6],g=n[10],m=n[14],_=n[3],w=n[7],M=n[11],S=n[15],b=s[0],E=s[4],v=s[8],A=s[12],R=s[1],L=s[5],I=s[9],B=s[13],P=s[2],k=s[6],V=s[10],Z=s[14],K=s[3],$=s[7],st=s[11],et=s[15];return r[0]=a*b+o*R+l*P+c*K,r[4]=a*E+o*L+l*k+c*$,r[8]=a*v+o*I+l*V+c*st,r[12]=a*A+o*B+l*Z+c*et,r[1]=u*b+h*R+f*P+p*K,r[5]=u*E+h*L+f*k+p*$,r[9]=u*v+h*I+f*V+p*st,r[13]=u*A+h*B+f*Z+p*et,r[2]=d*b+x*R+g*P+m*K,r[6]=d*E+x*L+g*k+m*$,r[10]=d*v+x*I+g*V+m*st,r[14]=d*A+x*B+g*Z+m*et,r[3]=_*b+w*R+M*P+S*K,r[7]=_*E+w*L+M*k+S*$,r[11]=_*v+w*I+M*V+S*st,r[15]=_*A+w*B+M*Z+S*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],d=t[3],x=t[7],g=t[11],m=t[15],_=l*p-c*f,w=o*p-c*h,M=o*f-l*h,S=a*p-c*u,b=a*f-l*u,E=a*h-o*u;return e*(x*_-g*w+m*M)-n*(d*_-g*S+m*b)+s*(d*w-x*S+m*E)-r*(d*M-x*b+g*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],d=t[12],x=t[13],g=t[14],m=t[15],_=e*o-n*a,w=e*l-s*a,M=e*c-r*a,S=n*l-s*o,b=n*c-r*o,E=s*c-r*l,v=u*x-h*d,A=u*g-f*d,R=u*m-p*d,L=h*g-f*x,I=h*m-p*x,B=f*m-p*g,P=_*B-w*I+M*L+S*R-b*A+E*v;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(o*B-l*I+c*L)*k,t[1]=(s*I-n*B-r*L)*k,t[2]=(x*E-g*b+m*S)*k,t[3]=(f*b-h*E-p*S)*k,t[4]=(l*R-a*B-c*A)*k,t[5]=(e*B-s*R+r*A)*k,t[6]=(g*M-d*E-m*w)*k,t[7]=(u*E-f*M+p*w)*k,t[8]=(a*I-o*R+c*v)*k,t[9]=(n*R-e*I-r*v)*k,t[10]=(d*b-x*M+m*_)*k,t[11]=(h*M-u*b-p*_)*k,t[12]=(o*A-a*L-l*v)*k,t[13]=(e*L-n*A+s*v)*k,t[14]=(x*w-d*S-g*_)*k,t[15]=(u*S-h*w+f*_)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,d=r*h,x=a*u,g=a*h,m=o*h,_=l*c,w=l*u,M=l*h,S=n.x,b=n.y,E=n.z;return s[0]=(1-(x+m))*S,s[1]=(p+M)*S,s[2]=(d-w)*S,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(f+m))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(d+w)*E,s[9]=(g-_)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),l=Qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,u=1/o,h=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,e.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,x;if(l)d=r/(a-r),x=a*r/(a-r);else if(o===di)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_r)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,x;if(l)d=1/(a-r),x=a/(a-r);else if(o===di)d=-2/(a-r),x=-(a+r)/(a-r);else if(o===_r)d=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cl.prototype.isMatrix4=!0;var be=cl,Qs=new U,ci=new be,Yp=new U(0,0,0),Zp=new U(1,1,1),Ki=new U,Ja=new U,Wn=new U,Bu=new be,ku=new qn,pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,zu=new U,tr=new qn,Fi=new be,Ka=new U,Zr=new U,Kp=new U,$p=new qn,Vu=new U(1,0,0),Gu=new U(0,1,0),Hu=new U(0,0,1),Wu={type:"added"},jp={type:"removed"},er={type:"childadded",child:null},Dc={type:"childremoved",child:null},Je=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new pi,n=new qn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new jt}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Zr,Ka,this.up):Fi.lookAt(Ka,Zr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Fi),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),er.child=t,this.dispatchEvent(er),er.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,$p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Je.DEFAULT_UP=new U(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gi=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Hp(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Uc(a,r,t+1/3),this.g=Uc(a,r,t),this.b=Uc(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return de.workingToColorSpace(Tn.copy(this),t),Math.round(ue(Tn.r*255,0,255))*65536+Math.round(ue(Tn.g*255,0,255))*256+Math.round(ue(Tn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=hn){de.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL($a);let n=Cc($i.h,$a.h,e),s=Cc($i.s,$a.s,e),r=Cc($i.l,$a.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Jt;Jt.NAMES=jf;var ua=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new U,Oi=new U,Nc=new U,Bi=new U,nr=new U,ir=new U,Xu=new U,Fc=new U,Oc=new U,Bc=new U,kc=new Ne,zc=new Ne,Vc=new Ne,Vi=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Oi.subVectors(n,e),Nc.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(Oi),l=hi.dot(Nc),c=Oi.dot(Oi),u=Oi.dot(Nc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,d=(a*u-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return kc.setScalar(0),zc.setScalar(0),Vc.setScalar(0),kc.fromBufferAttribute(t,e),zc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(kc,r.x),a.addScaledVector(zc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Oi.subVectors(t,e),hi.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,n),ir.subVectors(r,n),Fc.subVectors(t,n);let l=nr.dot(Fc),c=ir.dot(Fc);if(l<=0&&c<=0)return e.copy(n);Oc.subVectors(t,s);let u=nr.dot(Oc),h=ir.dot(Oc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(nr,a);Bc.subVectors(t,r);let p=nr.dot(Bc),d=ir.dot(Bc);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ir,o);let g=u*d-p*h;if(g<=0&&h-u>=0&&p-d>=0)return Xu.subVectors(r,s),o=(h-u)/(h-u+(p-d)),e.copy(s).addScaledVector(Xu,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(nr,a).addScaledVector(ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ns=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),Qa.subVectors(this.max,Jr),sr.subVectors(t.a,Jr),rr.subVectors(t.b,Jr),ar.subVectors(t.c,Jr),ji.subVectors(rr,sr),Qi.subVectors(ar,rr),ws.subVectors(sr,ar);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-ws.z,ws.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,ws.z,0,-ws.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-ws.y,ws.x,0];return!Gc(e,sr,rr,ar,Qa)||(e=[1,0,0,0,1,0,0,0,1],!Gc(e,sr,rr,ar,Qa))?!1:(to.crossVectors(ji,Qi),e=[to.x,to.y,to.z],Gc(e,sr,rr,ar,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ki=[new U,new U,new U,new U,new U,new U,new U,new U],ui=new U,ja=new ns,sr=new U,rr=new U,ar=new U,ji=new U,Qi=new U,ws=new U,Jr=new U,Qa=new U,to=new U,Ts=new U;function Gc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var tn=new U,eo=new Tt,t0=0,fn=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var fa=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Se=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},e0=new ns,Kr=new U,Hc=new U,is=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Hc)),this.expandByPoint(Kr.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},n0=0,ti=new be,Wc=new Je,or=new U,Xn=new ns,$r=new ns,cn=new U,Oe=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vp(t)?da:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Xn.min,$r.min),Xn.expandByPoint(cn),cn.addVectors(Xn.max,$r.max),Xn.expandByPoint(cn)):(Xn.expandByPoint($r.min),Xn.expandByPoint($r.max))}Xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)cn.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(t,c),cn.add(or)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new U,l[v]=new U;let c=new U,u=new U,h=new U,f=new Tt,p=new Tt,d=new Tt,x=new U,g=new U;function m(v,A,R){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,R),f.fromBufferAttribute(r,v),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,R),u.sub(c),h.sub(c),p.sub(f),d.sub(f);let L=1/(p.x*d.y-d.x*p.y);isFinite(L)&&(x.copy(u).multiplyScalar(d.y).addScaledVector(h,-p.y).multiplyScalar(L),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-d.x).multiplyScalar(L),o[v].add(x),o[A].add(x),o[R].add(x),l[v].add(g),l[A].add(g),l[R].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let v=0,A=_.length;v<A;++v){let R=_[v],L=R.start,I=R.count;for(let B=L,P=L+I;B<P;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new U,M=new U,S=new U,b=new U;function E(v){S.fromBufferAttribute(s,v),b.copy(S);let A=o[v];w.copy(A),w.sub(S.multiplyScalar(S.dot(A))).normalize(),M.crossVectors(b,A);let L=M.dot(l[v])<0?-1:1;a.setXYZW(v,w.x,w.y,w.z,L)}for(let v=0,A=_.length;v<A;++v){let R=_[v],L=R.start,I=R.count;for(let B=L,P=L+I;B<P;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let m=0;m<u;m++)f[d++]=c[p++]}return new fn(f,u,h)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dh,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Dn=new U,Sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ai(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xc=new U,i0=new U,s0=new jt,fi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xc.subVectors(n,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s0.getNormalMatrix(t),s=this.coplanarPoint(Xc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r0=0,mi=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Pr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ss=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lr,jr=new U,cr=new U,hr=new U,ur=new Tt,Qr=new Tt,Qf=new be,no=new U,ta=new U,io=new U,qu=new Tt,qc=new Tt,Yu=new Tt,Is=class extends Je{constructor(t=new ss){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new Oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pa(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new Sr(n,3,0,!1)),lr.setAttribute("uv",new Sr(n,2,3,!1))}this.geometry=lr,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;so(no.set(-.5,-.5,0),hr,a,cr,s,r),so(ta.set(.5,-.5,0),hr,a,cr,s,r),so(io.set(.5,.5,0),hr,a,cr,s,r),qu.set(0,0),qc.set(1,0),Yu.set(1,1);let o=t.ray.intersectTriangle(no,ta,io,!1,jr);if(o===null&&(so(ta.set(-.5,.5,0),hr,a,cr,s,r),qc.set(0,1),o=t.ray.intersectTriangle(no,io,ta,!1,jr),o===null))return;let l=t.ray.origin.distanceTo(jr);l<t.near||l>t.far||e.push({distance:l,point:jr.clone(),uv:Vi.getInterpolation(jr,no,ta,io,qu,qc,Yu,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function so(i,t,e,n,s,r){ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Qr.x=r*ur.x-s*ur.y,Qr.y=s*ur.x+r*ur.y):Qr.copy(ur),i.copy(t),i.x+=Qr.x,i.y+=Qr.y,i.applyMatrix4(Qf)}var zi=new U,Yc=new U,ro=new U,ao=new U,Ps=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yc.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(Yc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),l=-ao.dot(ro),c=ao.lengthSq(),u=Math.abs(1-a*a),h,f,p,d;if(u>0)if(h=a*l-o,f=a*o-l,d=r*u,h>=0)if(f>=-d)if(f<=d){let x=1/u;h*=x,f*=x,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-d?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=d?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yc).addScaledVector(ro,f),p}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,w=n.z-a.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(u),E,v,A,R,L,I,B,P,k,V,Z,K;if(M>=S&&M>=b?(A=l,I=h,k=d,K=m,l>=0?(E=c,v=u,R=f,L=p,B=x,P=g,V=_,Z=w):(E=u,v=c,R=p,L=f,B=g,P=x,V=w,Z=_)):S>=b?(A=c,I=f,k=x,K=_,c>=0?(E=u,v=l,R=p,L=h,B=g,P=d,V=w,Z=m):(E=l,v=u,R=h,L=p,B=d,P=g,V=m,Z=w)):(A=u,I=p,k=g,K=w,u>=0?(E=l,v=c,R=h,L=f,B=d,P=x,V=m,Z=_):(E=c,v=l,R=f,L=h,B=x,P=d,V=_,Z=m)),A===0)return null;let $=E/A,st=v/A,et=1/A,At=R-$*I,Et=L-st*I,le=B-$*k,te=P-st*k,Bt=V-$*K,Q=Z-st*K,nt=Bt*te-Q*le,_t=At*Q-Et*Bt,kt=le*Et-te*At;if(s){if(nt<0||_t<0||kt<0)return null}else if((nt<0||_t<0||kt<0)&&(nt>0||_t>0||kt>0))return null;let yt=nt+_t+kt;if(yt===0)return null;let Kt=et*(nt*I+_t*k+kt*K);return(yt>0?Kt<0:Kt>0)?null:this.at(Kt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zu=new be,As=new Ps,oo=new is,Ju=new U,lo=new U,co=new U,ho=new U,Zc=new U,uo=new U,Ku=new U,fo=new U,Be=class extends Je{constructor(t=new Oe,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Zc.fromBufferAttribute(h,t),a?uo.addScaledVector(Zc,u):uo.addScaledVector(Zc.sub(e),u))}e.add(uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(oo.containsPoint(As.origin)===!1&&(As.intersectSphere(oo,Ju)===null||As.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),As.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=a[g.materialIndex],_=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=_,S=w;M<S;M+=3){let b=o.getX(M),E=o.getX(M+1),v=o.getX(M+2);s=po(this,m,t,n,c,u,h,b,E,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let _=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=po(this,a,t,n,c,u,h,_,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=f.length;d<x;d++){let g=f[d],m=a[g.materialIndex],_=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=_,S=w;M<S;M+=3){let b=M,E=M+1,v=M+2;s=po(this,m,t,n,c,u,h,b,E,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let _=g,w=g+1,M=g+2;s=po(this,a,t,n,c,u,h,_,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function a0(i,t,e,n,s,r,a,o){let l;if(t.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hs,o),l===null)return null;fo.copy(o),fo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fo);return c<e.near||c>e.far?null:{distance:c,point:fo.clone(),object:i}}function po(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,lo),i.getVertexPosition(l,co),i.getVertexPosition(c,ho);let u=a0(i,t,e,n,lo,co,ho,Ku);if(u){let h=new U;Vi.getBarycoord(Ku,lo,co,ho,h),s&&(u.uv=Vi.getInterpolatedAttribute(s,o,l,c,h,new Tt)),r&&(u.uv1=Vi.getInterpolatedAttribute(r,o,l,c,h,new Tt)),a&&(u.normal=Vi.getInterpolatedAttribute(a,o,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Vi.getNormal(lo,co,ho,f.normal),u.face=f,u.barycoord=h}return u}var Fo=class extends Un{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,u=Ze,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=new is,o0=new Tt(.5,.5),mo=new U,wr=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],d=r[8],x=r[9],g=r[10],m=r[11],_=r[12],w=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,m-d,S-_).normalize(),s[1].setComponents(c+a,p+u,m+d,S+_).normalize(),s[2].setComponents(c+o,p+h,m+x,S+w).normalize(),s[3].setComponents(c-o,p-h,m-x,S-w).normalize(),n)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,p-f,m-g,S-M).normalize();else if(s[4].setComponents(c-l,p-f,m-g,S-M).normalize(),e===di)s[5].setComponents(c+l,p+f,m+g,S+M).normalize();else if(e===_r)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=o0.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tr=class extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oo=new U,Bo=new U,$u=new be,ea=new Ps,go=new is,Jc=new U,ju=new U,ko=class extends Je{constructor(t=new Oe,e=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Oo.fromBufferAttribute(e,s-1),Bo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Oo.distanceTo(Bo);t.setAttribute("lineDistance",new Se(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;$u.copy(s).invert(),ea.copy(t.ray).applyMatrix4($u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=p,g=d-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),w=xo(this,t,ea,l,m,_,x);w&&e.push(w)}if(this.isLineLoop){let x=u.getX(d-1),g=u.getX(p),m=xo(this,t,ea,l,x,g,d-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let x=p,g=d-1;x<g;x+=c){let m=xo(this,t,ea,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=xo(this,t,ea,l,d-1,p,d-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Oo.fromBufferAttribute(o,s),Bo.fromBufferAttribute(o,r),e.distanceSqToSegment(Oo,Bo,Jc,ju)>n)return;Jc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jc);if(!(c<t.near||c>t.far))return{distance:c,point:ju.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Qu=new U,tf=new U,ma=class extends ko{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Qu.fromBufferAttribute(e,s),tf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qu.distanceTo(tf);t.setAttribute("lineDistance",new Se(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ar=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ef=new be,rh=new Ps,_o=new is,vo=new U,ga=class extends Je{constructor(t=new Oe,e=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;ef.copy(s).invert(),rh.copy(t.ray).applyMatrix4(ef);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=f,x=p;d<x;d++){let g=c.getX(d);vo.fromBufferAttribute(h,g),nf(vo,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let d=f,x=p;d<x;d++)vo.fromBufferAttribute(h,d),nf(vo,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nf(i,t,e,n,s,r,a){let o=rh.distanceSqToPoint(i);if(o<e){let l=new U;rh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends Un{constructor(t=[],e=us,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends Un{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Un{constructor(t,e,n=Zn,s,r,a,o=Ze,l=Ze,c,u=Ci,h=1){if(u!==Ci&&u!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends Ii{constructor(t,e=Zn,n=us,s,r,a=Ze,o=Ze,l,c=Ci){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2));function d(x,g,m,_,w,M,S,b,E,v,A){let R=M/E,L=S/v,I=M/2,B=S/2,P=b/2,k=E+1,V=v+1,Z=0,K=0,$=new U;for(let st=0;st<V;st++){let et=st*L-B;for(let At=0;At<k;At++){let Et=At*R-I;$[x]=Et*_,$[g]=et*w,$[m]=P,c.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[m]=b>0?1:-1,u.push($.x,$.y,$.z),h.push(At/E),h.push(1-st/v),Z+=1}}for(let st=0;st<v;st++)for(let et=0;et<E;et++){let At=f+et+k*st,Et=f+et+k*(st+1),le=f+(et+1)+k*(st+1),te=f+(et+1)+k*st;l.push(At,Et,te),l.push(Et,le,te),K+=6}o.addGroup(p,K,A),p+=K,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],d=0,x=[],g=n/2,m=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(p,2));function _(){let M=new U,S=new U,b=0,E=(e-t)/n;for(let v=0;v<=r;v++){let A=[],R=v/r,L=R*(e-t)+t;for(let I=0;I<=s;I++){let B=I/s,P=B*l+o,k=Math.sin(P),V=Math.cos(P);S.x=L*k,S.y=-R*n+g,S.z=L*V,h.push(S.x,S.y,S.z),M.set(k,E,V).normalize(),f.push(M.x,M.y,M.z),p.push(B,1-R),A.push(d++)}x.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let R=x[A][v],L=x[A+1][v],I=x[A+1][v+1],B=x[A][v+1];(t>0||A!==0)&&(u.push(R,L,B),b+=3),(e>0||A!==r-1)&&(u.push(L,I,B),b+=3)}c.addGroup(m,b,0),m+=b}function w(M){let S=d,b=new Tt,E=new U,v=0,A=M===!0?t:e,R=M===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,g*R,0),f.push(0,R,0),p.push(.5,.5),d++;let L=d;for(let I=0;I<=s;I++){let P=I/s*l+o,k=Math.cos(P),V=Math.sin(P);E.x=A*V,E.y=g*R,E.z=A*k,h.push(E.x,E.y,E.z),f.push(0,R,0),b.x=k*.5+.5,b.y=V*.5*R+.5,p.push(b.x,b.y),d++}for(let I=0;I<s;I++){let B=S+I,P=L+I;M===!0?u.push(P,P+1,B):u.push(P+1,P,B),v+=3}c.addGroup(m,v,M===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new be;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(ue(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ue(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},va=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vo=class extends va{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sf=new U,rf=new U,Kc=new Nh,$c=new Nh,jc=new Nh,Cr=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(rf.subVectors(s[0],s[1]).add(s[0]),c=rf);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(sf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),d<1e-4&&(d=x),g<1e-4&&(g=x),Kc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,d,x,g),$c.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,d,x,g),jc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,d,x,g)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),$c.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),jc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Kc.calc(l),$c.calc(l),jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function af(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function l0(i,t){let e=1-i;return e*e*t}function c0(i,t){return 2*(1-i)*i*t}function h0(i,t){return i*i*t}function na(i,t,e,n){return l0(i,t)+c0(i,e)+h0(i,n)}function u0(i,t){let e=1-i;return e*e*e*t}function f0(i,t){let e=1-i;return 3*e*e*i*t}function d0(i,t){return 3*(1-i)*i*i*t}function p0(i,t){return i*i*i*t}function ia(i,t,e,n,s){return u0(i,t)+f0(i,e)+d0(i,n)+p0(i,s)}var Go=class extends ei{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends ei{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y),ia(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends ei{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends ei{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends ei{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends ei{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y),na(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(af(o,l.x,c.x,u.x,h.x),af(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},m0=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:Cr,CubicBezierCurve:Go,CubicBezierCurve3:Ho,EllipseCurve:va,LineCurve:Wo,LineCurve3:Xo,QuadraticBezierCurve:qo,QuadraticBezierCurve3:ya,SplineCurve:Yo});var Ma=class i extends Oe{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,h=new U,f=new Tt,p=new U,d=new U,x=new U,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,p.x=m*1,p.y=-g,p.z=m*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let _=0;_<=e;_++){let w=n+_*u*s,M=Math.sin(w),S=Math.cos(w);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*M,h.y=t[b].y,h.z=t[b].x*S,a.push(h.x,h.y,h.z),f.x=_/e,f.y=b/(t.length-1),o.push(f.x,f.y);let E=l[3*b+0]*M,v=l[3*b+1],A=l[3*b+0]*S;c.push(E,v,A)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let M=w+_*t.length,S=M,b=M+t.length,E=M+t.length+1,v=M+1;r.push(S,b,v),r.push(E,v,b)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var dn=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,p=[],d=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*f-a;for(let w=0;w<c;w++){let M=w*h-r;d.push(M,-_,0),x.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let w=_+c*m,M=_+c*(m+1),S=_+1+c*(m+1),b=_+1+c*m;p.push(w,M,b),p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ls=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new U,f=new U,p=[],d=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],w=m/n,M=a+w*o,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),E=0;m===0&&a===0?E=.5/e:m===n&&l===Math.PI&&(E=-.5/e);for(let v=0;v<=e;v++){let A=v/e,R=s+A*r;h.x=-b*Math.cos(R),h.y=S,h.z=b*Math.sin(R),d.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(A+E,1-w),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let w=u[m][_+1],M=u[m][_],S=u[m+1][_],b=u[m+1][_+1];(m!==0||a>0)&&p.push(w,M,b),(m!==n-1||l<Math.PI)&&p.push(M,S,b)}this.setIndex(p),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ds=class i extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new U,p=new U,d=new U;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let _=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(_),p.y=(t+e*Math.cos(g))*Math.sin(_),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),d.subVectors(p,f).normalize(),u.push(d.x,d.y,d.z),h.push(m/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,w=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ba=class i extends Oe{constructor(t=new ya(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Tt,u=new U,h=[],f=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(p,2));function x(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),_(),m()}function g(w){u=t.getPointAt(w/e,u);let M=a.normals[w],S=a.binormals[w];for(let b=0;b<=s;b++){let E=b/s*Math.PI*2,v=Math.sin(E),A=-Math.cos(E);l.x=A*M.x+v*S.x,l.y=A*M.y+v*S.y,l.z=A*M.z+v*S.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let S=(s+1)*(w-1)+(M-1),b=(s+1)*w+(M-1),E=(s+1)*w+M,v=(s+1)*(w-1)+M;d.push(S,b,v),d.push(b,E,v)}}function _(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)c.x=w/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new m0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(of(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(of(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function g0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var td={clone:ks,merge:En},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=g0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zo=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wi=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Jo=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends as{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*e-n;break;case sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,l=2*n-e;break;case sh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),x=d*d,g=x*d,m=-f*g+2*f*x-f*d,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*d+1,w=(-1-p)*g+(1.5+p)*x+.5*d,M=p*g-p*x;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+_*a[c+S]+w*a[l+S]+M*a[h+S];return r}},jo=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Qo=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends as{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-e)/(s-e),x=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*d;return r}let f=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],g=a[l+d],m=p*f+d*2,_=h[m],w=h[m+1],M=t*f+d*2,S=u[M],b=u[M+1],E=y0(n,e,_,S,s);r[d]=ed(E,x,w,b,g)}return r}};function ed(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function v0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function y0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ed(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=v0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qc(t.settings)&&(n.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break;case eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qc(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Gp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,p=h+n;for(let d=0;d!==n;++d){let x=e[h+d];if(x!==e[f+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Lo;var os=class extends Yn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=sa;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="color";var nl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends as{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sa=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Yn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=sa;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nd=new rl,al=class{constructor(t){this.manager=t!==void 0?t:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wa=class extends Us{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},th=new be,cf=new U,hf=new U,Rr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===_r||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yo=new U,Mo=new qn,Ti=new U,Ta=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,Mo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Mo,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(yo,Mo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Mo,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new U,uf=new Tt,ff=new Tt,un=class extends Ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,uf,ff),e.subVectors(ff,uf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ah=class extends Rr{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ca*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Aa=class extends Us{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ah}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},oh=class extends Rr{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},gi=class extends Us{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},cs=class extends Ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends Rr{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Us{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var dr=-90,pr=1,ol=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(dr,pr,t,e);s.layers=this.layers,this.add(s);let r=new un(dr,pr,t,e);r.layers=this.layers,this.add(r);let a=new un(dr,pr,t,e);a.layers=this.layers,this.add(a);let o=new un(dr,pr,t,e);o.layers=this.layers,this.add(o);let l=new un(dr,pr,t,e);l.layers=this.layers,this.add(l);let c=new un(dr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ll=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Oh="\\[\\]\\.:\\/",M0=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",b0="[^"+Oh.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",Bh),w0=/(WCOD+)?/.source.replace("WCOD",b0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),E0=new RegExp("^"+S0+w0+T0+A0+"$"),C0=["material","materials","bones","map"],ch=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);C0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=ch;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y_=new Float32Array(1);var df=new be,Ea=class{constructor(t,e,n=0,s=1/0){this.ray=new Ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return df.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(t,e=!0,n=[]){return hh(t,this,n,e),n.sort(pf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hh(t[s],this,n,e);return n.sort(pf),n}};function pf(i,t){return i.distance-t.distance}function hh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)hh(r[a],t,e,!0)}}var Wh=class Wh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Wh.prototype.isMatrix2=!0;var uh=Wh;function kh(i,t,e,n){let s=R0(n);switch(e){case Ih:return i*t;case Lh:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case ps:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case xl:return i*t*4/s.components*s.byteLength;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case _l:case yl:return Math.max(i,8)*Math.max(t,8)/2;case bl:case Sl:case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Na:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fa:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function R0(i){switch(i){case zn:case Ah:return{byteLength:1,components:1};case Dr:case Eh:case Jn:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case Zn:case fl:case _i:return{byteLength:4,components:1};case Ch:case Rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function N0(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<h.length;p++){let d=h[f],x=h[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,d=h.length;p<d;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Um=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Nm=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,tx=`#define MATCAP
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
}`,ex=`#define MATCAP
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
}`,nx=`#define NORMAL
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
}`,ix=`#define NORMAL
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
}`,sx=`#define PHONG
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
}`,rx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,ax=`#define STANDARD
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
}`,ox=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,cx=`#define TOON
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
}`,hx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,dx=`uniform vec3 color;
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
}`,px=`uniform float rotation;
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
}`,mx=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:F0,alphahash_pars_fragment:O0,alphamap_fragment:B0,alphamap_pars_fragment:k0,alphatest_fragment:z0,alphatest_pars_fragment:V0,aomap_fragment:G0,aomap_pars_fragment:H0,batching_pars_vertex:W0,batching_vertex:X0,begin_vertex:q0,beginnormal_vertex:Y0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:K0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:tm,color_fragment:em,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,cube_uv_reflection_fragment:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:fm,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Cm,envmap_vertex:_m,fog_vertex:vm,fog_pars_vertex:ym,fog_fragment:Mm,fog_pars_fragment:bm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Am,lights_pars_begin:Em,lights_toon_fragment:Rm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Um,lights_fragment_begin:Nm,lights_fragment_maps:Fm,lights_fragment_end:Om,lightprobes_pars_fragment:Bm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Gm,map_fragment:Hm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Jm,morphcolor_vertex:Km,morphnormal_vertex:$m,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:tg,normal_fragment_maps:eg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:hg,packing:ug,premultiplied_alpha_fragment:fg,project_vertex:dg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:vg,shadowmap_vertex:yg,shadowmask_pars_fragment:Mg,skinbase_vertex:bg,skinning_pars_vertex:Sg,skinning_vertex:wg,skinnormal_vertex:Tg,specularmap_fragment:Ag,specularmap_pars_fragment:Eg,tonemapping_fragment:Cg,tonemapping_pars_fragment:Rg,transmission_fragment:Ig,transmission_pars_fragment:Pg,uv_pars_fragment:Lg,uv_pars_vertex:Dg,uv_vertex:Ug,worldpos_vertex:Ng,background_vert:Fg,background_frag:Og,backgroundCube_vert:Bg,backgroundCube_frag:kg,cube_vert:zg,cube_frag:Vg,depth_vert:Gg,depth_frag:Hg,distance_vert:Wg,distance_frag:Xg,equirect_vert:qg,equirect_frag:Yg,linedashed_vert:Zg,linedashed_frag:Jg,meshbasic_vert:Kg,meshbasic_frag:$g,meshlambert_vert:jg,meshlambert_frag:Qg,meshmatcap_vert:tx,meshmatcap_frag:ex,meshnormal_vert:nx,meshnormal_frag:ix,meshphong_vert:sx,meshphong_frag:rx,meshphysical_vert:ax,meshphysical_frag:ox,meshtoon_vert:lx,meshtoon_frag:cx,points_vert:hx,points_frag:ux,shadow_vert:fx,shadow_frag:dx,sprite_vert:px,sprite_frag:mx},vt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Di={basic:{uniforms:En([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:En([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:En([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:En([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:En([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:En([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:En([vt.points,vt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:En([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:En([vt.common,vt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:En([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:En([vt.sprite,vt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:En([vt.common,vt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:En([vt.lights,vt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Di.physical={uniforms:En([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var $l={r:0,b:0,g:0},gx=new be,Td=new jt;Td.set(-1,0,0,0,1,0,0,0,1);function xx(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function p(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let M=_.backgroundBlurriness>0;w=t.get(w,M)}return w}function d(_){let w=!1,M=p(_);M===null?g(a,o):M&&M.isColor&&(g(M,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,w){let M=p(w);M&&(M.isCubeTexture||M.mapping===Ra)?(c===void 0&&(c=new Be(new kn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ks(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gx.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=de.getTransfer(M.colorSpace)!==Me,(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Be(new dn(2,2),new pn({name:"BackgroundMaterial",uniforms:ks(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=de.getTransfer(M.colorSpace)!==Me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,w){_.getRGB($l,Fh(i)),e.buffers.color.setClear($l.r,$l.g,$l.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:d,addToRenderList:x,dispose:m}}function _x(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,I,B,P,k){let V=!1,Z=h(L,P,B,I);r!==Z&&(r=Z,c(r.object)),V=p(L,P,B,k),V&&d(L,P,B,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(L,I,B,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,I,B,P){let k=P.wireframe===!0,V=n[I.id];V===void 0&&(V={},n[I.id]=V);let Z=L.isInstancedMesh===!0?L.id:0,K=V[Z];K===void 0&&(K={},V[Z]=K);let $=K[B.id];$===void 0&&($={},K[B.id]=$);let st=$[k];return st===void 0&&(st=f(l()),$[k]=st),st}function f(L){let I=[],B=[],P=[];for(let k=0;k<e;k++)I[k]=0,B[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,I,B,P){let k=r.attributes,V=I.attributes,Z=0,K=B.getAttributes();for(let $ in K)if(K[$].location>=0){let et=k[$],At=V[$];if(At===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(At=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(At=L.instanceColor)),et===void 0||et.attribute!==At||At&&et.data!==At.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function d(L,I,B,P){let k={},V=I.attributes,Z=0,K=B.getAttributes();for(let $ in K)if(K[$].location>=0){let et=V[$];et===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));let At={};At.attribute=et,et&&et.data&&(At.data=et.data),k[$]=At,Z++}r.attributes=k,r.attributesNum=Z,r.index=P}function x(){let L=r.newAttributes;for(let I=0,B=L.length;I<B;I++)L[I]=0}function g(L){m(L,0)}function m(L,I){let B=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;B[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),k[L]!==I&&(i.vertexAttribDivisor(L,I),k[L]=I)}function _(){let L=r.newAttributes,I=r.enabledAttributes;for(let B=0,P=I.length;B<P;B++)I[B]!==L[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function w(L,I,B,P,k,V,Z){Z===!0?i.vertexAttribIPointer(L,I,B,k,V):i.vertexAttribPointer(L,I,B,P,k,V)}function M(L,I,B,P){x();let k=P.attributes,V=B.getAttributes(),Z=I.defaultAttributeValues;for(let K in V){let $=V[K];if($.location>=0){let st=k[K];if(st===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),st!==void 0){let et=st.normalized,At=st.itemSize,Et=t.get(st);if(Et===void 0)continue;let le=Et.buffer,te=Et.type,Bt=Et.bytesPerElement,Q=te===i.INT||te===i.UNSIGNED_INT||st.gpuType===fl;if(st.isInterleavedBufferAttribute){let nt=st.data,_t=nt.stride,kt=st.offset;if(nt.isInstancedInterleavedBuffer){for(let yt=0;yt<$.locationSize;yt++)m($.location+yt,nt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let yt=0;yt<$.locationSize;yt++)g($.location+yt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let yt=0;yt<$.locationSize;yt++)w($.location+yt,At/$.locationSize,te,et,_t*Bt,(kt+At/$.locationSize*yt)*Bt,Q)}else{if(st.isInstancedBufferAttribute){for(let nt=0;nt<$.locationSize;nt++)m($.location+nt,st.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let nt=0;nt<$.locationSize;nt++)g($.location+nt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let nt=0;nt<$.locationSize;nt++)w($.location+nt,At/$.locationSize,te,et,At*Bt,At/$.locationSize*nt*Bt,Q)}}else if(Z!==void 0){let et=Z[K];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv($.location,et);break;case 3:i.vertexAttrib3fv($.location,et);break;case 4:i.vertexAttrib4fv($.location,et);break;default:i.vertexAttrib1fv($.location,et)}}}}_()}function S(){A();for(let L in n){let I=n[L];for(let B in I){let P=I[B];for(let k in P){let V=P[k];for(let Z in V)u(V[Z].object),delete V[Z];delete P[k]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let I=n[L.id];for(let B in I){let P=I[B];for(let k in P){let V=P[k];for(let Z in V)u(V[Z].object),delete V[Z];delete P[k]}}delete n[L.id]}function E(L){for(let I in n){let B=n[I];for(let P in B){let k=B[P];if(k[L.id]===void 0)continue;let V=k[L.id];for(let Z in V)u(V[Z].object),delete V[Z];delete k[L.id]}}}function v(L){for(let I in n){let B=n[I],P=L.isInstancedMesh===!0?L.id:0,k=B[P];if(k!==void 0){for(let V in k){let Z=k[V];for(let K in Z)u(Z[K].object),delete Z[K];delete k[V]}delete B[P],Object.keys(B).length===0&&delete n[I]}}}function A(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function vx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==ni&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let v=E===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==zn&&E!==_i&&!v&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:S,samples:b}}function Mx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let d=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||d===null||d.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,w=_*4,M=m.clippingState||null;l.value=M,M=u(d,f,w,p);for(let S=0;S!==w;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,p,d){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let m=p+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,M=p;w!==x;++w,M+=4)a.copy(h[w]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Fr=4,bx=6,Sx=20,wx=256,Oa=new cs,id=new Jt,Xh=null,qh=0,Yh=0,Zh=!1,Tx=new U,zs=new U,Ql=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Tx}=r;Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Xh,qh,Yh),this._renderer.xr.enabled=Zh,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Jn,format:ni,colorSpace:ra,depthBuffer:!1},s=sd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ax(r)),this._blurMaterial=Cx(r,t,e),this._ggxMaterial=Ex(r,t,e)}return s}_compileMaterial(t){let e=new Be(new Oe,t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,s,r){let l=new un(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(id),h.toneMapping=xi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Be(new kn,new nn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,g=x.material,m=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,m=!0):(g.color.copy(id),m=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let S=this._cubeSize;Nr(s,M*S,w>2?S:0,S,S),h.setRenderTarget(s),m&&h.render(x,l),h.render(t,l)}h.toneMapping=p,h.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===us||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Oa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=c*1.25,p=h*f,{_lodMax:d}=this,x=this._sizeLods[n],g=3*x*(n>d-Fr?n-d+Fr:0),m=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=d-e,Nr(r,g,m,3*x,2*x),s.setRenderTarget(r),s.render(o,Oa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=d-n,Nr(t,g,m,3*x,2*x),s.setRenderTarget(t),s.render(o,Oa)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],h=3*u*(s>this._lodMax-Fr?s-this._lodMax+Fr:0),f=4*(this._cubeSize-u);Nr(e,h,f,3*u,2*u),a.setRenderTarget(e),a.render(l,Oa)}};function Ax(i){let t=[],e=[],n=i,s=i-Fr+1+bx;for(let r=0;r<s;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,f=6,p=3,d=new Float32Array(p*f*h),x=new Float32Array(p*f*h);for(let m=0;m<h;m++){let _=m%3*2/3-1,w=m>2?0:-1,M=[_,w,0,_+2/3,w,0,_+2/3,w+1,0,_,w,0,_+2/3,w+1,0,_,w+1,0];d.set(M,p*f*m);for(let S=0;S<f;S++){let b=u[S*2]*2-1,E=u[S*2+1]*2-1;m===0?zs.set(1,E,b):m===1?zs.set(-b,1,-E):m===2?zs.set(-b,E,1):m===3?zs.set(-1,E,-b):m===4?zs.set(-b,-1,E):zs.set(b,E,-1),zs.toArray(x,(m*f+S)*p)}}let g=new Oe;g.setAttribute("position",new fn(d,p)),g.setAttribute("outputDirection",new fn(x,p)),e.push(new Be(g,null)),n>Fr&&n--}return{lodMeshes:e,sizeLods:t}}function sd(i,t,e){let n=new yn(i,t,e);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ex(i,t,e){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Cx(i,t,e){return new pn({name:"SphericalGaussianBlur",defines:{SAMPLES:Sx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:nc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function rd(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function ad(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function nc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var tc=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Pi});r.uniforms.tEquirect.value=e;let a=new Be(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=en),new ol(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};function Rx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Lr||p===hl)if(t.has(f)){let d=t.get(f).texture;return o(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new tc(d.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let p=f.mapping,d=p===Lr||p===hl,x=p===us||p===Bs;if(d||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ql(i)),g=d?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return d&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Ql(i)),g=d?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,p){return p===Lr?f.mapping=us:p===hl&&(f.mapping=Bs),f}function l(f){let p=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ix(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,t,e,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let d in f.attributes)t.remove(f.attributes[d]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,d=h.attributes.position,x=0;if(d===void 0)return;if(p!==null){let _=p.array;x=p.version;for(let w=0,M=_.length;w<M;w+=3){let S=_[w+0],b=_[w+1],E=_[w+2];f.push(S,b,b,E,E,S)}}else{let _=d.array;x=d.version;for(let w=0,M=_.length/3-1;w<M;w+=3){let S=w+0,b=w+1,E=w+2;f.push(S,b,b,E,E,S)}}let g=new(d.count>=65535?da:fa)(f,1);g.version=x;let m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Lx(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),e.update(f,n,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,t,e){let n=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let A=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;p===!0&&(w=1),d===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*h),E=new ha(b,M,S,h);E.type=_i,E.needsUpdate=!0;let v=w*4;for(let R=0;R<h;R++){let L=g[R],I=m[R],B=_[R],P=M*S*4*R;for(let k=0;k<L.count;k++){let V=k*v;p===!0&&(s.fromBufferAttribute(L,k),b[P+V+0]=s.x,b[P+V+1]=s.y,b[P+V+2]=s.z,b[P+V+3]=0),d===!0&&(s.fromBufferAttribute(I,k),b[P+V+4]=s.x,b[P+V+5]=s.y,b[P+V+6]=s.z,b[P+V+7]=0),x===!0&&(s.fromBufferAttribute(B,k),b[P+V+8]=s.x,b[P+V+9]=s.y,b[P+V+10]=s.z,b[P+V+11]=B.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new Tt(M,S)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Nx(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Fx={[_h]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};function Ox(i,t,e,n,s,r){let a=new yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new Oe;c.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Se([0,2,0,0,2,0],2));let u=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Be(c,u),f=new cs(-1,1,1,-1,0,1),p=null,d=null,x=!1,g,m=null,_=[],w=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let b=0;b<_.length;b++){let E=_[b];E.setSize&&E.setSize(M,S)}},this.setEffects=function(M){_=M,w=_.length>0&&_[0].isRenderPass===!0;let S=a.width,b=a.height;_.length>0&&o===null&&(o=new yn(S,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(S,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<_.length;E++){let v=_[E];v.setSize&&v.setSize(S,b)}},this.begin=function(M,S){if(x||M.toneMapping===xi&&_.length===0)return!1;if(m=S,S!==null){let b=S.width,E=S.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return w===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=xi,!0},this.hasRenderPass=function(){return w},this.end=function(M,S){M.toneMapping=g,x=!0;let b=a,E=o;for(let v=0;v<_.length;v++){let A=_[v];A.enabled!==!1&&(A.render(M,E,b,S),A.needsSwap!==!1&&(b=E,E=E===o?l:o))}if(p!==M.outputColorSpace||d!==M.toneMapping){p=M.outputColorSpace,d=M.toneMapping,u.defines={},de.getTransfer(p)===Me&&(u.defines.SRGB_TRANSFER="");let v=Fx[d];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(m),M.render(h,f),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var Ad=new Un,$h=new Ii(1,1),Ed=new ha,Cd=new No,Rd=new xa,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function Br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function Gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),an(e,n)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),an(e,n)}}function Wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),an(e,n)}}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function Jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($h.compareFunction=e.isReversedDepthBuffer()?Kl:Jl,r=$h):r=Ad,e.setTexture2D(t||r,s)}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cd,s)}function e1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rd,s)}function n1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ed,s)}function i1(i){switch(i){case 5126:return Bx;case 35664:return kx;case 35665:return zx;case 35666:return Vx;case 35674:return Gx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Kx;case 36295:return $x;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return n1}}function s1(i,t){i.uniform1fv(this.addr,t)}function r1(i,t){let e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function a1(i,t){let e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function o1(i,t){let e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function l1(i,t){let e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c1(i,t){let e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h1(i,t){let e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u1(i,t){i.uniform1iv(this.addr,t)}function f1(i,t){i.uniform2iv(this.addr,t)}function d1(i,t){i.uniform3iv(this.addr,t)}function p1(i,t){i.uniform4iv(this.addr,t)}function m1(i,t){i.uniform1uiv(this.addr,t)}function g1(i,t){i.uniform2uiv(this.addr,t)}function x1(i,t){i.uniform3uiv(this.addr,t)}function _1(i,t){i.uniform4uiv(this.addr,t)}function v1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$h:a=Ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function y1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cd,r[a])}function M1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Rd,r[a])}function b1(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ed,r[a])}function S1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return a1;case 35666:return o1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return b1}}var jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i1(e.type)}},Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S1(e.type)}},tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function fd(i,t){i.seq.push(t),i.map[t.id]=t}function w1(i,t,e){let n=i.name,s=n.length;for(Jh.lastIndex=0;;){let r=Jh.exec(n),a=Jh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fd(e,c===void 0?new jh(o,i,t):new Qh(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new tu(o),fd(e,h)),e=h}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);w1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T1=37297,A1=0;function E1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var pd=new jt;function C1(i){de._getMatrix(pd,de.workingColorSpace,i);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case aa:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function md(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+E1(i.getShaderSource(t),o)}else return r}function R1(i,t){let e=C1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var I1={[_h]:"Linear",[vh]:"Reinhard",[yh]:"Cineon",[Mh]:"ACESFilmic",[Sh]:"AgX",[wh]:"Neutral",[bh]:"Custom"};function P1(i,t){let e=I1[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jl=new U;function L1(){de.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function U1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function N1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ka(i){return i!==""}function gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(F1,B1)}var O1=new Map;function B1(i,t){let e=se[t];if(e===void 0){let n=O1.get(t);if(n!==void 0)e=se[n],Gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return eu(e)}var k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(i){return i.replace(k1,z1)}function z1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var V1={[Fs]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function G1(i){return V1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[us]:"ENVMAP_TYPE_CUBE",[Bs]:"ENVMAP_TYPE_CUBE",[Ra]:"ENVMAP_TYPE_CUBE_UV"};function W1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":H1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var X1={[Bs]:"ENVMAP_MODE_REFRACTION"};function q1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":X1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Y1={[xh]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Of]:"ENVMAP_BLENDING_ADD"};function Z1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Y1[i.combine]||"ENVMAP_BLENDING_NONE"}function J1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function K1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=G1(e),c=W1(e),u=q1(e),h=Z1(e),f=J1(e),p=D1(e),d=U1(r),x=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ka).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ka).join(`
`),m.length>0&&(m+=`
`)):(g=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),m=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?se.tonemapping_pars_fragment:"",e.toneMapping!==xi?P1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,R1("linearToOutputTexel",e.outputColorSpace),L1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),a=eu(a),a=gd(a,e),a=xd(a,e),o=eu(o),o=gd(o,e),o=xd(o,e),a=_d(a),o=_d(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=_+g+a,M=_+m+o,S=dd(s,s.VERTEX_SHADER,w),b=dd(s,s.FRAGMENT_SHADER,M);s.attachShader(x,S),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(L){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(b)||"",k=I.trim(),V=B.trim(),Z=P.trim(),K=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,b);else{let st=md(s,S,"vertex"),et=md(s,b,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+st+`
`+et)}else k!==""?Gt("WebGLProgram: Program Info Log:",k):(V===""||Z==="")&&($=!1);$&&(L.diagnostics={runnable:K,programLog:k,vertexShader:{log:V,prefix:g},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(S),s.deleteShader(b),v=new Or(s,x),A=N1(s,x)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,T1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var $1=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new iu(t),e.set(t,n)),n}},iu=class{constructor(t){this.id=$1++,this.code=t,this.usedTimes=0}};function j1(i){return i===ps||i===Na||i===Fa}function Q1(i,t,e,n,s,r){let a=new Mr,o=new nu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,A,R,L,I,B){let P=L.fog,k=I.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,K=t.get(v.envMap||V,Z),$=K&&K.mapping===Ra?K.image.height:null,st=p[v.type];v.precision!==null&&(f=n.getMaxPrecision(v.precision),f!==v.precision&&Gt("WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,At=et!==void 0?et.length:0,Et=0;k.morphAttributes.position!==void 0&&(Et=1),k.morphAttributes.normal!==void 0&&(Et=2),k.morphAttributes.color!==void 0&&(Et=3);let le,te,Bt,Q;if(st){let Yt=Di[st];le=Yt.vertexShader,te=Yt.fragmentShader}else{le=v.vertexShader,te=v.fragmentShader;let Yt=o.getVertexShaderStage(v),$t=o.getFragmentShaderStage(v);o.update(v,Yt,$t),Bt=Yt.id,Q=$t.id}let nt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),kt=I.isInstancedMesh===!0,yt=I.isBatchedMesh===!0,Kt=!!v.map,Pe=!!v.matcap,Qt=!!K,oe=!!v.aoMap,ve=!!v.lightMap,zt=!!v.bumpMap&&v.wireframe===!1,we=!!v.normalMap,ce=!!v.displacementMap,xe=!!v.emissiveMap,pe=!!v.metalnessMap,qt=!!v.roughnessMap,N=v.anisotropy>0,Ge=v.clearcoat>0,he=v.dispersion>0,C=v.retroreflectivity>0,y=v.iridescence>0,H=v.sheen>0,Y=v.transmission>0,D=N&&!!v.anisotropyMap,at=Ge&&!!v.clearcoatMap,ot=Ge&&!!v.clearcoatNormalMap,j=Ge&&!!v.clearcoatRoughnessMap,tt=y&&!!v.iridescenceMap,ft=y&&!!v.iridescenceThicknessMap,Rt=H&&!!v.sheenColorMap,xt=H&&!!v.sheenRoughnessMap,ct=!!v.specularMap,Lt=!!v.specularColorMap,Ot=!!v.specularIntensityMap,Zt=Y&&!!v.transmissionMap,z=Y&&!!v.thicknessMap,G=!!v.gradientMap,q=!!v.alphaMap,lt=v.alphaTest>0,ut=!!v.alphaHash,it=!!v.extensions,Mt=xi;v.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let dt={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:le,fragmentShader:te,defines:v.defines,customVertexShaderID:Bt,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:yt,batchingColor:yt&&I._colorsTexture!==null,instancing:kt,instancingColor:kt&&I.instanceColor!==null,instancingMorph:kt&&I.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Kt,matcap:Pe,envMap:Qt,envMapMode:Qt&&K.mapping,envMapCubeUVHeight:$,aoMap:oe,lightMap:ve,bumpMap:zt,normalMap:we,displacementMap:ce,emissiveMap:xe,normalMapObjectSpace:we&&v.normalMapType===zf,normalMapTangentSpace:we&&v.normalMapType===Zl,packedNormalMap:we&&v.normalMapType===Zl&&j1(v.normalMap.format),metalnessMap:pe,roughnessMap:qt,anisotropy:N,anisotropyMap:D,clearcoat:Ge,clearcoatMap:at,clearcoatNormalMap:ot,clearcoatRoughnessMap:j,dispersion:he,retroreflection:C,iridescence:y,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:H,sheenColorMap:Rt,sheenRoughnessMap:xt,specularMap:ct,specularColorMap:Lt,specularIntensityMap:Ot,transmission:Y,transmissionMap:Zt,thicknessMap:z,gradientMap:G,opaque:v.transparent===!1&&v.blending===Pr&&v.alphaToCoverage===!1,alphaMap:q,alphaTest:lt,alphaHash:ut,combine:v.combine,mapUv:Kt&&d(v.map.channel),aoMapUv:oe&&d(v.aoMap.channel),lightMapUv:ve&&d(v.lightMap.channel),bumpMapUv:zt&&d(v.bumpMap.channel),normalMapUv:we&&d(v.normalMap.channel),displacementMapUv:ce&&d(v.displacementMap.channel),emissiveMapUv:xe&&d(v.emissiveMap.channel),metalnessMapUv:pe&&d(v.metalnessMap.channel),roughnessMapUv:qt&&d(v.roughnessMap.channel),anisotropyMapUv:D&&d(v.anisotropyMap.channel),clearcoatMapUv:at&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:ot&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(v.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:xt&&d(v.sheenRoughnessMap.channel),specularMapUv:ct&&d(v.specularMap.channel),specularColorMapUv:Lt&&d(v.specularColorMap.channel),specularIntensityMapUv:Ot&&d(v.specularIntensityMap.channel),transmissionMapUv:Zt&&d(v.transmissionMap.channel),thicknessMapUv:z&&d(v.thicknessMap.channel),alphaMapUv:q&&d(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(we||N),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Kt||q),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&we===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Et,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Kt&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:xe&&v.emissiveMap.isVideoTexture===!0&&de.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===Mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:it&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&v.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function g(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)A.push(R),A.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(A,v),_(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function m(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function _(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){let A=p[v.type],R;if(A){let L=Di[A];R=td.clone(L.uniforms)}else R=v.uniforms;return R}function M(v,A){let R=u.get(A);return R!==void 0?++R.usedTimes:(R=new K1(i,A,v,s),c.push(R),u.set(A,R)),R}function S(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:w,acquireProgram:M,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:E}}function t_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function e_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,d,x,g,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:d,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=d,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=m),t++,_}function l(f,p,d,x,g,m,_){_.reversedDepth===!0&&(g=-g);let w=o(f,p,d,x,g,m);d.transmission>0?n.push(w):d.transparent===!0?s.push(w):e.push(w)}function c(f,p,d,x,g,m){let _=o(f,p,d,x,g,m);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,p){e.length>1&&e.sort(f||e_),n.length>1&&n.sort(p||yd),s.length>1&&s.sort(p||yd)}function h(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function n_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Md,i.set(n,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function i_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Jt};break;case"SpotLight":e={position:new U,direction:new U,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function s_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var r_=0;function a_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function o_(i){let t=new i_,e=s_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new be,a=new be;function o(c){let u=0,h=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,d=0,x=0,g=0,m=0,_=0,w=0,M=0,S=0,b=0,E=0,v=0,A=0,R=0;c.sort(a_);for(let I=0,B=c.length;I<B;I++){let P=c[I],k=P.color,V=P.intensity,Z=P.distance,K=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ps?K=P.shadow.map.texture:K=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=k.r*V,h+=k.g*V,f+=k.b*V;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],V);R++}else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let st=P.shadow,et=e.get(P);et.shadowIntensity=st.intensity,et.shadowBias=st.bias,et.shadowNormalBias=st.normalBias,et.shadowRadius=st.radius,et.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[d]=et,n.sunShadowMap[d]=K;let At=st.getViewportCount();for(let Et=0;Et<At;Et++)n.sunShadowMatrix[x+Et]=st.getMatrix(Et),n.sunShadowCascade[x+Et]=st._cascadeData[Et];x+=At,d++}n.sun[p]=$,p++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let st=P.shadow,et=e.get(P);et.shadowIntensity=st.intensity,et.shadowBias=st.bias,et.shadowNormalBias=st.normalBias,et.shadowRadius=st.radius,et.shadowMapSize=st.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=P.shadow.matrix,S++}n.directional[g]=$,g++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(k).multiplyScalar(V),$.distance=Z,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[_]=$;let st=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,st.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=st.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=st.intensity,et.shadowBias=st.bias,et.shadowNormalBias=st.normalBias,et.shadowRadius=st.radius,et.shadowMapSize=st.mapSize,n.spotShadow[_]=et,n.spotShadowMap[_]=K,E++}_++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(k).multiplyScalar(V),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=$,w++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let st=P.shadow,et=e.get(P);et.shadowIntensity=st.intensity,et.shadowBias=st.bias,et.shadowNormalBias=st.normalBias,et.shadowRadius=st.radius,et.shadowMapSize=st.mapSize,et.shadowCameraNear=st.camera.near,et.shadowCameraFar=st.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=P.shadow.matrix,b++}n.point[m]=$,m++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(V),$.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[M]=$,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let L=n.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==w||L.hemiLength!==M||L.numSunShadows!==d||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==E||L.numSpotMaps!==v||L.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=g,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.sunLength=p,L.directionalLength=g,L.pointLength=m,L.spotLength=_,L.rectAreaLength=w,L.hemiLength=M,L.numSunShadows=d,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=E,L.numSpotMaps=v,L.numLightProbes=R,n.version=r_++)}function l(c,u){let h=0,f=0,p=0,d=0,x=0,g=0,m=u.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function bd(i){let t=new o_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){e.push(f)}function o(f){n.push(f)}function l(f){s.push(f)}function c(){t.setup(e)}function u(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function l_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bd(i),t.set(s,[o])):r>=a.length?(o=new bd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
}`,u_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],f_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Sd=new be,Ba=new U,Kh=new U;function d_(i,t,e){let n=new wr,s=new Tt,r=new Tt,a=new Ne,o=new Jo,l=new Ko,c={},u=e.maxTextureSize,h={[hs]:Mn,[Mn]:hs,[An]:An},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:c_,fragmentShader:h_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Oe;d.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Be(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let m=this.type;this.render=function(b,E,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===xf&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Pi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let B=m!==this.type;B&&E.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=b.length;P<k;P++){let V=b[P],Z=V.shadow;if(Z===void 0){Gt("WebGLShadowMap:",V,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let K=Z.getFrameExtents();s.multiply(K),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,Z.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=$,Z.map===null||B===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ir){if(V.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new yn(s.x,s.y,{format:ps,type:Jn,minFilter:en,magFilter:en,generateMipmaps:!1}),Z.map.texture.name=V.name+".shadowMap",Z.map.depthTexture=new Ii(s.x,s.y,_i),Z.map.depthTexture.name=V.name+".shadowMapDepth",Z.map.depthTexture.format=Ci,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ze,Z.map.depthTexture.magFilter=Ze}else V.isPointLight?(Z.map=new tc(s.x),Z.map.depthTexture=new zo(s.x,Zn)):(Z.map=new yn(s.x,s.y),Z.map.depthTexture=new Ii(s.x,s.y,Zn)),Z.map.depthTexture.name=V.name+".shadowMap",Z.map.depthTexture.format=Ci,this.type===Fs?(Z.map.depthTexture.compareFunction=$?Kl:Jl,Z.map.depthTexture.minFilter=en,Z.map.depthTexture.magFilter=en):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ze,Z.map.depthTexture.magFilter=Ze);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let st=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();V.isPointLight!==!0&&Z.updateMatrices(V,v);for(let et=0;et<st;et++){let At=Z.getCamera(et);if(V.isPointLight){let Et=Z.camera,le=Z.matrix,te=V.distance||Et.far;te!==Et.far&&(Et.far=te,Et.updateProjectionMatrix()),Ba.setFromMatrixPosition(V.matrixWorld),Et.position.copy(Ba),Kh.copy(Et.position),Kh.add(u_[et]),Et.up.copy(f_[et]),Et.lookAt(Kh),Et.updateMatrixWorld(),le.makeTranslation(-Ba.x,-Ba.y,-Ba.z),Sd.multiplyMatrices(Et.projectionMatrix,Et.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Sd,Et.coordinateSystem,Et.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,et),i.clear();else{et===0&&(i.setRenderTarget(Z.map),i.clear());let Et=Z.getViewport(et);a.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),I.viewport(a)}n=Z.getFrustum(et),M(E,v,At,V,this.type)}Z.isPointLightShadow!==!0&&this.type===Ir&&_(Z,v),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(A,R,L)};function _(b,E){let v=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new yn(s.x,s.y,{format:ps,type:Jn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,v,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,v,p,x,null)}function w(b,E,v,A){let R=null,L=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=R.uuid,B=E.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let k=P[B];k===void 0&&(k=R.clone(),P[B]=k,E.addEventListener("dispose",S)),R=k}if(R.visible=E.visible,R.wireframe=E.wireframe,A===Ir?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:h[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=i.properties.get(R);I.light=v}return R}function M(b,E,v,A,R){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Ir)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let B=t.update(b),P=b.material;if(Array.isArray(P)){let k=B.groups;for(let V=0,Z=k.length;V<Z;V++){let K=k[V],$=P[K.materialIndex];if($&&$.visible){let st=w(b,$,A,R);b.onBeforeShadow(i,b,E,v,B,st,K),i.renderBufferDirect(v,null,B,st,b,K),b.onAfterShadow(i,b,E,v,B,st,K)}}}else if(P.visible){let k=w(b,P,A,R);b.onBeforeShadow(i,b,E,v,B,k,null),i.renderBufferDirect(v,null,B,k,b,null),b.onAfterShadow(i,b,E,v,B,k,null)}}let I=b.children;for(let B=0,P=I.length;B<P;B++)M(I[B],E,v,A,R)}function S(b){b.target.removeEventListener("dispose",S);for(let v in c){let A=c[v],R=b.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function p_(i,t){function e(){let z=!1,G=new Ne,q=null,lt=new Ne(0,0,0,0);return{setMask:function(ut){q!==ut&&!z&&(i.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){z=ut},setClear:function(ut,it,Mt,dt,Yt){Yt===!0&&(ut*=dt,it*=dt,Mt*=dt),G.set(ut,it,Mt,dt),lt.equals(G)===!1&&(i.clearColor(ut,it,Mt,dt),lt.copy(G))},reset:function(){z=!1,q=null,lt.set(-1,0,0,0)}}}function n(){let z=!1,G=!1,q=null,lt=null,ut=null;return{setReversed:function(it){if(G!==it){let Mt=t.get("EXT_clip_control");it?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),G=it;let dt=ut;ut=null,this.setClear(dt)}},getReversed:function(){return G},setTest:function(it){it?nt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(it){q!==it&&!z&&(i.depthMask(it),q=it)},setFunc:function(it){if(G&&(it=$f[it]),lt!==it){switch(it){case wo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=it}},setLocked:function(it){z=it},setClear:function(it){ut!==it&&(ut=it,G&&(it=1-it),i.clearDepth(it))},reset:function(){z=!1,q=null,lt=null,ut=null,G=!1}}}function s(){let z=!1,G=null,q=null,lt=null,ut=null,it=null,Mt=null,dt=null,Yt=null;return{setTest:function($t){z||($t?nt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function($t){G!==$t&&!z&&(i.stencilMask($t),G=$t)},setFunc:function($t,ln,Hn){(q!==$t||lt!==ln||ut!==Hn)&&(i.stencilFunc($t,ln,Hn),q=$t,lt=ln,ut=Hn)},setOp:function($t,ln,Hn){(it!==$t||Mt!==ln||dt!==Hn)&&(i.stencilOp($t,ln,Hn),it=$t,Mt=ln,dt=Hn)},setLocked:function($t){z=$t},setClear:function($t){Yt!==$t&&(i.clearStencil($t),Yt=$t)},reset:function(){z=!1,G=null,q=null,lt=null,ut=null,it=null,Mt=null,dt=null,Yt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,_=null,w=null,M=null,S=null,b=null,E=null,v=new Jt(0,0,0),A=0,R=!1,L=null,I=null,B=null,P=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,K=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec($)[1]),Z=K>=1):$.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Z=K>=2);let st=null,et={},At=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),le=new Ne().fromArray(At),te=new Ne().fromArray(Et);function Bt(z,G,q,lt){let ut=new Uint8Array(4),it=i.createTexture();i.bindTexture(z,it),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<q;Mt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(G+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return it}let Q={};Q[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(gr),zt(!1),we(fh),nt(i.CULL_FACE),oe(Pi);function nt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function _t(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function kt(z,G){return f[z]!==G?(i.bindFramebuffer(z,G),f[z]=G,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=G),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=G),!0):!1}function yt(z,G){let q=d,lt=!1;if(z){q=p.get(G),q===void 0&&(q=[],p.set(G,q));let ut=z.textures;if(q.length!==ut.length||q[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Mt=ut.length;it<Mt;it++)q[it]=i.COLOR_ATTACHMENT0+it;q.length=ut.length,lt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,lt=!0);lt&&i.drawBuffers(q)}function Kt(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let Pe={[Os]:i.FUNC_ADD,[vf]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};Pe[Mf]=i.MIN,Pe[bf]=i.MAX;let Qt={[Sf]:i.ZERO,[wf]:i.ONE,[Tf]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Rf]:i.DST_COLOR,[Ef]:i.DST_ALPHA,[Af]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Cf]:i.ONE_MINUS_DST_ALPHA,[Lf]:i.CONSTANT_COLOR,[Df]:i.ONE_MINUS_CONSTANT_COLOR,[Uf]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(z,G,q,lt,ut,it,Mt,dt,Yt,$t){if(z===Pi){g===!0&&(_t(i.BLEND),g=!1);return}if(g===!1&&(nt(i.BLEND),g=!0),z!==_f){if(z!==m||$t!==R){if((_!==Os||S!==Os)&&(i.blendEquation(i.FUNC_ADD),_=Os,S=Os),$t)switch(z){case Pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",z);break}else switch(z){case Pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",z);break}w=null,M=null,b=null,E=null,v.set(0,0,0),A=0,m=z,R=$t}return}ut=ut||G,it=it||q,Mt=Mt||lt,(G!==_||ut!==S)&&(i.blendEquationSeparate(Pe[G],Pe[ut]),_=G,S=ut),(q!==w||lt!==M||it!==b||Mt!==E)&&(i.blendFuncSeparate(Qt[q],Qt[lt],Qt[it],Qt[Mt]),w=q,M=lt,b=it,E=Mt),(dt.equals(v)===!1||Yt!==A)&&(i.blendColor(dt.r,dt.g,dt.b,Yt),v.copy(dt),A=Yt),m=z,R=!1}function ve(z,G){z.side===An?_t(i.CULL_FACE):nt(i.CULL_FACE);let q=z.side===Mn;G&&(q=!q),zt(q),z.blending===Pr&&z.transparent===!1?oe(Pi):oe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let lt=z.stencilWrite;o.setTest(lt),lt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),xe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(z){L!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),L=z)}function we(z){z!==mf?(nt(i.CULL_FACE),z!==I&&(z===fh?i.cullFace(i.BACK):z===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),I=z}function ce(z){z!==B&&(Z&&i.lineWidth(z),B=z)}function xe(z,G,q){z?(nt(i.POLYGON_OFFSET_FILL),(P!==G||k!==q)&&(P=G,k=q,a.getReversed()&&(G=-G),i.polygonOffset(G,q))):_t(i.POLYGON_OFFSET_FILL)}function pe(z){z?nt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function qt(z){z===void 0&&(z=i.TEXTURE0+V-1),st!==z&&(i.activeTexture(z),st=z)}function N(z,G,q){q===void 0&&(st===null?q=i.TEXTURE0+V-1:q=st);let lt=et[q];lt===void 0&&(lt={type:void 0,texture:void 0},et[q]=lt),(lt.type!==z||lt.texture!==G)&&(st!==q&&(i.activeTexture(q),st=q),i.bindTexture(z,G||Q[z]),lt.type=z,lt.texture=G)}function Ge(){let z=et[st];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(z){Wt("WebGLState:",z)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(z){Wt("WebGLState:",z)}}function y(){try{i.texSubImage2D(...arguments)}catch(z){Wt("WebGLState:",z)}}function H(){try{i.texSubImage3D(...arguments)}catch(z){Wt("WebGLState:",z)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Wt("WebGLState:",z)}}function D(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Wt("WebGLState:",z)}}function at(){try{i.texStorage2D(...arguments)}catch(z){Wt("WebGLState:",z)}}function ot(){try{i.texStorage3D(...arguments)}catch(z){Wt("WebGLState:",z)}}function j(){try{i.texImage2D(...arguments)}catch(z){Wt("WebGLState:",z)}}function tt(){try{i.texImage3D(...arguments)}catch(z){Wt("WebGLState:",z)}}function ft(z){return h[z]!==void 0?h[z]:i.getParameter(z)}function Rt(z,G){h[z]!==G&&(i.pixelStorei(z,G),h[z]=G)}function xt(z){le.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),le.copy(z))}function ct(z){te.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),te.copy(z))}function Lt(z,G){let q=c.get(G);q===void 0&&(q=new WeakMap,c.set(G,q));let lt=q.get(z);lt===void 0&&(lt=i.getUniformBlockIndex(G,z.name),q.set(z,lt))}function Ot(z,G){let lt=c.get(G).get(z);l.get(G)!==lt&&(i.uniformBlockBinding(G,lt,z.__bindingPointIndex),l.set(G,lt))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},st=null,et={},f={},p=new WeakMap,d=[],x=null,g=!1,m=null,_=null,w=null,M=null,S=null,b=null,E=null,v=new Jt(0,0,0),A=0,R=!1,L=null,I=null,B=null,P=null,k=null,le.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:_t,bindFramebuffer:kt,drawBuffers:yt,useProgram:Kt,setBlending:oe,setMaterial:ve,setFlipSided:zt,setCullFace:we,setLineWidth:ce,setPolygonOffset:xe,setScissorTest:pe,activeTexture:qt,bindTexture:N,unbindTexture:Ge,compressedTexImage2D:he,compressedTexImage3D:C,texImage2D:j,texImage3D:tt,pixelStorei:Rt,getParameter:ft,updateUBOMapping:Lt,uniformBlockBinding:Ot,texStorage2D:at,texStorage3D:ot,texSubImage2D:y,texSubImage3D:H,compressedTexSubImage2D:Y,compressedTexSubImage3D:D,scissor:xt,viewport:ct,reset:Zt}}function m_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,u=new WeakMap,h=new Set,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,y){return d?new OffscreenCanvas(C,y):oa("canvas")}function g(C,y,H){let Y=1,D=he(C);if((D.width>H||D.height>H)&&(Y=H/Math.max(D.width,D.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let at=Math.floor(Y*D.width),ot=Math.floor(Y*D.height);f===void 0&&(f=x(at,ot));let j=y?x(at,ot):f;return j.width=at,j.height=ot,j.getContext("2d").drawImage(C,0,0,at,ot),Gt("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+at+"x"+ot+")."),j}else return"data"in C&&Gt("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),C;return C}function m(C){return C.generateMipmaps}function _(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,y,H,Y,D,at=!1){if(C!==null){if(i[C]!==void 0)return i[C];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot;Y&&(ot=t.get("EXT_texture_norm16"),ot||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&ot&&(j=ot.R16_EXT),H===i.SHORT&&ot&&(j=ot.R16_SNORM_EXT)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),y===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&ot&&(j=ot.RG16_EXT),H===i.SHORT&&ot&&(j=ot.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_SHORT&&ot&&(j=ot.RGB16_EXT),H===i.SHORT&&ot&&(j=ot.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let tt=at?aa:de.getTransfer(D);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=tt===Me?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ot&&(j=ot.RGBA16_EXT),H===i.SHORT&&ot&&(j=ot.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function S(C,y){let H;return C?y===null||y===Zn||y===Ur?H=i.DEPTH24_STENCIL8:y===_i?H=i.DEPTH32F_STENCIL8:y===Dr&&(H=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Zn||y===Ur?H=i.DEPTH_COMPONENT24:y===_i?H=i.DEPTH_COMPONENT32F:y===Dr&&(H=i.DEPTH_COMPONENT16),H}function b(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ze&&C.minFilter!==en?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function E(C){let y=C.target;y.removeEventListener("dispose",E),A(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&h.delete(y)}function v(C){let y=C.target;y.removeEventListener("dispose",v),L(y)}function A(C){let y=n.get(C);if(y.__webglInit===void 0)return;let H=C.source,Y=p.get(H);if(Y){let D=Y[y.__cacheKey];D.usedTimes--,D.usedTimes===0&&R(C),Object.keys(Y).length===0&&p.delete(H)}n.remove(C)}function R(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let H=C.source,Y=p.get(H);delete Y[y.__cacheKey],a.memory.textures--}function L(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let D=0;D<y.__webglFramebuffer[Y].length;D++)i.deleteFramebuffer(y.__webglFramebuffer[Y][D]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=C.textures;for(let Y=0,D=H.length;Y<D;Y++){let at=n.get(H[Y]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(H[Y])}n.remove(C)}let I=0;function B(){I=0}function P(){return I}function k(C){I=C}function V(){let C=I;return C>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function Z(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function K(C,y){let H=n.get(C);if(C.isVideoTexture&&N(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let Y=C.image;if(Y===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(H,C,y);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function $(C,y){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){_t(H,C,y);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function st(C,y){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){_t(H,C,y);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function et(C,y){let H=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&H.__version!==C.version){kt(H,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let At={[xr]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},Et={[Ze]:i.NEAREST,[Bf]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[ul]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},le={[Gf]:i.NEVER,[Yf]:i.ALWAYS,[Hf]:i.LESS,[Jl]:i.LEQUAL,[Wf]:i.EQUAL,[Kl]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function te(C,y){if(y.type===_i&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===en||y.magFilter===ul||y.magFilter===Ia||y.magFilter===fs||y.minFilter===en||y.minFilter===ul||y.minFilter===Ia||y.minFilter===fs)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,At[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,At[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,At[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Et[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Et[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,le[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ze||y.minFilter!==Ia&&y.minFilter!==fs||y.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Bt(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",E));let Y=y.source,D=p.get(Y);D===void 0&&(D={},p.set(Y,D));let at=Z(y);if(at!==C.__cacheKey){D[at]===void 0&&(D[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),D[at].usedTimes++;let ot=D[C.__cacheKey];ot!==void 0&&(D[C.__cacheKey].usedTimes--,ot.usedTimes===0&&R(y)),C.__cacheKey=at,C.__webglTexture=D[at].texture}return H}function Q(C,y,H){return Math.floor(Math.floor(C/H)/y)}function nt(C,y,H,Y){let at=C.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,Y,y.data);else{at.sort((Rt,xt)=>Rt.start-xt.start);let ot=0;for(let Rt=1;Rt<at.length;Rt++){let xt=at[ot],ct=at[Rt],Lt=xt.start+xt.count,Ot=Q(ct.start,y.width,4),Zt=Q(xt.start,y.width,4);ct.start<=Lt+1&&Ot===Zt&&Q(ct.start+ct.count-1,y.width,4)===Ot?xt.count=Math.max(xt.count,ct.start+ct.count-xt.start):(++ot,at[ot]=ct)}at.length=ot+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Rt=0,xt=at.length;Rt<xt;Rt++){let ct=at[Rt],Lt=Math.floor(ct.start/4),Ot=Math.ceil(ct.count/4),Zt=Lt%y.width,z=Math.floor(Lt/y.width),G=Ot,q=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Zt,z,G,q,H,Y,y.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function _t(C,y,H){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);let D=Bt(C,y),at=y.source;e.bindTexture(Y,C.__webglTexture,i.TEXTURE0+H);let ot=n.get(at);if(at.version!==ot.__version||D===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let q=de.getPrimaries(de.workingColorSpace),lt=y.colorSpace===Xi?null:de.getPrimaries(y.colorSpace),ut=y.colorSpace===Xi||q===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let tt=g(y.image,!1,s.maxTextureSize);tt=Ge(y,tt);let ft=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type),xt=M(y.internalFormat,ft,Rt,y.normalized,y.colorSpace,y.isVideoTexture);te(Y,y);let ct,Lt=y.mipmaps,Ot=y.isVideoTexture!==!0,Zt=ot.__version===void 0||D===!0,z=at.dataReady,G=b(y,tt);if(y.isDepthTexture)xt=S(y.format===ds,y.type),Zt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,xt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,ft,Rt,null));else if(y.isDataTexture)if(Lt.length>0){Ot&&Zt&&e.texStorage2D(i.TEXTURE_2D,G,xt,Lt[0].width,Lt[0].height);for(let q=0,lt=Lt.length;q<lt;q++)ct=Lt[q],Ot?z&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,ct.width,ct.height,ft,Rt,ct.data):e.texImage2D(i.TEXTURE_2D,q,xt,ct.width,ct.height,0,ft,Rt,ct.data);y.generateMipmaps=!1}else Ot?(Zt&&e.texStorage2D(i.TEXTURE_2D,G,xt,tt.width,tt.height),z&&nt(y,tt,ft,Rt)):e.texImage2D(i.TEXTURE_2D,0,xt,tt.width,tt.height,0,ft,Rt,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ot&&Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,G,xt,Lt[0].width,Lt[0].height,tt.depth);for(let q=0,lt=Lt.length;q<lt;q++)if(ct=Lt[q],y.format!==ni)if(ft!==null)if(Ot){if(z)if(y.layerUpdates.size>0){let ut=kh(ct.width,ct.height,y.format,y.type);for(let it of y.layerUpdates){let Mt=ct.data.subarray(it*ut/ct.data.BYTES_PER_ELEMENT,(it+1)*ut/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,it,ct.width,ct.height,1,ft,Mt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,ct.width,ct.height,tt.depth,ft,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,xt,ct.width,ct.height,tt.depth,0,ct.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,ct.width,ct.height,tt.depth,ft,Rt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,xt,ct.width,ct.height,tt.depth,0,ft,Rt,ct.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ot&&Zt&&e.texStorage2D(i.TEXTURE_2D,G,xt,Lt[0].width,Lt[0].height);for(let q=0,lt=Lt.length;q<lt;q++)ct=Lt[q],y.format!==ni?ft!==null?Ot?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,ct.width,ct.height,ft,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,q,xt,ct.width,ct.height,0,ct.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?z&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,ct.width,ct.height,ft,Rt,ct.data):e.texImage2D(i.TEXTURE_2D,q,xt,ct.width,ct.height,0,ft,Rt,ct.data)}else if(y.isDataArrayTexture)if(Ot){if(Zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,G,xt,tt.width,tt.height,tt.depth),z)if(y.layerUpdates.size>0){let q=kh(tt.width,tt.height,y.format,y.type);for(let lt of y.layerUpdates){let ut=tt.data.subarray(lt*q/tt.data.BYTES_PER_ELEMENT,(lt+1)*q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,tt.width,tt.height,1,ft,Rt,ut)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Rt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,tt.width,tt.height,tt.depth,0,ft,Rt,tt.data);else if(y.isData3DTexture)Ot?(Zt&&e.texStorage3D(i.TEXTURE_3D,G,xt,tt.width,tt.height,tt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Rt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,tt.width,tt.height,tt.depth,0,ft,Rt,tt.data);else if(y.isFramebufferTexture){if(Zt)if(Ot)e.texStorage2D(i.TEXTURE_2D,G,xt,tt.width,tt.height);else{let q=tt.width,lt=tt.height;for(let ut=0;ut<G;ut++)e.texImage2D(i.TEXTURE_2D,ut,xt,q,lt,0,ft,Rt,null),q>>=1,lt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),tt.parentNode!==q){q.appendChild(tt),h.add(y),q.onpaint=lt=>{let ut=lt.changedElements;for(let it of h)ut.includes(it.image)&&(it.needsUpdate=!0)},q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{let ut=i.RGBA,it=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,it,Mt,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Ot&&Zt){let q=he(Lt[0]);e.texStorage2D(i.TEXTURE_2D,G,xt,q.width,q.height)}for(let q=0,lt=Lt.length;q<lt;q++)ct=Lt[q],Ot?z&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,ft,Rt,ct):e.texImage2D(i.TEXTURE_2D,q,xt,ft,Rt,ct);y.generateMipmaps=!1}else if(Ot){if(Zt){let q=he(tt);e.texStorage2D(i.TEXTURE_2D,G,xt,q.width,q.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Rt,tt)}else e.texImage2D(i.TEXTURE_2D,0,xt,ft,Rt,tt);m(y)&&_(Y),ot.__version=at.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function kt(C,y,H){if(y.image.length!==6)return;let Y=Bt(C,y),D=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let at=n.get(D);if(D.version!==at.__version||Y===!0){e.activeTexture(i.TEXTURE0+H);let ot=de.getPrimaries(de.workingColorSpace),j=y.colorSpace===Xi?null:de.getPrimaries(y.colorSpace),tt=y.colorSpace===Xi||ot===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ft=y.isCompressedTexture||y.image[0].isCompressedTexture,Rt=y.image[0]&&y.image[0].isDataTexture,xt=[];for(let it=0;it<6;it++)!ft&&!Rt?xt[it]=g(y.image[it],!0,s.maxCubemapSize):xt[it]=Rt?y.image[it].image:y.image[it],xt[it]=Ge(y,xt[it]);let ct=xt[0],Lt=r.convert(y.format,y.colorSpace),Ot=r.convert(y.type),Zt=M(y.internalFormat,Lt,Ot,y.normalized,y.colorSpace),z=y.isVideoTexture!==!0,G=at.__version===void 0||Y===!0,q=D.dataReady,lt=b(y,ct);te(i.TEXTURE_CUBE_MAP,y);let ut;if(ft){z&&G&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Zt,ct.width,ct.height);for(let it=0;it<6;it++){ut=xt[it].mipmaps;for(let Mt=0;Mt<ut.length;Mt++){let dt=ut[Mt];y.format!==ni?Lt!==null?z?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,0,0,dt.width,dt.height,Lt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,Zt,dt.width,dt.height,0,dt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,0,0,dt.width,dt.height,Lt,Ot,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt,Zt,dt.width,dt.height,0,Lt,Ot,dt.data)}}}else{if(ut=y.mipmaps,z&&G){ut.length>0&&lt++;let it=he(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Zt,it.width,it.height)}for(let it=0;it<6;it++)if(Rt){z?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,xt[it].width,xt[it].height,Lt,Ot,xt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,xt[it].width,xt[it].height,0,Lt,Ot,xt[it].data);for(let Mt=0;Mt<ut.length;Mt++){let Yt=ut[Mt].image[it].image;z?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,0,0,Yt.width,Yt.height,Lt,Ot,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,Zt,Yt.width,Yt.height,0,Lt,Ot,Yt.data)}}else{z?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Lt,Ot,xt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,Lt,Ot,xt[it]);for(let Mt=0;Mt<ut.length;Mt++){let dt=ut[Mt];z?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,0,0,Lt,Ot,dt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Mt+1,Zt,Lt,Ot,dt.image[it])}}}m(y)&&_(i.TEXTURE_CUBE_MAP),at.__version=D.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function yt(C,y,H,Y,D,at){let ot=r.convert(H.format,H.colorSpace),j=r.convert(H.type),tt=M(H.internalFormat,ot,j,H.normalized,H.colorSpace),ft=n.get(y),Rt=n.get(H);if(Rt.__renderTarget=y,!ft.__hasExternalTextures){let xt=Math.max(1,y.width>>at),ct=Math.max(1,y.height>>at);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?e.texImage3D(D,at,tt,xt,ct,y.depth,0,ot,j,null):e.texImage2D(D,at,tt,xt,ct,0,ot,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),qt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,D,Rt.__webglTexture,0,pe(y)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,D,Rt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(C,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let Y=y.depthTexture,D=Y&&Y.isDepthTexture?Y.type:null,at=S(y.stencilBuffer,D),ot=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;qt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(y),at,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(y),at,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,at,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,C)}else{let Y=y.textures;for(let D=0;D<Y.length;D++){let at=Y[D],ot=r.convert(at.format,at.colorSpace),j=r.convert(at.type),tt=M(at.internalFormat,ot,j,at.normalized,at.colorSpace);qt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(y),tt,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(y),tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,tt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(C,y,H){let Y=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=n.get(y.depthTexture);if(D.__renderTarget=y,(!D.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y){if(D.__webglInit===void 0&&(D.__webglInit=!0,y.depthTexture.addEventListener("dispose",E)),D.__webglTexture===void 0){D.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),te(i.TEXTURE_CUBE_MAP,y.depthTexture);let ft=r.convert(y.depthTexture.format),Rt=r.convert(y.depthTexture.type),xt;y.depthTexture.format===Ci?xt=i.DEPTH_COMPONENT24:y.depthTexture.format===ds&&(xt=i.DEPTH24_STENCIL8);for(let ct=0;ct<6;ct++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,xt,y.width,y.height,0,ft,Rt,null)}}else K(y.depthTexture,0);let at=D.__webglTexture,ot=pe(y),j=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,tt=y.depthTexture.format===ds?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ci)qt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,at,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,at,0);else if(y.depthTexture.format===ds)qt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,at,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(C){let y=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let D=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",D)};Y.addEventListener("dispose",D),y.__depthDisposeCallback=D}y.__boundDepthTexture=Y}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let Y=0;Y<6;Y++)Pe(y.__webglFramebuffer[Y],C,Y);else{let Y=C.texture.mipmaps;Y&&Y.length>0?Pe(y.__webglFramebuffer[0],C,0):Pe(y.__webglFramebuffer,C,0)}else if(H){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),Kt(y.__webglDepthbuffer[Y],C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,at)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Kt(y.__webglDepthbuffer,C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(C,y,H){let Y=n.get(C);y!==void 0&&yt(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Qt(C)}function ve(C){let y=C.texture,H=n.get(C),Y=n.get(y);C.addEventListener("dispose",v);let D=C.textures,at=C.isWebGLCubeRenderTarget===!0,ot=D.length>1;if(ot||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,a.memory.textures++),at){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let tt=0;tt<y.mipmaps.length;tt++)H.__webglFramebuffer[j][tt]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ot)for(let j=0,tt=D.length;j<tt;j++){let ft=n.get(D[j]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&qt(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<D.length;j++){let tt=D[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let ft=r.convert(tt.format,tt.colorSpace),Rt=r.convert(tt.type),xt=M(tt.internalFormat,ft,Rt,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),ct=pe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,xt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),te(i.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps&&y.mipmaps.length>0)for(let tt=0;tt<y.mipmaps.length;tt++)yt(H.__webglFramebuffer[j][tt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else yt(H.__webglFramebuffer[j],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(y)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let j=0,tt=D.length;j<tt;j++){let ft=D[j],Rt=n.get(ft),xt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,Rt.__webglTexture),te(xt,ft),yt(H.__webglFramebuffer,C,ft,i.COLOR_ATTACHMENT0+j,xt,0),m(ft)&&_(xt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,Y.__webglTexture),te(j,y),y.mipmaps&&y.mipmaps.length>0)for(let tt=0;tt<y.mipmaps.length;tt++)yt(H.__webglFramebuffer[tt],C,y,i.COLOR_ATTACHMENT0,j,tt);else yt(H.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,j,0);m(y)&&_(j),e.unbindTexture()}C.depthBuffer&&Qt(C)}function zt(C){let y=C.textures;for(let H=0,Y=y.length;H<Y;H++){let D=y[H];if(m(D)){let at=w(C),ot=n.get(D).__webglTexture;e.bindTexture(at,ot),_(at),e.unbindTexture()}}}let we=[],ce=[];function xe(C){if(C.samples>0){if(qt(C)===!1){let y=C.textures,H=C.width,Y=C.height,D=i.COLOR_BUFFER_BIT,at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(C),j=y.length>1;if(j)for(let ft=0;ft<y.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);let tt=C.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ft=0;ft<y.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ft]);let Rt=n.get(y[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,H,Y,0,0,H,Y,D,i.NEAREST),l===!0&&(we.length=0,ce.length=0,we.push(i.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(we.push(at),ce.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ft=0;ft<y.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ft]);let Rt=n.get(y[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function pe(C){return Math.min(s.maxSamples,C.samples)}function qt(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function N(C){let y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function Ge(C,y){let H=C.colorSpace,Y=C.format,D=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==ra&&H!==Xi&&(de.getTransfer(H)===Me?(Y!==ni||D!==zn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",H)),y}function he(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.getTextureUnits=P,this.setTextureUnits=k,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=st,this.setTextureCube=et,this.rebindTextures=oe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=qt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function g_(i,t){function e(n,s=Xi){let r,a=de.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Ph)return i.RGB;if(n===ni)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===Lh)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===ps)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===Pa||n===La||n===Da||n===Ua)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===vl||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Sl||n===wl||n===Tl||n===Al||n===Na||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Sl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Na)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Hl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===Fa||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:x_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,d=null,x=typeof XRWebGLBinding<"u",g=new su,m={},_=e.getContextAttributes(),w=null,M=null,S=[],b=[],E=new Tt,v=null,A=null,R=new un;R.viewport=new Ne;let L=new un;L.viewport=new Ne;let I=[R,L],B=new ll,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let nt=S[Q];return nt===void 0&&(nt=new br,S[Q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Q){let nt=S[Q];return nt===void 0&&(nt=new br,S[Q]=nt),nt.getGripSpace()},this.getHand=function(Q){let nt=S[Q];return nt===void 0&&(nt=new br,S[Q]=nt),nt.getHandSpace()};function V(Q){let nt=b.indexOf(Q.inputSource);if(nt===-1)return;let _t=S[nt];_t!==void 0&&(_t.update(Q.inputSource,Q.frame,c||a),_t.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",K);for(let Q=0;Q<S.length;Q++){let nt=b[Q];nt!==null&&(b[Q]=null,S[Q].disconnect(nt))}P=null,k=null,g.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(w),p=null,f=null,h=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(E.width,E.height,!1),A!==null){let Q=A.camera;Q.fov=A.fov,Q.zoom=A.zoom,Q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,kt=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=_.stencil?ds:Ci,kt=_.stencil?Ur:Zn);let Kt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new yn(f.textureWidth,f.textureHeight,{format:ni,type:zn,depthTexture:new Ii(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _t={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new yn(p.framebufferWidth,p.framebufferHeight,{format:ni,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Q){for(let nt=0;nt<Q.removed.length;nt++){let _t=Q.removed[nt],kt=b.indexOf(_t);kt>=0&&(b[kt]=null,S[kt].disconnect(_t))}for(let nt=0;nt<Q.added.length;nt++){let _t=Q.added[nt],kt=b.indexOf(_t);if(kt===-1){for(let Kt=0;Kt<S.length;Kt++)if(Kt>=b.length){b.push(_t),kt=Kt;break}else if(b[Kt]===null){b[Kt]=_t,kt=Kt;break}if(kt===-1)break}let yt=S[kt];yt&&yt.connect(_t)}}let $=new U,st=new U;function et(Q,nt,_t){$.setFromMatrixPosition(nt.matrixWorld),st.setFromMatrixPosition(_t.matrixWorld);let kt=$.distanceTo(st),yt=nt.projectionMatrix.elements,Kt=_t.projectionMatrix.elements,Pe=yt[14]/(yt[10]-1),Qt=yt[14]/(yt[10]+1),oe=(yt[9]+1)/yt[5],ve=(yt[9]-1)/yt[5],zt=(yt[8]-1)/yt[0],we=(Kt[8]+1)/Kt[0],ce=Pe*zt,xe=Pe*we,pe=kt/(-zt+we),qt=pe*-zt;if(nt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(qt),Q.translateZ(pe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),yt[10]===-1)Q.projectionMatrix.copy(nt.projectionMatrix),Q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let N=Pe+pe,Ge=Qt+pe,he=ce-qt,C=xe+(kt-qt),y=oe*Qt/Ge*N,H=ve*Qt/Ge*N;Q.projectionMatrix.makePerspective(he,C,y,H,N,Ge),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function At(Q,nt){nt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(nt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let nt=Q.near,_t=Q.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),B.near=L.near=R.near=nt,B.far=L.far=R.far=_t,(P!==B.near||k!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,k=B.far),B.layers.mask=Q.layers.mask|6,R.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let kt=Q.parent,yt=B.cameras;At(B,kt);for(let Kt=0;Kt<yt.length;Kt++)At(yt[Kt],kt);yt.length===2?et(B,R,L):B.projectionMatrix.copy(R.projectionMatrix),A===null&&Q.isPerspectiveCamera&&(A={camera:Q,fov:Q.fov,zoom:Q.zoom}),Et(Q,B,kt)};function Et(Q,nt,_t){_t===null?Q.matrix.copy(nt.matrixWorld):(Q.matrix.copy(_t.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(nt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(nt.projectionMatrix),Q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ca*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(Q){return m[Q]};let le=null;function te(Q,nt){if(u=nt.getViewerPose(c||a),d=nt,u!==null){let _t=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let kt=!1;_t.length!==B.cameras.length&&(B.cameras.length=0,kt=!0);for(let Qt=0;Qt<_t.length;Qt++){let oe=_t[Qt],ve=null;if(p!==null)ve=p.getViewport(oe);else{let we=h.getViewSubImage(f,oe);ve=we.viewport,Qt===0&&(t.setRenderTargetTextures(M,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(M))}let zt=I[Qt];zt===void 0&&(zt=new un,zt.layers.enable(Qt),zt.viewport=new Ne,I[Qt]=zt),zt.matrix.fromArray(oe.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(oe.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(ve.x,ve.y,ve.width,ve.height),Qt===0&&(B.matrix.copy(zt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),kt===!0&&B.cameras.push(zt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Qt=h.getDepthInformation(_t[0]);Qt&&Qt.isValid&&Qt.texture&&g.init(Qt,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Qt=0;Qt<_t.length;Qt++){let oe=_t[Qt].camera;if(oe){let ve=m[oe];ve||(ve=new _a,m[oe]=ve);let zt=h.getCameraImage(oe);ve.sourceTexture=zt}}}}for(let _t=0;_t<S.length;_t++){let kt=b[_t],yt=S[_t];kt!==null&&yt!==void 0&&yt.update(kt,nt,c||a)}le&&le(Q,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),d=null}let Bt=new wd;Bt.setAnimationLoop(te),this.setAnimationLoop=function(Q){le=Q},this.dispose=function(){}}},v_=new be,Id=new jt;Id.set(-1,0,0,0,1,0,0,0,1);function y_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Fh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,M=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Id),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let b=S.program;n.uniformBlockBinding(M,b)}function c(M,S){let b=s[M.id];b===void 0&&(g(M),b=u(M),s[M.id]=b,M.addEventListener("dispose",_));let E=S.program;n.updateUBOMapping(M,E);let v=t.render.frame;r[M.id]!==v&&(f(M),r[M.id]=v)}function u(M){let S=h();M.__bindingPointIndex=S;let b=i.createBuffer(),E=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Wt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let S=s[M.id],b=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,A=b.length;v<A;v++){let R=b[v];if(Array.isArray(R))for(let L=0,I=R.length;L<I;L++)p(R[L],v,L,E);else p(R,v,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,b,E){if(x(M,S,b,E)===!0){let v=M.__offset,A=M.value;if(Array.isArray(A)){let R=0;for(let L=0;L<A.length;L++){let I=A[L],B=m(I);d(I,M.__data,R),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else d(A,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,M.__data)}}function d(M,S,b){typeof M=="number"||typeof M=="boolean"?S[0]=M:M.isMatrix3?(S[0]=M.elements[0],S[1]=M.elements[1],S[2]=M.elements[2],S[3]=0,S[4]=M.elements[3],S[5]=M.elements[4],S[6]=M.elements[5],S[7]=0,S[8]=M.elements[6],S[9]=M.elements[7],S[10]=M.elements[8],S[11]=0):ArrayBuffer.isView(M)?S.set(new M.constructor(M.buffer,M.byteOffset,S.length)):M.toArray(S,b)}function x(M,S,b,E){let v=M.value,A=S+"_"+b;if(E[A]===void 0)return typeof v=="number"||typeof v=="boolean"?E[A]=v:ArrayBuffer.isView(v)?E[A]=v.slice():E[A]=v.clone(),!0;{let R=E[A];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return E[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(M){let S=M.uniforms,b=0,E=16;for(let A=0,R=S.length;A<R;A++){let L=Array.isArray(S[A])?S[A]:[S[A]];for(let I=0,B=L.length;I<B;I++){let P=L[I],k=Array.isArray(P.value)?P.value:[P.value];for(let V=0,Z=k.length;V<Z;V++){let K=k[V],$=m(K),st=b%E,et=st%$.boundary,At=st+et;b+=et,At!==0&&E-At<$.storage&&(b+=E-At),P.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=$.storage}}}let v=b%E;return v>0&&(b+=E-v),M.__size=b,M.__cache={},this}function m(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),S}function _(M){let S=M.target;S.removeEventListener("dispose",_);let b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function w(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:w}}var b_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function S_(){return Li===null&&(Li=new Fo(b_,16,16,ps,Jn),Li.name="DFG_LUT",Li.minFilter=en,Li.magFilter=en,Li.wrapS=Ei,Li.wrapT=Ei,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var ec=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=zn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let x=p,g=new Set([xl,gl,ml]),m=new Set([zn,Zn,Dr,Ur,dl,pl]),_=new Uint32Array(4),w=new Int32Array(4),M=new U,S=null,b=null,E=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,I=null,B=null,P=null,k=null;this._outputColorSpace=hn;let V=0,Z=0,K=null,$=-1,st=null,et=new Ne,At=new Ne,Et=null,le=new Jt(0),te=0,Bt=e.width,Q=e.height,nt=1,_t=null,kt=null,yt=new Ne(0,0,Bt,Q),Kt=new Ne(0,0,Bt,Q),Pe=!1,Qt=new wr,oe=!1,ve=!1,zt=new be,we=new U,ce=new Ne,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function qt(){return K===null?nt:1}let N=n;function Ge(T,O){return e.getContext(T,O)}let he,C,y,H,Y,D,at,ot,j,tt,ft,Rt,xt,ct,Lt,Ot,Zt,z,G,q,lt,ut,it;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",ln,!1),N===null){let O="webgl2";if(N=Ge(O,T),N===null)throw Ge(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Mt()}catch(T){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",ln,!1),Wt("WebGLRenderer: "+T.message),T}function Mt(){he=new Ix(N),he.init(),lt=new g_(N,he),C=new yx(N,he,t,lt),y=new p_(N,he),C.reversedDepthBuffer&&f&&y.buffers.depth.setReversed(!0),B=N.createFramebuffer(),P=N.createFramebuffer(),k=N.createFramebuffer(),H=new Dx(N),Y=new t_,D=new m_(N,he,y,Y,C,lt,H),at=new Rx(R),ot=new N0(N),ut=new _x(N,ot),j=new Px(N,ot,H,ut),tt=new Nx(N,j,ot,ut,H),z=new Ux(N,C,D),Lt=new Mx(Y),ft=new Q1(R,at,he,C,ut,Lt),Rt=new y_(R,Y),xt=new n_,ct=new l_(he),Zt=new xx(R,at,y,tt,d,l),Ot=new d_(R,tt,C),it=new M_(N,H,C,y),G=new vx(N,he,H),q=new Lx(N,he,H),H.programs=ft.programs,R.capabilities=C,R.extensions=he,R.properties=Y,R.renderLists=xt,R.shadowMap=Ot,R.state=y,R.info=H}x!==zn&&(A=new Ox(x,e.width,e.height,o,s,r));let dt=new ru(R,N);this.xr=dt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=he.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=he.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(T){T!==void 0&&(nt=T,this.setSize(Bt,Q,!1))},this.getSize=function(T){return T.set(Bt,Q)},this.setSize=function(T,O,J=!0){if(dt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=T,Q=O,e.width=Math.floor(T*nt),e.height=Math.floor(O*nt),J===!0&&(e.style.width=T+"px",e.style.height=O+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Bt*nt,Q*nt).floor()},this.setDrawingBufferSize=function(T,O,J){Bt=T,Q=O,nt=J,e.width=Math.floor(T*J),e.height=Math.floor(O*J),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===zn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(et)},this.getViewport=function(T){return T.copy(yt)},this.setViewport=function(T,O,J,W){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,O,J,W),y.viewport(et.copy(yt).multiplyScalar(nt).round())},this.getScissor=function(T){return T.copy(Kt)},this.setScissor=function(T,O,J,W){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,O,J,W),y.scissor(At.copy(Kt).multiplyScalar(nt).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(T){y.setScissorTest(Pe=T)},this.setOpaqueSort=function(T){_t=T},this.setTransparentSort=function(T){kt=T},this.getClearColor=function(T){return T.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,J=!0){let W=0;if(T){let X=!1;if(K!==null){let wt=K.texture.format;X=g.has(wt)}if(X){let wt=K.texture.type,It=m.has(wt),bt=Zt.getClearColor(),Dt=Zt.getClearAlpha(),Nt=bt.r,ie=bt.g,fe=bt.b;It?(_[0]=Nt,_[1]=ie,_[2]=fe,_[3]=Dt,N.clearBufferuiv(N.COLOR,0,_)):(w[0]=Nt,w[1]=ie,w[2]=fe,w[3]=Dt,N.clearBufferiv(N.COLOR,0,w))}else W|=N.COLOR_BUFFER_BIT}O&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",ln,!1),Zt.dispose(),xt.dispose(),ct.dispose(),Y.dispose(),at.dispose(),tt.dispose(),ut.dispose(),it.dispose(),ft.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Tu),dt.removeEventListener("sessionend",Au),Ss.stop()};function Yt(T){T.preventDefault(),la("WebGLRenderer: Context Lost."),L=!0}function $t(){la("WebGLRenderer: Context Restored."),L=!1;let T=H.autoReset,O=Ot.enabled,J=Ot.autoUpdate,W=Ot.needsUpdate,X=Ot.type;Mt(),H.autoReset=T,Ot.enabled=O,Ot.autoUpdate=J,Ot.needsUpdate=W,Ot.type=X}function ln(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Hn(T){let O=T.target;O.removeEventListener("dispose",Hn),Bn(O)}function Bn(T){Ms(T),Y.remove(T)}function Ms(T){let O=Y.get(T).programs;O!==void 0&&(O.forEach(function(J){ft.releaseProgram(J)}),T.isShaderMaterial&&ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,J,W,X,wt){O===null&&(O=xe);let It=X.isMesh&&X.matrixWorld.determinantAffine()<0,bt=Bp(T,O,J,W,X);y.setMaterial(W,It);let Dt=J.index,Nt=1;if(W.wireframe===!0){if(Dt=j.getWireframeAttribute(J),Dt===void 0)return;Nt=2}let ie=J.drawRange,fe=J.attributes.position,Ut=ie.start*Nt,ye=(ie.start+ie.count)*Nt;wt!==null&&(Ut=Math.max(Ut,wt.start*Nt),ye=Math.min(ye,(wt.start+wt.count)*Nt)),Dt!==null?(Ut=Math.max(Ut,0),ye=Math.min(ye,Dt.count)):fe!=null&&(Ut=Math.max(Ut,0),ye=Math.min(ye,fe.count));let Qe=ye-Ut;if(Qe<0||Qe===1/0)return;ut.setup(X,W,bt,J,Dt);let De,Re=G;if(Dt!==null&&(De=ot.get(Dt),Re=q,Re.setIndex(De)),X.isMesh)W.wireframe===!0?(y.setLineWidth(W.wireframeLinewidth*qt()),Re.setMode(N.LINES)):Re.setMode(N.TRIANGLES);else if(X.isLine){let Sn=W.linewidth;Sn===void 0&&(Sn=1),y.setLineWidth(Sn*qt()),X.isLineSegments?Re.setMode(N.LINES):X.isLineLoop?Re.setMode(N.LINE_LOOP):Re.setMode(N.LINE_STRIP)}else X.isPoints?Re.setMode(N.POINTS):X.isSprite&&Re.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Re.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Sn=X._multiDrawStarts,Ct=X._multiDrawCounts,Ln=X._multiDrawCount,me=Dt?ot.get(Dt).bytesPerElement:1,Qn=Y.get(W).currentProgram.getUniforms();for(let wi=0;wi<Ln;wi++)Qn.setValue(N,"_gl_DrawID",wi),Re.render(Sn[wi]/me,Ct[wi])}else if(X.isInstancedMesh)Re.renderInstances(Ut,Qe,X.count);else if(J.isInstancedBufferGeometry){let Sn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ct=Math.min(J.instanceCount,Sn);Re.renderInstances(Ut,Qe,Ct)}else Re.render(Ut,Qe)};function Ni(T,O,J,W){I!==null&&T.isNodeMaterial&&I.setObject(W,T),oe===!0&&Lt.setState(T,J,!1),T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Za(T,O,W),T.side=hs,T.needsUpdate=!0,Za(T,O,W),T.side=An):Za(T,O,W)}this.compile=function(T,O,J=null){J===null&&(J=T),I!==null&&I.renderStart(T,O,J),b=ct.get(J),b.init(O),v.push(b),J.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),T!==J&&T.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),ve=this.localClippingEnabled,oe=Lt.init(this.clippingPlanes,ve),oe===!0&&Lt.setGlobalState(this.clippingPlanes,O),I!==null&&Ot.render(b.state.shadowsArray,J,O);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let wt=X.material;if(wt)if(Array.isArray(wt))for(let It=0;It<wt.length;It++){let bt=wt[It];Ni(bt,J,O,X),W.add(bt)}else Ni(wt,J,O,X),W.add(wt)}),b=v.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(T,O,J=null){let W=this.compile(T,O,J);return new Promise(X=>{function wt(){if(W.forEach(function(It){let Dt=Y.get(It).currentProgram;(Dt===void 0||Dt.isReady())&&W.delete(It)}),W.size===0){X(T);return}setTimeout(wt,10)}he.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let bs=null;function Fp(T){bs&&bs(T)}function Tu(){Ss.stop()}function Au(){Ss.start()}let Ss=new wd;Ss.setAnimationLoop(Fp),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(T){bs=T,dt.setAnimationLoop(T),T===null?Ss.stop():Ss.start()},dt.addEventListener("sessionstart",Tu),dt.addEventListener("sessionend",Au),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(T,O);let J=dt.enabled===!0&&dt.isPresenting===!0,W=A!==null&&(K===null||J)&&A.begin(R,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,K),b=ct.get(T,v.length),b.init(O),b.state.textureUnits=D.getTextureUnits(),v.push(b),zt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Qt.setFromProjectionMatrix(zt,di,O.reversedDepth),ve=this.localClippingEnabled,oe=Lt.init(this.clippingPlanes,ve),S=xt.get(T,E.length),S.init(),E.push(S),dt.enabled===!0&&dt.isPresenting===!0){let It=R.xr.getDepthSensingMesh();It!==null&&Ac(It,O,-1/0,R.sortObjects)}Ac(T,O,0,R.sortObjects),S.finish(),I!==null&&I.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(_t,kt),pe=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,pe&&Zt.addToRenderList(S,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&Lt.beginShadows();let X=b.state.shadowsArray;if(Ot.render(X,T,O),oe===!0&&Lt.endShadows(),(W&&A.hasRenderPass())===!1){let It=S.opaque,bt=S.transmissive;if(b.setupLights(),O.isArrayCamera){let Dt=O.cameras;if(bt.length>0)for(let Nt=0,ie=Dt.length;Nt<ie;Nt++){let fe=Dt[Nt];Cu(It,bt,T,fe)}pe&&Zt.render(T);for(let Nt=0,ie=Dt.length;Nt<ie;Nt++){let fe=Dt[Nt];Eu(S,T,fe,fe.viewport)}}else bt.length>0&&Cu(It,bt,T,O),pe&&Zt.render(T),Eu(S,T,O)}K!==null&&Z===0&&(D.updateMultisampleRenderTarget(K),D.updateRenderTargetMipmap(K)),W&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),ut.resetDefaultState(),$=-1,st=null,v.pop(),v.length>0?(b=v[v.length-1],D.setTextureUnits(b.state.textureUnits),oe===!0&&Lt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,E.pop(),E.length>0?S=E[E.length-1]:S=null,I!==null&&I.renderEnd()};function Ac(T,O,J,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLightProbeGrid)b.pushLightProbeGrid(T);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Qt)){W&&ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(zt);let It=tt.update(T),bt=T.material;bt.visible&&S.push(T,It,bt,J,ce.z,null,O)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Qt))){let It=tt.update(T),bt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ce.copy(T.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ce.copy(It.boundingSphere.center)),ce.applyMatrix4(T.matrixWorld).applyMatrix4(zt)),Array.isArray(bt)){let Dt=It.groups;for(let Nt=0,ie=Dt.length;Nt<ie;Nt++){let fe=Dt[Nt],Ut=bt[fe.materialIndex];Ut&&Ut.visible&&S.push(T,It,Ut,J,ce.z,fe,O)}}else bt.visible&&S.push(T,It,bt,J,ce.z,null,O)}}let wt=T.children;for(let It=0,bt=wt.length;It<bt;It++)Ac(wt[It],O,J,W)}function Eu(T,O,J,W){let{opaque:X,transmissive:wt,transparent:It}=T;b.setupLightsView(J),oe===!0&&Lt.setGlobalState(R.clippingPlanes,J),W&&y.viewport(et.copy(W)),X.length>0&&Ya(X,O,J),wt.length>0&&Ya(wt,O,J),It.length>0&&Ya(It,O,J),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function Cu(T,O,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Ut=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new yn(1,1,{generateMipmaps:!0,type:Ut?Jn:zn,minFilter:fs,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let wt=b.state.transmissionRenderTarget[W.id],It=W.viewport||et;wt.setSize(It.z*R.transmissionResolutionScale,It.w*R.transmissionResolutionScale);let bt=R.getRenderTarget(),Dt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(wt),R.getClearColor(le),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),pe&&Zt.render(J);let ie=R.toneMapping;R.toneMapping=xi;let fe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),oe===!0&&Lt.setGlobalState(R.clippingPlanes,W),Ya(T,J,W),D.updateMultisampleRenderTarget(wt),D.updateRenderTargetMipmap(wt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ye=0,Qe=O.length;ye<Qe;ye++){let De=O[ye],{object:Re,geometry:Sn,material:Ct,group:Ln}=De;if(Ct.side===An&&Re.layers.test(W.layers)){let me=Ct.side;Ct.side=Mn,Ct.needsUpdate=!0,Ru(Re,J,W,Sn,Ct,Ln),Ct.side=me,Ct.needsUpdate=!0,Ut=!0}}Ut===!0&&(D.updateMultisampleRenderTarget(wt),D.updateRenderTargetMipmap(wt))}R.setRenderTarget(bt,Dt,Nt),R.setClearColor(le,te),fe!==void 0&&(W.viewport=fe),R.toneMapping=ie}function Ya(T,O,J){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,wt=T.length;X<wt;X++){let It=T[X],{object:bt,geometry:Dt,group:Nt}=It,ie=It.material;ie.allowOverride===!0&&W!==null&&(ie=W),bt.layers.test(J.layers)&&Ru(bt,O,J,Dt,ie,Nt)}}function Ru(T,O,J,W,X,wt){I!==null&&X.isNodeMaterial&&I.setObject(T,X),T.onBeforeRender(R,O,J,W,X,wt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,O,J,W,T,wt),X.transparent===!0&&X.side===An&&X.forceSinglePass===!1?(X.side=Mn,X.needsUpdate=!0,R.renderBufferDirect(J,O,W,X,T,wt),X.side=hs,X.needsUpdate=!0,R.renderBufferDirect(J,O,W,X,T,wt),X.side=An):R.renderBufferDirect(J,O,W,X,T,wt),T.onAfterRender(R,O,J,W,X,wt)}function Za(T,O,J){O.isScene!==!0&&(O=xe);let W=Y.get(T),X=b.state.lights,wt=b.state.shadowsArray,It=X.state.version,bt=ft.getParameters(T,X.state,wt,O,J,b.state.lightProbeGridArray),Dt=ft.getProgramCacheKey(bt),Nt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let ie=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=at.get(T.envMap||W.environment,ie),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",Hn),Nt=new Map,W.programs=Nt);let fe=Nt.get(Dt);if(fe!==void 0){if(W.currentProgram===fe&&W.lightsStateVersion===It)return Pu(T,bt),fe}else bt.uniforms=ft.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,J,bt),T.onBeforeCompile(bt,R),fe=ft.acquireProgram(bt,Dt),Nt.set(Dt,fe),W.uniforms=bt.uniforms;let Ut=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=Lt.uniform),Pu(T,bt),W.needsLights=zp(T),W.lightsStateVersion=It,W.needsLights&&(Ut.ambientLightColor.value=X.state.ambient,Ut.lightProbe.value=X.state.probe,Ut.sunLights.value=X.state.sun,Ut.sunLightShadows.value=X.state.sunShadow,Ut.directionalLights.value=X.state.directional,Ut.directionalLightShadows.value=X.state.directionalShadow,Ut.spotLights.value=X.state.spot,Ut.spotLightShadows.value=X.state.spotShadow,Ut.rectAreaLights.value=X.state.rectArea,Ut.ltc_1.value=X.state.rectAreaLTC1,Ut.ltc_2.value=X.state.rectAreaLTC2,Ut.pointLights.value=X.state.point,Ut.pointLightShadows.value=X.state.pointShadow,Ut.hemisphereLights.value=X.state.hemi,Ut.sunShadowMatrix.value=X.state.sunShadowMatrix,Ut.sunShadowCascade.value=X.state.sunShadowCascade,Ut.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ut.spotLightMatrix.value=X.state.spotLightMatrix,Ut.spotLightMap.value=X.state.spotLightMap,Ut.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=b.state.lightProbeGridArray.length>0,W.currentProgram=fe,W.uniformsList=null,fe}function Iu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Or.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Pu(T,O){let J=Y.get(T);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Op(T,O){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;M.setFromMatrixPosition(O.matrixWorld);for(let J=0,W=T.length;J<W;J++){let X=T[J];if(X.texture!==null&&X.boundingBox.containsPoint(M))return X}return null}function Bp(T,O,J,W,X){O.isScene!==!0&&(O=xe),D.resetTextureUnits();let wt=O.fog,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,bt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:de.workingColorSpace,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Nt=at.get(W.envMap||It,Dt),ie=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,fe=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!J.morphAttributes.position,ye=!!J.morphAttributes.normal,Qe=!!J.morphAttributes.color,De=xi;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(De=R.toneMapping);let Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Sn=Re!==void 0?Re.length:0,Ct=Y.get(W),Ln=b.state.lights;if(oe===!0&&(ve===!0||T!==st)){let Le=T===st&&W.id===$;Lt.setState(W,T,Le)}let me=!1;W.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ln.state.version||Ct.outputColorSpace!==bt||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==Nt||W.fog===!0&&Ct.fog!==wt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Lt.numPlanes||Ct.numIntersection!==Lt.numIntersection)||Ct.vertexAlphas!==ie||Ct.vertexTangents!==fe||Ct.morphTargets!==Ut||Ct.morphNormals!==ye||Ct.morphColors!==Qe||Ct.toneMapping!==De||Ct.morphTargetsCount!==Sn||!!Ct.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(me=!0):(me=!0,Ct.__version=W.version);let Qn=Ct.currentProgram;me===!0&&(Qn=Za(W,O,X),I&&W.isNodeMaterial&&I.onUpdateProgram(W,Qn,Ct));let wi=!1,Yi=!1,Ks=!1,Ae=Qn.getUniforms(),Ye=Ct.uniforms;if(y.useProgram(Qn.program)&&(wi=!0,Yi=!0,Ks=!0),W.id!==$&&($=W.id,Yi=!0),Ct.needsLights){let Le=Op(b.state.lightProbeGridArray,X);Ct.lightProbeGrid!==Le&&(Ct.lightProbeGrid=Le,Yi=!0)}if(wi||st!==T){y.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ae.setValue(N,"projectionMatrix",T.projectionMatrix),Ae.setValue(N,"viewMatrix",T.matrixWorldInverse);let Ji=Ae.map.cameraPosition;Ji!==void 0&&Ji.setValue(N,we.setFromMatrixPosition(T.matrixWorld)),C.logarithmicDepthBuffer&&Ae.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ae.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),st!==T&&(st=T,Yi=!0,Ks=!0)}if(Ct.needsLights&&(Ln.state.sunShadowMap.length>0&&Ae.setValue(N,"sunShadowMap",Ln.state.sunShadowMap,D),Ln.state.directionalShadowMap.length>0&&Ae.setValue(N,"directionalShadowMap",Ln.state.directionalShadowMap,D),Ln.state.spotShadowMap.length>0&&Ae.setValue(N,"spotShadowMap",Ln.state.spotShadowMap,D),Ln.state.pointShadowMap.length>0&&Ae.setValue(N,"pointShadowMap",Ln.state.pointShadowMap,D)),X.isSkinnedMesh){Ae.setOptional(N,X,"bindMatrix"),Ae.setOptional(N,X,"bindMatrixInverse");let Le=X.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Ae.setValue(N,"boneTexture",Le.boneTexture,D))}X.isBatchedMesh&&(Ae.setOptional(N,X,"batchingTexture"),Ae.setValue(N,"batchingTexture",X._matricesTexture,D),Ae.setOptional(N,X,"batchingIdTexture"),Ae.setValue(N,"batchingIdTexture",X._indirectTexture,D),Ae.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Ae.setValue(N,"batchingColorTexture",X._colorsTexture,D));let Zi=J.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&z.update(X,J,Qn),(Yi||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,Ae.setValue(N,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Ye.envMapIntensity.value=O.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=S_()),Yi){if(Ae.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&kp(Ye,Ks),wt&&W.fog===!0&&Rt.refreshFogUniforms(Ye,wt),Rt.refreshMaterialUniforms(Ye,W,nt,Q,b.state.transmissionRenderTarget[T.id]),Ct.needsLights&&Ct.lightProbeGrid){let Le=Ct.lightProbeGrid;Ye.probesSH.value=Le.texture,Ye.probesMin.value.copy(Le.boundingBox.min),Ye.probesMax.value.copy(Le.boundingBox.max),Ye.probesResolution.value.copy(Le.resolution)}Or.upload(N,Iu(Ct),Ye,D)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Or.upload(N,Iu(Ct),Ye,D),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ae.setValue(N,"center",X.center),Ae.setValue(N,"modelViewMatrix",X.modelViewMatrix),Ae.setValue(N,"normalMatrix",X.normalMatrix),Ae.setValue(N,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Le=W.uniformsGroups;for(let Ji=0,$s=Le.length;Ji<$s;Ji++){let Du=Le[Ji];it.update(Du,Qn),it.bind(Du,Qn)}}return Qn}function kp(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function zp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,O,J){let W=Y.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Y.get(T.texture).__webglTexture=O,Y.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let J=Y.get(T);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,J=0){K=T,V=O,Z=J;let W=null,X=!1,wt=!1;if(T){let bt=Y.get(T);if(bt.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(N.FRAMEBUFFER,bt.__webglFramebuffer),et.copy(T.viewport),At.copy(T.scissor),Et=T.scissorTest,y.viewport(et),y.scissor(At),y.setScissorTest(Et),$=-1;return}else if(bt.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(bt.__hasExternalTextures)D.rebindTextures(T,Y.get(T.texture).__webglTexture,Y.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ie=T.depthTexture;if(bt.__boundDepthTexture!==ie){if(ie!==null&&Y.has(ie)&&(T.width!==ie.image.width||T.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(wt=!0);let Nt=Y.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[O])?W=Nt[O][J]:W=Nt[O],X=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?W=Y.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?W=Nt[J]:W=Nt,et.copy(T.viewport),At.copy(T.scissor),Et=T.scissorTest}else et.copy(yt).multiplyScalar(nt).floor(),At.copy(Kt).multiplyScalar(nt).floor(),Et=Pe;if(J!==0&&(W=B),y.bindFramebuffer(N.FRAMEBUFFER,W)&&y.drawBuffers(T,W),y.viewport(et),y.scissor(At),y.setScissorTest(Et),X){let bt=Y.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,J)}else if(wt){let bt=O;for(let Dt=0;Dt<T.textures.length;Dt++){let Nt=Y.get(T.textures[Dt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Dt,Nt.__webglTexture,J,bt)}}else if(T!==null&&J!==0){let bt=Y.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bt.__webglTexture,J)}$=-1};function Lu(T){let O=Y.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=C.textureFormatReadable(T.format),O.__typeReadable=C.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,J,W,X,wt,It,bt=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Y.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt){y.bindFramebuffer(N.FRAMEBUFFER,Dt);try{let Nt=T.textures[bt],ie=Nt.format,fe=Nt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+bt);let Ut=Lu(Nt);if(Ut.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&J>=0&&J<=T.height-X&&N.readPixels(O,J,W,X,lt.convert(ie),lt.convert(fe),wt)}finally{let Nt=K!==null?Y.get(K).__webglFramebuffer:null;y.bindFramebuffer(N.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,O,J,W,X,wt,It,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Y.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt)if(O>=0&&O<=T.width-W&&J>=0&&J<=T.height-X){y.bindFramebuffer(N.FRAMEBUFFER,Dt);let Nt=T.textures[bt],ie=Nt.format,fe=Nt.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+bt);let Ut=Lu(Nt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.bufferData(N.PIXEL_PACK_BUFFER,wt.byteLength,N.STREAM_READ),N.readPixels(O,J,W,X,lt.convert(ie),lt.convert(fe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Qe=K!==null?Y.get(K).__webglFramebuffer:null;y.bindFramebuffer(N.FRAMEBUFFER,Qe);let De=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kf(N,De,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,wt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ye),N.deleteSync(De),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,J=0){let W=Math.pow(2,-J),X=Math.floor(T.image.width*W),wt=Math.floor(T.image.height*W),It=O!==null?O.x:0,bt=O!==null?O.y:0;D.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,It,bt,X,wt),y.unbindTexture()},this.copyTextureToTexture=function(T,O,J=null,W=null,X=0,wt=0){let It,bt,Dt,Nt,ie,fe,Ut,ye,Qe,De=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(J!==null)It=J.max.x-J.min.x,bt=J.max.y-J.min.y,Dt=J.isBox3?J.max.z-J.min.z:1,Nt=J.min.x,ie=J.min.y,fe=J.isBox3?J.min.z:0;else{let Ye=Math.pow(2,-X);It=Math.floor(De.width*Ye),bt=Math.floor(De.height*Ye),T.isDataArrayTexture?Dt=De.depth:T.isData3DTexture?Dt=Math.floor(De.depth*Ye):Dt=1,Nt=0,ie=0,fe=0}W!==null?(Ut=W.x,ye=W.y,Qe=W.z):(Ut=0,ye=0,Qe=0);let Re=lt.convert(O.format),Sn=lt.convert(O.type),Ct;O.isData3DTexture?(D.setTexture3D(O,0),Ct=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(D.setTexture2DArray(O,0),Ct=N.TEXTURE_2D_ARRAY):(D.setTexture2D(O,0),Ct=N.TEXTURE_2D),y.activeTexture(N.TEXTURE0),y.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),y.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),y.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);let Ln=y.getParameter(N.UNPACK_ROW_LENGTH),me=y.getParameter(N.UNPACK_IMAGE_HEIGHT),Qn=y.getParameter(N.UNPACK_SKIP_PIXELS),wi=y.getParameter(N.UNPACK_SKIP_ROWS),Yi=y.getParameter(N.UNPACK_SKIP_IMAGES);y.pixelStorei(N.UNPACK_ROW_LENGTH,De.width),y.pixelStorei(N.UNPACK_IMAGE_HEIGHT,De.height),y.pixelStorei(N.UNPACK_SKIP_PIXELS,Nt),y.pixelStorei(N.UNPACK_SKIP_ROWS,ie),y.pixelStorei(N.UNPACK_SKIP_IMAGES,fe);let Ks=T.isDataArrayTexture||T.isData3DTexture,Ae=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Ye=Y.get(T),Zi=Y.get(O),Le=Y.get(Ye.__renderTarget),Ji=Y.get(Zi.__renderTarget);y.bindFramebuffer(N.READ_FRAMEBUFFER,Le.__webglFramebuffer),y.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let $s=0;$s<Dt;$s++)Ks&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Y.get(T).__webglTexture,X,fe+$s),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Y.get(O).__webglTexture,wt,Qe+$s)),N.blitFramebuffer(Nt,ie,It,bt,Ut,ye,It,bt,N.DEPTH_BUFFER_BIT,N.NEAREST);y.bindFramebuffer(N.READ_FRAMEBUFFER,null),y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Y.has(T)){let Ye=Y.get(T),Zi=Y.get(O);y.bindFramebuffer(N.READ_FRAMEBUFFER,P),y.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let Le=0;Le<Dt;Le++)Ks?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ye.__webglTexture,X,fe+Le):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ye.__webglTexture,X),Ae?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Zi.__webglTexture,wt,Qe+Le):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Zi.__webglTexture,wt),X!==0?N.blitFramebuffer(Nt,ie,It,bt,Ut,ye,It,bt,N.COLOR_BUFFER_BIT,N.NEAREST):Ae?N.copyTexSubImage3D(Ct,wt,Ut,ye,Qe+Le,Nt,ie,It,bt):N.copyTexSubImage2D(Ct,wt,Ut,ye,Nt,ie,It,bt);y.bindFramebuffer(N.READ_FRAMEBUFFER,null),y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ae?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ct,wt,Ut,ye,Qe,It,bt,Dt,Re,Sn,De.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(Ct,wt,Ut,ye,Qe,It,bt,Dt,Re,De.data):N.texSubImage3D(Ct,wt,Ut,ye,Qe,It,bt,Dt,Re,Sn,De):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,wt,Ut,ye,It,bt,Re,Sn,De.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,wt,Ut,ye,De.width,De.height,Re,De.data):N.texSubImage2D(N.TEXTURE_2D,wt,Ut,ye,It,bt,Re,Sn,De);y.pixelStorei(N.UNPACK_ROW_LENGTH,Ln),y.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me),y.pixelStorei(N.UNPACK_SKIP_PIXELS,Qn),y.pixelStorei(N.UNPACK_SKIP_ROWS,wi),y.pixelStorei(N.UNPACK_SKIP_IMAGES,Yi),wt===0&&O.generateMipmaps&&N.generateMipmap(Ct),y.unbindTexture()},this.initRenderTarget=function(T){Y.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),y.unbindTexture()},this.resetState=function(){V=0,Z=0,K=null,y.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var za=new U;function si(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;za.copy(t),za[n]=0,za.normalize();let c=.5*a/(a+o),u=1-za.angleTo(i)/l;return Math.sign(za[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Va=class i extends kn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,u=new U(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,x=new U,g=.5/a;for(let m=0,_=0;m<h.length;m+=3,_+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:x.set(1,0,0),p[_+0]=si(x,c,"z","y",r,n),p[_+1]=1-si(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[_+0]=1-si(x,c,"z","y",r,n),p[_+1]=1-si(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[_+0]=1-si(x,c,"x","z",r,t),p[_+1]=si(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[_+0]=1-si(x,c,"x","z",r,t),p[_+1]=1-si(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[_+0]=1-si(x,c,"x","y",r,t),p[_+1]=1-si(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[_+0]=si(x,c,"x","y",r,t),p[_+1]=1-si(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ld(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Oe,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)h.push(p.getX(d)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Pd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let x=0;x<a[u].length;++x)p.push(a[u][x][f]);let d=Pd(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function Pd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new fn(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,p=u.count;f<p;f++)for(let d=0;d<e;d++){let x=u.getComponent(f,d);o.setComponent(f+h,d,x)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}function Ud(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}var Nd=Ud(1952),sc=Float32Array.from({length:65536},()=>Nd()*2-1),au=(i,t,e)=>i+e*(t-i),w_=i=>Math.max(0,Math.min(1,i)),Dd=i=>i*i*(3-2*i);function Vn(i,t,e,n=e){i*=e,t*=n;let s=Math.floor(i),r=Math.floor(t),a=Dd(i-s),o=Dd(t-r),l=s&e-1,c=(r&n-1)*256,u=s+1&e-1,h=(r+1&n-1)*256;return au(au(sc[l+c],sc[u+c],a),au(sc[l+h],sc[u+h],a),o)}var ou=Math.PI*2;function kr(i,t,e,n,s=0,r=256){let a=[0,1,2].map(()=>{let d=document.createElement("canvas");d.width=r,d.height=r;let x=d.getContext("2d"),g=x.createImageData(r,r);return{c:d,ctx:x,im:g}}),[o,l,c]=a.map(d=>d.im.data);for(let d=0;d<r;d++)for(let x=0;x<r;x++){let g=(d*r+x)*4,m=x/r,_=d/r,w=Nd()-.5,M=Vn(m,_,4)*.5+Vn(m,_,8)*.32+Vn(m,_,16)*.18,S=Vn(m,_,32)*.65+Vn(m,_,64)*.35,b=Vn(m,_,128),E=.96,v=1,A=1,R=.5,L=n;if(i==="cedar"){let I=Vn(m,_,4,16),B=Vn(m,_,8,16),P=_+.017*Vn(m,_,2,4)+.0037*I+.006*B+.016*Math.max(B-.28,0)**2,k=Vn(m,P,4,64),V=Vn(m,P,8,128),Z=Math.pow(Math.max(0,Math.sin(P*ou*48+2.9*k)),7),K=Math.max(0,Vn(m,P,8,256)+V*.39-.6);E=.922+.155*I+.105*k+.073*V+.112*w-.125*Z-.406*K+.046*M,R=.49+.137*k+.13*V-.104*Z-.34*K+.073*w,A=.93-.23*(1-E),v=1.036,L+=.23*V+.074*w}else if(i==="limewash"){let I=Math.max(0,.25-M)*Math.max(0,S+b*.43+w*.37-.27),B=Math.max(0,b+w*.86-.79);E=.941+M*.13+S*.064+b*.021+.073*w-.51*I-.47*B,R=.503+.21*M+.128*S+.076*b+.075*w-.68*I-.45*B,A=1+M*.07,v=1-M*.072,L+=.12*w+.12*S}else if(i==="enamel"){let I=w_((S+M*.7+b*.3+.38*w-.693)*4.1);E=.972-.32*I+M*.052+w*.07,v=1+.48*I,A=1-.49*I,R=.71-.45*I+b*.09+w*.13,L+=.189*M+I*.37}else if(i==="steel"){let I=Vn(m,_,8,256)*.166+Vn(m,_,16,64)*.23;E=.944+.36*I+.09*w+.047*M,R=.453+I+.102*w,L+=.13*M+.34*I+.07*w}else if(i==="weave"){let I=Math.cos(m*ou*43)*Math.sin(_*ou*41);E=.929+.076*M+.046*S+.12*w+.097*I,R=.5+I*.277+.14*w,L+=.036*M}else{let I=Math.max(0,S+w*.518-.76);E=.984+.018*M+.043*w-.336*I,R=.52+.13*w+.12*b-.36*I,L+=.087*M+.093*w}o[g]=E*v*255,o[g+1]=E*255,o[g+2]=E*A*255,l[g]=l[g+1]=l[g+2]=R*255,c[g]=c[g+1]=c[g+2]=L*255,o[g+3]=l[g+3]=c[g+3]=255}let[u,h,f]=a.map(({c:d,im:x,ctx:g},m)=>{g.putImageData(x,0,0);let _=new rs(d);return _.wrapS=_.wrapT=xr,_.anisotropy=4,_.name=i+[" pigment"," height"," finish"][m],m===0&&(_.colorSpace=hn),_}),p=new Wi({map:u,bumpMap:h,bumpScale:e,roughnessMap:f,roughness:1,metalness:s,vertexColors:!0});return p.name=i,p.userData.repeat=t,p}var Nn=kr("cedar",[1.92,.75],.00188,.61,0,512),lu=kr("limewash",[1.53,1.53],.0046,.875,0,512),rc=kr("enamel",[.68,.73],.0012,.442,.159),Ie=kr("steel",[.83,.86],412e-6,.269,.748),Vs=kr("weave",[.216,.213],53e-5,.925),ac=kr("bakelite",[.658,.564],388e-6,.482),ib=new nn({vertexColors:!0}),Cn=new nn({vertexColors:!0,color:new Jt(3.82,3.03,1.82)}),ms=new nn({vertexColors:!0,color:new Jt(1.42,2.25,2.67)}),cu=new Wi({color:1585480,roughness:.16,metalness:.56});function hu(i){let t=document.createElement("canvas");t.width=512,t.height=256;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256),s=i?["#050829","#242455","#944f99","#363455","#070b23"]:["#6b81cb","#c4bded","#ffd8ae","#936560","#3a334b"];[0,.35,.5,.655,1].forEach((o,l)=>n.addColorStop(o,s[l])),e.fillStyle=n,e.fillRect(0,0,512,256);let r=Ud(59);for(let o=0;o<38;o++){let l=r()*512,c=84+r()*44,u=8+r()*27;e.fillStyle=i?"#161329":"#464164",e.fillRect(l,c,u,61);for(let h=3;h<u-3;h+=4)for(let f=4;f<59;f+=6)r()>.51&&(e.fillStyle=r()>.25?"#ffc273":"#b8b8e8",e.fillRect(l+h,c+f,2,4))}for(let o of[38,226,317,453])e.fillStyle=i?"#e9ad8a":"#fffae9",e.fillRect(o,68,16,71);let a=new rs(t);return a.colorSpace=hn,a.mapping=Lr,a}var ht=Math.PI,Rn=ht*2,mn=(i=0,t=0,e=0)=>new U(i,t,e),uu=23947;function Ft(){return uu=uu*16807%2147483647,uu/2147483647}function gn(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new rs(n);return s.colorSpace=hn,s.anisotropy=4,s}var Ht=ac,pt=Nn,mt=rc,Vt=new nn({vertexColors:!0}),Ui=new Wi({roughness:.83,side:An,vertexColors:!0}),ri=(i,t=!1)=>t?new nn({map:i}):new Wi({map:i,roughness:1}),T_=gn(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,.92],[.15,.54],[.4,.175],[.7,.043],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)}),A_=gn(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.45,.86],[.76,.34],[1,0]])t.addColorStop(e,"rgba(255,255,255,"+n+")");i.fillStyle=t,i.fillRect(0,0,128,128)}),fu=new nn({map:A_,color:2561834,transparent:!0,opacity:.61,depthWrite:!1}),ai={},Od=[];function du(i,t,e=0,n=0,s=0,r=0){let a=new Gi;return a.name=t,a.position.set(e,n,s),a.rotation.y=r,i.add(a),a}function Pt(i,t,e=0,n=0,s=0,r=0,a=!0){let o=du(i,t,e,n,s,r);return Od.push(o),o.userData.chunks=new Map,a&&(o.userData.pick=t,ai[t]=o),o}var E_=new pi,C_=new qn,Fd=new be,Bd=new kn,R_=new dn,I_=new Ls(1,16,10),oc=new Map,lc=(i,t)=>(oc.has(i)||oc.set(i,t()),oc.get(i));function Ke(i,t,e,n,s,r,a,o,l,c=Ht,u=0,h=0,f=0,p=null){let d=t.clone();if(d.clearGroups(),!d.index){let m=d.attributes.position.count;d.setIndex(new fn(Uint16Array.from({length:m},(_,w)=>w),1))}if(c.vertexColors){let m=new Jt(e),_=d.attributes.position,w=new Float32Array(_.count*3);d.computeBoundingBox();let M=d.boundingBox.min.y,S=Math.max(1e-5,d.boundingBox.max.y-M);for(let b=0;b<_.count;b++){let E=c.isMeshBasicMaterial?1:.79+.21*(_.getY(b)-M)/S;w[3*b]=m.r*E,w[3*b+1]=m.g*E,w[3*b+2]=m.b*E}d.setAttribute("color",new fn(w,3))}let x=c.userData.repeat;if(x&&d.attributes.uv){d.boundingBox||d.computeBoundingBox();let m=d.attributes.uv,_=d.attributes.normal,w=d.boundingBox.getSize(mn()).multiply(mn(a,o,l)),M=i.position,S=M.x*.49+n*.317+s*.27,b=M.z*.33+r*.875+n*.23;if(t===Bd||t.type==="RoundedBoxGeometry"||t.isBoxGeometry||t.constructor===Va)for(let E=0;E<m.count;E++){let v=Math.abs(_.getX(E)),A=Math.abs(_.getY(E)),R=Math.abs(_.getZ(E)),L=v>=A&&v>=R?w.z:w.x,I=A>v&&A>R?w.z:w.y,B=m.getX(E)*L,P=m.getY(E)*I;c===Nn&&L<I&&([B,P]=[P,B]),m.setXY(E,B/x[0]+S,P/x[1]+b)}else{let E=t.type==="CylinderGeometry"?ht*Math.max(w.x,w.z):Math.max(w.x,w.y,w.z);for(let v=0;v<m.count;v++)m.setXY(v,m.getX(v)*E/x[0]+S,m.getY(v)*Math.max(.071,w.y)/x[1]+b)}}Fd.compose(mn(n,s,r),p||C_.setFromEuler(E_.set(u,h,f,"YXZ")),mn(a,o,l)),d.applyMatrix4(Fd);let g=i.userData.chunks;g.has(c)||g.set(c,[]),g.get(c).push(d)}function kd(){for(let i of Od)if(i.userData.chunks){for(let[t,e]of i.userData.chunks){let n=Ld(e),s=new Be(n,t);s.name=i.name+" "+(t===mt?"metal":t===Vt?"lights":t===pt?"timber":t===fu?"shade":"detail"),s.castShadow=!t.isMeshBasicMaterial,s.receiveShadow=!t.isMeshBasicMaterial,(t===fu||t.transparent)&&(s.userData.helper=!0),i.add(s);for(let r of e)r.dispose()}delete i.userData.chunks}oc.clear()}function F(i,t,e,n,s,r,a,o,l=0,c=Ht,u=0,h=0,f=0){c===pt&&[11572361,9665920,10784136,12756634,12954009,12164497,13085595,13020064,12428188,9731969,8222601,9664131,5654866].includes(t)&&(c=lu),c===pt&&[5661051,4816752,6591362,7577988,14636336,16085052,16082226,9544351].includes(t)&&(c=rc),c===pt&&[13391924,12796974,15322265,16768440].includes(t)&&(c=Vs),c===pt&&[13013605,16766629,15055250,15721927,13020577].includes(t)&&(c=ac),c===mt&&[11122611,12955017,13939328,16768417,15177797,14999245].includes(t)&&(c=Ie);let p=l?lc("b"+[r,a,o,l],()=>new Va(r,a,o,1,l)):Bd;Ke(i,p,t,e,n,s,l?1:r,l?1:a,l?1:o,c,h,u,f)}function Te(i,t,e,n,s,r,a,o=0,l=0,c=0){Ke(i,R_,16777215,e,n,s,r,a,1,t,l,o,c)}function ke(i,t,e,n,s,r,a=0){Te(i,fu,t,e+.008,n,s,r,a,-ht/2)}function gt(i,t,e,n,s,r,a,o=Ht,l=20,c=0,u=0,h=1){o===mt&&[10925246,11122611,15177797,16768417,9345691].includes(t)&&(o=Ie),Ke(i,lc("c"+[l,h],()=>new Er(h,1,1,l)),t,e,n,s,r,a,r,o,c,0,u)}function re(i,t,e,n,s,r,a=r,o=r,l=Ht,c=0,u=0){Ke(i,I_,t,e,n,s,r,a,o,l,0,u,c)}function ae(i,t,e,n,s=.025,r=mt,a=8){let o=mn(...e),l=mn(...n),c=l.clone().sub(o),u=c.length();if(u<1e-4)return;let h=o.lerp(l,.5),f=new qn().setFromUnitVectors(mn(0,1,0),c.normalize());Ke(i,lc("c"+[a,1],()=>new Er(1,1,1,a)),t,h.x,h.y,h.z,s,u,s,r,0,0,0,f)}function _e(i,t,e,n=.02,s=mt,r=!0){if(!r){for(let o=1;o<e.length;o++)ae(i,t,e[o-1],e[o],n,s);return}let a=new Cr(e.map(o=>mn(...o)));Ke(i,new ba(a,Math.max(12,e.length*4),n,7,!1),t,0,0,0,1,1,1,s)}function ze(i,t,e,n,s,r,a,o=mt,l=0,c=0){Ke(i,lc("o"+[r,a],()=>new Ds(r,a,6,32)),t,e,n,s,1,1,1,o,l,c)}function $e(i,t,e,n,s,r,a=.6){let o=new Is(new ss({map:T_,color:t,depthWrite:!1,blending:Ca,opacity:a}));return o.scale.set(r,r,1),o.position.set(e,n,s),o.userData.helper=!0,i.add(o),o}function zr(i,t,e,n,s,r,a){let o=new gi(t,r,a,1.7);return o.position.set(e,n,s),i.add(o),o}function xn(i,t,e,n=384,s=96){return ri(gn(n,s,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.fillStyle=e,r.font="bold "+Math.floor(o*.65)+"px monospace",r.textAlign="center",r.textBaseline="middle",r.fillText(i,a/2,o*.55,a*.9)}),!0)}function Vr(i,t,e,n,s,r,a=Vt,o=0){let l=[];for(let c=0;c<=10;c++){let u=c*ht/5,h=c%2?s*.47:s;l.push([t+h*Math.sin(u)*Math.cos(o),e+h*Math.cos(u),n-h*Math.sin(u)*Math.sin(o)])}_e(i,r,l,s*.048,a,!1);for(let[c,u,h]of l.slice(0,-1))re(i,r,c,u,h,s*.048,s*.048,s*.048,a)}var We=16771005,ge=3549241,In=11888699,He=7946541,pu=15640406,Gs=16763e3,Xe=4359554,Ve=11122611,Fe=15177797,ee=3420739,on=13457719,je=2380634;var Gr=[11815739,5605509,15187844,4612993,14254149,5862468,15721660,9913650],P_=ri(gn(768,768,(i,t,e)=>{i.fillStyle="#efa463",i.fillRect(0,0,t,e);let n=(h,f,p)=>{i.strokeStyle=f,i.lineWidth=p,i.strokeRect(h,h,t-2*h,e-2*h)},s=(h,f,p,d)=>{i.fillStyle=d,i.beginPath(),i.moveTo(h-p,f),i.lineTo(h,f-p),i.lineTo(h+p,f),i.lineTo(h,f+p),i.fill()},r="#bc4432",a="#285760",o="#467775",l="#ffe1a6",c="#f39843";n(10,r,17),n(20,l,6),n(39,a,30),n(60,r,7),n(84,l,36);for(let h=0;h<4;h++){for(let f=0;f<23;f++)s(39+f*30,39,10,l);for(let f=0;f<16;f++)s(85+f*40,83,14,r),s(85+f*40,83,6,c);i.fillStyle=o,i.beginPath(),i.moveTo(105,105),i.lineTo(295,105),i.lineTo(105,295),i.fill(),s(167,167,48,u()),s(167,167,32,r),s(167,167,16,l);for(let f=0;f<4;f++)s(211+38*f,290-38*f,18,a),s(211+38*f,290-38*f,9,l);s(384,159,73,r),s(384,159,45,l),s(384,159,22,o),i.translate(t,0),i.rotate(ht/2)}function u(){return l}for(let[h,f]of[[205,l],[176,a],[143,r],[103,c],[77,l],[51,o],[23,r]])s(384,384,h,f);for(let h=0;h<42e3;h++)i.fillStyle=Ft()<.5?"#69401c2a":"#fff3b732",i.fillRect(Ft()*t,Ft()*e,2+Ft()*6,2);for(let h=0;h<768;h+=4)i.fillStyle="#32172923",i.fillRect(0,h,t,1)}));function zd(i){ke(i,.27,.002,.79,4.2*1.26,3.45*1.26),F(i,12942669,.27,.025,.79,4.2,.035,3.45,.016),Te(i,P_,.27,.045,.79,4.2,3.45,0,-ht/2);for(let r of[-1,1])for(let a=0;a<76;a++){let o=-1.79+a*4.12/75;ae(i,a%3?15575147:16765331,[o,.035,.79+r*3.45/2],[o+.032*Ft(),.012,.79+r*(3.45/2+.082+Ft()*.06)],.015,Ht,5)}}var L_=gn(256,384,(i,t,e)=>{let n=i.createLinearGradient(0,0,256,0);n.addColorStop(0,"#dbdec6"),n.addColorStop(.44,"#ffffff"),n.addColorStop(.52,"#c5c3a5"),n.addColorStop(1,"#ffffdb"),i.fillStyle=n,i.fillRect(0,0,t,e),i.lineWidth=4,i.strokeStyle="#61634a87",i.beginPath(),i.moveTo(128,380),i.bezierCurveTo(139,247,116,193,128,8),i.stroke();for(let s=0;s<14;s++)for(let r of[1,-1]){let a=33+s*23;i.beginPath(),i.moveTo(128,a),i.bezierCurveTo(128+32*r,a-11,128+74*r,a-48,128+139*r,a-75),i.lineWidth=1.7,i.strokeStyle="#a7a95467",i.stroke()}});Ui.map=L_;Ui.roughness=.627;var Ga=new dn(1,1,4,9),cc=Ga.attributes.position;for(let i=0;i<cc.count;i++){let t=cc.getX(i)*2,e=cc.getY(i)+.5;cc.setXYZ(i,t*Math.pow(Math.max(0,Math.sin(ht*e)),.74)*(.58-.094*e),1.67*e-1.48*e*e-.128*t*t*Math.sin(e*ht)+.054*t*Math.sin(e*5.1),e)}Ga.computeVertexNormals();function Pn(i,t,e,n,s=1,r=on,a=!1,o=0){let l=[6720810,9876786,3763781,2580528,7508012,11517496];ke(i,t,e,n,s*.73,s*.65),gt(i,r,t,e+.17*s,n,.167*s,.34*s,pt,12,0,0,1.32),gt(i,r,t,e+.332*s,n,s*.237,s*.066,Ht,16),gt(i,4141089,t,e+.37*s,n,.208*s,.012*s,Ht,16);for(let c=0;c<18;c++){let u=c*2.399+Ft()*.58,h=(.63+Ft()*.55)*s,f=c<9?.5:.37;Ke(i,Ga,l[c%6],t,e+s*.375,n,h*.276,h*(.723+c/24),h*f,Ui,c<9?.16:-.43,u,(Ft()-.5)*.85)}if(s>.82)for(let c=0;c<10;c++){let u=c*2.4+.24,h=t+Math.sin(u)*s*.259,f=n+Math.cos(u)*s*.262,p=e+s*(.453+.043*(c%7));ae(i,7703085,[t,e+.366*s,n],[h,p,f],.009*s,Ht,5),Ke(i,Ga,l[(c+3)%6],h,p,f,.162*s,.324*s,.329*s,Ui,.434*Math.cos(c),u,.141*Math.sin(c))}if(a)for(let c=0;c<5;c++){let u=c*2.39,h=t+Math.cos(u)*.25*s,f=n+Math.sin(u)*.23*s,p=e+(.65+Ft()*.3)*s;ae(i,8759597,[t,e+.36*s,n],[h,p,f],.012*s,Ht);for(let d=0;d<5;d++)re(i,c%2?16734258:16292879,h+.06*s*Math.cos(d*1.257),p+.05*s*Math.sin(d*1.257),f,.055*s,.055*s,.028*s);re(i,16764484,h,p,f+s*.03,.049*s)}for(let c=0;c<o;c++){let u=t+(c/o-.5)*s*.35,h=e+s*.32,f=n+s*.29,p=[];for(let d=0;d<10;d++){let x=u+Math.sin(d*.8)*s*.034,g=h-d*s*(.07+c%4*.02);p.push([x,g,f]),Ke(i,Ga,l[(c+d)%6],x,g,f,s*.116,s*.137,.162*s,Ui,1.18,d%2?.92:-.92,d%2?.43:-.43)}_e(i,4485681,p,s*.006,Ht,!1)}}function gs(i,t,e,n,s=1,r=4){for(let a=0;a<r;a++){let o=Ft()*.39-.195,l=s*(.46+Ft()*.11);F(i,Gr[a%8],t,e+(a*.093+.046)*s,n,l,.092*s,.37*s,.012,pt,o),F(i,We,t,e+(a*.093+.046)*s,n+.014*s,l*.98,.055*s,.37*s,0,pt,o)}}function Hs(i,t,e,n,s=.72,r=.62,a=.65,o=In){ke(i,t,e,n,s*1.5,a*1.48),F(i,o,t,e+r*.5,n,s,r,a,.021,pt);for(let l of[-1,1])F(i,He,t+l*(s*.5-.06),e+r*.5,n,.076,r,a+.036,.006,pt),F(i,He,t,e+r*.5+l*(r*.5-.06),n,s+.014,.082,a+.05,.01,pt);F(i,ee,t,e+r*.66,n+a*.5+.003,s*.29,.07,.018,.01),F(i,We,t,e+r*.41,n+a*.5+.009,s*.23,r*.16,.013)}var D_=0;function hc(i,t,e,n,s,r,a=0,o=0,l=0){let c=D_++%3,u=ri(gn(240,196,(h,f,p)=>{h.fillStyle="#fff1da",h.fillRect(0,0,f,p);let d=h.createLinearGradient(0,0,0,p);d.addColorStop(0,["#50597a","#a45451","#676698"][c]),d.addColorStop(.77,["#ed9d5b","#fec675","#f6a291"][c]),h.fillStyle=d,h.fillRect(9,8,f-18,p-34),h.fillStyle="#ffd587",h.beginPath(),h.arc(c===1?49:167,62,c===0?23:16,0,Rn),h.fill(),h.save(),h.beginPath(),h.rect(9,8,222,154),h.clip(),h.fillStyle="#7d5769",h.beginPath(),h.moveTo(9,125),h.lineTo(62,51),h.lineTo(144,102),h.lineTo(195,82),h.lineTo(231,121),h.fill();for(let x=0;x<16;x++){let g=Ft();h.fillStyle=g<.5?"#585073":"#2e2b44";let m=c===2?43:121-Ft()*(c===0?44:33);h.fillRect(7+x*14,m,13,89);for(let _=0;_<4;_++)Math.cos(x*_)>0&&(h.fillStyle="#ffe2a3",h.fillRect(10+x*14,m+5+_*9,5,4))}if(c===0)h.fillStyle="#87627b",h.fillRect(8,121,226,46),h.fillStyle="#f8c38a",h.fillRect(105,137,71,5),h.fillRect(111,127,58,8),h.fillStyle="#442940",h.fillRect(101,142,79,6),h.fillRect(136,101,3,31);else if(c===1){h.fillStyle="#281e2c",h.beginPath(),h.moveTo(69,165),h.lineTo(113,107),h.lineTo(134,107),h.lineTo(182,165),h.fill();for(let x=0;x<4;x++)h.fillStyle="#ffc66e",h.fillRect(121,109+x*x*5,4,6)}else{h.fillStyle="#b52b2b",h.fillRect(87,57,76,101),h.fillStyle="#f2aa6f",h.fillRect(91,65,68,25),h.fillRect(91,101,68,24),h.fillStyle="#513641";for(let x=0;x<3;x++)h.fillRect(109+x*18,62,4,64);h.fillStyle="#ffecb4",h.fillRect(97,134,9,6),h.fillRect(144,134,9,6)}h.restore(),h.fillStyle="#6a4e48",h.font="bold 13px monospace",h.fillText(["HONG KONG","WALK   /   01","HOME   /   02"][c],11,181)}));Te(i,u,t,e,n,s,r,a,o,l)}function Ws(i,t,e,n,s=1){F(i,13020577,t,e,n,1.17*s,.79*s,.48*s,.033,pt),gt(i,ee,t+s*.155,e,n+.245*s,.305*s,.032*s,Ht,24,ht/2);for(let r=0;r<5;r++)ze(i,Ve,t+.155*s,e,n+.27*s,s*(.075+r*.06),.012*s);for(let r=-1;r<=1;r++)F(i,Ve,t+.155*s,e,n+.27*s,.02*s,.61*s,.02*s,0,mt,0,0,r*ht/3);for(let r=0;r<8;r++)F(i,ge,t-.36*s,e+(r-3.5)*.071*s,n+.244*s,.29*s,.035*s,.017*s)}var vi=11572361;function qi(i,t,e,n,s,r=0,a=.67,o=7){for(let l=0;l<=o;l++){let c=t+(n-t)*l/o,u=e+(s-e)*l/o;gt(i,Xe,c,r+a*.5,u,.031,a,mt,8),gt(i,je,c,r+.032,u,.059,.077,mt,10),gt(i,je,c,r+a-.02,u,.043,.093,mt,8)}for(let l of[a,a*.51])ae(i,Xe,[t,r+l,e],[n,r+l,s],.037)}function U_(i){F(i,9665920,0,-.28,0,9.57,.53,8.17,.044,pt),F(i,6773609,0,-.59,0,9.29,.16,7.98,.02,pt),F(i,10784136,0,-4.66,0,9.18,8,7.88,0,pt);for(let t=0;t<9;t++)for(let e=0;e<8;e++)F(i,[12756634,12954009,12164497,13085595][Math.floor(Ft()*4)],(t-4)*1.049,-.035,e-3.5,1.043,.07,.994,0,pt);for(let t of[0,1,2,3]){let e=t*ht/2,n=t%2?3.94:4.59,s=t%2?4.59:3.94,r=Pt(i,"Neighbourhood "+t,Math.sin(e)*s,0,Math.cos(e)*s,e,!1);for(let a of[-2.15,-5.8]){for(let o of[-.65,0,.65]){let l=n*o;F(r,je,l,a,.037,1.79,2.08,.135,0,pt),F(r,Ft()<.75?16758876:4734297,l,a,.12,1.57,1.89,.04,0,Vt);for(let c of[-1,1])F(r,ee,l+.29*c,a,.15,.048,2,.05,0,mt);F(r,je,l,a+.4,.16,1.75,.06,.084,0,mt),F(r,vi,l,a-1.03,.067,2,.14,.42,.012,pt),F(r,11953220,l,a+1.14,.13,2,.116,.66,.015,pt,0,.15)}for(let o of[-1,1]){let l=n*.94*o;ae(r,o===1?on:Ve,[l,a+1.87,.125],[l,a-1.87,.125],.08);for(let c=0;c<3;c++)gt(r,ge,l,a+1.4-c*1.52,.125,.098,.062,mt,10);Ws(r,n*o*.33,a+.36,.276,.87)}ae(r,10244418,[-n*.94,a+1.38,.12],[n*.94,a+1.38,.12],.068),F(r,9664131,0,a-1.74,0,n*2+.1,.14,.36,0,pt)}F(r,vi,0,.075,.016,n*2+.07,.15,.19,.014,pt)}qi(i,-4.59,3.935,4.59,3.935,.14,.63,11),qi(i,4.59,3.935,4.59,-3.935,.14,.63,9),qi(i,-4.59,3.935,-4.59,-3.935,.14,.63,9),qi(i,-4.59,-3.935,4.59,-3.935,.14,.63,11)}function Vd(i){let t=Pt(i,"Radio house",0,0,0,0,!1);U_(t),zd(t),F(t,5654866,0,-8.982,0,9.25,1.18,7.88,0,pt);let e=Pt(i,"Exterior service landing",-4.054,0,-1.653,-ht/2,!1);for(let h of[-1,1]){ae(e,Xe,[h*.333+.736,.173,.174],[h*.333+.736,4.021,.174],.041);for(let f=0;f<3;f++)ae(e,je,[h*.333+.736,.313+1.654*f,.173],[h*.333+.736,.313+1.654*f,-.056],.028)}for(let h=0;h<13;h++)ae(e,Xe,[.392,.364+h*.297,.172],[1.084,.364+h*.297,.172],.033);Ws(e,-.766,1.406,.234,1.12),F(e,je,-.7,2.797,.026,1.989,.852,.069,.022,pt),Te(e,xn("\u5929 \u53F0 \u96FB \u53F0","#215053","#ffda8f",480,142),-.714,2.916,.071,1.793,.466),Te(e,xn("R O O F T O P   R A D I O","#215053","#ffda8f",544,82),-.714,2.56,.071,1.832,.204),_e(e,on,[[-1.661,.017,.126],[-1.661,2.02,.126],[-1.672,3.566,.124],[-1.589,3.642,.125],[-.138,3.642,.125]],.046);let n=Pt(i,"Air intake",-3.386,3.97,-2.839,.218,!1);F(n,7699077,0,.107,0,.661,.197,.733,.037,pt),gt(n,Ve,0,.294,0,.253,.256,mt);for(let h=0;h<3;h++)gt(n,je,0,.253+.052*h,0,.275,.019,mt);gt(n,9345691,0,.457,0,.369,.138,mt,18,0,0,.435);let s=Pt(i,"Rainwater pipes",-2.757,0,-3.633,ht,!1);for(let h of[-1,1]){ae(s,h>0?on:Xe,[h*.85,.118,.081],[h*.85,3.865,.081],.067);for(let f=0;f<3;f++)gt(s,ee,h*.85,.54+1.355*f,.081,.08,.079,mt,12)}Ws(s,0,2.616,.301,.898),Ws(s,0,1.618,.301,.898),F(t,vi,-3.89,1.91,-1.62,.27,3.82,3.96,.02,pt),F(t,vi,-2.72,1.91,-3.48,2.64,3.82,.29,.022,pt),F(t,vi,2.54,1.91,-3.48,1.26,3.82,.29,.025,pt),F(t,vi,.23,.65,-3.48,3.49,1.3,.29,.018,pt),F(t,vi,.23,3.61,-3.48,3.77,.44,.29,0,pt),F(t,vi,3.09,1.89,-3.08,.195,3.78,.79,.018,pt),F(t,13020064,-.44,3.85,-3.11,7.46,.19,1.21,.027,pt),F(t,12428188,-3.01,3.85,-1.32,2.32,.19,4.68,.021,pt);for(let h=0;h<6;h++)F(t,9731969,-2.98,3.95,-3.32+.75*h,2.16,.032,.72,0,pt);qi(t,-3.88,-3.47,3.1,-3.47,3.94,.225,9),qi(t,-3.88,-3.47,-3.88,.89,3.94,.225,6);for(let h=0;h<3;h++){let f=-2.77+h*.93;F(t,10246201,-2.98,3.67,f,2.04,.13,.11,0,pt),hc(t,-3.744,3.26,f,.67,.48,ht/2,0,Ft()*.14)}let r=Pt(i,"window",.235,1.35,-3.34);for(let h=0;h<=4;h++)F(r,je,-1.76+.88*h,1,0,.065,2.13,.115,.009,mt);for(let h of[0,1.57,2.05])F(r,je,0,h,0,3.58,.071,.116,.01,mt);let a=new nn({transparent:!0,opacity:.065,color:7991797,depthWrite:!1,side:An});Te(r,a,0,1,0,3.48,2.02),F(r,In,0,-.044,0,3.88,.098,.65,.017,pt);let o=Pt(r,"Over the harbour",.053,1.218,.12,0,!1);_e(o,7667711,[[-.64,.06,0],[.47,.36,0],[.16,-.34,0],[-.62,.06,0]],.021,ms,!1),_e(o,16746701,[[.47,.36,0],[-.2,-.15,0],[-.21,-.42,0],[-.02,-.26,0]],.022,ms,!1),$e(o,4377343,0,0,.105,1.7,.64);let l=Pt(i,"tank",3.89,0,-2.95);F(t,vi,3.89,.235,-2.95,1.49,.47,1.78,.042,pt);for(let h=0;h<4;h++)gt(l,ge,Math.cos(h*ht/2)*.47,.7,Math.sin(h*ht/2)*.47,.062,.55,mt);gt(l,10925246,0,1.58,0,.662,1.44,mt,40),gt(l,Ve,0,2.375,0,.672,.17,mt,40,0,0,.31);for(let h=0;h<5;h++)ze(l,14999245,0,.89+h*.355,0,.669,.033,mt,ht/2);gt(l,ee,0,2.475,0,.215,.064),gt(l,Ve,0,2.516,0,.184,.055,mt),_e(l,11686196,[[0,1.62,.62],[0,1.61,.85],[0,1.46,.99],[0,0,1],[0,-.23,1.05],[.81,-.26,1.12]],.074);for(let h of[.47,1.35])gt(l,Fe,0,h,.99,.09,.076,mt);let c=Pt(i,"arcade",3.88,.48,-2.7,-.44);F(c,3942749,0,.66,0,1.14,1.32,1.06,.058),F(c,6371189,0,1.55,-.095,1.14,1.07,.82,.069),F(c,16406409,0,2.13,.036,1.18,.38,1.1,.043),Te(c,xn("VOLT!","#2b1937","#fff993"),0,2.13,.601,1.044,.268),F(c,1510961,0,1.59,.345,.965,.774,.1,.034),F(c,2113650,0,1.59,.407,.82,.65,.042,.021,Vt),_e(c,16769393,[[.13,1.88,.44],[-.16,1.54,.44],[.1,1.59,.44],[-.097,1.3,.44]],.046,Vt,!1),F(c,4251117,0,.988,.518,1.2,.098,.47,.031,Vt),gt(c,ee,-.34,1.111,.56,.042,.17),re(c,on,-.34,1.223,.56,.093);for(let h=0;h<3;h++)gt(c,h===1?16344468:16498503,.1+.156*h,1.079,.56,.064,.08,Vt);Pn(t,4.01,0,-1.49,1.44,13153441,!0),Pn(t,4.42,.15,.88,.82,on,!1,4),Pn(t,3.204,0,-1.704,.85,Xe),Pn(t,4.589,.17,-.91,1.054,14910042,!1,5);let u=Pt(i,"books",3.69,0,3.22,-.14);return Hs(u,0,0,0,.92,.65,.8),gs(u,0,.667,0,1.31,3),{arc:c,tank:l,plane:o}}function Gd(i){let t=Pt(i,"Stairwell",-3.48,0,1.905,ht/2,!1);F(t,5661051,0,1.525,-.57,3.32,3.05,1.14,.023,pt),F(t,8222601,0,3.05,-.57,3.51,.184,1.39,.018,pt);for(let d=0;d<11;d++)F(t,4806771,-1.52+d*.304,1.5,.011,.012,3,.012,0,pt);for(let d of[-1.21,.065])qi(t,-1.64,d,1.64,d,3.138,.23,5);for(let d of[-1,1])qi(t,d*1.64,-1.21,d*1.64,.065,3.138,.23,2);for(let d=0;d<2;d++){let x=-1.78+d*.188;_e(t,d?Ve:on,[[x,.09,-1.02],[x,2.52,-1.02],[x,2.76,-.9],[x,2.76,-.43],[x,2.52,-.39],[x,.1,-.39]],.071);for(let g=0;g<3;g++)gt(t,ee,x,.6+.9*g,-.39,.09,.064,mt)}let e=Pt(t,"West conduit",0,0,-1.14,ht,!1);Ws(e,-.69,1.53,0,.96),F(e,je,.64,1.74,.04,1.22,1.2,.1);for(let d=0;d<5;d++)F(e,9544351,.64,1.31+.2*d,.129,1.04,.136,.12,0,mt,0,.18);let n=Pt(t,"mast",0,3.14,-.55);F(n,vi,-.765,.126,0,1.054,.25,.86,.035,pt),ae(n,je,[-.77,.2,0],[-.77,.88,0],.112),re(n,Ve,-.77,.78,0,.186);let s=Pt(n,"Parabolic reflector",-.76,.84,0,-.13,!1);s.rotation.x=-.65;let r=Array.from({length:17},(d,x)=>new Tt(x*.062,.28*(x/16)**2)),a=new Ma(r,40);Ke(s,a,10409676,0,0,0,1,1,1,Ui,ht/2),ze(s,14017233,0,0,.28,.99,.038);for(let d=0;d<12;d++){let x=d*ht/6;_e(s,d%2?7178628:11713462,Array.from({length:6},(g,m)=>[Math.sin(x)*m*.198,Math.cos(x)*m*.198,.28*(m*.2)**2+.009]),.009,mt,!1)}ae(s,9467996,[0,0,0],[0,0,1.04],.052),ae(s,ge,[0,-.92,.25],[0,0,1.02],.022),gt(s,We,0,0,.985,.144,.19,pt,16,ht/2);let o=.866;Te(n,xn("ON AIR","#30293a","#ffdd88"),-.752,.13,.434,.785,.17);for(let d of[-1,1])ae(n,ge,[o+d*.51,0,.28],[o,1.38,0],.035),ae(n,ge,[o+d*.33,0,-.4],[o,1.38,0],.028);ae(n,ee,[o,0,0],[o,1.963,0],.054);for(let d=0;d<4;d++)ze(n,ee,o,.29+d*.284,0,.42-.068*d,.023,mt,ht/2);for(let d of[1.47,1.73])ae(n,ee,[o-.45,d,0],[o+1.04,d,0],.024);for(let d=0;d<8;d++)ae(n,ee,[o+d*.136,1.345,.012],[o+d*.136,1.87,.012],.017);gt(n,Fe,o,1.92,0,.141,.065),re(n,16733492,o,2.02,0,.092,.121,.092,Vt);let l=$e(n,16724236,o,2.05,.108,1.2,.95),c=Pt(t,"door",.958,0,.021);F(c,He,0,1.181,.038,1.14,2.38,.12,.012,pt),F(c,4816752,0,1.123,.104,.973,2.233,.092,.014,pt);for(let d=0;d<4;d++)F(c,6591362,-.31+d*.205,.552,.158,.194,.879,.031,.006,pt);for(let d of[1.33,1.841])F(c,16759638,0,d,.158,.774,.443,.027,0,Vt);for(let d=0;d<14;d++)F(c,14978099,-.366+.056*d,1.582,.177,.012,.99,.016,0,Ht);F(c,Xe,0,1.59,.19,.851,.074,.061),F(c,Fe,-.401,.998,.235,.095,.24,.076,.027,mt),re(c,16106871,-.402,1.03,.299,.074,.074,.078,mt),F(c,je,0,2.696,.15,.073,.09,.44),gt(c,Xe,0,2.61,.32,.326,.16,mt,24,0,0,.43),re(c,16769950,0,2.49,.32,.181,.184,.181,Cn),ze(c,He,0,2.443,.32,.183,.017,mt,ht/2),$e(c,16751158,0,2.47,.54,1.66),zr(c,16755269,0,2.32,.543,2.35,2.71);let u=Pt(t,"star",-.602,2.015,.156);Vr(u,0,0,-.043,.665,ee,Ht),Vr(u,0,0,.004,.665,16760617),Vr(u,0,0,.028,.665,16767590,Cn),F(u,7424046,0,-.598,0,.345,.138,.058,.009),Te(u,xn("\u661F \u71C8","#70472c","#ffe2ad",192,80),0,-.598,.033,.309,.119);for(let d=0;d<5;d++)$e(u,16753164,Math.sin(d*Rn/5)*.46,Math.cos(d*Rn/5)*.46,.055,.94,.68);_e(t,ee,[[-.61,.04,.071],[-.62,1.15,.071],[-.6,1.73,.08]],.013),F(t,9733243,-1.421,2.56,.119,.31,.399,.18,.015,mt);let h=Pt(t,"box",-.476,0,.59);ke(h,0,.004,0,2.31,1.31),F(h,14636336,0,.36,0,1.346,.69,.77,.041,pt),F(h,16085052,0,.683,0,1.377,.161,.816,.028,pt);for(let d of[-1,1])F(h,Ve,0,.367+d*.282,0,1.38,.055,.826,.009,mt),F(h,12955017,d*.513,.39,0,.061,.757,.837,.008,mt),F(h,ee,d*.333,.534,.429,.142,.215,.052,.011,mt),F(h,Ve,d*.333,.562,.463,.112,.113,.029,.009,mt);let f=Pt(h,"Signal received",0,.537,.437,0,!1);re(f,10157959,0,0,0,.061,.061,.031,Vt),$e(f,6422410,0,0,.095,.81,.81);let p=.24;gt(h,ee,p,.82,0,.173,.1),gt(h,16770178,p,1.043,0,.133,.369,Cn);for(let d=0;d<6;d++)gt(h,ge,p+Math.sin(d*ht/3)*.142,1.043,Math.cos(d*ht/3)*.142,.014,.398,mt,6);return gt(h,ee,p,1.247,0,.181,.098,mt,12,0,0,.55),ze(h,ee,p,1.31,0,.08,.013),$e(h,16759854,p,1.03,.17,1.22),Pn(t,-1.319,0,.58,1.649,13146480),Pn(t,-1.647,0,.948,.764,Xe,!0),{signal:l,latch:f}}function Hd(i){let t=Pt(i,"Loft wall",-3.6,0,-1.65,ht/2,!1);for(let r of[-1.82,-.69,.56,1.77])F(t,He,r,.992,.12,.087,1.98,.86,0,pt);for(let r=0;r<4;r++)F(t,In,0,.119+r*.49,.135,3.66,.08,.89,0,pt);for(let r=0;r<34;r++){if(r>11&&r<22)continue;let a=-1.705+r*.103;for(let o=0;o<3;o++){let l=.265+Ft()*.148;F(t,Gr[(r+o*3)%8],a,.65+o*.49+l*.5,.352,.086,l,.347,0,pt),F(t,We,a,.754+o*.49,.534,.067,.019,.014)}}let e=Pt(i,"bed",-2.931,2.077,-1.695,ht/2);F(e,He,0,-.073,0,3.82,.146,1.739,.024,pt),F(e,In,0,.035,.824,3.868,.16,.145,.012,pt),F(e,We,.053,.197,-.036,2.861,.311,1.377,.116),F(e,Xe,1.105,.436,-.158,.61,.242,.94,.097,Ht,.09,0,-.15),F(e,15322265,-.239,.374,-.026,2.102,.255,1.324,.109,pt);for(let r=0;r<10;r++)re(e,16768440,-1.141+r*.195,.446,-.036,.17,.034+Ft()*.078,.631,pt);for(let r of[-1.19,.29,1.56])gt(e,12212011,r,.269,.833,.031,.529,mt);ae(e,on,[-1.194,.543,.83],[1.58,.543,.83],.039),gs(e,-1.6,.113,.21,.67,4),gt(e,He,1.601,.23,-.2,.246,.425),gt(e,Fe,1.6,.537,-.2,.031,.176),re(e,16767864,1.6,.68,-.2,.204,.178,.204,Cn),ze(e,Fe,1.6,.683,-.2,.209,.016,Ie,ht/2),$e(e,16753956,1.6,.68,.01,1.339),zr(e,16757070,1.49,.784,.315,1.005,2.12);let n=Pt(e,"Loft cat",.689,.646,.188,-.56,!1);re(n,ee,0,0,0,.285,.154,.182),re(n,ee,-.158,.113,.093,.149,.146,.139);for(let r of[-1,1])gt(n,ee,-.158+r*.092,.24,.093,.067,.127,Ht,5,0,-r*.18,0),re(n,16764759,-.158+r*.065,.124,.216,.023,.019,.016,Vt);let s=Pt(i,"ladder",-1.816,0,-.24,ht/2);for(let r of[-1,1])ae(s,on,[r*.382,.055,.119],[r*.382,2.518,-.449],.061,pt,6);for(let r=0;r<7;r++)F(s,15632439,0,.186+.318*r,.082-r*.073,.818,.063,.144,.012,pt);return Pn(t,-1.96,2.612,.146,.94,on,!1,4),Hs(t,-1.031,0,.716,.75,.779,.69),Hs(t,.64,0,.789,.78,.817,.762,7573636),n}var N_={user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2z"/>',folder:'<path d="M2 19V5h8l2 3h10v11zM3 11h18"/>',cup:'<path d="M3 5h13v12l-2 3H5l-2-3zM16 8h3a3 3 0 0 1 0 7h-3M3 8h13"/>',chair:'<path d="M5 15h14v2H5zM6 18l-1 4m13-4 1 4M7 15V3h10v12M8 8h8"/>',star:'<path d="M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.3L5.6 22 7 14.4 2 9.5l7-1z"/>',aerial:'<path d="M5 21h14M12 8l5 13H7zM9 16h6M8 4q-4 4 0 8m8-8q4 4 0 8M5 2q-6 6 0 12M19 2q6 6 0 12"/><circle cx="12" cy="7" r="1.7"/>',radio:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M4 7l14-5M14 12h5m-5 4h2m3 0h.2"/><circle cx="8" cy="14" r="3.2"/>',crt:'<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M6 21h12M6 8l3 3-3 3m6 0h5"/>',close:'<path d="M5 5l14 14M5 19L19 5"/>',help:'<circle cx="12" cy="12" r="9.4"/><path d="M9 9a3.1 3.1 0 1 1 4.5 2.7Q12 12.6 12 14m0 3h.01"/>',sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',off:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M4 15v5h5"/>',back:'<path d="M11 5l-7 7 7 7m-6-7h16"/>',play:'<path fill="currentColor" stroke="none" d="M6 3l15 9-15 9z"/>',again:'<path fill="currentColor" stroke="none" d="M21 4v16l-10-8zm-10 0v16L1 12z"/>',record:'<circle fill="#e74731" stroke="#973722" cx="12" cy="12" r="8"/>',slip:'<path d="M5 2h10l4 5v15H5zM14 2v6h5M8 12h8m-8 4h6"/>',wrench:'<path d="M6 7l2-3h8l2 3v10l-2 3H8l-2-3zM3 9h18m-9 0v11"/>',boot:'<path d="M4 3h9v9l6 2 2 3v3H4z" fill="currentColor"/><path d="M5 6h7M5 18h15" stroke="#82451d"/>',screw:'<path d="M5 8v8m3-8v8M8 10h10l3 2-3 2H8M11 10l2 4m2-4 2 4"/>'},_n=i=>'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(N_[i]||"")+"</svg>",uc=i=>_n(["star","cup","chair","aerial"][i]);function Wd(i,t){i.fillStyle="#ffe3a7",i.fillRect(0,0,96,96),i.lineWidth=2,i.lineJoin="round",i.lineCap="round",i.strokeStyle=t===2?"#bf2312":"#422522",i.scale(3.67,3.67),i.translate(1,1);let e=new DOMParser().parseFromString(uc(t),"image/svg+xml");for(let n of e.querySelectorAll("path"))i.stroke(new Path2D(n.getAttribute("d")));t===3&&(i.beginPath(),i.arc(12,7,1.7,0,Math.PI*2),i.stroke())}var St=i=>document.querySelector(i),Xt=(i,t,e="",n="")=>'<button type="button" data-action="'+i+'" class="'+e+'">'+(n?_n(n):"")+t+"</button>";function Xd(i=4){return Array.from({length:62},(t,e)=>'<i style="--amp:'+Math.floor(2+Math.abs(Math.sin((e+i)*1.53))*((e>42?0:20)*Math.pow(Math.cos(e*.23),2)+3))+'px"></i>').join("")}function Hr(i,t,e,n,s,r){let a="#1c1c30",o="#dc6812",l="#ffb607",c="#ffdc32",u="#fff6af",{pose:h="look",eye:f=0,walk:p=0,tap:d=!1,side:x=0}=s,g=p?Math.round(1.5*Math.sin(p*12)):0,m=h==="seat"||h==="perch",_=h==="type",w=h==="ears",M=x<0?-1:1,S=r%4.25>4.09;i.save(),i.translate(Math.round(t),Math.round(e)),i.scale(n*M,n);let b=(A,R,L,I,B)=>{i.fillStyle=A,i.fillRect(R,L,I,B)};function E(A,R){for(let L of R)b(A,...L)}h==="seat"&&(b(a,-7,-6,14,6),b("#d3eeeb",-6,-5,12,4),b("#ff6749",-7,-1,14,1),b("#fffced",-8,-4,2,3));for(let A of[-1,1]){let R=m?Math.round(1.5*Math.sin(r*6+A*2)):g*A,L=A*3-1;if(m){b(a,L-1,-10,4,8+R),b(o,L-2,-7,4,2),b(a,L-3,-5+R,5,4),b(c,L-3,-5+R,4,2),b(o,L-3,-3+R,4,1);continue}b(a,L,-7+R,3,6),b(o,L,-4+R,3,2),b(c,L,-4+R,2,1),b(a,L-1,-2+R,5,2),b("#664133",L+2,-2+R,1,1)}i.translate(0,(_?2:m?-2:0)-Math.abs(g)-(p||m?0:Math.round(.51*Math.sin(r*3)))),E(a,[[-6,-13,12,9],[-7,-8,14,4],[-8,-6,16,2]]),E(o,[[-5,-14,10,8],[-6,-9,12,4],[-7,-6,14,1]]),E(l,[[-5,-12,10,6],[-6,-8,11,2],[-3,-6,6,1]]),b(c,-4,-12,4,6),b(o,1,-12,1,7);for(let A of[-10,-8])b("#8d401c",2,A,1,1);let v=x?2:0;i.save(),i.translate(v,_?2:0),E(a,[[-3,-26,7,1],[-5,-25,11,2],[-7,-23,15,2],[-8,-21,17,8],[-7,-13,14,1],[-5,-12,11,1]]),E(o,[[-3,-25,7,2],[-5,-24,11,3],[-6,-22,13,9],[-7,-21,15,7],[-4,-14,10,2]]),E(l,[[-2,-25,5,2],[-4,-24,9,2],[-6,-22,12,4],[-7,-20,13,5],[-5,-15,10,2]]),E(c,[[-2,-25,4,2],[-4,-23,6,2],[-6,-21,10,4],[-7,-19,2,4]]),E(u,[[-4,-23,2,1],[-5,-22,1,2],[-6,-20,1,1]]),b(o,-4+v,-20,11,6),b("#462531",-4+v,-19,11,5),b(a,-3+v,-19,9,6),b(c,-4,-21,11,1),b(u,-3,-21,6,1);for(let A of[-2,3])b(u,A+f*M+v,S||w?-16:-18,2,S||w?1:3);i.restore();for(let A of[-1,1]){let R=A>0?5:-9;if(w)b(a,R,-18,5,10),b(o,R+1,-17,3,8),b(c,R,-18,4,4),b(u,R+1,-17,2,1);else{let L=_?Math.round(Math.sin(r*27))*A:A===1&&d?-5:0;b(a,R,-11+L,4,6),b(l,R+1,-11+L,2,5),b(o,R,-7+L,4,1),b(u,R+1,-6+L,2,2)}}if(_){b("#426774",-8,-4,18,2);for(let A=-6;A<9;A+=2)b("#ccfbda",A,-5,1,1)}else["knock","perch"].includes(h)&&(h==="perch"&&i.translate(-1,-4),b(a,6,-9,7,6),b("#fdf3ce",7,-9,5,5),b("#ee6245",7,-9,5,1),b("#fdf3ce",12,-8,2,3),b(a,12,-7,1,1),d&&E("#fff7aa",[[10,-15,1,3],[13,-13,1,2],[15,-11,2,1],[7,-13,1,1]]));i.restore()}function qd(i,t,e,n){let s=gn(256,192,()=>{});s.magFilter=Ze,Te(t,ri(s,!0),0,.805,.453,1.14,.842);let r=gn(96,96,()=>{});r.magFilter=Ze;let a=new Is(new ss({map:r,alphaTest:.3,transparent:!0,depthWrite:!1}));a.position.set(.217,.435,.038),a.scale.setScalar(.375),a.center.set(.5,.205),a.visible=!1,n.add(a);let o=$e(n,16756042,.015,.376,0,.839,0),l=new Be(new Ds(.168,.005,6,36),new nn({color:16774333,transparent:!0}));l.userData.helper=!0,l.rotation.x=ht/2,n.add(l);let c=Pt(e,"Aerial",.486,.676,-.206,0,!1);ae(c,12439252,[0,0,0],[.321,.779,0],.014,mt),re(c,16746360,.322,.779,.001,.022,.022,.022,Vt);let u=$e(c,16728361,.322,.779,.004,.19,.43),h=gn(192,192,(S,b,E)=>{S.fillStyle="#34152c",S.fillRect(0,0,b,E),S.strokeStyle="#ff7963",S.lineWidth=6,S.shadowColor="#ff1b32",S.shadowBlur=17,S.strokeRect(7,7,178,178),S.fillStyle="#ffac8c",S.font='bold 138px "PingFang HK", sans-serif',S.textAlign="center",S.textBaseline="middle",S.fillText("\u8336",96,104)}),f=ri(h,!0),p=Pt(i,"Tea shop",-2.15,2.85,-7.2,.19,!1);Te(p,f,0,0,0,1.06,1.06);let d=$e(p,16131642,0,0,.07,2.4,.62),x=new gi(16721994,.12,.89,1.7);x.position.set(-.24,.57,.091),n.add(x);let g=s.image.getContext("2d"),m=r.image.getContext("2d"),_=g.createRadialGradient(128,83,6,128,96,166);_.addColorStop(0,"#21aea9"),_.addColorStop(1,"#022337");let w=0;function M(S,b){let E=Math.max(0,b.ring||0),v=S%6.24,A=v<.22||v>.33&&v<.54;f.color.setScalar(A?1.85:.7),x.intensity=A?.44:.042,d.material.opacity=A?.95:.45;let R=Math.max(0,b.spring||0);if(c.rotation.z=Math.sin(R*13)*R*.26,u.material.opacity=.43+R*.52,o.material.opacity=E*.55,l.visible=E>0,l.material.opacity=.73*E,l.renderOrder=-2,l.position.y=.363+.134*(1-E),l.scale.setScalar(1+.57*(1-E)),a.visible=b.outside,b.outside){let I=b.climb??1;a.position.set(.016+.208*I,.172+.114*I+.209*Math.sin(I*ht),.006+.071*I)}if(S-w<.053&&!b.tap&&E<.8)return;w=S,g.fillStyle=_,g.fillRect(0,0,256,192);let L=(I,B,P,k,V)=>{g.fillStyle=I,g.fillRect(B,P,k,V)};for(let I=0;I<25;I++)L("#dafdf62b",79*I%252,Math.round((I*47+S*52)%177),1,6);for(let I=0;I<17;I++){let B=6+I*7%17;L("#051c332e",I*16,166-B,15,B),L("#96fced73",I*16+3,170-B,3,2)}if(L("#05354670",0,166,256,26),L("#80ffdc33",0,166,256,1),!b.outside&&!b.radio){let I=Math.round(128+79*b.offset);if(L("#012c3d85",I-31,165,63,4),Hr(g,I,165,b.text?4:5,b,S),b.text&&(L("#102837",12,7,232,25),g.fillStyle="#f8ffe1",g.font="bold 19px monospace",g.textAlign="left",g.fillText(b.text,19,26,221)),b.peel){let B=Math.round(96*b.peel);g.fillStyle="#fff1cb",g.beginPath(),g.moveTo(0,192-B),g.lineTo(B,192),g.lineTo(B,192-B),g.fill(),L("#112b37",0,192-B,B/2,B)}}else g.textAlign="center",g.font="bold 19px monospace",g.fillStyle="#c2ffde",g.fillText(b.outside?"BUG > hello, player_":"BUG > it copies me?",128,69),L("#ffc459",101,98,54,35),L("#ffde76",101,93,21,9),L("#ffe186",101,104,54,27),g.font="bold 15px monospace",g.fillText("DRAFTS",128,151);for(let I=0;I<192;I+=3)L("#00112336",0,I,256,1);if(s.needsUpdate=!0,b.outside){if(m.clearRect(0,0,96,96),b.climb<.24)for(let I of[18,56])m.fillStyle="#d78818",m.fillRect(I,24,17,17),m.fillStyle="#ffdb32",m.fillRect(I,23,17,11);else Hr(m,48,80,2.9,{...b,pose:b.climb<.63?"ears":"perch",side:-1},S);r.needsUpdate=!0}}return M}function F_(i){let t=Pt(i,"crt",1.49,1.04,-2.55);ke(t,0,0,.01,1.844,1.29),F(t,13013605,0,.157,0,1.401,.27,.855,.043,pt),F(t,16766629,0,.209,.028,1.429,.258,.882,.035,pt),F(t,15055250,0,.817,-.143,1.24,1.024,.936,.088,pt),F(t,16768435,0,.824,.248,1.435,1.161,.338,.085,Ht),F(t,11634535,0,.826,.403,1.26,.954,.051,.023),F(t,ge,0,.806,.427,1.2,.892,.046,.021),F(t,ge,.271,.207,.478,.546,.053,.029),re(t,8978312,.59,.21,.493,.03,.03,.02,Vt),$e(t,5568466,0,.82,.51,1.95,.126),Te(t,xn("SG\u201301","#ac825d","#251d1c"),-.517,.198,.482,.232,.066);for(let n=0;n<9;n++)for(let s of[-1,1])F(t,7756114,.623*s,.571+.053*n,-.269,.018,.025,.429);let e=Pt(t,"Keys",0,.084,.704,0,!1);e.rotation.x=.129,F(e,We,0,0,0,1.234,.106,.45,.033,pt);for(let n=0;n<14;n++)for(let s=0;s<5;s++)s===4&&n>2&&n<10||F(e,n===13&&s===3?on:n===0||s===0?12428940:16772555,-.534+n*.082,.07,-.155+s*.078,.072,.059,.066,.008);return F(e,Gs,-.041,.074,.154,.549,.056,.067,.01),re(t,Xe,.797,.061,.688,.101,.078,.147),_e(t,ee,[[.795,.045,.574],[.759,.05,-.33],[.334,.13,-.68]],.016),t}function Yd(i){let t=Pt(i,"Studio",0,0,0,0,!1);F(t,He,.246,.905,-2.638,5.827,.131,1.391,.023,pt);for(let p=0;p<5;p++)F(t,In,.246,.999,-3.243+p*.301,5.92,.082,.298,.009,pt);F(t,pu,.241,.973,-1.882,5.904,.036,.019);for(let p of[-2.46,-.194,2.966])for(let d of[-2.06,-3.21])F(t,He,p,.446,d,.142,.899,.154,.012,pt),ke(t,p,.002,d,.49,.69);ke(t,.25,0,-2.655,7.074,2.34),Hs(t,-.833,0,-2.55,.96,.738,.857);for(let p=0;p<3;p++)F(t,He,2.53,.158+p*.276,-2.68,.791,.266,1.091,.016,pt),F(t,Fe,2.53,.168+p*.276,-2.102,.212,.037,.066,.009,mt);for(let p=0;p<4;p++){let d=p*ht/2+.78;ae(t,In,[1.244+Math.sin(d)*.35,.018,-1.223+Math.cos(d)*.35],[1.244+Math.sin(d)*.238,.711,-1.223+Math.cos(d)*.238],.041,pt)}ze(t,Fe,1.244,.268,-1.223,.303,.029,mt,ht/2),gt(t,pu,1.244,.697,-1.223,.372,.11,pt,26),gt(t,16082226,1.244,.756,-1.223,.367,.095,mt,32),ze(t,Gs,1.244,.767,-1.223,.361,.014,Ht,ht/2),ke(t,1.244,0,-1.223,1.07,.94);let e=F_(i),n=Pt(i,"disk",2.731,1.043,-2.418,-.117);ke(n,0,0,0,1,.956),F(n,In,0,.128,0,.648,.256,.778,.018,pt),F(n,He,0,.259,0,.664,.065,.788,.014,pt);for(let p=0;p<7;p++){let d=-.287+.096*p;F(n,[2447481,on,Ve,ee,15378502,4227209,2634838][p],0,.393,d,.489,.477,.068,.017,pt,0,-.144),F(n,We,.006,.352,d+.045,.374,.251,.014,0,pt,0,-.144),F(n,Ve,.029,.56,d+.017,.272,.134,.022,0,mt,0,-.144),F(n,ge,.067,.564,d+.032,.045,.072,.014)}let s=Pt(i,"photos",-.455,1.054,-2.141);for(let p=0;p<3;p++)hc(s,-.28+.31*p,p*.009,Ft()*.117,.436,.307,p*.25-.143,-ht/2);let r=Pt(i,"cup",.402,1.04,-2.184,.115);ke(r,0,.002,0,.602,.475),gt(r,16773582,0,.176,0,.164,.35,Ht,32),gt(r,5845028,0,.354,0,.156,.009),ze(r,14565934,0,.357,0,.16,.014,Ht,ht/2),ze(r,16773582,.163,.19,0,.121,.028,Ht),ze(r,13387827,0,.036,0,.164,.006,Ht,ht/2),Vr(r,0,.181,.167,.063,14896946,Ht);let a=Pt(i,"radio",-.372,1.04,-2.773,.2);ke(a,0,0,0,1.899,.835),F(a,11686698,0,.373,0,1.399,.723,.556,.057,pt),F(a,13939328,0,.362,.284,1.328,.65,.071,.035,mt),_e(a,ee,[[-.476,.712,0],[-.476,.926,0],[.476,.926,0],[.476,.712,0]],.037,mt,!1);let o=qd(i,e,a,r);for(let p of[-1,1]){gt(a,ge,.436*p,.29,.33,.2,.032,Ht,30,ht/2);for(let d of[.084,.166,.204])ze(a,d===.204?16764049:7034453,.436*p,.29,.359,d,.012);re(a,ee,.436*p,.29,.36,.071,.071,.028)}F(a,ge,0,.583,.329,1.196,.098,.027);for(let p=0;p<24;p++)F(a,p===14?16728128:We,-.536+p*.045,.595,.353,.012,p%3?.035:.058,.009,0,Vt);F(a,ge,0,.383,.335,.402,.207,.039),F(a,16757554,0,.383,.361,.36,.146,.012,0,Vt);for(let p=0;p<4;p++){let d=-.157+p*.104;F(a,6108713,d,.166,.366,.097,.109,.072,.012,Ht),Te(a,ri(gn(96,96,x=>Wd(x,p)),!0),d,.166,.405,.087,.097)}let l=gn(256,96,(p,d,x)=>{p.fillStyle="#ffba47",p.fillRect(0,0,d,x),p.fillStyle="#66321c",p.font="bold 78px monospace",p.fillText("ON AIR",9,74)});Te(a,ri(l,!0),0,.383,.372,.346,.125);let c=p=>{let d=l.image.getContext("2d");d.fillStyle="#ffba47",d.fillRect(0,0,256,96),d.fillStyle="#56270e",d.font="bold 77px monospace",d.fillText(p,12,75,231),l.needsUpdate=!0};$e(a,16747811,0,.372,.457,.614,.44);let u=Pt(i,"vr",-1.739,1.043,-2.449,.446);ke(u,0,0,0,1.191,.919),F(u,ee,0,.207,0,.83,.382,.467,.083),F(u,We,0,.224,.153,.856,.414,.223,.091),F(u,1385012,0,.224,.228,.771,.325,.154,.071,cu),_e(u,ee,[[-.391,.218,.162],[-.376,.188,-.244],[0,.153,-.513],[.364,.188,-.247],[.391,.218,.162]],.057),_e(u,ee,[[0,.294,.09],[0,.452,-.166],[0,.162,-.487]],.058),F(u,6285311,0,.146,.318,.299,.019,.011,0,Vt),F(t,In,-2.667,.971,-1.536,1.333,.141,1.383,.018,pt);let h=Pt(i,"reel",-2.68,1.041,-1.51,1.148);ke(h,0,0,0,1.435,.932),F(h,He,0,.451,0,1.279,.902,.53,.018,pt),F(h,4602687,0,.454,.262,1.183,.85,.039,.019,mt),Te(h,xn("\u9304 \u97F3","#603718","#ffefae",200,84),0,.358,.331,.253,.106);let f=[];for(let p of[-1,1]){let d=Pt(h,"Spool "+p,p*.291,.634,.311,0,!1);f.push(d),gt(d,16768417,0,0,0,.263,.086,mt,32,ht/2),gt(d,ge,0,0,.041,.044,.036,Ht,12,ht/2);for(let x=0;x<3;x++)gt(d,ge,Math.sin(x*Rn/3)*.146,Math.cos(x*Rn/3)*.146,.045,.078,.016,Ht,13,ht/2);F(h,We,.134*p,.21,.304,.243,.129,.038),F(h,16755509,.134*p,.21,.33,.206,.091,.015,0,Vt);for(let x=0;x<2;x++)gt(h,x?Ve:on,p*(.351+x*.131),.171,.362,.042,.088,mt,12,ht/2)}_e(t,ee,[[2.24,1.129,-3.123],[2.535,2.401,-3.112],[1.486,2.874,-2.638]],.038,mt,!1);for(let p of[[2.535,2.401,-3.112],[1.486,2.874,-2.638]])re(t,Fe,...p,.079,.079,.079,mt);gt(t,Xe,1.435,2.763,-2.601,.299,.286,mt,24,0,-.32,.43),re(t,16772509,1.357,2.634,-2.601,.187,.106,.187,Cn),$e(t,16759904,1.357,2.581,-2.601,1.18,.59),zr(t,16760944,1.067,2.473,-1.699,1.261,2.44),zr(t,16756051,-1.722,1.695,-1.38,.74,2.51),Pn(t,-1.337,1.357,-3.135,.786),Pn(t,-.906,1.357,-3.144,.588,We);for(let p=0;p<2;p++)F(t,In,2.556,2.324+.718*p,-3.131,1.038,.082,.511,.012,pt);return Pn(t,2.767,2.364,-2.995,.668,8938070,!1,4),Pn(t,2.624,3.085,-3.131,.59,We,!0),gs(t,2.271,2.375,-3.112,.577,4),{reels:f,dial:c,live:o}}function Zd(i){let t=Pt(i,"kid",.22,.056,.725,3.5),e=Pt(t,"Footprint",0,0,0,0,!1);ke(e,0,0,0,1.038,.682);let n=Pt(t,"Raincoat",0,.648,0,0,!1),s=16763397,r=14317573;gt(n,s,0,-.008,0,.328,.616,Ht,10,0,0,.643),gt(n,r,0,-.276,0,.327,.035,Ht,10,0,0,.978),F(n,r,0,-.036,.266,.024,.521,.021,.004,Ht,0,-.18);for(let c=0;c<3;c++)re(n,11560194,.052,.13-.148*c,.24+c*.026,.025);let a=Pt(n,"Hood",0,.557,0,0,!1);F(a,s,0,.043,-.033,.676,.624,.657,.166),gt(a,s,0,-.151,-.039,.386,.234,Ht,8,0,0,.907),F(a,r,0,-.007,.247,.568,.431,.176,.085),F(a,4335157,0,-.007,.276,.522,.391,.182,.088),F(a,16763923,0,.202,.273,.635,.068,.282,.031,Ht,0,.082);for(let c of[-1,1])re(a,We,c*.111,.006,.366,.024,.056,.019,Vt),F(n,He,.147*c,.081,0,.052,.512,.46,.024,pt,0,0,-.116*c);F(n,8602407,0,-.061,-.289,.438,.321,.191,.065,pt),F(n,11230513,0,.011,-.367,.454,.191,.104,.039,pt),F(n,16763763,0,-.05,-.432,.078,.079,.023,.011,mt);let o=[],l=[];for(let c of[-1,1]){let u=Pt(t,"Rubber boot "+c,c*.147,.398,0,0,!1);o.push(u),gt(u,6833207,0,-.109,0,.073,.27,Ht,10),F(u,ee,0,-.278,.031,.201,.236,.273,.042),F(u,3089200,0,-.372,.043,.212,.048,.294,.016);let h=Pt(n,"Sleeve "+c,c*.215,.21,0,0,!1);l.push(h),h.rotation.z=c*.285,gt(h,s,0,-.204,0,.115,.458,Ht,8,0,0,.806),re(h,15113324,0,-.471,.009,.073,.093,.089)}return{p:t,torso:n,legs:o,arms:l,head:a}}function Jd(i){let t=Pt(i,"clothes",4.914,1.056,1.681,-ht/2);for(let n of[-1,1])ae(t,Xe,[n*1.466,-.836,-.444],[n*1.466,.189,.173],.028);_e(t,Gs,[[-1.466,.189,.173],[0,.044,.173],[1.466,.189,.173]],.017,Ht);let e=[];for(let n=0;n<3;n++){let s=Pt(t,"Laundry "+n,(n-1)*.925,n===1?.044:.109,.173,0,!1);e.push(s);let r=[16106947,16446946,15556659][n];for(let a=0;a<9;a++){let o=new dn(.747,.112,14,2),l=o.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c),h=l.getY(c)-a*.111-.048;l.setXYZ(c,u*(.9-h*.176),h-.061*Math.cos(7*u),Math.sin(u*25)*.031-.107*h*h)}o.computeVertexNormals(),Ke(s,o,n===1&&a%2?5807006:r,0,0,0,1,1,1,Ui)}for(let a of[-1,1])F(t,Fe,(n-1)*.925+.267*a,n===1?.061:.12,.179,.044,.186,.073,.009,pt),n!==1&&F(s,r,a*.376,-.19,0,.216,.35,.079,.022,pt,0,0,a*.488)}return e}var Kd="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",O_=`
 varying vec2 st;
 uniform sampler2D image;
 uniform vec2 axis;
 uniform float passNo;
 vec3 readPixel(vec2 p){
  vec3 c=texture2D(image,p).rgb;
  if(passNo==0.)return min(c,vec3(4.))*smoothstep(.52,1.58,max(c.r,max(c.g,c.b)));
  return c;
 }
 void main(){
  vec3 sum=.227027*readPixel(st);
  sum+=.316216*(readPixel(st+axis*1.384615)+readPixel(st-axis*1.384615));
  sum+=.070270*(readPixel(st+axis*3.230769)+readPixel(st-axis*3.230769));
  gl_FragColor=vec4(sum,1.);
 }`,B_=`
 varying vec2 st;
 uniform sampler2D negative,depthMap,soft;
 uniform vec2 pixel,lens;
 uniform float closeClip,farClip,atNight,detail,focus;
 float dist(vec2 p){
  float z=texture2D(depthMap,p).r;
  return closeClip*farClip/(farClip-z*(farClip-closeClip));
 }
 vec3 eye(vec2 p){return vec3((p*2.-1.)*lens,-1.)*dist(p);}
 float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 const mat2 spiral=mat2(-.73737,.67549,-.67549,-.73737);
 float contact(vec3 point,float seed){
  vec3 n=normalize(cross(dFdx(point),dFdy(point)));
  if(-point.z>16.||!gl_FrontFacing)return 1.;
  float a=seed*6.283185;
  vec2 d=vec2(cos(a),sin(a));
  float scale=clamp(.128/max(.35,-point.z),.006,.068);
  float ao=0.;
  for(int i=0;i<TAPS;i++){
   float r=(float(i)+.75)/float(TAPS);
   vec2 q=st+d*vec2(lens.y/lens.x,1.)*(scale*(.065+r*r));
   vec3 v=eye(q)-point;float l=length(v);
   ao+=max(0.,dot(n,v)/max(.0001,l)-.095)*(1.-smoothstep(.04,.49,l))*smoothstep(.0008,.012,l);
   d=spiral*d;
  }
  return clamp(1.-2.293*ao/float(TAPS),.396,1.);
 }
 vec3 shoulder(vec3 c){
  vec3 x=max(c-.586,0.);
  return min(c,vec3(.586))+.422*x/(.422+x);
 }
 void main(){
  vec3 p=eye(st);
  float grain=noise(gl_FragCoord.xy);
  float shade=contact(p,grain);
  vec3 c=texture2D(negative,st).rgb;
  float blur=max(smoothstep(11.,30.,-p.z)*1.565,focus*smoothstep(4.45,6.43,-p.z)*2.17);
  if(blur>.04){
   vec2 dir=vec2(.783,.622);
   vec3 fog=c;
   for(int i=0;i<7;i++){fog+=texture2D(negative,st+dir*pixel*blur*sqrt((float(i)+1.)/7.)).rgb;dir=spiral*dir;}
   c=mix(c,fog/8.,min(1.,blur));
  }
  c*=vec3(shade,shade*.974+.026,shade*.923+.077);
  vec3 flare=texture2D(soft,st).rgb;
  c+=flare*mix(.267,.325,atNight);
  float l=dot(c,vec3(.239,.674,.087));
  float sky=smoothstep(13.,30.,-p.z);
  c=mix(vec3(l),c,1.097);
  c*=mix(vec3(1.035,1.022,1.037),vec3(1.06,1.015,1.016),atNight);
  c+=vec3(.0021,.0015,.009)*(1.-smoothstep(.0,.34,l))*(1.-.35*atNight);
  c=shoulder(max(c,vec3(0.)));c=pow(c,vec3(1.084,1.055,1.064));
  vec2 v=st*(1.-st);
  c*=.795+.205*pow(16.*v.x*v.y,.51);
  c+=vec3((grain-.5)*.0056);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`;function $d(i,t,e,n){let s=i.extensions.has("EXT_color_buffer_float")&&i.capabilities.maxSamples>0,r=()=>new Tt,a=r(),o=r(),l=r(),c=r(),u={type:Jn,minFilter:en,magFilter:en},h=new yn(1,1,{...u,depthTexture:new Ii(1,1,Zn),samples:n?0:Math.min(4,i.capabilities.maxSamples)}),f=new yn(1,1,{...u,depthBuffer:!1}),p=f.clone(),d=new pn({vertexShader:Kd,fragmentShader:O_,depthTest:!1,depthWrite:!1,uniforms:{image:{value:h.texture},axis:{value:c},passNo:{value:0}}}),x=new pn({vertexShader:Kd,fragmentShader:B_,depthTest:!1,depthWrite:!1,defines:{TAPS:n?9:16},uniforms:{negative:{value:h.texture},soft:{value:p.texture},depthMap:{value:h.depthTexture},pixel:{value:l},lens:{value:r()},closeClip:{value:e.near},farClip:{value:e.far},atNight:{value:0},focus:{value:0}}}),g=new Rs,m=new cs(-1,1,1,-1,0,1),_=new Be(new dn(2,2),x);g.add(_),_.frustumCulled=!1,i.info.autoReset=!1;function w(M,S,b){if(i.info.reset(),!s||S){i.render(t,e);return}i.getDrawingBufferSize(a),a.equals(o)||(o.copy(a),h.setSize(a.x,a.y),f.setSize(Math.ceil(a.x/4),Math.ceil(a.y/4)),p.setSize(f.width,f.height),l.set(1/a.x,1/a.y)),i.setRenderTarget(h),i.render(t,e),_.material=d,d.uniforms.image.value=h.texture,d.uniforms.passNo.value=0,c.set(1.42/f.width,0),i.setRenderTarget(f),i.render(g,m),d.uniforms.image.value=f.texture,d.uniforms.passNo.value=1,c.set(0,1.42/f.height),i.setRenderTarget(p),i.render(g,m);let E=e.projectionMatrix.elements;x.uniforms.lens.value.set(1/E[0],1/E[5]),x.uniforms.atNight.value=M?1:0,x.uniforms.focus.value=b?1:0,_.material=x,i.setRenderTarget(null),i.render(g,m)}return w}function k_(i){let t=Vs.clone();t.side=An;let e=new dn(1,1,44,14),n=e.attributes.position;for(let o=0;o<n.count;o++){let l=n.getX(o)+.5,c=.5-n.getY(o),u=Math.sin(c*ht*.68),h=Math.cos(Rn*l*6-c*.61);n.setXYZ(o,1.418+(l-.5)*(.645-.198*u)+.143*u,1.592-1.44*c+.038*h*c,.268+.053*h+c*.152+.012*Math.sin(13*l+3*c))}e.computeVertexNormals(),Ke(i,e,16308140,0,0,0,1,1,1,t),ae(i,Fe,[.911,1.61,.264],[1.808,1.61,.264],.017,Ie);for(let o=0;o<8;o++)ze(i,Fe,1.121+o*.085,1.593,.269,.043,.008,Ie,0,ht/2);let s=new dn(1,1,38,37),r=s.attributes.position,a=[];for(let o=0;o<r.count;o++){let l=r.getX(o)+.5,c=.5-r.getY(o),u=Math.min(1,c/.624),h=Math.max(0,(c-.624)/.376),f=ht*.5*Math.min(1,h*3),p=Math.sin(l*27+Math.sin(c*8)*.69)*.027+Math.cos(l*18+c*2)*.021,d=-.813+.726*l+Math.sin(c*8)*.011,x=.616+p*(1-h)+Math.sin(c*21)*.014*(1-h)-.155*(1-Math.cos(f))-h*.509-.036*Math.sin(ht*l),g=-.641+1.444*u+.198*Math.sin(f)+p*Math.sin(f);r.setXYZ(o,d,x,g),c>.998&&a.push([d,x,g])}s.computeVertexNormals(),Ke(i,s,13389867,0,0,0,1,1,1,t),a.forEach(([o,l,c],u)=>{u%2===0&&_e(i,Gs,[[o,l+.006,c],[o,l-.054,c+.003],[o+.018*Math.cos(u),l-.118,c-.011]],.0076,Vs,!1)});for(let o=0;o<12;o++)gt(i,8276783,-1.677+o*.304,.044,.899,.014,.024,Ie,8,ht/2)}function z_(i){let t=ai.radio,e=ai.reel,n=ai.ladder,s=ai.box;for(let u of[-1,1]){for(let f=-7;f<=7;f++){let p=Math.sqrt(.035344-(f*.0236)**2);ae(t,6181195,[.436*u-p,.29+f*.0236,.371],[.436*u+p,.29+f*.0236,.371],.0058,mt,5)}for(let f=0;f<2;f++){re(t,Fe,.629*u,.072+f*.568,.327,.014,.014,.01,Ie),re(e,Ve,.556*u,.054+.771*f,.285,.014,.014,.008,Ie),F(s,Ve,u*.59,.117+f*.554,.428,.132,.093,.026,.005,Ie);for(let p of[-1,1])gt(s,ge,u*.576+p*.031,.119+f*.554,.443,.011,.005,mt,7,ht/2)}for(let f=0;f<7;f++){let p=.089-f*.073;gt(n,Fe,u*.382,.186+.318*f,p+.08,.026,.013,Ie,9,ht/2)}F(n,ee,u*.382,.048,.12,.171,.093,.201,.017,mt);for(let f=0;f<9;f++){let p=-.83+1.66*f/8;ae(e,He,[u*.134+Math.sin(p)*.082,.153+Math.cos(p)*.082,.339],[u*.134+Math.sin(p)*.098,.153+Math.cos(p)*.098,.339],.0028,Ht,4)}ae(e,10235935,[u*.134,.16,.34],[u*.134+.038,.237,.34],.004,mt,6);let h=e.children.find(f=>f.name==="Spool "+u);ze(h,11179401,0,0,.049,.253,.008,Ie),gt(h,Fe,0,0,.072,.023,.054,Ie,12,ht/2)}for(let u=0;u<7;u++)F(t,u===5?on:ee,-.24+.082*u,.758,.136,.063,.059,.103,.009,mt);_e(e,ge,[[-.319,.517,.376],[-.203,.392,.374],[.203,.392,.374],[.319,.517,.376]],.007,Ht,!1);for(let u=0;u<6;u++)F(e,[ge,ge,Ve,je,Ve,on][u],-.204+u*.079,.068,.327,.06,.037,.072,.005,mt);let r=ai.crt;F(r,15380343,.061,.151,.477,.176,.022,.019);for(let u=0;u<4;u++)gt(r,9663579,-.266+u*.058,.197,.484,.02,.023,mt,10,ht/2);let a=r.children.find(u=>u.name==="Keys"),o=gn(768,256,(u,h,f)=>{let p=["ESC 1 2 3 4 5 6 7 8 9 0 - + \u2190","TAB Q W E R T Y U I O P [ ] |",'\u25C6 A S D F G H J K L : " \u21B5 \u21B5',"\u21E7 Z X C V B N M < > ? \u21E7 \u2191 \u25CF","\u2318 \u2325 \u25CF        \u2190 \u2193 \u2192 \u25C7"];u.fillStyle="#4f3229",u.font="bold 25px monospace",u.textAlign="center",u.textBaseline="middle",p.forEach((d,x)=>d.split(" ").forEach((g,m)=>u.fillText(g,(m+.5)*h/14,(x+.5)*f/5,32)))}),l=ri(o);l.transparent=!0,l.alphaTest=.28,l.depthWrite=!1,Te(a,l,0,.101,0,1.148,.39,0,-ht/2);let c=ai.disk;Te(c,xn("BUG.DSK","#f5e8c5","#443434",320,87),.005,.379,.342,.349,.106,0,-.144),Te(c,xn("HUSH  /  LOOP","#4f2b21","#eab978"),0,.105,.409,.494,.099);for(let u of[-1,1])gt(c,Fe,u*.283,.101,.409,.015,.021,mt,9,ht/2);Te(s,xn("\u5931 \u7269 \u62DB \u9818","#ffdda0","#532f29"),0,.292,.396,.391,.103,0,0,-.035),_e(i,je,[[2.341,1.111,-3.051],[2.636,2.449,-3.047],[1.467,2.973,-2.627]],.019,Ie,!1),_e(i,ee,[[1.362,2.821,-2.582],[1.477,3.007,-2.674],[1.714,2.86,-2.747],[2.549,2.438,-3.122],[2.326,1.051,-3.187]],.012,Ht);for(let u=0;u<9;u++)F(i,7816240,2.421+u*.0062,1.961+u*.029,-3.11,.155,.01,.039,0,Ie,0,0,-.189);_e(i,ge,[[1.721,1.169,-3.151],[2.799,.739,-2.887],[1.739,.293,-2.844],[.502,.487,-3.071],[-.46,.866,-3.008]],.022),_e(i,ge,[[1.302,.922,-2.611],[.926,.593,-2.59],[.276,.765,-2.608],[.045,.914,-2.575]],.018),_e(i,ge,[[-2.398,1.063,-2.267],[-2.24,1.86,-2.166],[-2.022,1.996,-2.105],[-1.918,1.979,-1.911]],.023),gt(i,2508105,-1.925,1.989,-1.943,.192,.116,mt,20,0,-.192,.464),re(i,16768118,-1.945,1.936,-1.942,.095,.067,.081,Cn),$e(i,16750645,-1.919,1.909,-1.912,.717,.652);for(let u=0;u<2;u++){let h=u*.297;F(i,u?Xe:He,-2.921+h,1.322,-2.361,.251,.532,.318,.035,mt),F(i,We,-2.921+h,1.378,-2.193,.166,.136,.03,.006)}}function Qd(i){let t=Pt(i,"Lived-in details",0,0,0,0,!1);k_(ai.bed),z_(t);for(let l of[-1,1]){for(let c=0;c<9;c++)gt(t,6963755,-2.392+c*.653,.941,-1.926,.013,.043,Ie,9,ht/2);for(let c=0;c<4;c++)re(t,Ve,2.556+l*.373,2.441+c*.108,-2.829,.011,.011,.009,Ie)}let e=Pt(i,"Record crate",2.786,0,-1.441,-.14,!1);ke(e,0,.001,0,1.26,.949);for(let l=0;l<7;l++){let c=-.215+.069*l,u=.673+.048*Math.cos(l*4),h=-.282+l*.056,f=Pt(e,"Record "+l,0,.381,c,0,!1);f.rotation.x=h,n(f,u,l)}function n(l,c,u){yi(l,Gr[u],0,0,0,.559,c,.057,.011),yi(l,We,0,0,.029,.471,c*.892,.004),gt(l,Gr[(u+1)%8],0,.059,.038,.178,.008,Ht,24,ht/2),gt(l,16766339,0,.059,.047,.036,.012,mt,16,ht/2)}let s=6656394;for(let l of[-.295,.295])for(let c=0;c<3;c++)yi(e,s,0,.079+c*.148,l,.799,.136,.036,.01,mt);for(let l of[-1,1])yi(e,je,.386*l,.224,0,.048,.456,.634,.008,mt);yi(e,Ve,0,.34,.33,.296,.104,.041,.014,Ie),yi(e,ge,0,.341,.351,.249,.049,.016);let r=-1.646,a=-2.386;gt(t,9986358,r,.289,a,.273,.557,Nn,16,0,0,1.12);for(let l=0;l<17;l++)ze(t,l%2?12026182:15119491,r,.048+l*.032,a,.27+.002*l,.0165,Vs,ht/2);for(let l=0;l<16;l++)ae(t,7357219,[r+.28*Math.sin(l*ht/8),.018,a+.28*Math.cos(l*ht/8)],[r+.314*Math.sin(l*ht/8),.589,a+.314*Math.cos(l*ht/8)],.011,Nn,5);gs(t,r,.56,a,.826,3);for(let l=0;l<2;l++)gt(t,4618603,.436+l*.083,1.479,-2.971,.044,.686,mt,8,0,l?-.087:.095),gt(t,Fe,.436+l*.083,1.842,-2.971,.037,.059,Ie,8);gt(t,4814449,.472,1.279,-2.954,.155,.452,Ie),ze(t,jd,.472,1.501,-2.954,.16,.021,Ie,ht/2);for(let l=0;l<2;l++)ze(t,jd,.472,1.234+l*.167,-2.954,.153,.011,Ie,ht/2);let o=ai.books;yi(o,1537392,0,1.078,0,.682,.093,.456,.022,mt),Te(o,xn("FIELD NOTES","#175952","#ffc57e"),0,1.129,-.044,.48,.122,0,-ht/2),yi(o,Fe,.269,1.138,0,.022,.021,.45),Pn(t,.047,1.36,-3.08,.569,13138757,!0);for(let l=0;l<3;l++){let c=-1.45+.111*l;_e(t,5859627,[[c,1.684,-3.166],[c-.044,2.182,-3.213],[c-.129,2.634+l*.067,-3.138]],.011,Ht);for(let u=0;u<6;u++){let h=u%2?-.094:.094;re(t,[5604146,8953908,6452514][(u+l)%3],c-.052+h,1.835+u*.149+l*.046,-3.096+.065*Math.sin(u),.118,.16,.045,Ht,h*6,.202)}}for(let l=0;l<6;l++){let u=-2.777+(l>>1)*.926+(l%2?-.258:.244);yi(t,14529392,-3.525-.205,3.501,u,.008,.057,.075,0,Nn,0,0,.052)}for(let l=0;l<5;l++){let c=l*.173;yi(t,ge,2.553,1.964+c*.039,-3.304,.053,.037,.028,0,Ht),yi(t,11954233,2.552,2.011,-3.184,.071,.043,.36,0,Nn,0,.781)}_e(t,ee,[[-2.97,.059,1.874],[-3.313,.027,1.612],[-3.149,.029,.041],[-2.86,.071,-.794],[-2.817,.917,-1.274]],.014)}var jd=11703147,yi=F;function tp(i){let t=Pt(i,"junction",3.68,.965,.321,-1.297);ke(t,0,-.965,0,2.22,1.422),F(t,He,0,-.156,0,1.92,.135,1.097,.035,Nn),F(t,In,0,-.079,0,1.883,.077,1.082,.021,Nn);for(let d of[-1,1]){for(let x of[-.401,.401])F(t,He,d*.756,-.592,x,.089,.769,.09,.008,Nn),F(t,Xe,d*.756,-.878,x,.113,.171,.118,.008,mt);F(t,In,d*.756,-.537,0,.088,.087,.892,0,Nn),ae(t,Xe,[d*.78,-.188,.406],[d*.78,-.903,-.356],.027)}F(t,In,0,-.667,0,1.655,.078,.779,.014,Nn);for(let d=0;d<6;d++){let x=[4206118,je,13665342,8606563,12013870,je][d],g=-.532+d*.137;F(t,x,g,-.441,.074,.124,.353,.498,.012,Ht),F(t,We,g,-.425,.329,.071,.134,.012)}Te(t,xn("HKMU   /   \u8857 \u53E3 \u5BE6 \u9A57","#244743","#ffdd97",432,62),0,-.155,.558,.908,.111);for(let d of[-.716,.716])gt(t,Fe,d,-.155,.56,.039,.027,Ie,16,ht/2);F(t,4541281,0,-.031,0,1.862,.053,1.025,.006);for(let d=0;d<15;d++)for(let x of[-.394,.394])F(t,12170662,(d-7)*.123,.019,x,.121,.058,.222,.004),F(t,15114803,(d-7)*.123,.006,x*.67,.118,.008,.018);for(let d=0;d<8;d++)F(t,16768893,0,.004,-.215+.061*d,.498,.01,.036);for(let d=0;d<4;d++)for(let x of[-1,1])F(t,16772780,x*(.378+.147*d),.002,0,.079,.01,.014);for(let d=0;d<7;d++){let x=[-.811,-.667,-.536,.476,.603,.725,.83][d],g=[.429,.293,.468,.233,.439,.535,.283][d];F(t,[4819591,14336934,11955288,5399927,15971436,5993088,11715501][d],x,.045+g*.5,-.444,.113,g,.102,.004);for(let m=0;m<g*16-.2;m++)for(let _ of[-1,1])F(t,(d+m+_)%3?4078419:16763248,x+.024*_,.071+m*.059,-.391,.028,.029,.008,0,Vt)}for(let d of[-1,1]){gt(t,7623736,d*.764,.148,.398,.018,.23,mt,7),re(t,6716985,d*.764,.297,.398,.095,.144,.087),re(t,7903825,d*.692,.265,.407,.065,.09,.062),F(t,3231836,d*.319,.22,-.316,.023,.374,.022),F(t,ee,d*.319,.394,-.316,.126,.23,.103,.019);for(let x=0;x<2;x++)gt(t,ge,d*.319,.35+.091*x,-.255,.046,.036,mt,16,ht/2)}let e=Pt(t,"Crossing allowed",0,0,0,0,!1),n=Pt(t,"Wait here",0,0,0,0,!1);for(let d of[-1,1])for(let[x,g,m]of[[e,.349,3014519],[n,.44,16720914]])gt(x,m,d*.319,g,-.23,.036,.026,x===e?ms:Cn,20,ht/2),$e(x,m,d*.319,g,-.19,.19,.848);let s=Pt(t,"Kowloon taxi",-.565,0,.125,0,!1);F(s,12135716,0,.081,0,.392,.098,.174,.022,mt),F(s,2307403,.014,.145,0,.224,.067,.161,.021),F(s,14603721,.014,.183,0,.195,.031,.171,.011,mt),F(s,16776139,.014,.222,0,.089,.045,.042,.009),Te(s,xn("TAXI","#fff6cb","#900d06",145,60),.014,.219,.022,.068,.026);for(let d of[-1,1]){F(s,15291436,.024,.142,d*.081,.019,.062,.011),F(s,16764263,0,.072,d*.09,.37,.009,.009);for(let x of[-1,1])gt(s,ee,x*.12,.049,d*.081,.047,.04,Ht,12,ht/2);F(s,16772005,.198,.092,d*.059,.01,.034,.04,.003,Cn)}let r=Pt(t,"Works",0,0,0,0,!1);for(let d of[-1,0,1]){let x=.061*d;F(r,ge,x,.015,0,.059,.017,.059),gt(r,15161640,x,.069,0,.026,.108,Ht,9,0,0,.206),gt(r,We,x,.069,0,.018,.023,Ht,9,0,0,.77)}let a=Pt(t,"Pedestrian",0,.05,.398,0,!1);ke(a,0,0,0,.151,.121);let o=[-1,1].map(d=>{let x=Pt(a,"Boot",.018*d,.031,0,0,!1);return F(x,ee,0,-.011,0,.024,.043,.037,.006),x});gt(a,16755464,0,.084,0,.045,.092,Ht,10,0,0,.571),re(a,16760584,0,.154,0,.058,.058,.055),re(a,ge,0,.149,.029,.043,.037,.03);let l=!1,c=!1,u=0,h=0;function f(d,x){(c!==x||l!==d)&&(u=h=0),l=d,c=x,n.visible=!d,e.visible=d,r.visible=x}function p(d,x){let g=x?1:0;l?u=(u+d*.202*g)%1:h=(h+d*.4*g)%1;let m=Math.max(0,Math.min(1,(u<.5?u:1-u)*2.43-.094));a.position.z=.388-.776*m,a.position.x=c?.183*Math.min(1,Math.sin(Math.PI*m)*1.175):0,a.position.y=Math.max(.013,.046-.033*Math.max(0,(.308-Math.abs(a.position.z))/.069)),a.rotation.y=(u<.5?ht:0)-(c?.57*Math.cos(ht*m):0),o.forEach((_,w)=>_.rotation.x=l&&m>0&&m<1?Math.sin(u*Rn*9+w*ht)*.583:0),s.position.x=l?-.578:-.696+1.404*h}return f(!1,!1),p(0,!1),{tick:p,switchState:f}}function ep(i,t){return gn(256,1024,(n,s,r)=>{let a=i?["#18243d","#1f284b","#22335d","#192747","#283150"]:["#5a5175","#796580","#524d6c","#635374","#474463"];n.fillStyle=a[t],n.fillRect(0,0,s,r);for(let o=0;o<22;o++){let l=o*46.6;n.fillStyle=i?"#131729":"#3c35515c",n.fillRect(0,l+38,s,5);for(let c=0;c<5;c++){let u=5+c*51.3;n.fillStyle=i?"#293154":"#a87d86",n.fillRect(u-2,l+2,45,31),n.fillStyle=i?"#0b132e":"#392e4f",n.fillRect(u,l+3,41,29);let h=Ft()<(i?.65:.44);for(let f=0;f<3;f++){let p=h?["#ffad5b","#f78f55","#ffe499","#faaf64","#fdd481","#ffecbc","#ffe19b","#7ce5e3"]:i?["#141b32","#0d1935","#202142","#1a3357"]:["#504764","#41334f","#292640","#463253","#867087"];n.fillStyle=p[Math.floor(Ft()*p.length)],n.fillRect(u+2+f*13,l+6,11,24),Ft()<.5&&(n.fillStyle="#1216335e",n.fillRect(u+2+f*13,l+6,11,10))}n.fillStyle="#1a173688",n.fillRect(u,l+11,41,3),Ft()<.42&&(n.fillStyle="#2b233a",n.fillRect(u+6,l+28,22,14),n.fillStyle=i?"#343455":"#927783",n.fillRect(u+6,l+27,22,12),n.fillStyle="#0e133999",n.fillRect(u+8,l+28,10,9))}}for(let o=0;o<4;o++)n.fillStyle=i?"#131733":"#806172",n.fillRect(o*77,0,4,1024)})}function np(i){let t=new Be(new Ls(188,36,18),new pn({side:Mn,depthWrite:!1,uniforms:{night:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float night;float h(vec2 p){return fract(4937.217*sin(dot(p,vec2(89.3,24.1))));}float n(vec2 p){vec2 a=floor(p);vec2 b=fract(p);b=b*b*(3.-2.*b);return mix(mix(h(a),h(a+vec2(1,0)),b.x),mix(h(a+vec2(0,1)),h(a+1.),b.x),b.y);}void main(){vec3 v=normalize(d);float a=v.y;float s=length(v-normalize(vec3(-.344,.119,-1.)));vec3 c=mix(vec3(1.05,.37,.114),vec3(.78,.247,.381),smoothstep(.003,.122,a));c=mix(c,vec3(.084,.063,.292),smoothstep(.085,.347,a));vec2 p=vec2(atan(v.x,v.z)*8.,a*55.);float f=n(p)*.6+n(p*2.)*.24+n(p*4.)*.16;c=mix(c,vec3(.258,.104,.344),.706*smoothstep(.54,.67,f));c+=vec3(.46,.15,.018)*exp(-s*3.);c+=vec3(3.74,2.8,1.61)*(1.-smoothstep(.029,.032,s));vec3 m=mix(vec3(.075,.089,.255),vec3(.009,.012,.075),smoothstep(-.17,.28,a));m+=vec3(.33,.46,.59)*max(0.,1.-s*4.)*.36;m+=vec3(.99,.92,.65)*(1.-smoothstep(.015,.016,s));float mountain=n(vec2(p.x*.75,2.))*.096+n(vec2(p.x*2.,0.))*.034+n(vec2(p.x*6.,7.))*.011-.013;c=mix(vec3(.22,.101,.215),c,smoothstep(mountain-.005,mountain,a));m=mix(vec3(.026,.025,.095),m,smoothstep(mountain-.005,mountain,a));gl_FragColor=vec4(mix(c,m,night),1.);
#include <colorspace_fragment>
}`}));t.renderOrder=-50,i.add(t);let e=Pt(i,"Harbour lights",0,0,0,0,!1),n=Array.from({length:5},(_,w)=>{let M=ep(!1,w),S=ep(!0,w);return{a:M,b:S,m:new nn({map:M})}}),s=new kn(1,1,1),r=s.attributes.uv;for(let _=8;_<16;_++)r.setXY(_,.01,.001);function a(_,w,M,S,b,E,v){if(w<-20&&Math.abs(_-2.7-(w-3.4)*.344)<3.91&&(b=Math.min(b,2.54)),Ke(e,s,16777215,_,(E+b)*.5,w,M,b-E,S,n[v].m),F(e,6247019,_,b,w,M+.066,.19,S+.066,0,Vt),Ft()<.84){F(e,4999270,_,b+.445,w,M*.56,.89,S*.48,0,Vt),Ft()<.39&&(gt(e,5653348,_,b+1.427,w,.037,1.497,Vt,6),gt(e,16732488,_,b+2.187,w,.068,.132,Vt,6));for(let A=0;A<3;A++)F(e,8482950,_+M*.3-A*M*.3,b+.21,w+S*.332,M*.163,.383,.36,0,Vt)}}for(let _=0;_<3;_++){let w=[28,47,89][_];for(let M=0;M<w;M++){let S=M*Rn/w+.04*Ft(),b=[25,39,73][_]+Ft()*5;if(Math.min(S,Rn-S)<.72&&_<2)continue;let v=2.45+Ft()*2.54,A=_===2?-4+Ft()*9:-6+Ft()*13;a(-Math.sin(S)*b,-Math.cos(S)*b,v,v*.87,A,A-23-Ft()*7,Math.floor(Ft()*5))}}for(let _=0;_<17;_++){let w=.86+_*.32,M=14.9+Ft()*6.6;a(-Math.sin(w)*M,-Math.cos(w)*M,2.877,3.124,(_===0?1.05:Ft()*4.7)-3.38,-17,Math.floor(Ft()*5))}let o=Pt(i,"Kowloon promenade",0,0,0,0,!1);for(let _=0;_<29;_++){let w=(_-14)*3.87,M=-54-Ft()*3.2+Math.abs(w)*.31,S=2.265+Ft()*1.53,b=-7+Ft()*5.424+(_===13?5:0);a(w,M,S,3.18,b,b-17,Math.floor(Ft()*5)),_===13&&ae(e,10987988,[w,b,M],[w,b+2.67,M],.083,Vt),F(e,5259353,w,-9.795,M+2.42,4,.755,2,0,Vt);for(let E=0;E<7;E++)F(o,E===3?16749645:16770976,w-1.37+E*.46,-9.319,M+3.307,.24,.188,.106,0,Vt)}let l=Pt(i,"Lower streets",0,0,0,0,!1);F(l,3748169,0,-9.78,22,93,1,74,0,Vt),F(l,7169392,0,-9.25,0,10.518,.256,9.485,0,Vt);for(let _ of[-1,1])F(l,5720408,0,-9.186,_*5.773,27,.214,2.17,0,Vt),F(l,5720408,_*6.246,-9.185,0,2.152,.214,27,0,Vt);for(let _=-7;_<=7;_++)for(let w=-3;w<=6;w++){if(Math.abs(_)<=1&&Math.abs(w)<=1)continue;let M=_*4.66,S=w*4.51,b=-8.34+Ft()*2.96;Math.hypot(M,S)<13||a(M,S,3.38+Ft()*.734,3.53,b,b-17,Math.floor(Ft()*5))}for(let _=0;_<9;_++)for(let w of[-1,1])F(l,11241321,w*6.235,-9.063,-8.43+_*1.92,.055,.042,.894,0,Vt),F(l,10781028,-8.43+_*1.92,-9.064,w*5.75,.894,.035,.056,0,Vt);for(let _=0;_<12;_++){let w=_%2?5.724:-6.65,M=(_%2?_-5:_-6)*3.484;F(l,[15160386,16364390,6727852,15104323][_%4],w,-8.967,M,.41,.232,.917,0,Vt),F(l,4408154,w,-8.791,M,.357,.147,.495,0,Vt),F(l,16772521,w,-8.943,M+.469,.38,.052,.05,0,Vt)}function c(_,w,M,S,b,E=!1){let v=M*.85;Ke(e,s,16777215,_,S-9.31,w,M,18.62,v,n[b].m);for(let A=0;A<4;A++)F(e,5851496,_-M*.5+A*M/3,S-8,w+v*.5,.067,16,.123,0,Vt);for(let A=0;A<4;A++)F(e,9401218,_,S-.18-A*3.39,w,M+.082,.094,v+.106,0,Vt);if(F(e,4604518,_,S+.21,w,M*.62,.448,v*.792,0,Vt),F(e,6774912,_-M*.118,S+.52,w,M*.259,.234,v*.391,0,Vt),gt(e,5326947,_-.21,S+.84,w,.025,1.49,Vt,5),gt(e,16724501,_-.21,S+1.64,w,.052,.116,Cn,7),E){for(let A of[-1,1])F(e,9559806,_+A*M*.47,S-2,w+v*.5+.076,.047,4.17,.071,0,ms);for(let A=0;A<4;A++)F(e,16692842,_,S-A*.154,w+v*.5+.072,M*.962,.04,.064,0,Cn)}}c(-10.4,-13.18,3.47,7.48,2),c(-7.41,-16.329,2.42,5.071,0),c(.883,-14.125,2.71,5.783,3),c(3.584,-11.822,2.253,7.521,4),c(6.453,-12.695,2.882,3.75,1),c(-3.052,-22.2,1.743,4.035,3,!0),c(-9.724,-27.791,1.655,3.753,4,!0);for(let _=0;_<28;_++){let w=-35+2.481*_,M=-34+_%3*1.793,S=.73+1.537*(1+Math.cos(_*4.789));c(w,M,1.816,S,_%5,_%6===0)}let u=new Be(new dn(212,212),new nn({color:7365530}));u.position.y=-10,u.rotation.x=-ht/2,i.add(u);let h=Pt(i,"Wake",0,0,0,0,!1);for(let _=0;_<1370;_++){let w=-18-Ft()*56,M=w*.32+(Ft()-.5)*(_%2?8:74);F(h,_%2?16757626:10060732,M,-9.91,w,Ft()*2,.037,.094,0,Vt)}let f=Pt(i,"Ferry",-11,-9.74,-36,0,!1);F(f,2700880,0,0,0,4.3,.39,1.13,.13,Vt),F(f,16755796,0,.41,0,3.627,.424,.97,0,Vt),F(f,5784927,0,.662,0,3.623,.122,1.12,0,Vt);for(let _=0;_<8;_++)F(f,6767452,-1.57+_*.45,.41,0,.16,.426,1.02,0,Vt);let p=[];for(let _=0;_<750;_++){let w=Ft()*26-13,M=Ft()*26-13;if(Math.abs(w)<4.82&&Math.abs(M)<4.139)continue;let S=Ft()*18-5;p.push(mn(w,S,M),mn(w+.026,S-.194,M-.009))}let d=new ma(new Oe().setFromPoints(p),new Tr({color:11324154,transparent:!0,opacity:.253,depthWrite:!1}));i.add(d);let x=new ua(14260131,.0105);i.fog=x;let g=new Oe().setFromPoints(Array.from({length:2400},()=>{let _=Ft()*Rn,w=Ft()*1.2-.16;return mn(146*Math.sin(_)*Math.cos(w),146*Math.sin(w),146*Math.cos(_)*Math.cos(w))})),m=new ga(g,new Ar({size:.197,fog:!1,color:16774093}));return i.add(m),{sky:t,boat:f,rain:d,change(_){d.visible=_&&!matchMedia("(prefers-reduced-motion: reduce)").matches,t.material.uniforms.night.value=_?1:0,m.visible=_,h.visible=!0,x.color.set(_?5065607:12159908),u.material.color.set(_?1847906:7692439);for(let{a:w,b:M,m:S}of n)S.map=_?M:w}}}function ip(i){let t=new ec({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Fs,t.shadowMap.autoUpdate=!1;let e=new Rs,n=du(e,"Stanley GUO \u2022 Rooftop Radio"),s=new un(37,1,.039,240),r=matchMedia("(pointer:coarse)").matches,a=[hu(!1),hu(!0)],o=new wa(16771839,16100252,1.487),l=new Ns(16768683,2.181),c=new Ns(10858495,.935);c.position.set(-1.5,4.6,4.75),l.position.set(7,6.34,-4.87),l.castShadow=!0;let u=new gi(16759648,1.91,5.2,1.65);u.position.set(.59,3.434,1.215),e.add(u);let h=l.shadow;h.mapSize.setScalar(r?1024:2048),Object.assign(h.camera,{left:-7.6,right:7.6,bottom:-7,top:7,near:.5,far:28}),h.camera.updateProjectionMatrix(),h.normalBias=.013,h.bias=-19e-5,h.radius=3.1;let f=new Ns(16764046,1.045);f.position.set(7,2.87,5.8),e.add(f),e.add(o,l,c,l.target);let{arc:p,tank:d,plane:x}=Vd(n),{signal:g,latch:m}=Gd(n),_=Hd(n),{reels:w,dial:M,live:S}=Yd(n),b=Zd(n),E=Jd(n),v=np(e);Qd(n);let A=tp(n);kd(),n.updateMatrixWorld(!0);function R(K,$,st,et,At,Et,le,te){let Bt=new Aa(16761447,le,4.25,te,.67,1.9);Bt.position.set(K,$,st),Bt.target.position.set(et,At,Et),Bt.castShadow=!0,Bt.shadow.mapSize.setScalar(r?512:1024),Bt.shadow.bias=-31e-5,Bt.shadow.normalBias=.0052,Bt.shadow.radius=2.2,Bt.shadow.camera.near=.05,e.add(Bt,Bt.target)}R(1.234,2.551,-2.51,.63,1.055,-2.119,6.7,.827),R(-2.007,1.941,-1.923,-1.98,1.069,-1.585,2.75,1.035);let L=new gi(16748590,1.468,2.37,1.65);L.position.set(-2.955,1.441,2.313),e.add(L);let I=new gi(5105402,.416,1.33,1.716);I.position.set(1.494,1.825,-1.773),e.add(I);let B=$d(t,e,s,r),P=!1,k=!1;b.p.traverse(K=>{K.castShadow=!1});function V(K=!1,$=!1,st=0){d.visible=!$,p.visible=$,x.visible=K,_.visible=K&&!$,m.visible=st>=2,P=K,k=$,e.environment=a[Number(K)],e.environmentIntensity=K?.538:.718,o.color.set(K?8167423:14015487),o.groundColor.set(K?9721502:13536918),o.intensity=K?.695:.891,u.intensity=K?4.6:2.29,f.intensity=K?.313:1.019,c.intensity=K?.594:.792,l.color.set(K?8101119:16761472),l.intensity=K?1.488:3.756,c.color.set(K?11627263:8951551),v.change(K),t.shadowMap.needsUpdate=!0}let Z=(K=!1)=>{v.sky.position.copy(s.position),B(P,k,K)};return V(),{scene:e,root:n,renderer:t,camera:s,kid:b,laundry:E,reels:w,dial:M,live:S,signal:g,placement:ai,bay:v,street:A,draw:Z,state:V}}var Ha={cup:[.4,1.292,-2.21,.1,.224,2.25],junction:[3.68,1.176,.321,-1.297,.678,3.62],mast:[-3.95,4,2.38,1.08,.198,5],star:[-3.31,2.015,2.502,1.3,.171,3.46],door:[-3.28,1.36,.947,1.38,.182,5.55],box:[-2.458,.52,2.381,1.35,.367,3.775],ladder:[-1.94,1.32,-.24,1.1,.207,5.68],bed:[-2.44,2.705,-1.757,1.28,.104,4.87],reel:[-2.383,1.658,-1.392,1.048,.2,3.12],vr:[-1.612,1.31,-2.173,.409,.31,2.304],radio:[-.281,1.428,-2.394,.374,.207,3.27],photos:[-.441,1.079,-2.081,.13,1.045,2.23],window:[.383,2.673,-3.244,.343,.093,5.24],crt:[1.49,1.845,-2.096,.01,.159,3.78],disk:[2.699,1.525,-2.092,.21,.482,2.287],books:[3.73,.875,3.253,.405,.623,2.597],clothes:[4.845,1.055,1.679,1.687,.071,5.802],tank:[3.915,1.92,-2.311,.704,.239,5.334],arcade:[3.757,2.027,-2.335,-.29,.189,4.726],kid:[.22,1.021,.725,.18,.089,3.4]},fc={cup:[.4,-1.2],junction:[2.4,.621],star:[-1.89,2.23],mast:[-1.878,2.76],box:[-1.948,1.853],door:[-2.183,.891],ladder:[-1.25,.218],bed:[-1.375,-.566],reel:[-1.32,-1.163],vr:[-.93,-1.489],photos:[-.562,-1.291],radio:[-.192,-1.467],window:[.556,-1.433],crt:[1.97,-1.42],disk:[2.066,-.91],books:[3.061,2.746],clothes:[3.994,1.68],tank:[2.419,-.703],arcade:[2.397,-.78]},Xs=(i,t,e)=>Math.max(t,Math.min(e,i)),dc=[[-2.29,.51],[-1.31,-1.514],[2.989,-1.514],[4.107,-.643],[4.107,2.439],[2.871,3.46],[-2.06,3.46]];function pc(i,t){for(let s=0;s<dc.length;s++){let[r,a]=dc[s],[o,l]=dc[(s+1)%dc.length],c=o-r,u=l-a,h=((t-a)*c-(i-r)*u)/(c*c+u*u);h<0&&(i+=h*u,t-=h*c)}let e=i-1.244,n=t+1.223;return Math.abs(e)<.618&&n<.623&&(t=Math.max(t,Math.sqrt(.623**2-e*e)-1.223)),[i,t]}function sp(i){let t=0,e=0,n=null,s="",{p:r,arms:a,legs:o,torso:l,head:c}=i.kid;function u(h,f,p,d,x,g,m,_){let w=r.position.x,M=r.position.z,S="",b=(m?2.005:3.534)*h;if(d||x){n=null;let R=b/Math.max(1,Math.hypot(d,x));[w,M]=pc(w+(d*Math.cos(p)+x*Math.sin(p))*R,M+(x*Math.cos(p)-d*Math.sin(p))*R)}else if(n){let[R,L,I]=n,B=Math.hypot(R-w,L-M),P=Math.min(1,b/Math.max(1e-4,B));B<=b+.021||g?([w,M]=pc(R,L),n=null,S=I):[w,M]=pc(w+(R-w)*P,M+(L-M)*P),n&&!m&&Math.hypot(w-r.position.x,M-r.position.z)<.002&&h>.001&&(w=r.position.x+Math.sign(R-r.position.x)*b,M=-.587)}m&&(M<1.669&&w>2.626&&(r.position.z>1.669&&r.position.x>2.626?M=1.67:w=2.624),M<-1.011&&w>2.126&&(w=2.126)),m&&n&&Math.hypot(w-r.position.x,M-r.position.z)<7e-4&&(n=null);let E=Math.hypot(w-r.position.x,M-r.position.z),v=R=>r.rotation.y+=Math.atan2(Math.sin(R-r.rotation.y),Math.cos(R-r.rotation.y))*(1-Math.exp(-h*18));E>1e-4&&v(Math.atan2(w-r.position.x,M-r.position.z)),m&&v(p+ht),r.position.set(w,.055,M),Ha.kid[0]=w,Ha.kid[2]=M,Ha.kid[3]=r.rotation.y+.443,e+=E*7.37,t+=((E>1e-4?1:0)-t)*(1-Math.exp(-h*24)),a.forEach((R,L)=>{R.rotation.x=(L?1:-1)*Math.sin(e)*t*.525,o[L].rotation.x=-R.rotation.x}),l.position.y=.648+(g?0:.008*Math.cos(f*2.7)+Math.abs(Math.sin(e))*.053*t),c.rotation.y=g?0:Math.sin(f*.747)*.109,s="";let A=1.08;for(let R in fc){if(!i.placement[R].visible)continue;let[L,I]=fc[R],B=Math.hypot(L-w,I-M);B<A&&(s=R,A=B)}return S&&_(S),E>0||t>.01}return{update:u,stop(){n=null},reset(){n=null,r.position.set(2.763,.055,3.386),r.rotation.y=3.5},go(h){fc[h]&&(n=[...fc[h],h])},walk(h,f){n=[...pc(h,f),""]},get near(){return s},get going(){return!!n}}}/*!
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/function rp(i,t){let e=ip(i),{camera:n,root:s,renderer:r,kid:a}=e,o=sp(e);e.state(!0),e.dial("ON AIR");let l=G=>document.querySelector(G),c=l("#joystick"),u=l("#target"),h=l("#itemName"),f=l("#perspective"),p=l("#room"),d=matchMedia("(prefers-reduced-motion: reduce)"),x=matchMedia("(pointer:coarse)").matches,g=!x&&!!i.requestPointerLock,m=new Ea,_=new Tt,w=mn(),M=[];for(let[G,q,lt,ut,it,Mt,dt]of[["star",0,0,.009,1.065,1.11,.08],["ladder",0,1.349,-.186,.745,1.936,.13],["cup",.055,.188,0,.525,.412,.355]]){let Yt=new Be(new kn(it,Mt,dt));Yt.position.set(q,lt,ut),Yt.material.visible=!1,e.placement[G].add(Yt)}s.traverse(G=>{if(!G.isMesh||G.userData.helper)return;let q=G;for(;q&&!q.userData.pick;)q=q.parent;G.userData.hit=q?.userData.pick||"",M.push(G)});function S(G){for(;G;G=G.parent)if(!G.visible)return!1;return!0}function b(G,q){return _.set(G/E*2-1,1-q/v*2),m.setFromCamera(_,n),m.intersectObjects(M,!1).find(ut=>S(ut.object))?.object.userData.hit||""}let E=0,v=0,A=0,R=!1,L=.775,I=.086,B=1,P="",k=!0,V=0,Z=0,K=0,$=0,st=0,et=0,At=-1,Et=!g,le=!1,te=!1,Bt=-5e3,Q=!1,nt=0,_t=0,kt=0,yt=0,Kt=0,Pe=!1,Qt=0,oe=0,ve="",zt=null,we=mn(),ce=mn(),xe=mn(),pe=new Set,qt=()=>!!document.pointerLockElement&&document.pointerLockElement===i,N=(G=850)=>V=Math.max(V,performance.now()+G);function Ge(){pe.clear(),Z=K=nt=_t=st=0,te=!1,zt=null,At=-1,c.firstElementChild.style.transform="",o.stop(),ct("")}function he(){le=!1,qt()&&(Q=!0,document.exitPointerLock()),Ge()}function C(){p.classList.toggle("aiming",qt()),f.innerHTML=qt()?"<kbd>WASD</kbd> \u884C\u8D70\u3000<kbd>E</kbd> \u4E92\u52D5\u3000<kbd>Esc</kbd> \u91CB\u653E\u6ED1\u9F20":x?"\u5DE6\u624B\u79FB\u52D5\u3000\u53F3\u624B\u6ED1\u52D5\u8F49\u8EAB":Et?"\u62D6\u52D5\u8F49\u8EAB\u3000<kbd>WASD</kbd> \u884C\u8D70":"\u9EDE\u64CA\u5834\u666F\u74B0\u9867\u3000<kbd>WASD</kbd> \u884C\u8D70",u.hidden=!qt()}function y(){if(!(!le||qt())){if(le=!1,performance.now()-Bt<1800){t.notify("\u525B\u9000\u51FA\u4E86\u8996\u89D2\u9396\u5B9A\uFF0C\u7B49\u4E00\u79D2\u518D\u9EDE\u5C31\u884C\u3002");return}Et=!0,C(),t.notify("\u700F\u89BD\u5668\u64CB\u4F4F\u4E86\u6ED1\u9F20\u9396\u5B9A\uFF0C\u76F4\u63A5\u6309\u4F4F\u62D6\u66F3\u756B\u9762\u4E5F\u80FD\u8F49\u8EAB\uFF08\u6309 F \u53EF\u91CD\u8A66\uFF09\u3002")}}function H(){if(qt()){he();return}if(!(!g||t.blocked()||le)){le=!0,Q=!1;try{i.requestPointerLock()?.catch?.(y)}catch{y()}}}document.addEventListener("pointerlockchange",()=>{if(qt()){if(!le||t.blocked()||document.hidden){he();return}Et=!1,i.focus({preventScroll:!0}),Pe=!0}else Bt=performance.now(),!Q&&!t.blocked()&&t.catchCursor(),Q=!1,Ge();le=!1,C(),N()}),document.addEventListener("pointerlockerror",y);function Y(){E=i.clientWidth,v=i.clientHeight,!(!E||!v)&&(n.aspect=E/v,r.setPixelRatio(Math.min(devicePixelRatio,x?1.52:1.68,Math.sqrt((x?99e4:211e4)/(E*v)))),r.setSize(E,v,!1),N())}function D(G=""){(G==="overview"||G==="crossing"||G==="reverse"||G==="desk"&&qt())&&he(),P==="reverse"&&G!=="reverse"&&(a.p.position.copy(at),a.p.rotation.y=ot),G==="reverse"&&P!=="reverse"&&(at.copy(a.p.position),ot=a.p.rotation.y),P=G,a.p.visible=["reverse","overview"].includes(P),p.classList.toggle("closeView",!!P),c.hidden=P==="reverse"||P==="crossing",N(1350)}let at=mn(),ot=0;function j(){D(),Ge(),o.reset(),I=.086,L=E/v<.91?.39:.775,B=1,N(1e3)}function tt(G,q){P&&P!=="overview"&&(L=kt,I=yt,D()),P==="overview"?(ft-=G*.005,Rt=Xs(Rt+q*.005,.04,1.23)):(L-=G*(x?.0054:.00252)*B,I=Xs(I+q*(x?.00464:.00241)*B,-1.29,1.415)),N(390),Pe=!0}document.addEventListener("mousemove",G=>{qt()&&!t.blocked()&&(G.movementX||G.movementY)&&tt(G.movementX,G.movementY)});let ft=.715,Rt=.39;function xt(G,q){let lt=L,ut=I,it=E/v,Mt=it<.86,dt=Math.max(52.5,Math.min(86,360/ht*Math.atan(1.11/it)))*B;ce.copy(a.p.position),ce.y=1.806+(d.matches?0:Math.sin(et)*.018*st);let Yt=(Bn,Ms,Ni)=>{lt=Math.atan2(ce.x-Bn,ce.z-Ni),ut=Math.atan2(ce.y-Ms,Math.hypot(ce.z-Ni,ce.x-Bn))},$t=(Bn,Ms)=>360/ht*Math.atan(.5*Math.max(Bn/it,Ms)/Math.max(.1,xe.distanceTo(ce)));if(P==="overview"&&(ce.set(14.45*Math.sin(ft)*Math.cos(Rt),1.57+14.45*Math.sin(Rt),14.45*Math.cos(ft)*Math.cos(Rt)),lt=ft,ut=Rt,dt=360/ht*Math.atan(.5*Math.max(13.3/it,8.88)/14.45)),(P==="desk"||P==="cup"||P==="aerial")&&(P==="desk"?(ce.set(Mt?-.36:.43,1.99,Mt?.27:.075),xe.set(Mt?1.04:.88,1.61,-2.176),dt=$t(Mt?2.05:3.59,Mt?2.86:2.13)):P==="cup"?(ce.set(.699,1.59,-1.235),xe.set(.476,1.353,-2.19),dt=$t(Mt?.88:1.82,1.13)):(ce.set(.94,1.877,-.934),xe.set(-.178,1.752,-2.4),dt=$t(2.4,2.02)),Yt(xe.x,xe.y,xe.z)),P==="window"&&(ce.set(-.5,2.58,-2.81),Yt(-1.55,2.38,-7.92),dt=Mt?83:61),P==="crossing"&&(ce.set(1.748,2.989,.808),xe.set(3.68,1.145,.32),Yt(xe.x,xe.y,xe.z),dt=$t(Mt?2.76:3.3,2.23),Mt?ut+=.232:lt-=.259),P==="reverse"){let Bn=q.reverse??0,Ms=(Mt?.31:.11)+Bn*(Mt?.93:1.85);a.p.position.set(Ms,.053,.235),a.p.rotation.y=Bn<1?ht*.5:ht,a.legs.forEach((Ni,bs)=>Ni.rotation.x=Bn>=1?0:Math.sin(29*Bn+bs*ht)*.53),a.arms.forEach((Ni,bs)=>Ni.rotation.x=-a.legs[bs].rotation.x),a.torso.position.y=.648+(Bn>=1?0:Math.abs(Math.sin(29*Bn))*.055),ce.set(1.21,1.65,-2.005),Yt(.95+(q.follow||0)*.35,1.04,0),dt=Mt?75:52}let ln=k||d.matches?1:1-Math.exp(-G*(P?8.3:14)),Hn=!P&&Pe?1:ln;we.lerp(ce,ln),kt+=Math.atan2(Math.sin(lt-kt),Math.cos(lt-kt))*Hn,yt+=(ut-yt)*Hn,Kt+=(dt-Kt)*ln,n.fov=Kt,n.updateProjectionMatrix(),n.position.copy(we),n.rotation.set(-yt,kt,0,"YXZ"),n.updateMatrixWorld(!0),k=!1,Pe=!1}function ct(G="",q=0,lt=0){ve=G,h.hidden=!G||t.blocked()||x,i.classList.toggle("pick",!!G&&!qt()),t.aim(G),h.hidden||(h.textContent=(qt()?"E\u3000":"")+t.label(G),h.style.left=Xs(q,89,E-89)+"px",h.style.top=Xs(lt+24,82,v-114)+"px")}function Lt(){let G=b(E*.5,v*.5);G?t.pick(G):t.notify("\u628A\u756B\u9762\u4E2D\u9593\u7684\u767D\u9EDE\u5C0D\u6E96\u684C\u4E0A\u7684\u6771\u897F\uFF0C\u518D\u6309\u5DE6\u9375\u6216 E\u3002")}i.oncontextmenu=G=>G.preventDefault(),i.onpointerdown=G=>{if(!(t.blocked()||G.button!==0)){if(G.preventDefault(),qt()){te=!0;return}i.setPointerCapture(G.pointerId),zt={x:G.clientX,y:G.clientY,id:G.pointerId,moved:!1}}},i.onpointermove=G=>{if(t.blocked()||qt())return;if(!zt){G.pointerType==="mouse"&&(Qt=G.clientX,oe=G.clientY,performance.now()-$>46&&(ct(b(Qt,oe),Qt,oe),$=performance.now()));return}if(zt.id!==G.pointerId)return;let q=G.clientX-zt.x,lt=G.clientY-zt.y;!zt.moved&&Math.hypot(q,lt)<5||(zt.moved=!0,ct(),tt(q,lt),zt.x=G.clientX,zt.y=G.clientY)},i.onpointerup=G=>{if(qt()){te&&!t.blocked()&&G.button===0&&Lt(),te=!1;return}if(zt?.id!==G.pointerId)return;let{moved:q}=zt;if(zt=null,q||t.blocked())return;let lt=b(G.clientX,G.clientY);if(ct(),G.pointerType==="mouse"&&!Et&&!G.shiftKey&&P!=="overview"){if(lt==="cup"||P&&lt){t.pick(lt);return}H();return}lt&&t.pick(lt)},i.onlostpointercapture=i.onpointercancel=()=>zt=null,i.onpointerleave=()=>{qt()||ct()},i.addEventListener("wheel",G=>{t.blocked()||(G.preventDefault(),B=Xs(B*Math.exp(Xs(G.deltaY*.00125,-.25,.25)),.62,1.2),N())},{passive:!1});function Ot(G){let q=c.getBoundingClientRect(),lt=G.clientX-q.left-q.width*.5,ut=G.clientY-q.top-q.height*.5,it=Math.max(28,Math.hypot(lt,ut));Z=Math.abs(lt)<5?0:lt/it,K=Math.abs(ut)<6?0:ut/it,c.firstElementChild.style.transform="translate("+Z*22+"px,"+K*22+"px)",N()}c.onpointerdown=G=>{t.blocked()||(At=G.pointerId,c.setPointerCapture(At),Ot(G))},c.onpointermove=G=>{G.pointerId===At&&Ot(G)},c.onlostpointercapture=()=>{At=-1,Z=K=0,c.firstElementChild.style.transform=""};let Zt={arrowleft:"a",arrowright:"d",arrowup:"w",arrowdown:"s",a:"a",d:"d",w:"w",s:"s"};window.addEventListener("keydown",G=>{if(t.blocked()||G.ctrlKey||G.metaKey||G.altKey||G.isComposing)return;let q=G.key.toLowerCase();Zt[q]&&(pe.add(Zt[q]),G.preventDefault(),N()),!G.repeat&&(q==="f"&&H(),q==="r"&&j(),q==="v"&&D(P==="overview"?"":"overview"),q==="e"&&Lt(),q==="escape"&&(qt()?(Q=!1,document.exitPointerLock()):performance.now()-Bt>240&&P&&D()))}),window.addEventListener("keyup",G=>pe.delete(Zt[G.key.toLowerCase()])),window.addEventListener("blur",he),document.addEventListener("visibilitychange",()=>{document.hidden&&he()}),i.addEventListener("webglcontextlost",G=>{G.preventDefault(),R=!0,t.notify("\u756B\u9762\u91CD\u9023\u4E2D\uFF0C\u7A0D\u7B49\u4E00\u4E0B\u2026\u2026")}),i.addEventListener("webglcontextrestored",()=>{R=!1,r.shadowMap.needsUpdate=!0,Y()});function z(G){if(requestAnimationFrame(z),t.sleeping()||R||document.hidden)return;let q=P==="crossing",lt=P==="reverse";if(!(pe.size||Z||K||G<V||qt()||q||lt)&&G-A<(x?77:56))return;let ut=Math.min(.085,(G-A)*.001);A=G;let it=G*.001;if(!t.blocked()){let dt=Z+Number(pe.has("d"))-Number(pe.has("a")),Yt=K+Number(pe.has("s"))-Number(pe.has("w"));(dt||Yt)&&P==="cup"&&D(),(P==="desk"&&Math.abs(Yt)>.42||(P==="window"||P==="aerial")&&(dt||Yt))&&D();let $t=1-Math.exp(-ut*24);nt+=(dt-nt)*$t,_t+=(Yt-_t)*$t,Math.abs(nt)<.023&&(nt=0),Math.abs(_t)<.023&&(_t=0);let ln=o.update(ut,it,L,nt,_t,d.matches,P!=="overview",t.pick);t.move(dt,Yt,ut,a.p.position,P),st+=((ln?1:0)-st)*$t,ln&&(et+=ut*11.7,N(261))}let Mt=t.actor();if(d.matches||(e.reels.forEach(dt=>dt.rotation.z=-it*.439),e.laundry.forEach((dt,Yt)=>dt.rotation.x=-.04+Math.sin(it*1.912+Yt)*.114),e.bay.rain.position.y=-(it*4.87%6),e.signal.material.opacity=.56+.437*Math.cos(it*3.1),e.bay.boat.position.x=-13+17*Math.sin(.04*it)),e.live(it,Mt),e.street.tick(ut,q),xt(ut,Mt),e.draw(!!P),!t.blocked()&&qt()&&G-$>=64&&(ct(b(E/2,v/2),E/2,v/2),$=G),!t.blocked()){let dt=t.tracked();if(dt){let Yt=Ha[dt],$t=w.set(Yt[0],Yt[1],Yt[2]).project(n);t.pin(dt,($t.x+1)*E*.5,(1-$t.y)*v*.5,Math.abs($t.z)<=1&&Math.abs($t.x)<.91&&Math.abs($t.y)<.78)}else t.pin("")}}return Y(),j(),C(),new ResizeObserver(Y).observe(i),requestAnimationFrame(z),{release:he,focus:D,home:j,lock:H,wake:N,active:qt,traffic:e.street.switchState,dial:e.dial,get mode(){return P},position:()=>a.p.position.clone()}}var ap="stanley.rooftop.bug.1",mc=["\u661F\u71C8","\u676F","\u7D05\u6905","\u5929\u7DDA"],Wa=[1,0,2,3],Fn=["hush","teleportester"];function V_(){return{phase:"first",clears:{hush:!1,teleportester:!1},alice:[],taps:[],notes:[],step:0,mute:!1,finishes:[],encore:0,met:!1}}function G_(){let i=V_();try{let t=JSON.parse(localStorage.getItem(ap)||"null");if(!t){for(let e of["sg.rooftop-radio.02","sg.rooftop-radio.01"]){let n=JSON.parse(localStorage.getItem(e)||"null");for(let s of Fn)n?.clears?.[s]===!0&&(i.clears[s]=!0)}return i}for(let e of Fn)i.clears[e]=t.clears?.[e]===!0;Array.isArray(t.alice)&&(i.alice=t.alice.filter(e=>e===1||e===2).slice(-2)),i.step=Fn.every(e=>i.clears[e])&&[1,2].includes(t.step)?t.step:0,i.mute=t.mute===!0,i.met=t.met===!0,i.finishes=["again","duet","record"].filter(e=>t.finishes?.includes(e)),Array.isArray(t.taps)&&t.taps.every((e,n,s)=>Number.isFinite(e)&&e>=0&&(!n||e>=s[n-1]))&&(i.taps=t.taps.slice(-8)),Array.isArray(t.notes)&&t.notes.length<=48&&t.notes.every((e,n,s)=>Array.isArray(e)&&e.length===2&&Number.isInteger(e[0])&&e[0]>=0&&e[0]<=4&&Number.isFinite(e[1])&&e[1]>=0&&e[1]<=8e3&&(!n||e[1]>=s[n-1][1]))&&(i.notes=t.notes),i.phase=i.step===2?"outside":i.step===1?"radio":["first","walk","one","two","last","bang","question","radio"].includes(t.phase)?t.phase:"first",i.encore=[1,2,3].includes(t.encore)?t.encore:0}catch{}return i}var rt=G_();function On(){try{return localStorage.setItem(ap,JSON.stringify(rt)),!0}catch{return!1}}function op(i,t,e,n){let s=i.data;return!!t&&i.source===t&&i.origin===e&&s?.type==="stanley.ending.v2"&&s.game===n&&(s.ending===1||s.game==="teleportester"&&s.ending===2)}function lp(i,t){rt.clears[i]=!0,i==="teleportester"&&(rt.alice=[...rt.alice.filter(e=>e!==t),t]),rt.step<2&&(rt.phase="radio"),On()}function cp(i,t){if(i.step===2)return"done";let e=Fn.find(s=>!i.clears[s]);if(e)return e;let n=Wa[(Wa.indexOf(2)+1+i.step)%Wa.length];return t!==n?i.step===1?"loop":"chair":++i.step===1?"spring":"jump"}function gc(i,t){i.length&&t<i[i.length-1]&&(i.length=0),i.push(t),i.length>8&&i.shift()}function mu(i){return i.length<1?[]:i.map(t=>t-i[0])}function xc(i){return window.radioArt?.[i]||"art/"+i+".jpg"}var Kn={hush:{name:"HUSH",tag:"Godot  \xB7  Mini Jame Gam #52",intro:"\u6478\u9ED1\u4E0B\u6A13\u627E\u9470\u5319\uFF0C\u5343\u842C\u5225\u8DD1\u592A\u5FEB\u2014\u2014\u9ED1\u5F71\u662F\u807D\u8072\u97F3\u627E\u4EBA\u7684\u3002",text:"\u51FA\u53E3\u90A3\u6247\u7D05\u9580\u9396\u4F4F\u4E86\uFF0C\u9470\u5319\u5728\u6A13\u4E0B\u3002\u6309\u4F4F Shift \u6162\u6162\u8D70\u624D\u4E0D\u6703\u9A5A\u52D5\u602A\u7269\uFF1B\u5FC3\u8DF3\u4F4E\u65BC 80 \u7684\u6642\u5019\u6309\u7A7A\u767D\u9375\u5439\u53E3\u54E8\uFF0C\u53EF\u4EE5\u5B9A\u4F4F\u7260\u5E7E\u79D2\u3002\u62FF\u5230\u9470\u5319\u4E4B\u5F8C\u5982\u679C\u4E0D\u5C0F\u5FC3\u88AB\u6293\uFF0C\u6309 R \u6703\u76F4\u63A5\u5F9E\u62FF\u5230\u9470\u5319\u90A3\u4E00\u523B\u91CD\u4F86\uFF0C\u4E0D\u7528\u91CD\u982D\u8DD1\u3002",credit:"Mini Jame Gam \u4E09\u5929\u8DDF\u670B\u53CB\u5408\u505A\u7684\u4F5C\u54C1\uFF0C\u984C\u76EE\u662F Freeze\u3002\u6211\u8CA0\u8CAC\u73A9\u6CD5\u6A5F\u5236\u3001\u89D2\u8272\u548C\u95DC\u5361\u914D\u7F6E\u3002",url:"https://raditz1024.itch.io/hush",controls:"\u65B9\u5411\u9375\u79FB\u52D5\u3000Shift \u6F5B\u884C\u3000\u7A7A\u767D\u9375\u5439\u54E8\u3000R \u91CD\u8A66"},teleportester:{name:"Teleportester",tag:"Unity  \xB7  GMTK Game Jam 2025",intro:"\u5E6B Alice \u6E2C\u8A66\u50B3\u9001\u9580\u7684\u6253\u5DE5\u65E5\u5E38\u3002\u53EA\u662F\u6BCF\u6B21\u8D70\u9032\u53BB\uFF0C\u597D\u50CF\u90FD\u56DE\u5230\u540C\u4E00\u500B\u5730\u65B9\u3002",text:"\u5148\u8DDF Alice \u804A\u5B8C\uFF0C\u7559\u610F\u5979\u96A8\u53E3\u63D0\u904E\u7684\u6307\u4EE4\u3002\u6BCF\u6B21\u7A7F\u904E\u767D\u9580\u96D6\u7136\u90FD\u6703\u56DE\u5230\u539F\u9EDE\uFF0C\u4F46\u5F8C\u53F0\u5176\u5BE6\u4E00\u76F4\u5728\u8A18\u6771\u897F\u2014\u2014\u6309 Tab \u6253\u958B\u63A7\u5236\u53F0\uFF0C\u6253 help \u5C31\u80FD\u770B\u5230\u4F60\u73FE\u5728\u80FD\u6539\u751A\u9EBC\u3002\u904A\u6232\u6709\u5169\u500B\u7D50\u5C40\uFF0C\u8D70\u54EA\u4E00\u500B\u90FD\u7B97\u901A\u95DC\uFF0C\u8A18\u5F97\u628A\u6700\u5F8C\u90A3\u53E5\u5C0D\u8A71\u6309\u5B8C\u3002",credit:"GMTK \u56DB\u5929\u4E00\u500B\u4EBA\u505A\u5B8C\u7684\u5C0F\u54C1\uFF0C\u7576\u5E74\u7684\u984C\u76EE\u662F Loop\u3002",url:"https://mstalk.itch.io/teleportester",controls:"\u2190 \u2192 \u79FB\u52D5\u3000\u7A7A\u767D\u9375\u5C0D\u8A71\u3000Tab \u63A7\u5236\u53F0\u3000Esc \u8FD4\u56DE\u79FB\u52D5"},junction:{name:"\u8857\u53E3\u5BE6\u9A57",tag:"VR  \xB7  Traffic simulation",intro:"\u884C\u4EBA\u770B\u5230\u7DA0\u71C8\u6703\u904E\u99AC\u8DEF\uFF0C\u90A3\u5982\u679C\u5728\u8DEF\u4E2D\u9593\u653E\u500B\u96EA\u7CD5\u7B52\u5462\uFF1F",text:"\u4E4B\u524D\u5728\u90FD\u6703\u5927\u5B78\uFF08HKMU\uFF09\u5E6B\u5FD9\u505A VR \u4EA4\u901A\u6A21\u64EC\uFF0C\u82B1\u6700\u591A\u6642\u9593\u8ABF\u7684\u5176\u5BE6\u4E0D\u662F\u8ECA\uFF0C\u800C\u662F\u8DEF\u4EBA\u2014\u2014\u600E\u9EBC\u8B93\u4ED6\u5011\u61C2\u5F97\u770B\u71C8\u3001\u7B49\u8ECA\u3001\u9047\u5230\u969C\u7919\u7269\u81EA\u5DF1\u7E5E\u8DEF\u3002\u6211\u628A\u7576\u6642\u6E2C\u904E\u7684\u4E00\u500B\u8DEF\u53E3\u7E2E\u6210\u684C\u4E0A\u6A21\u578B\uFF0C\u653E\u5728\u5929\u53F0\u89D2\u843D\uFF0C\u4F60\u53EF\u4EE5\u8F49\u71C8\u6216\u8005\u653E\u500B\u8DEF\u969C\u8A66\u8A66\u3002"},echoes:{name:"Echoes of Past",tag:"Unity  \xB7  VR exhibition",intro:"\u5C55\u5834\u525B\u9032\u53BB\u53EA\u6709\u4E00\u5C64\u8584\u8584\u7684\u6C34\uFF0C\u8D70\u4E00\u6B65\u624D\u6709\u4E00\u9EDE\u56DE\u97F3\u3002",text:"\u9019\u662F\u4E00\u500B VR \u5C55\u89BD\u4F5C\u54C1\uFF0C\u8981\u628A\u6C34\u9762\u7684\u53CD\u5149\u3001\u7246\u4E0A\u6295\u5F71\u8DDF\u74B0\u5883\u97F3\u5C0D\u5728\u540C\u4E00\u689D\u6642\u9593\u8EF8\u4E0A\u3002\u90A3\u9663\u5B50\u6211\u8A66\u4E86\u597D\u5E7E\u7248\u8E29\u6C34\u7684\u97F3\u6548\uFF0C\u6700\u5F8C\u6311\u4E86\u6700\u5B89\u975C\u7684\u4E00\u7248\u2014\u2014\u8173\u8E29\u4E0B\u53BB\u4E4B\u5F8C\uFF0C\u9084\u53EF\u4EE5\u807D\u5230\u6C34\u6CE2\u6162\u6162\u6563\u958B\u7684\u8072\u97F3\u3002"},visor:{name:"VR Villain Hitting",tag:"VR  \xB7  Hong Kong",intro:"\u628A\u5929\u6A4B\u5E95\u7684\u300C\u6253\u5C0F\u4EBA\u300D\u505A\u6210 VR\uFF0C\u6700\u96E3\u8ABF\u7684\u5176\u5BE6\u662F\u62CD\u4E0B\u53BB\u90A3\u4E00\u4E0B\u7684\u624B\u611F\u3002",text:"\u6234\u4E0A VR \u773C\u7F69\u3001\u62FF\u8457\u624B\u63A3\u63EE\u4E0B\u53BB\u7684\u6642\u5019\uFF0C\u529B\u9053\u8981\u600E\u9EBC\u7B97\u3001\u8072\u97F3\u8981\u6162\u5E7E\u6BEB\u79D2\u51FA\u4F86\uFF0C\u6253\u8D77\u4F86\u624D\u6703\u6709\u90A3\u7A2E\u300C\u556A\u300D\u4E00\u8072\u5F88\u723D\u5FEB\u7684\u5BE6\u611F\uFF1F\u9019\u500B\u5C08\u6848\u5C31\u662F\u60F3\u8A66\u8A66\u770B\uFF0C\u80FD\u4E0D\u80FD\u5728\u865B\u64EC\u7A7A\u9593\u88E1\u91CD\u73FE\u9999\u6E2F\u5929\u6A4B\u5E95\u90A3\u7A2E\u5435\u96DC\u53C8\u719F\u6089\u7684\u7BC0\u594F\u3002",url:"https://youtu.be/9o3M8V9GXkE"}};function hp(i,t){return'<a target="_blank" rel="noopener noreferrer" href="'+i+'">'+t+" \u2197</a>"}function Xa(i){return'<button class="play" data-play="'+i+'">'+_n("play")+(rt.clears[i]?"Play again":"Play")+"<small>\u9700\u9375\u76E4</small></button>"}function xs(i,t){return'<div class="eyebrow">'+i+'</div><h1 id="panelTitle">'+t+"</h1>"}var up=Xt("works","\u6240\u6709\u4F5C\u54C1","plain","back"),H_=`<svg class="plan" viewBox="0 0 640 352" aria-label="\u5929\u53F0\u7684\u624B\u7E6A\u5E73\u9762\u5716\uFF0C\u7D05\u6905\u6539\u4E86\u597D\u5E7E\u6B21\u4F4D\u7F6E\uFF0C\u96FB\u8166\u65C1\u9084\u756B\u4E86\u4E00\u5F35\u5F88\u5C0F\u7684\u6905\u5B50\u3002" role="img">
<defs><filter id="pencil"><feTurbulence type="fractalNoise" baseFrequency=".053" numOctaves="3" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="3.7"/></filter>
<pattern id="pencilShade" width="6" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(37)"><path d="M0 0v6" stroke="currentColor" stroke-width=".85"/></pattern></defs>
<g fill="none" stroke="currentColor" stroke-width="2.1" filter="url(#pencil)" stroke-linejoin="round">
<path d="M66 303L60 46l516-5 3 238-263 10m-7 0L55 300 M61 198L54 29l527 7 4 240 M60 294l521-10"/>
<path d="M74 254l-3-188 72-4 3 190z M148 107l1-46 321-4-1 43z M475 64l83 3-4 108-81-4z M480 197l77 1-1 73-80 1z" fill="url(#pencilShade)"/>
<path d="M109 163l9 16 22 1-17 13 7 19-19-12-19 12 4-20-16-11 20-1z" fill="#ffcc55"/>
<path d="M89 83l41-1v56l-43-2zM93 85l25 48m-29 2 37-49 M227 119l189-3 1 136-179 10z" stroke-dasharray="7 6"/>
<path d="M206 71h62v25h-62z M211 74h17v17h-17z M246 73h18v18h-18z M351 65h52l3 23h-56z M355 92h49v12l-48-1z" fill="#d3e0cf"/>
<circle cx="309" cy="84" r="10" fill="#fff5da"/><path d="M317 79q17 5 0 10 M354 117q12 7 24-2M359 119v8m12-8v8" opacity=".61"/>
<g stroke="#ac3a25"><g opacity=".4" stroke-width="1.2"><circle cx="185" cy="172" r="16"/><circle cx="263" cy="228" r="17"/><circle cx="453" cy="160" r="16"/><circle cx="335" cy="202" r="15"/><circle cx="289" cy="142" r="16"/>
<path d="M167 188l37-31m-38 1 34 29M247 213l36 29m-37 0 38-34M437 146l35 27m-38 1 41-34M316 219l36-35m-30 5 28 26M272 159l31-33m-26 6 27 24"/></g>
<circle cx="394" cy="144" r="16" fill="#d96846"/><circle cx="396" cy="143" r="18"/>
<path d="M451 225q10-52-44-70l8 13m-8-13 16 1M310 195q70-10 54-66l-5 13m5-13 9 12"/></g></g>
<g font-size="17" font-family="monospace" fill="currentColor"><text x="206" y="51">RADIO</text><text x="355" y="51">CRT</text><text x="221" y="201">\u6905\u5B50\u653E\u54EA\u597D</text><text x="417" y="243">\u6700\u5F8C\u64FA\u9019\u88E1</text><text x="468" y="317">Stanley GUO</text><text x="70" y="330">\u2191 \u7A97\u5916\u662F\u7DAD\u6E2F</text></g></svg>`;function fp(i){if(i==="about")return xs("ABOUT ME\u3000 /\u3000 \u5929\u53F0\u96FB\u53F0","Hi, I\u2019m Stanley GUO.")+'<p class="quote">I like making games where players stop halfway and ask, <em>\u201CWait \u2014 what if I try this?\u201D</em></p><p class="quoteC">\u5728\u9999\u6E2F\u505A\u7368\u7ACB\u904A\u6232\u548C VR\u3002\u6BD4\u8D77\u628A\u898F\u5247\u5BEB\u6B7B\uFF0C\u6211\u66F4\u559C\u6B61\u7559\u4E00\u9EDE\u8B93\u4EBA\u4E82\u8A66\u7684\u7A7A\u4F4D\u3002</p><p>\u9019\u500B\u5929\u53F0\u653E\u4E86\u6211\u8FD1\u5E74\u7684\u5E7E\u4EF6\u4F5C\u54C1\uFF0C\u9084\u6709\u96FB\u8166\u88E1\u6C92\u5BEB\u5B8C\u7684\u8349\u7A3F\u3002\u96A8\u4FBF\u901B\uFF0C\u684C\u4E0A\u7684\u6771\u897F\u90FD\u53EF\u4EE5\u78B0\u78B0\u770B\u3002</p><div class="inkline"></div><div class="row">'+Xt("map","\u7FFB\u5230\u80CC\u9762","primary","again")+Xt("works","Work","plain","folder")+hp("https://github.com/MsTalk","GitHub")+"</div>";if(i==="map")return xs("PENCIL ON PAPER\u3000 /\u3000 \u6BD4\u4F8B\u50C5\u4F9B\u53C3\u8003","Inside my head <small>(not to scale)</small>")+H_+'<p>\u64FA\u5834\u666F\u7684\u6642\u5019\uFF0C\u90A3\u5F35\u7D05\u6905\u642C\u4E86\u4E94\u6B21\u624D\u9806\u773C\u3002\u81F3\u65BC\u96FB\u8166\u65C1\u908A\u90A3\u5F35\u7279\u5225\u5C0F\u7684\uFF0C\u756B\u8457\u756B\u8457\u5C31\u7559\u7D66\u5B83\u5750\u4E86\u3002</p><div class="row">'+Xt("about","\u7FFB\u56DE\u6B63\u9762","primary","again")+Xt("desk","\u8D70\u8FD1\u96FB\u8166","plain","crt")+"</div>";if(i==="works")return xs("Stanley GUO\u3000 /\u3000 \u4F5C\u54C1\u7C3F","Work")+'<div class="portfolio">'+Object.entries(Kn).map(([e,n])=>{let s=Fn.includes(e);return'<article class="'+(s?"feature":"mini")+'"><button class="cover" data-project="'+e+'"><img alt="" src="'+xc(e)+'"><strong>'+n.name+(rt.clears[e]?"\u3000\u2713":"")+"</strong><span>"+(s?n.intro:n.tag)+"</span></button>"+(s?Xa(e):"")+"</article>"}).join("")+"</div>";if(i==="help")return xs("ROOFTOP RADIO\u3000 /\u3000 \u64CD\u4F5C\u8AAA\u660E","\u600E\u9EBC\u901B\u9019\u500B\u5929\u53F0")+'<p>\u4E0D\u77E5\u9053\u5F9E\u54EA\u958B\u59CB\u7684\u8A71\uFF0C\u53EF\u4EE5\u5148\u6572\u4E00\u4E0B\u684C\u4E0A\u7684\u642A\u74F7\u676F\uFF0C\u770B\u770B\u820A\u96FB\u8166\u87A2\u5E55\u88E1\u6709\u751A\u9EBC\u52D5\u975C\uFF1B\u60F3\u76F4\u63A5\u770B\u4F5C\u54C1\uFF0C\u9EDE\u53F3\u4E0A\u89D2\u7684 Work \u6216\u6253\u958B\u6536\u97F3\u6A5F\u5C31\u884C\u3002</p><dl><dt>\u6ED1\u9F20</dt><dd>\u9EDE\u4E00\u4E0B\u756B\u9762\u9396\u5B9A\u8996\u89D2\uFF0C\u79FB\u52D5\u6ED1\u9F20\u8F49\u982D\uFF0C\u5DE6\u9375\u6216 E \u4E92\u52D5\uFF0C\u6309 Esc \u9000\u51FA\u9396\u5B9A\u3002\u4E0D\u9396\u5B9A\u4E5F\u53EF\u4EE5\u76F4\u63A5\u62D6\u66F3\u756B\u9762\u8F49\u5411\uFF0C\u6309\u4F4F Shift \u9EDE\u7269\u4EF6\u3002</dd><dt>\u9375\u76E4</dt><dd>WASD \u8D70\u52D5\u3001\u7A7A\u767D\u9375\u6572\u676F\u3001R \u56DE\u5230\u5165\u53E3\u3001V \u5207\u63DB\u5168\u666F\u3001B \u958B\u6536\u97F3\u6A5F\u3001C \u770B\u820A\u96FB\u8166\u3001F \u9396\u5B9A\u8996\u89D2\u3002</dd><dt>\u89F8\u63A7</dt><dd>\u5DE6\u624B\u63A8\u6416\u687F\u8D70\u52D5\uFF0C\u53F3\u624B\u6ED1\u756B\u9762\u8F49\u982D\uFF0C\u76F4\u63A5\u9EDE\u676F\u5B50\u6216\u6309\u9215\u5C31\u80FD\u4E92\u52D5\uFF08\u6536\u97F3\u6A5F\u88E1\u7684\u5169\u6B3E\u5C0F\u904A\u6232\u9700\u8981\u96FB\u8166\u9375\u76E4\uFF09\u3002</dd><dt>\u8072\u97F3</dt><dd>\u5C0D\u767D\u53EA\u6709\u5B57\u5E55\uFF0C\u6C92\u6709\u8A9E\u97F3\uFF1B\u5F8C\u9762\u9304\u958B\u5834\u66F2\u4E5F\u53EA\u6703\u8A18\u4E0B\u4F60\u6309\u4E86\u54EA\u4E9B\u9375\uFF0C\u4E0D\u6703\u958B\u9EA5\u514B\u98A8\u3002</dd><dt>\u5B58\u6A94</dt><dd>\u9032\u5EA6\u3001\u901A\u95DC\u7D00\u9304\u548C\u9304\u597D\u7684\u958B\u5834\u66F2\u90FD\u6703\u5B58\u5728\u4F60\u9019\u53F0\u700F\u89BD\u5668\u88E1\u3002</dd></dl><div class="row">'+Xt("intro","\u91CD\u64AD\u958B\u5834","primary","again")+Xt("view","\u5207\u63DB\u8996\u89D2","plain")+Xt("home","\u56DE\u5230\u5165\u53E3","plain")+(rt.step===2?Xt("review","\u91CD\u770B\u676F\u8033\u4E00\u5E55","plain"):"")+"</div><small>\u6309\u300C\u91CD\u64AD\u958B\u5834\u300D\u53EA\u6703\u91CD\u7F6E\u5929\u53F0\u5C0D\u8A71\u548C\u6A13\u68AF\u8B0E\u984C\uFF0C\u5DF2\u7D93\u901A\u95DC\u7684\u904A\u6232\u8DDF\u9304\u597D\u7684\u958B\u5834\u66F2\u4E0D\u6703\u6D88\u5931\u3002</small>";if(i==="files"||i==="draft")return'<div class="osbar">SG-01\u3000 /\u3000 Stanley GUO</div><div class="terminal">'+(i==="files"?xs("DESKTOP\u3000 /\u3000 \u8349\u7A3F\u593E","\u9084\u6C92\u52D5\u5DE5\u7684\u9EDE\u5B50")+'<div class="foldertree">'+_n("folder")+"\u3000\u9053\u58EB\u6253\u6BAD\u5C4D</div>"+Xt("draft","\u96FB\u68AF\u53E3.txt","file","slip")+'<p>\u7B2C\u4E00\u4EBA\u7A31\u6050\u6016\u559C\u5287\u3000\xB7\u3000\u958B\u5834\u7B46\u8A18</p><div class="row">'+Xt("works","Work","plain","folder")+Xt("desk","\u56DE\u5230\u684C\u908A","plain","back")+"</div>":xs("\u9084\u6C92\u52D5\u5DE5\u7684\u9EDE\u5B50 \uFF0F \u9053\u58EB\u6253\u6BAD\u5C4D","\u96FB\u68AF\u53E3.txt")+'<article class="draft"><p>\u540D\u5B57\u9084\u6C92\u60F3\u597D\uFF0C\u66AB\u5B9A\u53EB\u300A\u9053\u58EB\u6253\u6BAD\u5C4D\u300B\u3002\u60F3\u8A66\u8A66\u5168\u7A0B\u7B2C\u4E00\u4EBA\u7A31\u3001\u4E0D\u5207\u93E1\u982D\u3002</p><p>\u5834\u666F\u662F\u90A3\u7A2E\u820A\u516C\u5C4B\u3002\u5347\u964D\u6A5F\u9802\u6709\u628A\u5F88\u5435\u7684\u5C0F\u98A8\u6247\uFF0C\u4E00\u76F4\u8F49\u3001\u4E00\u76F4\u5494\u5494\u97FF\u3002\u9580\u4E00\u958B\uFF0C\u8D70\u5ECA\u76E1\u982D\u7684\u5149\u7BA1\u9583\u4E86\u5169\u4E0B\uFF0C\u6700\u88E1\u9762\u7AD9\u8457\u4E00\u500B\u7A7F\u6E05\u671D\u5B98\u670D\u7684\u8EAB\u5F71\u3002</p><p>\u5149\u7BA1\u6BCF\u6697\u4E00\u4E0B\uFF0C\u4ED6\u5C31\u5F80\u524D\u8DF3\u5169\u6236\u9435\u9598\u7684\u8DDD\u96E2\u3002</p><p>\u4E3B\u89D2\u638F\u51FA\u9EC3\u7B26\u5F80\u5916\u4E00\u8CBC\u2014\u2014\u7D50\u679C\u5FD8\u4E86\u982D\u9802\u90A3\u628A\u98A8\u6247\uFF0C\u7B26\u7D19\u76F4\u63A5\u7CCA\u56DE\u81EA\u5DF1\u81C9\u4E0A\u3002</p><p>\u756B\u9762\u5168\u88AB\u9EC3\u7D19\u64CB\u4F4F\uFF0C\u53EA\u807D\u5230\u6700\u5F8C\u4E00\u8072\u843D\u5730\uFF0C\u7136\u5F8C\u5347\u964D\u6A5F\u9580\u300C\u53EE\u300D\u4E00\u8072\u95DC\u8D77\u4F86\u3002</p><p>\u9019\u6642\u5019\u8B93\u73A9\u5BB6\u81EA\u5DF1\u9577\u6309\u6ED1\u9F20\uFF0C\u7528\u5169\u6839\u624B\u6307\u628A\u7B26\u7D19\u6162\u6162\u6380\u958B\u4E00\u89D2\uFF1A\u5148\u770B\u5230\u65C1\u908A\u591A\u4E86\u4E00\u96D9\u9ED1\u5E03\u978B\uFF0C\u518D\u5F80\u4E0A\u6380\u2014\u2014</p><p>\u4ED6\u5DF2\u7D93\u7AD9\u5728\u6211\u9694\u58C1\u4E86\uFF0C\u6B63\u5C0D\u8457\u9580\u3002\u56E0\u70BA\u5169\u96BB\u624B\u4F38\u5F97\u592A\u76F4\uFF0C\u6307\u5C16\u525B\u597D\u9AD8\u904E\u6574\u6392\u6A13\u5C64\u63A3\uFF0C\u600E\u9EBC\u90FD\u6309\u4E0D\u5230\u3002</p><p>\u4ED6\u4F4E\u982D\u770B\u770B G \u5B57\u63A3\uFF0C\u8F49\u982D\u770B\u770B\u6211\uFF0C\u53C8\u770B\u770B G\u3002</p><p class="postscript">\uFF08\u5099\u8A3B\uFF1A\u9019\u88E1\u7D55\u5C0D\u4E0D\u8981\u8DF3 UI \u63D0\u793A\uFF0C\u6211\u60F3\u770B\u6709\u591A\u5C11\u73A9\u5BB6\u6703\u4E3B\u52D5\u5E6B\u4ED6\u6309 G\u3002\uFF09</p></article>'+Xt("files","\u56DE\u5230\u8CC7\u6599\u593E","plain","folder"))+"</div>";if(i==="street")return xs("VR\u3000 /\u3000 \u684C\u4E0A\u6A21\u578B","\u8857\u53E3\u5BE6\u9A57")+'<p id="roadText"></p><div class="row">'+Xt("go","\u8F49\u7DA0\u71C8","primary")+Xt("obstacle","\u653E\u4E0B\u8DEF\u969C")+up+"</div>";let t=Kn[i];return t?xs(t.tag,t.name)+'<img class="still" src="'+xc(i)+'" alt="'+t.name+' \u4F5C\u54C1\u756B\u9762"><h2>'+t.intro+"</h2><p>"+t.text+"</p>"+(t.credit?"<p>"+t.credit+"</p><small>"+t.controls+"</small>":"")+'<div class="row">'+(t.controls?Xa(i):"")+(i==="junction"?Xt("street","\u8A66\u8A66\u684C\u4E0A\u6A21\u578B","primary"):i==="echoes"?Xt("window","\u770B\u770B\u7A97\u5916","primary"):"")+(t.url?hp(t.url,i==="visor"?"YouTube \u4F5C\u54C1\u5F71\u7247":"\u539F\u4F5C\u9801\u9762"):"")+up+"</div>":""}var qe,Wr,_c,qa=!1;function dp(i){let t=qe.createBuffer(1,Math.floor(i*qe.sampleRate),qe.sampleRate),e=t.getChannelData(0),n=0;for(let r=0;r<e.length;r++)n=.959*n+.15*(Math.random()*2-1),e[r]=n*.86+.14*(Math.random()*2-1);let s=qe.createBufferSource();return s.buffer=t,s}function vc(){if(!qe){if(!window.AudioContext)return;qe=new AudioContext,Wr=qe.createGain(),Wr.connect(qe.destination),_c=qe.createGain(),_c.connect(Wr);let i=dp(4.6);i.loop=!0,i.connect(_c),i.start(),gu()}qe.state==="suspended"&&qe.resume().catch(()=>{})}function gu(i=qa){qa=i,window.rooftopMuted=rt.mute,qe&&(Wr.gain.setTargetAtTime(rt.mute||qa?0:.68,qe.currentTime,.016),_c.gain.setTargetAtTime(.062,qe.currentTime,.3))}function sn(i=580,t=.24,e=.17,n=0,s=0,r="sine"){if(rt.mute||!qe||qa)return;let a=qe.currentTime+n,o=qe.createOscillator(),l=qe.createGain();o.type=r,o.frequency.setValueAtTime(i,a),s&&o.frequency.exponentialRampToValueAtTime(s,a+t),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(e,a+.005),l.gain.exponentialRampToValueAtTime(2e-4,a+t),o.connect(l).connect(Wr),o.start(a),o.stop(a+t+.03)}function _s(i,t,e,n=0,s=0){if(rt.mute||!qe||qa)return;let r=qe.currentTime+n,a=dp(t+.1),o=qe.createBiquadFilter(),l=qe.createGain();o.type="bandpass",o.frequency.setValueAtTime(i,r),o.Q.value=2,s&&o.frequency.exponentialRampToValueAtTime(s,r+t),l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(e,r+.017),l.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(o).connect(l).connect(Wr),a.start(r)}function Xr(i=!1){let t=i?1108.73:830.61;sn(t,1,.178),sn(t*2.736,.43,.051),sn(t*1.011,.57,.074),_s(3400,.074,.25)}function Mi(i){if(i===4)return Xr();let t=[523.25,415.3,277.18,622.25][i];sn(t,.88,.19),sn(t*.5,1.3,.118),sn(t*2,.51,.046),_s(1700,.09,.12)}function vs(){sn(164,.13,.16,0,78),_s(677,.13,.53)}function ys(){_s(2e3,.072,.48),sn(528,.067,.11,0,226)}function qs(){_s(1900,.67,.39,0,720),sn(860,.39,.044,0,426)}function pp(){_s(730,.5,.28,0,1840),sn(250,.12,.04,.26,375),sn(377,.1,.035,.31,288)}function yc(){for(let[i,t]of[196,158,151].entries()){let e=i*.154;_s(880,.24,.29,e,500);for(let n of[1,2,3,6,8])sn(t*n,.165,n===3?.054:.022,e+.015,t*n*.76)}}function mp(){vs(),sn(856,.208,.075,.27),sn(1300,.148,.065,.35,988),_s(622,.52,.81,.52,244),sn(375,.47,.06,.52,174)}var vn=Xt("skip","\u7565\u904E\u958B\u5834","subtle"),bi=(i="\u6572\u676F")=>Xt("tap",i,"action","cup"),gp=()=>'<div class="endings">'+Xt("again","Play Again"+(rt.finishes.includes("again")?" \u2713":""),"","again")+Xt("duet","Player 2"+(rt.finishes.includes("duet")?" \u2713":""),"","cup")+Xt("record","Make Something"+(rt.finishes.includes("record")?" \u2713":""),"","record")+"</div>";function _p(i){let t=0,e=performance.now(),n=[],s="",r=0,a=0,o=!1,l=1,c=0,u=-1e4,h=-1e4,f=-1e4,p=-1e4,d=-1e4,x="",g=!1,m=0,_=!1,w=!1,M=!1,S=0,b=0,E=0,v=0,A=[],R=0,L=rt.taps.at(-1)||0,I=St("#line"),B=St("#choices"),P=St("#story");function k(D,at,ot=""){St("#who").textContent=D,I.textContent=at,B.innerHTML=ot,P.hidden=!1,P.dataset.actor=D==="BUG"?"bug":D==="Stanley GUO"?"host":"room",St("#room").dataset.phase=rt.phase}let V=(D,at)=>n.push({due:t+D,run:at});function Z(){n=[],s="",x="",r=0,_=!1,m=0,a=0,o=!1,c=0,w=!1,M=!1,S=b=E=0,v=t,A=[],St("#room").classList.remove("reverse")}function K(D){rt.phase=D,On(),St("#room").dataset.phase=D}function $(D){if(requestAnimationFrame($),!i.paused()&&!document.hidden){for(t+=Math.max(0,D-e);n.length;){let at=n.findIndex(ot=>ot.due<=t);if(at<0)break;n.splice(at,1)[0].run()}s==="reverse"&&(S=Math.min(1,(t-p)/2980),S>=1&&(s="follow",k("Play Again","\u5916\u9762\u7684\u8EAB\u5F71\u505C\u4E0B\u4F86\u4E86\u3002\u9019\u6B21\u8F2A\u5230\u4F60\u8DDF\u5728\u5F8C\u9762\u8D70\u3002",Xt("left","\u5F80\u5DE6\u8D70\u4E00\u6B65","action","back")))),s==="leave"&&(m=Math.min(1,(t-p)/700)),o&&!i.hasScene()&&t-v>280&&kt(0,0,0,null,"")}e=D}requestAnimationFrame($);function st(){let D=t-h,at=rt.step===2,ot=!o&&t-v>13800&&["walk","one","two","last","bang"].includes(rt.phase);return{pose:w||ot?"seat":_||g&&rt.phase==="walk"?"ears":s==="typing"?"type":D<650||["one","two","last"].includes(rt.phase)?"knock":"look",offset:a,eye:r,side:o||M?l:0,walk:o||M?t/1e3:0,outside:at,radio:rt.phase==="radio",ring:Math.max(0,1-(t-u)/550),spring:Math.max(0,1-(performance.now()-f)/1100),climb:Math.max(0,Math.min(1,(t-d)/1490)),text:x,tap:D<220,peel:m,reverse:S,follow:b}}function et(D=!1){u=t,D&&(h=t),Xr(D);let at=St("#pin");at.hidden||at.animate([{scale:"1.32"},{scale:"1"}],{duration:330}),i.wake()}function At(D=1){et(!0),D===2&&V(328,()=>et(!0))}function Et(D=!1){Z(),s="intro",p=t,k("Stanley GUO","\u201CHi, I\u2019m Stanley, and I make\u2014\u201D",vn),pp();let at=rt.notes.at(-1)?.[1]||0;if(rt.notes.length&&!D){V(2810,()=>k("\u4F60\u7684\u958B\u5834\u66F2","\u201CHi, I\u2019m Stanley, and I make\u2014\u201D",vn)),rt.notes.forEach(([ot,j])=>V(2900+j,()=>{Mi(ot),u=t,I.textContent="\u266A\u3000"+["\u661F\u71C8","\u676F","\u7D05\u6905","\u5929\u7DDA","\u642A\u74F7\u676F"][ot],i.wake()})),V(3670+at,()=>{yc(),k("Stanley GUO","\u300C\u54C8\u54C8\uFF0C\u9019\u6BB5\u662F\u4F60\u9304\u7684\u5427\u3002\u300D",vn)}),V(5420+at,()=>Bt());return}V(2860,()=>{et(),_=!0,k("\u642A\u74F7\u676F","\u53EE\u2014\u2014",vn)}),V(3860,()=>{_=!1,k("Stanley GUO","\u300C\u2026\u2026\u54A6\uFF0C\u7B49\u7B49\u3002\u9019\u96BB\u676F\u5B50\u662F\u751A\u9EBC\u97F3\uFF1F\u300D",vn)}),V(6960,()=>{qs(),k("\u5012\u5E36","\u201CI make\u2014\u201D",vn)}),V(8270,()=>{et(),_=!0,I.textContent="\u201CI make\u2014\u201D\u3000\u53EE\u3002"}),V(9130,()=>{_=!1,I.textContent="\u201CI make\u2014\u201D"}),V(9890,()=>{et(),_=!0,I.textContent="\u201CI make\u2014\u201D\u3000\u53EE\u3001\u53EE\u3002"}),V(10190,()=>et()),V(10890,()=>{yc(),_=!1,I.textContent="\uFF08\u9304\u97F3\u7684\u4EBA\u81EA\u5DF1\u5148\u7B11\u5834\u4E86\uFF09"}),V(12240,Bt)}function le(){s==="waiting"&&(rt.phase==="first"||rt.notes.length?Et():Bt())}function te(){rt.notes.length||rt.phase==="first"?(s="waiting",k("Stanley GUO","\u201CHi, I\u2019m Stanley, and I make\u2014\u201D",Xt("listenIntro",rt.notes.length?"\u64AD\u653E\u4F60\u7684\u958B\u5834\u66F2":"\u807D\u807D\u770B","action","sound")+vn)):Bt()}function Bt(){switch(Z(),v=t,rt.phase){case"first":k("\u5929\u53F0\u96FB\u53F0","\u525B\u624D\u6253\u65B7\u9304\u97F3\u7684\uFF0C\u597D\u50CF\u5C31\u662F\u684C\u4E0A\u90A3\u96BB\u642A\u74F7\u676F\u3002",bi("\u6572\u4E00\u4E0B\u676F\u5B50")+vn);break;case"walk":Q();break;case"one":case"two":case"last":nt();break;case"bang":x="BUG > it copies me!",k("BUG",x,bi("\u6545\u610F\u518D\u6572\u4E00\u4E0B")+vn);break;case"question":Qt();break;case"radio":_t();break;case"outside":!rt.encore&&!rt.taps.length||rt.encore===1||rt.encore===2?xe():qt();break}}function Q(){k("\u820A\u96FB\u8166","\u820A\u87A2\u5E55\u88E1\u6709\u500B\u7A7F\u9EC3\u96E8\u8863\u7684\u5C0F\u50A2\u4F19\uFF0C\u525B\u525B\u5687\u5F97\u6342\u4F4F\u4E86\u8033\u6735\u3002",Xt("move","\u5F80\u5DE6\u53F3\u8D70\u5169\u6B65","action","back")+vn)}function nt(){let D=rt.phase==="two"||rt.phase==="last";k("BUG",D?"\u53EE\u3001\u53EE\u2014\u2014\u9019\u6B21\u5B83\u9023\u6572\u4E86\u5169\u4E0B\u3002":"\u53EE\u3002\u5B83\u5F9E\u80CC\u5F8C\u6478\u51FA\u4E00\u96BB\u5C0F\u676F\u5B50\uFF0C\u6572\u4E86\u4E00\u4E0B\u7B49\u4F60\u3002",bi(rt.phase==="last"?"\u518D\u88DC\u4E00\u4E0B":D?"\u8DDF\u8457\u6572\u5169\u4E0B":"\u6572\u4E00\u4E0B\u56DE\u61C9")+vn)}function _t(D="\u6536\u97F3\u6A5F\u7684\u8ABF\u983B\u7A97\u88E1\uFF0C\u90A3\u500B\u5C0F\u50A2\u4F19\u6B63\u5361\u5728\u534A\u622A\u6A13\u68AF\u524D\u3002"){k("\u6536\u97F3\u6A5F",D,Xt("radio","\u6253\u958B\u6536\u97F3\u6A5F","action","radio"))}function kt(D,at,ot,j,tt){if(s!=="waiting"&&!(!["walk","first"].includes(rt.phase)||s==="extra"||s==="intro"))if(j&&(w=tt!=="desk"&&Math.hypot(j.x-.79,j.z+2.15)>5.99),D||at){let ft=D||-at;l=ft<0?-1:1,v=t,o=!0,_=!1,g=!1,c+=ot,a=xp(a+ft*ot*1.63,-.72,.72),rt.phase==="walk"&&c>.12&&s!=="copy"&&(s="copy",k("\u820A\u96FB\u8166","\u4F60\u5F80\u54EA\u908A\u8D70\uFF0C\u5B83\u5C31\u8DDF\u8457\u5F80\u54EA\u908A\u8D70\u3002\u505C\u4E0B\u4F86\u8A66\u8A66\uFF1F",vn))}else o&&(o=!1,v=t,rt.phase==="walk"&&c>.085&&(tt==="desk"&&(w=!1),Kt()))}function yt(){if(!(s==="extra"||rt.phase!=="walk")){i.focus("desk"),M=!0,l=-1,s="auto";for(let D=0;D<20;D++)V(D*52,()=>{s==="auto"&&(l=D<8?-1:1,a=xp(a+l*.076,-.65,.65))});V(1100,()=>{s==="auto"&&Kt()})}}function Kt(){n=[],w=!1,g=!1,s="extra",M=!1,k("\u820A\u96FB\u8166","\u4F60\u505C\u4F4F\u4E86\u8173\u6B65\u2014\u2014",vn);for(let D=0;D<2;D++)V(280+D*426,()=>{vs(),a+=(l*1.024-a)/(2-D),M=!0,I.textContent=D?"\u55D2\u3001\u55D2\u2026\u2026\u5B83\u4E0D\u5C0F\u5FC3\u591A\u8D70\u4E86\u5169\u6B65\u3002":"\u55D2\u2026\u2026"}),V(492+D*426,()=>M=!1);V(1230,()=>{r=-l,I.textContent="\u5B83\u6123\u4E86\u4E00\u4E0B\uFF0C\u773C\u73E0\u6084\u6084\u7784\u5411\u9019\u908A\u3002"}),V(1910,()=>{r=0,a=l*.76,I.textContent="\u63A5\u8457\u6574\u500B\u8F49\u904E\u8EAB\uFF0C\u9694\u8457\u87A2\u5E55\u4E0A\u4E0B\u6253\u91CF\u4F60\u3002"}),V(2920,()=>{a=l*.41,s="",K("one"),At(),nt()})}function Pe(){s="typing",K("bang"),x="";let D="BUG > it copies me!";k("BUG","\u5B83\u7A81\u7136\u8E72\u4E0B\u4F86\uFF0C\u5288\u91CC\u556A\u5566\u6253\u51FA\u4E00\u884C\u5B57\uFF1A",bi("\u6545\u610F\u518D\u6572\u4E00\u4E0B")+vn),Array.from(D).forEach((at,ot)=>V(51*ot,()=>{x+=at,I.textContent=x,ot%2===0&&ys()})),V(1260,()=>s="")}function Qt(){K("question"),s="",x="BUG > it copies me?",k("BUG",x,Xt("station","\u8DDF\u8457 BUG","action","radio")),V(2980,oe)}function oe(){n=[],s="leave",p=t,a=-.87,ys(),k("BUG","\u5B83\u8DD1\u5230\u87A2\u5E55\u5DE6\u908A\u6572\u4E86\u6572\u6846\uFF0C\u65C1\u908A\u7684\u6536\u97F3\u6A5F\u5FFD\u7136\u4EAE\u4E86\u8D77\u4F86\u3002",Xt("radio","\u6253\u958B\u6536\u97F3\u6A5F","action","radio")),V(466,()=>sn(369,.42)),V(1060,()=>{Z(),K("radio"),_t()})}function ve(){if(v=t,w=!1,rt.phase==="outside"&&s==="waiting"&&Z(),rt.phase==="outside"){pe();return}["intro","waiting"].includes(s)&&(Z(),rt.phase!=="first"&&Bt());let D=rt.phase;if(et(),gc(rt.taps,L+Math.round(t)),On(),D==="first")_=!0,rt.met=!0,K("walk"),i.focus("desk"),k("\u642A\u74F7\u676F","\u53EE\u2014\u2014\u6C92\u932F\uFF0C\u5C31\u662F\u9019\u500B\u8072\u97F3\u3002",vn),V(1070,()=>{_=!1,!o&&s===""&&rt.phase==="walk"&&Q()});else if(D==="walk"){if(s==="extra")return;_=!0,V(500,()=>{_=!1}),!o&&s!=="auto"&&yt()}else D==="one"?(K("two"),k("BUG","\u5B83\u4F4E\u982D\u770B\u4E86\u770B\u624B\u88E1\u7684\u5C0F\u676F\u5B50\uFF0C\u50CF\u662F\u5728\u60F3\u9EDE\u751A\u9EBC\u3002",bi()+vn),V(516,()=>{At(2),rt.phase==="two"&&nt()})):D==="two"?(n=[],K("last"),k("BUG","\u624D\u4E00\u4E0B\u800C\u5DF2\u2014\u2014\u9084\u6709\u4E00\u4E0B\u5462\uFF1F",bi("\u518D\u88DC\u4E00\u4E0B")+vn)):D==="last"?(n=[],Pe()):D==="bang"?(n=[],K("question"),s="freeze",x="BUG > it copies me!",k("BUG",x,vn),V(296,()=>At()),V(976,()=>{r=-1,I.textContent="\u87A2\u5E55\u88E1\u5916\u7A81\u7136\u4E00\u9663\u5B89\u975C\u3002"}),V(1990,()=>{ys(),r=0,x="BUG > it copies me",I.textContent=x}),V(2370,()=>{ys(),Qt()})):D==="radio"&&(i.focus("desk"),V(445,()=>At()),_t("\u6536\u97F3\u6A5F\u88E1\u50B3\u4F86\u4E00\u8072\u5F88\u8F15\u7684\u300C\u53EE\u300D\uFF0C\u5B83\u9084\u5728\u88E1\u9762\u7B49\u4F60\u3002"))}function zt(){if(Z(),i.focus(""),rt.step===2){i.focus("cup"),qt();return}K("radio"),_t()}function we(){Z(),K("outside"),i.focus("cup"),d=t,s="landing",rt.encore=rt.taps.length?3:0,On(),k("\u6536\u97F3\u6A5F","\u54A6\uFF1F\u6536\u97F3\u6A5F\u5DE6\u908A\u90A3\u6247\u9580\u6C92\u52D5\u975C\u2026\u2026",Xt("fast","\u7565\u904E\u56DE\u653E","subtle")),V(368,()=>{et(),I.textContent="\u53EE\uFF01\u684C\u4E0A\u7684\u642A\u74F7\u676F\u6643\u4E86\u4E00\u4E0B\uFF0C\u5169\u96BB\u5C0F\u9EC3\u624B\u5957\u6252\u4F4F\u4E86\u676F\u6CBF\u3002"}),V(1610,()=>{if(!rt.taps.length){xe();return}let D=mu(rt.taps);k("BUG","\u5B83\u722C\u4E0A\u676F\u8033\u5750\u597D\uFF0C\u628A\u4F60\u525B\u624D\u6572\u904E\u7684\u7BC0\u594F\u539F\u5C01\u4E0D\u52D5\u6572\u4E86\u56DE\u4F86\uFF1A",Xt("fast","\u7565\u904E\u56DE\u653E","subtle")),D.forEach((at,ot)=>V(320+at,()=>{et(!0),I.textContent=D.map((j,tt)=>tt<=ot?"\u25CF":"\u25CB").join("\u3000")})),V(1550+D.at(-1),ce)})}function ce(){s="lastLine",yc(),k("Stanley GUO","\u300C\u54C8\u54C8\uFF0C\u884C\u5427\uFF0C\u9019\u6BB5\u4E0D\u7528\u526A\u4E86\u2014\u2014\u6BD4\u539F\u672C\u7684\u81EA\u6211\u4ECB\u7D39\u597D\u73A9\u591A\u4E86\u3002\u300D",gp()),V(6100,()=>{s==="lastLine"&&qt()})}function xe(){s="call",rt.encore||(rt.encore=1),On();let D=rt.encore===1?1:2;At(D),k("BUG",D===1?"\u53EE\u2014\u2014\u5B83\u5750\u5728\u676F\u8033\u4E0A\u6572\u4E86\u4E00\u4E0B\uFF0C\u7B49\u4F60\u63A5\u62DB\u3002":"\u53EE\u3001\u53EE\u2014\u2014\u63DB\u4F60\u8DDF\u4E0A\u4E86\u3002",bi(rt.encore===3?"\u518D\u88DC\u4E00\u4E0B":"\u6572\u4E00\u4E0B\u56DE\u61C9")+Xt("fast","\u7565\u904E","subtle"))}function pe(){if(s==="call")et(),gc(rt.taps,L+Math.round(t)),rt.encore++,On(),rt.encore===2?(n=[],V(510,xe),k("BUG","\u5B83\u53C8\u8209\u8D77\u4E86\u624B\u88E1\u7684\u5C0F\u676F\u5B50\u3002",bi())):rt.encore===3?(n=[],k("BUG","\u9084\u5DEE\u6700\u5F8C\u4E00\u4E0B\u3002",bi("\u518D\u88DC\u4E00\u4E0B"))):(rt.encore=3,On(),n=[],ce());else if(s==="fill"){et(),N("duet"),s="duet",I.textContent="\u53F3\u908A\u7684\u6307\u91DD\u8DDF\u8457\u8DF3\u4E86\u4E00\u4E0B\uFF0C\u5B83\u9806\u624B\u8CBC\u4E0A\u4E00\u5F35\u300CPLAYER 2\u300D\u8CBC\u7D19\u3002";let D=B.querySelector("[data-action=tap]");D&&(D.dataset.action="duet",D.innerHTML=_n("cup")+"\u518D\u5408\u594F\u4E00\u6B21"),St("#vu")?.classList.add("moving"),Mi(1),V(410,()=>Mi(3)),V(840,()=>{St("#label2")?.classList.add("fixed"),I.textContent="\u5169\u908A\u7684\u97F3\u91CF\u9336\u7D42\u65BC\u4E00\u8D77\u8DF3\u8D77\u4F86\u4E86\u3002"})}else s==="answer"||s==="landing"?et():s==="solo"?y():C()}function qt(D="\u5B83\u73FE\u5728\u5C31\u5750\u5728\u676F\u8033\u4E0A\u6643\u8457\u817F\u3002\u63A5\u4E0B\u4F86\u60F3\u73A9\u9EDE\u751A\u9EBC\uFF1F"){Z(),rt.encore=3,On(),k("\u5929\u53F0\u96FB\u53F0",D,gp())}function N(D){rt.finishes.includes(D)||rt.finishes.push(D),On()||i.notify("\u700F\u89BD\u5668\u76EE\u524D\u4E0D\u7D66\u5B58\u6A94\uFF0C\u9032\u5EA6\u53EA\u6703\u7559\u5230\u95DC\u6389\u5206\u9801\u524D\u3002")}function Ge(){Z(),s="reverse",p=t,i.focus("reverse"),qs(),St("#room").classList.add("reverse"),k("Play Again","\u8996\u89D2\u5207\u9032\u4E86\u87A2\u5E55\u88E1\u2014\u2014\u5916\u9762\u7684\u684C\u71C8\u8B8A\u5F97\u597D\u5927\uFF0C\u6709\u500B\u7A7F\u9EC3\u96E8\u8863\u7684\u8EAB\u5F71\u6B63\u5F80\u5DE6\u8D70\u3002",Xt("left","\u8DDF\u4E0A\u53BB","action","back"))}function he(){if(s==="reverse"){b=.45;return}if(s==="follow"){if(vs(),b+=.27,E++,E===1){I.textContent="\u55D2\u2026\u2026\u5DEE\u4E00\u6B65\u5C31\u8DDF\u4E0A\u4E86\u3002";return}N("again"),s="again",k("Play Again","\u55D2\u3001\u55D2\u3002\u539F\u4F86\u5F9E\u87A2\u5E55\u88E1\u9762\u770B\u51FA\u53BB\uFF0C\u662F\u9019\u7A2E\u611F\u89BA\u3002",Xt("return","\u56DE\u5230\u676F\u908A","action","again"))}}function C(){Z(),i.focus("cup"),s="solo",k("Player 2","\u96A8\u4FBF\u6572\u4E00\u6BB5\u7BC0\u594F\u8A66\u8A66\uFF0C\u81F3\u5C11\u5169\u4E0B\uFF0C\u770B\u5B83\u63A5\u4E0D\u63A5\u5F97\u4F4F\u3002",bi("\u7E7C\u7E8C\u6572\u676F")+Xt("return","\u56DE\u5230\u676F\u908A","subtle")),y()}function y(){et(),gc(A,Math.round(t));let D=++R;I.textContent=(A.length<2?"\u518D\u6572\u4E00\u4E0B\u3000":"\u525B\u624D\u7684\u7BC0\u594F\u3000")+A.map(()=>"\u25CF").join(" "),V(1160,()=>{if(R!==D||A.length<2)return;s="answer";let at=mu(A);k("Player 2","\u5B83\u6545\u610F\u7559\u4E86\u6700\u5F8C\u4E00\u62CD\u6C92\u6572\uFF0C\u6B63\u770B\u8457\u4F60\u3002",'<div id="vu"><i></i><i></i><b id="label2">PLAYER 2</b></div>');for(let ot of at.slice(0,-1))V(ot,()=>et(!0));V(Math.max(445,at.at(-1)),()=>{s="fill",B.insertAdjacentHTML("beforeend",bi("\u5E6B\u5B83\u88DC\u4E0A\u6700\u5F8C\u4E00\u4E0B")+Xt("return","\u56DE\u5230\u676F\u908A","subtle"))})})}function H(){N("record"),qt("\u9304\u597D\u5B58\u8D77\u4F86\u4E86\uFF01\u4E0B\u6B21\u91CD\u958B\u7DB2\u9801\uFF0C\u81EA\u6211\u4ECB\u7D39\u8B1B\u5230\u4E00\u534A\u5C31\u6703\u64AD\u4F60\u9019\u6BB5\u3002"),B.insertAdjacentHTML("afterbegin",Xt("listenIntro","\u8A66\u807D\u958B\u5834","action","play"))}function Y(){if(!rt.met&&!rt.step)return;let D=St("#hitch"),at=D.getContext("2d"),ot=innerWidth/2,j=innerHeight/2,tt=0,ft=ct=>{tt+=Math.hypot(ct.movementX,ct.movementY),ot=ct.clientX,j=ct.clientY},Rt=performance.now();D.hidden=!1,document.addEventListener("mousemove",ft);function xt(ct){let Lt=tt>128||ct-Rt>2100;D.style.left=ot+"px",D.style.top=j+"px",at.clearRect(0,0,80,88),Hr(at,39,82,2.75,{pose:Lt?"ears":"look",walk:tt*.02,side:-1},ct*.001),Lt?(document.removeEventListener("mousemove",ft),D.animate([{translate:"0px 0px"},{translate:"0px 18px",scale:"1.12 .81"},{translate:"0px 10px",scale:".86 1.12"}],{duration:670}),setTimeout(()=>D.hidden=!0,690)):requestAnimationFrame(xt)}requestAnimationFrame(xt)}return{begin:le,boot:te,tap:ve,actor:st,move:kt,restore:Bt,autoMove:yt,skipIntro:zt,leave:oe,again:Ge,left:he,duet:C,endings:qt,recordEnd:H,intro:Et,land:we,catchCursor:Y,get reverse(){return["reverse","follow","again"].includes(s)},get waiting(){return s==="waiting"},spring(){f=performance.now(),i.wake()},aim(D){g=D==="cup"},stop(){Z()},startOver(){Z(),rt.step=0,rt.taps=[],rt.encore=0,K("first"),Et(!0)},returnCup(){i.focus("cup"),qt()},track(){return s==="landing"||s==="reverse"||s==="follow"||s==="again"?"":rt.phase==="radio"?"radio":["walk","one","two","last","bang","first"].includes(rt.phase)?"cup":""}}}function xp(i,t,e){return Math.min(e,Math.max(t,i))}var yp=(i=!1)=>'<div class="keyset">'+(i?[...mc,"\u6572\u676F"]:mc).map((t,e)=>'<button data-key="'+e+'">'+(e===4?_n("cup"):uc(e))+"<b>"+t+"</b></button>").join("")+"</div>";function vp(i){return'<div class="tile tile'+i+'">'+uc(i)+"<span>"+mc[i]+"</span></div>"}function Mp(i){return i==="hush"?'<div class="clue red"><div class="scope">'+Xd()+'</div><div class="trail">'+vp(2)+"<span>\u2192</span><i>"+_n("boot")+"</i><span>\u2192</span><i>"+_n("boot")+"</i></div><small>\u8D77\u9EDE\u662F\u7D05\u6905\uFF0C\u5F80\u53F3\u8D70\u5169\u6B65\u3002</small></div>":'<div class="clue white"><code>&gt; showCollider 1<span>_</span></code><div class="loop"><i></i>'+Wa.map(vp).join("")+"<i></i><em>"+_n("screw")+"</em></div><small>\u8D70\u9032\u53F3\u9580\u6703\u76F4\u63A5\u5F9E\u5DE6\u9580\u51FA\u4F86\uFF0C\u9580\u672C\u8EAB\u4E0D\u7B97\u4E00\u683C\u3002</small></div>"}function bc(i,t){i==="hush"?(mp(),t(1120,vs),t(1670,vs)):(qs(),t(1810,()=>Xr()))}var bp=i=>'<div class="receipt"><div class="eyebrow">ROOFTOP RADIO\u3000 /\u3000 '+(i==="hush"?"\u7D05\u9580\u7DDA\u7D22":"\u767D\u9580\u7DDA\u7D22")+"</div><h2>"+(i==="hush"?"YOU ESCAPED":"Teleportester\u3000\xB7\u3000END "+rt.alice.at(-1))+"</h2>"+Mp(i)+'<div class="row">'+Xt("backradio","\u56DE\u5230\u6536\u97F3\u6A5F","primary","radio")+Xt("replayClue","\u91CD\u64AD\u7DDA\u7D22","plain","again")+Xa(i)+"</div></div>";function Sp(){let i=rt.clears.hush&&!rt.clears.teleportester?1:0;return'<div class="faceplate" data-band="'+i+'"><div class="labelplate"><div><div class="eyebrow">ROOFTOP RADIO</div><h1 id="panelTitle">'+["\u9084\u5DEE\u5169\u7D1A\u6A13\u68AF","\u9084\u5DEE\u6700\u5F8C\u4E00\u7D1A","\u6A13\u68AF\u63A5\u901A\u4E86"][rt.step]+'</h1></div><div class="tape">\u300C\u6A13\u68AF\u9084\u6C92\u756B\u5B8C\uFF0C\u5148\u62FF\u4E0B\u9762\u56DB\u9846\u9375\u588A\u8457\u8173\u3002\u300D<br><strong>\u2014 Stanley GUO</strong></div></div><div class="tuner"><div class="gauge"><div class="scale"></div><i class="needle"></i><div class="glass"><canvas width="480" height="112" id="stairs" aria-label="BUG \u5728\u534A\u622A\u6A13\u68AF\u524D\u7B49\u5F85"></canvas></div></div><button data-action="dial" class="knob" aria-label="\u8F49\u52D5\u65CB\u9215\u9078\u53F0"><i></i><span>\u9078\u53F0</span></button></div><div class="bays">'+Fn.map((t,e)=>{let n=rt.clears[t];return'<section class="bay bay'+e+(n?" lit":"")+'" data-game="'+t+'"><div class="doorHead"><button data-'+(n?"review":"play")+'="'+t+'" class="door" aria-label="'+(n?"\u91CD\u64AD\u7DDA\u7D22":"Play\u3000\u9700\u9375\u76E4")+" "+Kn[t].name+'"><i class="doorIcon"></i><span>'+Kn[t].name+"<small>"+(n?"\u91CD\u64AD\u7DDA\u7D22":"Play\u3000\xB7\u3000\u9700\u9375\u76E4")+"</small></span></button>"+(n?Xa(t):"")+"</div>"+(n?Mp(t):'<button class="doorPhoto" data-play="'+t+'" aria-label="Play '+Kn[t].name+'\uFF0C\u9700\u9375\u76E4"><img src="'+xc(t)+'" alt=""><span>'+_n("play")+"</span></button>")+"</section>"}).join("")+'</div><div class="readout" aria-live="polite" id="feedback">'+(rt.step===2?"\u6A13\u68AF\u90FD\u63A5\u597D\u4E86\uFF0C\u90A3\u5C0F\u50A2\u4F19\u5DF2\u7D93\u722C\u5230\u684C\u4E0A\u7684\u676F\u8033\u7B49\u4F60\u3002":rt.step===1?"\u7B2C\u4E00\u7D1A\u588A\u597D\u4E86\uFF0C\u9084\u5DEE\u7A7F\u904E\u767D\u9580\u7684\u4E0B\u4E00\u6B65\u3002":Fn.every(t=>rt.clears[t])?"\u5169\u908A\u7DDA\u7D22\u90FD\u9F4A\u4E86\u2014\u2014\u5C0D\u7167\u770B\u770B\uFF0C\u5F9E\u7D05\u6905\u5F80\u53F3\u8D70\u5169\u6B65\u6703\u8E29\u5230\u54EA\u5169\u683C\uFF1F":"\u7D05\u9580\u548C\u767D\u9580\u5404\u85CF\u4E86\u4E00\u534A\u8D70\u6CD5\uFF0C\u96A8\u4FBF\u6311\u4E00\u6247\u9580\u9032\u53BB\u73A9\u5C31\u80FD\u62FF\u5230\u7DDA\u7D22\u3002")+"</div>"+yp()+'<div class="row under">'+Xt("roof","\u56DE\u5230\u5929\u53F0","plain","back")+(rt.step===2?Xt("review","\u91CD\u770B\u676F\u8033\u4E00\u5E55","plain"):Xt("tuned","Play\u3000\xB7\u3000"+Kn[Fn[i]].name+"\u3000\u9700\u9375\u76E4","plain","play"))+"</div></div>"}function xu(i){i&&i.getAnimations({subtree:!0}).forEach(t=>{t.cancel(),t.play()})}function wp(){let i=St(".faceplate"),t=1-Number(i.dataset.band);i.dataset.band=t;let e=St("[data-action=tuned]");e&&(e.innerHTML=_n("play")+"Play\u3000\xB7\u3000"+Kn[Fn[t]].name+"\u3000\u9700\u9375\u76E4"),qs()}function Sc(i,t){xu(St("[data-game="+i+"] .clue")),bc(i,t),St("#feedback").textContent=i==="hush"?"\u958B\u9396\u4E4B\u5F8C\u5F9E\u7D05\u6905\u8D77\u6B65\uFF0C\u9EC3\u96E8\u9774\u5F80\u53F3\u8E29\u4E86\u5169\u6B65\u3002":"\u87BA\u7D72\u6EFE\u9032\u53F3\u908A\u767D\u9580\uFF0C\u76F4\u63A5\u5F9E\u5DE6\u908A\u7A7F\u51FA\u4F86\uFF0C\u6389\u5728\u6700\u5DE6\u90A3\u683C\u3002"}var bn="",_u=0;function Tp(i,t){if(!St("#stairs")||bn==="jump")return;Mi(i);let e=cp(rt,i);_u=performance.now(),bn=e;let n={hush:"BUG \u6307\u4E86\u6307\u9084\u6C92\u4EAE\u7684\u7D05\u9580\u2014\u2014\u5F97\u5148\u53BB\u73A9\u300AHUSH\u300B\u628A\u9580\u6253\u958B\u3002",teleportester:"BUG \u6307\u8457\u53F3\u908A\u7684\u767D\u9580\u2014\u2014\u300ATeleportester\u300B\u90A3\u908A\u9084\u6709\u7DDA\u7D22\u6C92\u62FF\u3002",chair:"BUG \u63A2\u982D\u770B\u4E86\u4E00\u773C\u8173\u4E0B\uFF0C\u7528\u978B\u5C16\u9EDE\u4E86\u9EDE\u7D05\u6905\uFF1A\u8981\u5F9E\u7D05\u6905\u5F80\u53F3\u7B97\u8D77\u3002",loop:"\u7B2C\u4E00\u7D1A\u300C\u5929\u7DDA\u300D\u9084\u7559\u8457\uFF0C\u4E0D\u7528\u91CD\u6309\u3002\u770B\u770B\u7A7F\u904E\u53F3\u9580\u4E4B\u5F8C\u6703\u8E29\u5230\u54EA\u4E00\u683C\uFF1F",spring:"\u55D2\uFF01\u300C\u5929\u7DDA\u300D\u588A\u4E0A\u53BB\u4E86\u3002\u518D\u5F80\u53F3\u8DE8\u4E00\u6B65\u5C31\u6703\u9032\u767D\u9580\u2026\u2026",jump:"\u5B83\u4E00\u982D\u885D\u9032\u4E86\u53F3\u908A\u767D\u9580\u2014\u2014\u54A6\uFF0C\u5DE6\u908A\u600E\u9EBC\u6C92\u4EBA\u51FA\u4F86\uFF1F",done:"\u8ABF\u983B\u7A97\u88E1\u5DF2\u7D93\u6C92\u4EBA\u4E86\uFF0C\u5FEB\u53BB\u770B\u770B\u684C\u4E0A\u7684\u642A\u74F7\u676F\uFF01"};St("#feedback").textContent=n[e];let s=St("[data-game="+e+"] .door");s&&(s.animate([{opacity:1},{opacity:.42,transform:"translateX(5px)"},{opacity:1}],{duration:430,iterations:2}),s.focus({preventScroll:!0})),e==="loop"&&(xu(St(".clue.white")),t.later(1810,()=>Xr())),e==="chair"&&xu(St(".clue.red")),e==="spring"&&(St("#panelTitle").textContent="\u9084\u5DEE\u6700\u5F8C\u4E00\u7D1A",vs(),t.spring(),On()),e==="jump"&&(rt.phase="outside",On(),qs(),t.jump())}function Ap(){bn="",_u=0;let i=St("#stairs"),t=i.getContext("2d"),e=0;function n(s){if(!i.isConnected||(requestAnimationFrame(n),s-e<48))return;e=s;let r=s-_u,a=rt.step,o=a===2&&bn==="jump"&&r<450?1:a;t.clearRect(0,0,480,112);let l=(d,x,g,m,_)=>{t.fillStyle=d,t.fillRect(x,g,m,_)},c=(d,x,g,m="#ffe5a1",_=16)=>{t.fillStyle=m,t.font="bold "+_+"px monospace",t.textAlign="center",t.fillText(d,x,g)};for(let d=0;d<4;d++)l("#c9945622",d*94+38,97-d*18,92,112),l("#f6c472",d*94+38,97-d*18,92,3);l("#103134",131,22,188,90);for(let d=0;d<2;d++){let x=d<o,g=79-d*18,m=132+94*d;if(x)l("#c49451",m,g,92,46),l("#ffe492",m,g,92,4),c(d?"\u676F":"\u5929\u7DDA",m+46,g+20,"#241e1b",15);else for(let _=0;_<92;_+=10)l("#ccac7b",m+_,g,5,2)}l("#d65c46",56,85,43,10),l("#f8794b",56,66,5,22),l("#d65c46",56,66,28,4),l("#fff6c8",380,3,35,76),l("#91d0bb",381,6,6,71);let u=r<2400&&Fn.includes(bn);if(u&&c(bn==="hush"?"\u2199 HUSH":"\u2198 ALICE",bn==="hush"?185:311,33,"#ffe27e",23),(bn==="spring"||bn==="loop")&&r<2200&&(t.save(),t.translate(271,89),t.rotate(bn==="spring"&&r<1100?Math.sin(r*.013)*.36*(1-r/1100):0),l("#b1d3d1",0,-64,3,64),l("#fb6041",-2,-68,7,6),t.restore()),bn==="jump"&&r>470||o===2&&bn!=="jump")return;let h=bn==="jump"?180+r*.49:o?180:99,f=bn==="chair"&&r<2100,p=bn==="loop"&&r<2200;Hr(t,h,o?77:95,2.48,{pose:p?"knock":"look",side:f||p||u&&bn==="hush"?-1:1,walk:f||bn==="jump"?s*.001:0,tap:p},s*.001),f&&c("\u2193",49,58,"#ffc453",28)}requestAnimationFrame(n)}function Ep(){return'<div class="faceplate recorder"><div class="eyebrow">TAPE RECORDER\u3000 /\u3000 \u958B\u5834\u66F2</div><h1 id="panelTitle">Make Something</h1><p>\u96A8\u624B\u6309\u4E0B\u9762\u4E94\u9846\u9375\uFF0C\u5E6B\u6211\u7684\u81EA\u6211\u4ECB\u7D39\u914D\u4E00\u6BB5\u5C0F\u7247\u982D\u5427\u3002\u6309\u7B2C\u4E00\u4E0B\u624D\u958B\u59CB\u8A08\u6642\uFF0C\u6700\u9577\u516B\u79D2\u3002</p><div class="meterline"><span id="timer">00.0</span><div id="track"></div></div>'+yp(!0)+'<div id="feedback" class="readout" aria-live="polite">\u6309\u4EFB\u610F\u4E00\u9846\u9375\u5C31\u6703\u958B\u59CB\u9304\uFF08\u53EA\u8A18\u6309\u9375\u7BC0\u594F\uFF0C\u4E0D\u6703\u958B\u9EA5\u514B\u98A8\uFF09\u3002</div><div class="row">'+Xt("stop","\u505C\u6B62","plain")+Xt("listen","\u8A66\u807D","plain","play")+Xt("retake","\u91CD\u9304","plain","again")+Xt("keep","\u5B58\u70BA\u958B\u5834\u66F2","primary","record")+"</div></div>"}function Cp(i,t){let e=[],n=0,s=0,r=!1,a=0,o=St("#feedback"),l=St("#track"),c=St("#timer"),u=p=>o.textContent=p;function h(){!e.length||r||(r=!0,clearInterval(s),u("\u9304\u4E86 "+e.length+" \u500B\u97F3\uFF0C\u53EF\u4EE5\u5148\u8A66\u807D\u770B\u770B\uFF0C\u6EFF\u610F\u518D\u5B58\u8D77\u4F86\u3002"))}function f(){let p=Math.min(8e3,performance.now()-n);c.textContent=(p/1e3).toFixed(1).padStart(4,"0"),l.style.setProperty("--time",p/80+"%"),(p===8e3||e.length===48)&&h()}return{hit(p){if(r){u("\u9019\u6BB5\u5DF2\u7D93\u9304\u5B8C\u56C9\uFF0C\u60F3\u6539\u7684\u8A71\u6309\u300C\u91CD\u9304\u300D\u3002");return}let d=performance.now();if(n||(n=d,s=window.setInterval(f,50),u("\u25CF\u3000\u9304\u97F3\u4E2D\u2026\u2026\u5F48\u5B8C\u6309\u300C\u505C\u6B62\u300D\u5C31\u884C\u3002")),d-n>8e3){h();return}e.push([p,Math.round(d-n)]),Mi(p),f(),l.insertAdjacentHTML("beforeend",'<i style="left:'+(d-n)/80+"%;bottom:"+(9+15*p)+'%"></i>')},stop:h,listen(){if(!e.length){u("\u4F60\u9084\u6C92\u6309\u4EFB\u4F55\u97F3\u5462\uFF0C\u96A8\u4FBF\u5F48\u5E7E\u4E0B\u8A66\u8A66\u3002");return}h();let p=++a;u("\u8A66\u807D\u4E2D\u2026\u2026"),e.forEach(([d,x])=>i(x,()=>{p===a&&(Mi(d),vu(d))})),i(e.at(-1)[1]+590,()=>{p===a&&u("\u807D\u8D77\u4F86\u4E0D\u932F\u7684\u8A71\uFF0C\u6309\u300C\u5B58\u70BA\u958B\u5834\u66F2\u300D\u5C31\u6703\u7559\u5B58\u4E0B\u4F86\u3002")})},retake(){clearInterval(s),a++,n=0,e=[],r=!1,l.innerHTML="",l.style.setProperty("--time","0%"),c.textContent="00.0",u("\u6E05\u7A7A\u4E86\uFF0C\u6309\u4E0B\u4E00\u9846\u9375\u5C31\u91CD\u65B0\u958B\u9304\u3002")},keep(){if(!e.length){u("\u5148\u96A8\u4FBF\u5F48\u5E7E\u500B\u97F3\u518D\u5B58\u5427\u3002");return}h(),rt.notes=e.map(([p,d])=>[p,d]),t()},dispose(){clearInterval(s),a++}}}function vu(i){St('[data-key="'+i+'"]')?.animate([{transform:"translateY(3px)",background:"#ffd94c"},{transform:"none"}],{duration:300})}async function Rp(i,t,e){let n=JSON.parse(document.getElementById("files-"+i).textContent),s={};for(let[a,[o,l]]of Object.entries(n.files)){if(t())return;let c=new Blob([Uint8Array.fromBase64?Uint8Array.fromBase64(l):Uint8Array.from(atob(l),h=>h.charCodeAt(0))]).stream(),u=await new Response(c.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(t())return;a.endsWith(".worklet.js")?s[a]="data:text/javascript;base64,"+btoa(String.fromCharCode(...new Uint8Array(u))):(s[a]=URL.createObjectURL(new Blob([u],{type:o})),e.push(s[a]))}let r=n.html;for(let[a,o]of Object.entries(s))r=r.replaceAll('"'+a+'"','"'+o+'"');if(i==="hush"){let a=function(o){let l=window.fetch.bind(window),c=u=>typeof u=="string"&&Object.hasOwn(o,u)?o[u]:u;if(window.fetch=(u,h)=>l(c(u),h),window.Worklet){let u=Worklet.prototype.addModule;Worklet.prototype.addModule=function(h,f){return u.call(this,c(h),f)}}};r=r.replace("<head>",()=>"<head><script>("+a.toString()+")("+JSON.stringify(s)+")<\/script>")}return r}function Ip(i){let t=null,e="",n=0,s=!1,r=[],a=[],o=St("#player"),l=St("#prize"),c=St("#boot"),u=(d,x)=>a.push(setTimeout(x,d));function h(){gu(!!e&&!s);let d=rt.mute?"\u958B\u555F\u8072\u97F3":"\u975C\u97F3";for(let x of[St("#sound"),St("#audioGame")])x.innerHTML=_n(rt.mute?"off":"sound"),x.title=d,x.setAttribute("aria-label",d),x.setAttribute("aria-pressed",String(!rt.mute));try{let x=t?.contentWindow;x&&(x.radioMute?.(rt.mute||s),x.stationMusic=rt.mute||s?0:.81)}catch{}}function f(d=!0){if(!e)return;let x=e;n++,e="",s=!1,t?.remove(),t=null,document.fullscreenElement&&document.exitFullscreen()?.catch(()=>{}),r.forEach(g=>URL.revokeObjectURL(g)),r=[],a.forEach(clearTimeout),a=[],l.innerHTML="",l.hidden=!0,o.hidden=!0,St("#app").inert=!1,h(),d&&i(x)}async function p(d){e&&f(!1);let x=++n;e=d,s=!1,o.hidden=!1,St("#app").inert=!0,l.hidden=!0,h(),St("#gameName").textContent=Kn[d].name,St("#controls").textContent=Kn[d].controls,c.textContent="\u6B63\u5728\u8F09\u5165 "+Kn[d].name+"\u2026\u2026",St("#full").hidden=!document.fullscreenEnabled;let g=document.createElement("iframe");g.title=Kn[d].name,g.allow="autoplay; fullscreen; gamepad",g.allowFullscreen=!0;try{if(St("#files-"+d)){let m=await Rp(d,()=>x!==n,r);if(!m||x!==n)return;g.srcdoc=m}else{if(location.protocol==="file:")throw Error("\u76F4\u63A5\u96D9\u64CA HTML \u6C92\u8FA6\u6CD5\u8F09\u5165\u904A\u6232\u6A94\uFF0C\u8ACB\u6539\u958B\u55AE\u6A94\u96E2\u7DDA\u7248\uFF0C\u6216\u7528\u672C\u6A5F\u4F3A\u670D\u5668\u6253\u958B\u3002");g.src="games/"+d+"/index.html"}g.onload=()=>{x===n&&(h(),g.focus(),g.contentDocument?.querySelector("canvas")?.focus())},t=g,St("#cartridge").appendChild(g)}catch(m){x===n&&(c.textContent="\u8F09\u5165\u5931\u6557\u3002"+m.message)}}return window.addEventListener("message",d=>{let x=location.protocol==="file:"&&d.origin==="null"?"null":location.origin;if(s||!e||!op(d,t?.contentWindow,x,e))return;let g=e;s=!0,lp(g,d.data.ending),h(),l.innerHTML=bp(g),l.hidden=!1,t.inert=!0,l.querySelector("button").focus({preventScroll:!0}),bc(g,u)}),St("#returnGame").onclick=()=>f(),St("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await o.requestFullscreen(),t?.focus()}catch{St("#full").hidden=!0}},{stop:f,launch:p,mix:h,get active(){return e},get won(){return s},replay(){St("#prize .clue")?.getAnimations({subtree:!0}).forEach(x=>{x.cancel(),x.play()}),bc(e,u)}}}var Si=St("#sheet"),Lp=St("#inside"),oi=St("#pin"),L2=St("#app"),Ce=null,jn="",yu=[],Yr=null,Zs=!1,Ys=!1,Pp=0,Js=!1,Dp=null,qr=(i,t)=>yu.push(setTimeout(t,i)),Su={cup:"\u6572\u642A\u74F7\u676F",junction:"\u8857\u53E3\u5BE6\u9A57",crt:"\u820A\u96FB\u8166",reel:"\u958B\u5377\u9304\u97F3\u6A5F",radio:"\u6536\u97F3\u6A5F",door:"\u5929\u53F0\u5165\u53E3",bed:"\u95A3\u6A13",ladder:"\u6728\u68AF",vr:"VR \u982D\u6234\u88DD\u7F6E",photos:"\u684C\u4E0A\u7684\u7167\u7247",disk:"\u78C1\u789F\u76D2",tank:"\u6C34\u7BB1",star:"\u661F\u71C8",window:"\u7DAD\u6E2F",clothes:"\u667E\u8863\u7E69",mast:"\u5929\u7DDA",kid:"\u9EC3\u96E8\u8863",box:"\u5931\u7269\u62DB\u9818",books:"\u624B\u8A18"};function wu(i,t=2800){let e=St("#toast");e.textContent=i,e.hidden=!1,clearTimeout(Pp),Pp=window.setTimeout(()=>e.hidden=!0,t)}var li=Ip(i=>{Tc(),rt.step===2?(ne.endings(),Ce?.focus("cup")):rt.clears[i]?(ne.skipIntro(),Gn("radio")):Gn(i)}),ne=_p({paused:()=>!!jn||!!li.active,focus:i=>Ce?.focus(i),hasScene:()=>!!Ce,wake:()=>Ce?.wake(),notify:wu}),wc=()=>!!jn||!!li.active||ne.reverse;function Tc(){yu.forEach(clearTimeout),yu=[],Yr?.dispose(),Yr=null}function $n(){if(!Si.open)return;let i=jn;jn="",Si.close(),Lp.innerHTML="",Tc(),i==="street"&&Ce?.focus(""),i==="radio"&&Js&&(Js=!1,Ce?.dial("ON AIR"),ne.land()),Ce?.wake(),Dp?.focus?.({preventScroll:!0})}function Gn(i){li.active||Js||(Tc(),Si.open||(Dp=St("#world")),jn==="street"&&i!=="street"&&Ce?.focus(""),ne.reverse&&ne.returnCup(),Ce?.release(),oi.hidden=!0,jn=i,i==="radio"&&rt.step<2&&ne.skipIntro(),i==="radio"&&Ce?.dial(rt.step===2?"ON AIR":"BUG"),Si.className=["radio","record"].includes(i)?"machine":["draft","files"].includes(i)?"crt":i==="street"?"street":"paper "+i,Lp.innerHTML=i==="radio"?Sp():i==="record"?Ep():fp(i),Si.open||Si.showModal(),Si.scrollTop=0,St("#close").focus({preventScroll:!0}),i==="radio"&&(Ap(),rt.clears.hush&&!rt.clears.teleportester&&Sc("hush",qr),rt.clears.teleportester&&!rt.clears.hush&&Sc("teleportester",qr),rt.clears.teleportester&&rt.clears.hush&&(St("#feedback").textContent=rt.step===1?"\u7B2C\u4E00\u7D1A\u588A\u597D\u4E86\uFF0C\u9084\u5DEE\u7A7F\u904E\u767D\u9580\u7684\u4E0B\u4E00\u6B65\u3002":rt.step===2?"\u6A13\u68AF\u90FD\u63A5\u597D\u4E86\uFF0C\u90A3\u5C0F\u50A2\u4F19\u5DF2\u7D93\u722C\u5230\u684C\u4E0A\u7684\u676F\u8033\u7B49\u4F60\u3002":"\u5169\u908A\u7DDA\u7D22\u90FD\u9F4A\u4E86\u2014\u2014\u5C0D\u7167\u770B\u770B\uFF0C\u5F9E\u7D05\u6905\u5F80\u53F3\u8D70\u5169\u6B65\u6703\u8E29\u5230\u54EA\u5169\u683C\uFF1F")),i==="record"&&(Yr=Cp(qr,()=>{$n(),Ce?.focus("cup"),ne.recordEnd()})),i==="street"&&(Zs=Ys=!1,Ce?.focus("crossing"),Mu()))}function Mu(){St("#roadText").textContent=Zs?Ys?"\u7DA0\u71C8\u4E86\uFF0C\u5C0F\u9EC3\u96E8\u8863\u81EA\u5DF1\u7E5E\u904E\u8DEF\u4E2D\u9593\u7684\u96EA\u7CD5\u7B52\uFF0C\u8D70\u5230\u5C0D\u9762\u53BB\u4E86\u3002":"\u7684\u58EB\u5728\u767D\u7DDA\u524D\u505C\u4F4F\uFF0C\u5C0F\u9EC3\u96E8\u8863\u6162\u6162\u8D70\u904E\u6591\u99AC\u7DDA\u3002":Ys?"\u6591\u99AC\u7DDA\u4E2D\u9593\u64FA\u4E86\u96EA\u7CD5\u7B52\u3002\u8F49\u6210\u7DA0\u71C8\uFF0C\u770B\u770B\u5B83\u6703\u600E\u9EBC\u8D70\u3002":"\u73FE\u5728\u9084\u662F\u7D05\u71C8\uFF0C\u5C0F\u9EC3\u96E8\u8863\u4E56\u4E56\u7AD9\u5728\u8DEF\u908A\u7B49\u3002",St("[data-action=go]").textContent=Zs?"\u8F49\u7D05\u71C8":"\u8F49\u7DA0\u71C8",St("[data-action=obstacle]").textContent=Ys?"\u79FB\u8D70\u8DEF\u969C":"\u653E\u4E0B\u8DEF\u969C",Ce?.traffic(Zs,Ys)}function W_(i){if(wc())return;let t={crt:"files",disk:"works",photos:"works",books:"about",junction:"street",vr:"visor",window:"echoes",radio:"radio",reel:rt.step===2?"record":"help",kid:"about"}[i];if(t)return Gn(t);if(i==="cup")return ne.tap();if(i==="door")return Ce?.home();i==="star"?Mi(0):i==="mast"?Mi(3):ys(),wu({bed:"\u5594\uFF0C\u539F\u4F86\u8033\u6A5F\u585E\u5728\u88AB\u5B50\u5E95\u4E0B\uFF0C\u5BB3\u6211\u627E\u4E86\u534A\u5929\u3002",ladder:"\u9019\u67B6\u6728\u68AF\u7B2C\u4E09\u7D1A\u8E29\u4E0A\u53BB\u7279\u5225\u97FF\uFF0C\u4E00\u76F4\u61F6\u5F97\u4FEE\u3002",mast:"\u820A\u5929\u7DDA\uFF0C\u6572\u4E00\u4E0B\u9084\u6703\u6709\u9EDE\u91D1\u5C6C\u56DE\u97F3\u3002",tank:"\u9435\u76AE\u6C34\u7BB1\u7A7A\u4E86\u4E00\u534A\uFF0C\u6572\u8D77\u4F86\u60B6\u60B6\u7684\u3002",clothes:"\u6628\u665A\u5FD8\u8A18\u6536\u886B\uFF0C\u9019\u4E0B\u53C8\u8981\u91CD\u65B0\u667E\u4E7E\u4E86\u3002",star:"\u7A97\u908A\u639B\u7684\u5C0F\u661F\u71C8\u3002\u6A13\u4E0B\u8336\u9910\u5EF3\u7684\u9713\u8679\u71C8\u9019\u6642\u5019\u4E5F\u9084\u6C92\u95DC\u3002",box:"\u7D19\u7BB1\u88E1\u4E0D\u77E5\u70BA\u751A\u9EBC\u53EA\u5269\u4E00\u96BB\u5C0F\u5C0F\u865F\u7684\u9EC3\u96E8\u9774\uFF0C\u53E6\u4E00\u96BB\u5927\u6982\u7A7F\u5728\u8AB0\u8173\u4E0A\u5427\u3002"}[i]||Su[i])}function X_(i,t,e,n){if(!i||!n||Ce?.active()||Ce?.mode==="window"||ne.waiting||wc()||Ce?.mode==="overview"){oi.hidden=!0;return}oi.hidden=!1,oi.dataset.object=i,oi.setAttribute("aria-label",Su[i]),oi.style.left=t+"px",oi.style.top=e+"px"}function q_(i){if(!Js)switch(i){case"home":$n(),Ce?.home();break;case"view":$n(),Ce?.focus(Ce.mode==="overview"?"":"overview");break;case"window":$n(),Ce?.focus("window");break;case"desk":$n(),Ce?.focus("desk");break;case"roof":case"close":$n();break;case"listenIntro":rt.mute&&Np(),ne.intro();break;case"skip":ne.skipIntro();break;case"intro":$n(),Ce?.home(),ne.startOver();break;case"move":ne.autoMove();break;case"station":ne.leave();break;case"tap":ne.tap();break;case"go":Zs=!Zs,Mu(),sn(Zs?668:391);break;case"obstacle":Ys=!Ys,Mu(),sn(430);break;case"backradio":li.stop();break;case"replayClue":li.replay();break;case"dial":wp();break;case"tuned":Up(Fn[Number(St(".faceplate").dataset.band)]);break;case"again":rt.step===2&&ne.again();break;case"duet":rt.step===2&&ne.duet();break;case"left":ne.left();break;case"fast":ne.endings();break;case"review":$n(),ne.land();break;case"return":ne.returnCup();break;case"stop":case"keep":case"listen":case"retake":Yr?.[i]();break;default:Gn(i)}}function Up(i){!Fn.includes(i)||Js||($n(),Tc(),Ce?.release(),li.launch(i))}function Np(){rt.mute=!rt.mute,On(),li.mix(),rt.mute||(vc(),ys()),li.active&&!li.won&&St("#cartridge iframe")?.focus()}function bu(i){if(!Js){if(vu(i),Yr){Yr.hit(i);return}jn==="radio"&&Tp(i,{later:qr,spring:()=>{ne.spring(),St(".knob i")?.animate([{rotate:"0deg"},{rotate:"-18deg"},{rotate:"18deg"},{rotate:"0deg"}],{duration:410,iterations:2})},jump:()=>{Js=!0,qr(1270,$n)}})}}for(let i of document.querySelectorAll("[data-icon]"))i.insertAdjacentHTML("afterbegin",_n(i.dataset.icon));St("#work").onclick=()=>Gn("works");St("#about").onclick=()=>Gn("about");St("#radio").onclick=()=>Gn("radio");St("#help").onclick=()=>Gn("help");St("#computer").onclick=()=>Gn("files");St("#home").onclick=()=>{ne.reverse&&ne.returnCup(),Ce?.home()};St("#close").onclick=$n;St("#sound").onclick=St("#audioGame").onclick=Np;Si.oncancel=i=>{i.preventDefault(),$n()};Si.addEventListener("click",i=>{if(i.target===Si){let t=Si.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&$n()}});oi.onpointerenter=()=>ne.aim(oi.dataset.object);oi.onpointerleave=()=>ne.aim("");oi.onclick=()=>{oi.dataset.object==="cup"?ne.tap():Gn("radio")};document.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;e.project?Gn(e.project):e.play?Up(e.play):e.action?q_(e.action):e.review?Sc(e.review,qr):e.key!=null&&bu(Number(e.key))});document.addEventListener("pointerdown",i=>{vc(),!wc()&&ne.waiting&&!i.target.closest("button")&&ne.begin()},!0);document.addEventListener("keydown",i=>{if(li.active||i.ctrlKey||i.altKey||i.metaKey||i.isComposing||i.repeat)return;let t=i.key.toLowerCase();if(t!=="tab"){if(vc(),jn){(jn==="record"||jn==="radio")&&"asdf".includes(t)&&(i.preventDefault(),bu("asdf".indexOf(t))),jn==="record"&&i.code==="Space"&&(i.preventDefault(),bu(4));return}if(ne.reverse){["a","arrowleft"].includes(t)&&(i.preventDefault(),ne.left()),t==="escape"&&ne.returnCup();return}t==="b"?Gn("radio"):t==="c"?Gn("files"):t==="?"||t==="h"?Gn("help"):i.code==="Space"&&!i.target.closest("button")?(i.preventDefault(),ne.tap()):ne.waiting&&["w","s","a","d","e","f"].includes(t)&&ne.begin()}});li.mix();ne.boot();try{Ce=rp(St("#world"),{blocked:wc,sleeping:()=>!!li.active||!!jn&&!["street","radio"].includes(jn),notify:wu,pick:W_,label:i=>Su[i]||i,tracked:ne.track,pin:X_,move:ne.move,actor:ne.actor,aim:ne.aim,catchCursor:ne.catchCursor}),rt.step===2?Ce.focus("cup"):["walk","one","two","last","bang","question"].includes(rt.phase)&&Ce.focus("desk")}catch(i){console.error(i),St("#fallback").hidden=!1,St("#fallback").textContent="\u4F60\u7684\u700F\u89BD\u5668\u76EE\u524D\u6C92\u958B WebGL 2\uFF0C\u8DD1\u4E0D\u52D5 3D \u5929\u53F0\uFF0C\u4E0D\u904E\u9084\u662F\u53EF\u4EE5\u76F4\u63A5\u9EDE\u53F3\u4E0A\u89D2\u770B\u4F5C\u54C1\u96C6\u548C\u73A9\u6536\u97F3\u6A5F\u3002",St("#room").classList.add("flat")}})();
