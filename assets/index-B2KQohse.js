(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const Ld=`The MIT License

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
`;const Il="187",Id=0,bc=1,Dd=2,Gs=1,Nd=2,Fs=3,_r=0,Ln=1,Un=2,ts=0,Vs=1,Js=2,Ec=3,wc=4,vh=5,kr=100,Ud=101,Fd=102,Od=103,zd=104,_h=200,R0=201,Bd=202,Hd=203,Mh=204,Sh=205,Gd=206,Vd=207,Wd=208,yh=209,Xd=210,kd=211,qd=212,Yd=213,Zd=214,C0=0,P0=1,L0=2,$s=3,I0=4,D0=5,N0=6,U0=7,bh=0,Kd=1,Jd=2,Ri=0,Eh=1,wh=2,Th=3,Ah=4,Rh=5,Ch=6,Ph=7,Lh=300,ss=301,Qs=302,Ga=303,Va=304,Mr=1e3,Ti=1001,F0=1002,cn=1003,$d=1004,xo=1005,en=1006,Wa=1007,In=1008,Fn=1009,Ih=1010,Dh=1011,js=1012,Dl=1013,ui=1014,Qn=1015,di=1016,Nl=1017,Ul=1018,os=1020,Nh=35902,Uh=35899,Fh=1021,Oh=1022,ci=1023,Ji=1026,ki=1027,Er=1028,Fl=1029,$i=1030,Ol=1031,zl=1033,Yo=33776,Zo=33777,Ko=33778,Jo=33779,O0=35840,z0=35841,B0=35842,H0=35843,G0=36196,V0=37492,W0=37496,X0=37488,k0=37489,aa=37490,q0=37491,Y0=37808,Z0=37809,K0=37810,J0=37811,$0=37812,Q0=37813,j0=37814,el=37815,tl=37816,nl=37817,il=37818,rl=37819,sl=37820,ol=37821,al=36492,ll=36494,cl=36495,fl=36283,hl=36284,la=36285,ul=36286,Qd=3200,dl=0,jd=1,Vi="",mn="srgb",ca="srgb-linear",fa="linear",Dt="srgb",Xa=7680,e1=519,t1=512,n1=513,i1=514,zh=515,r1=516,s1=517,Bh=518,Hh=519,o1=35044,a1=35048,Tc="300 es",jn=2e3,eo=2001;function l1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function to(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function c1(){const t=to("canvas");return t.style.display="block",t}const Ac={};function Rc(...t){const e="THREE."+t.shift();console.log(e,...t)}function Gh(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function it(...t){t=Gh(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function At(...t){t=Gh(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function $o(...t){const e=t.join(" ");e in Ac||(Ac[e]=!0,it(...t))}function f1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const h1={[C0]:C0,[L0]:N0,[I0]:I0,[$s]:D0,[P0]:P0,[N0]:L0,[U0]:U0,[D0]:$s};class wr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Cc=1234567;const Ws=Math.PI/180,no=180/Math.PI;function Tr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[t&255]+_n[t>>8&255]+_n[t>>16&255]+_n[t>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function gt(t,e,n){return Math.max(e,Math.min(n,t))}function Bl(t,e){return(t%e+e)%e}function u1(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function d1(t,e,n){return t!==e?(n-t)/(e-t):0}function Xs(t,e,n){return(1-n)*t+n*e}function p1(t,e,n,i){return Xs(t,e,1-Math.exp(-n*i))}function m1(t,e=1){return e-Math.abs(Bl(t,e*2)-e)}function g1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function x1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function v1(t,e){return t+Math.floor(Math.random()*(e-t+1))}function _1(t,e){return t+Math.random()*(e-t)}function M1(t){return t*(.5-Math.random())}function S1(t){t!==void 0&&(Cc=t);let e=Cc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y1(t){return t*Ws}function b1(t){return t*no}function E1(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function w1(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Vh(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function T1(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),f=o((e+i)/2),d=s((e-i)/2),u=o((e-i)/2),h=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":t.set(a*f,l*d,l*u,a*c);break;case"YZY":t.set(l*u,a*f,l*d,a*c);break;case"ZXZ":t.set(l*d,l*u,a*f,a*c);break;case"XZX":t.set(a*f,l*g,l*h,a*c);break;case"YXY":t.set(l*h,a*f,l*g,a*c);break;case"ZYZ":t.set(l*g,l*h,a*f,a*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wh(t,e){if(e.constructor===Float32Array)return t;const n=Hl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Xh(t,e){if(e.constructor===Float32Array)return t;const n=Hl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Ht={DEG2RAD:Ws,RAD2DEG:no,generateUUID:Tr,clamp:gt,euclideanModulo:Bl,mapLinear:u1,inverseLerp:d1,lerp:Xs,damp:p1,pingpong:m1,smoothstep:g1,smootherstep:x1,randInt:v1,randFloat:_1,randFloatSpread:M1,seededRandom:S1,degToRad:y1,radToDeg:b1,isPowerOfTwo:E1,ceilPowerOfTwo:w1,floorPowerOfTwo:Vh,setQuaternionFromProperEuler:T1,normalize:Xh,denormalize:Wh},lc=class lc{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lc.prototype.isVector2=!0;let fe=lc;class Li{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],d=i[r+3],u=s[o+0],h=s[o+1],g=s[o+2],x=s[o+3];if(d!==x||l!==u||c!==h||f!==g){let p=l*u+c*h+f*g+d*x;p<0&&(u=-u,h=-h,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){const _=Math.acos(p),y=Math.sin(_);m=Math.sin(m*_)/y,a=Math.sin(a*_)/y,l=l*m+u*a,c=c*m+h*a,f=f*m+g*a,d=d*m+x*a}else{l=l*m+u*a,c=c*m+h*a,f=f*m+g*a,d=d*m+x*a;const _=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=_,c*=_,f*=_,d*=_}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],d=s[o],u=s[o+1],h=s[o+2],g=s[o+3];return e[n]=a*g+f*d+l*h-c*u,e[n+1]=l*g+f*u+c*d-a*h,e[n+2]=c*g+f*h+a*u-l*d,e[n+3]=f*g-a*d-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),d=a(s/2),u=l(i/2),h=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*f*d+c*h*g,this._y=c*h*d-u*f*g,this._z=c*f*g+u*h*d,this._w=c*f*d-u*h*g;break;case"YXZ":this._x=u*f*d+c*h*g,this._y=c*h*d-u*f*g,this._z=c*f*g-u*h*d,this._w=c*f*d+u*h*g;break;case"ZXY":this._x=u*f*d-c*h*g,this._y=c*h*d+u*f*g,this._z=c*f*g+u*h*d,this._w=c*f*d-u*h*g;break;case"ZYX":this._x=u*f*d-c*h*g,this._y=c*h*d+u*f*g,this._z=c*f*g-u*h*d,this._w=c*f*d+u*h*g;break;case"YZX":this._x=u*f*d+c*h*g,this._y=c*h*d+u*f*g,this._z=c*f*g-u*h*d,this._w=c*f*d-u*h*g;break;case"XZY":this._x=u*f*d-c*h*g,this._y=c*h*d-u*f*g,this._z=c*f*g+u*h*d,this._w=c*f*d+u*h*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],f=n[6],d=n[10],u=i+a+d;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>d){const h=2*Math.sqrt(1+i-a-d);this._w=(f-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){const h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cc=class cc{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Pc.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Pc.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*n-s*r),d=2*(s*i-o*n);return this.x=n+l*c+o*d-a*f,this.y=i+l*f+a*c-s*d,this.z=r+l*d+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this.z=gt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this.z=gt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cc.prototype.isVector3=!0;let U=cc;const ka=new U,Pc=new Li,fc=class fc{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],h=i[5],g=i[8],x=r[0],p=r[3],m=r[6],_=r[1],y=r[4],S=r[7],E=r[2],b=r[5],M=r[8];return s[0]=o*x+a*_+l*E,s[3]=o*p+a*y+l*b,s[6]=o*m+a*S+l*M,s[1]=c*x+f*_+d*E,s[4]=c*p+f*y+d*b,s[7]=c*m+f*S+d*M,s[2]=u*x+h*_+g*E,s[5]=u*p+h*y+g*b,s[8]=u*m+h*S+g*M,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return n*o*f-n*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=f*o-a*c,u=a*l-f*s,h=c*s-o*l,g=n*d+i*u+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(r*c-f*i)*x,e[2]=(a*i-r*o)*x,e[3]=u*x,e[4]=(f*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=h*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return $o("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qa.makeScale(e,n)),this}rotate(e){return $o("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qa.makeRotation(-e)),this}translate(e,n){return $o("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qa.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fc.prototype.isMatrix3=!0;let Ke=fc;const qa=new Ke,Lc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ic=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A1(){const t={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Dt&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(r.r=ns(r.r),r.g=ns(r.g),r.b=ns(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vi?fa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ca]:{primaries:e,whitePoint:i,transfer:fa,toXYZ:Lc,fromXYZ:Ic,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:Lc,fromXYZ:Ic,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),t}const St=A1();function Ci(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ns(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Rr;class R1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rr===void 0&&(Rr=to("canvas")),Rr.width=e.width,Rr.height=e.height;const r=Rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=to("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ci(n[i]/255)*255):n[i]=Ci(n[i]);return{data:n,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C1=0;class Gl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ya(r[o].image)):s.push(Ya(r[o]))}else s=Ya(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Ya(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?R1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}let P1=0;const Za=new U;class fn extends wr{constructor(e=fn.DEFAULT_IMAGE,n=fn.DEFAULT_MAPPING,i=Ti,r=Ti,s=en,o=In,a=ci,l=Fn,c=fn.DEFAULT_ANISOTROPY,f=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Tr(),this.name="",this.source=new Gl(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){it(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){it(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mr:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case F0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mr:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case F0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Lh;fn.DEFAULT_ANISOTROPY=1;const hc=class hc{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],h=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,S=(h+1)/2,E=(m+1)/2,b=(f+u)/4,M=(d+x)/4,w=(g+p)/4;return y>S&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=b/i,s=M/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=b/r,s=w/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=M/s,r=w/s),this.set(i,r,s,n),this}let _=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-x)/_,this.z=(u-f)/_,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this.z=gt(this.z,e.z,n.z),this.w=gt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this.z=gt(this.z,e,n),this.w=gt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hc.prototype.isVector4=!0;let st=hc;class L1 extends wr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new st(0,0,e,n),this.scissorTest=!1,this.viewport=new st(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new fn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Gl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends L1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class kh extends fn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qh extends fn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Pa=class Pa{constructor(e,n,i,r,s,o,a,l,c,f,d,u,h,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,f,d,u,h,g,x,p)}set(e,n,i,r,s,o,a,l,c,f,d,u,h,g,x,p){const m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=d,m[14]=u,m[3]=h,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pa().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Cr.setFromMatrixColumn(e,0).length(),s=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*f,h=o*d,g=a*f,x=a*d;n[0]=l*f,n[4]=-l*d,n[8]=c,n[1]=h+g*c,n[5]=u-x*c,n[9]=-a*l,n[2]=x-u*c,n[6]=g+h*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*f,h=l*d,g=c*f,x=c*d;n[0]=u+x*a,n[4]=g*a-h,n[8]=o*c,n[1]=o*d,n[5]=o*f,n[9]=-a,n[2]=h*a-g,n[6]=x+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*f,h=l*d,g=c*f,x=c*d;n[0]=u-x*a,n[4]=-o*d,n[8]=g+h*a,n[1]=h+g*a,n[5]=o*f,n[9]=x-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*f,h=o*d,g=a*f,x=a*d;n[0]=l*f,n[4]=g*c-h,n[8]=u*c+x,n[1]=l*d,n[5]=x*c+u,n[9]=h*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,h=o*c,g=a*l,x=a*c;n[0]=l*f,n[4]=x-u*d,n[8]=g*d+h,n[1]=d,n[5]=o*f,n[9]=-a*f,n[2]=-c*f,n[6]=h*d+g,n[10]=u-x*d}else if(e.order==="XZY"){const u=o*l,h=o*c,g=a*l,x=a*c;n[0]=l*f,n[4]=-d,n[8]=c*f,n[1]=u*d+x,n[5]=o*f,n[9]=h*d-g,n[2]=g*d-h,n[6]=a*f,n[10]=x*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I1,e,D1)}lookAt(e,n,i){const r=this.elements;return Dn.subVectors(e,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Fi.crossVectors(i,Dn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Fi.crossVectors(i,Dn)),Fi.normalize(),vo.crossVectors(Dn,Fi),r[0]=Fi.x,r[4]=vo.x,r[8]=Dn.x,r[1]=Fi.y,r[5]=vo.y,r[9]=Dn.y,r[2]=Fi.z,r[6]=vo.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],h=i[13],g=i[2],x=i[6],p=i[10],m=i[14],_=i[3],y=i[7],S=i[11],E=i[15],b=r[0],M=r[4],w=r[8],I=r[12],R=r[1],L=r[5],O=r[9],G=r[13],D=r[2],W=r[6],J=r[10],q=r[14],ce=r[3],K=r[7],te=r[11],le=r[15];return s[0]=o*b+a*R+l*D+c*ce,s[4]=o*M+a*L+l*W+c*K,s[8]=o*w+a*O+l*J+c*te,s[12]=o*I+a*G+l*q+c*le,s[1]=f*b+d*R+u*D+h*ce,s[5]=f*M+d*L+u*W+h*K,s[9]=f*w+d*O+u*J+h*te,s[13]=f*I+d*G+u*q+h*le,s[2]=g*b+x*R+p*D+m*ce,s[6]=g*M+x*L+p*W+m*K,s[10]=g*w+x*O+p*J+m*te,s[14]=g*I+x*G+p*q+m*le,s[3]=_*b+y*R+S*D+E*ce,s[7]=_*M+y*L+S*W+E*K,s[11]=_*w+y*O+S*J+E*te,s[15]=_*I+y*G+S*q+E*le,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],h=e[14],g=e[3],x=e[7],p=e[11],m=e[15],_=l*h-c*u,y=a*h-c*d,S=a*u-l*d,E=o*h-c*f,b=o*u-l*f,M=o*d-a*f;return n*(x*_-p*y+m*S)-i*(g*_-p*E+m*b)+r*(g*y-x*E+m*M)-s*(g*S-x*b+p*M)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return n*(o*f-a*c)-i*(s*f-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],h=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=n*a-i*o,y=n*l-r*o,S=n*c-s*o,E=i*l-r*a,b=i*c-s*a,M=r*c-s*l,w=f*x-d*g,I=f*p-u*g,R=f*m-h*g,L=d*p-u*x,O=d*m-h*x,G=u*m-h*p,D=_*G-y*O+S*L+E*R-b*I+M*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/D;return e[0]=(a*G-l*O+c*L)*W,e[1]=(r*O-i*G-s*L)*W,e[2]=(x*M-p*b+m*E)*W,e[3]=(u*b-d*M-h*E)*W,e[4]=(l*R-o*G-c*I)*W,e[5]=(n*G-r*R+s*I)*W,e[6]=(p*S-g*M-m*y)*W,e[7]=(f*M-u*S+h*y)*W,e[8]=(o*O-a*R+c*w)*W,e[9]=(i*R-n*O-s*w)*W,e[10]=(g*b-x*S+m*_)*W,e[11]=(d*S-f*b-h*_)*W,e[12]=(a*I-o*L-l*w)*W,e[13]=(n*L-i*I+r*w)*W,e[14]=(x*y-g*E-p*_)*W,e[15]=(f*E-d*y+u*_)*W,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,f=o+o,d=a+a,u=s*c,h=s*f,g=s*d,x=o*f,p=o*d,m=a*d,_=l*c,y=l*f,S=l*d,E=i.x,b=i.y,M=i.z;return r[0]=(1-(x+m))*E,r[1]=(h+S)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(h-S)*b,r[5]=(1-(u+m))*b,r[6]=(p+_)*b,r[7]=0,r[8]=(g+y)*M,r[9]=(p-_)*M,r[10]=(1-(u+x))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Cr.set(r[0],r[1],r[2]).length();const a=Cr.set(r[4],r[5],r[6]).length(),l=Cr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Yn.copy(this);const c=1/o,f=1/a,d=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=f,Yn.elements[5]*=f,Yn.elements[6]*=f,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,n.setFromRotationMatrix(Yn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=jn,l=!1){const c=this.elements,f=2*s/(n-e),d=2*s/(i-r),u=(n+e)/(n-e),h=(i+r)/(i-r);let g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===jn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===eo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=jn,l=!1){const c=this.elements,f=2/(n-e),d=2/(i-r),u=-(n+e)/(n-e),h=-(i+r)/(i-r);let g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===jn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===eo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Pa.prototype.isMatrix4=!0;let bt=Pa;const Cr=new U,Yn=new bt,I1=new U(0,0,0),D1=new U(1,1,1),Fi=new U,vo=new U,Dn=new U,Dc=new bt,Nc=new Li;class Ii{constructor(e=0,n=0,i=0,r=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],d=r[2],u=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dc,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Yh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let N1=0;const Uc=new U,Pr=new Li,vi=new bt,_o=new U,ws=new U,U1=new U,F1=new Li,Fc=new U(1,0,0),Oc=new U(0,1,0),zc=new U(0,0,1),Bc={type:"added"},O1={type:"removed"},Lr={type:"childadded",child:null},Ka={type:"childremoved",child:null};class hn extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new U,n=new Ii,i=new Li,r=new U(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ke}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Pr.setFromAxisAngle(e,n),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,n){return Pr.setFromAxisAngle(e,n),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(Fc,e)}rotateY(e){return this.rotateOnAxis(Oc,e)}rotateZ(e){return this.rotateOnAxis(zc,e)}translateOnAxis(e,n){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Fc,e)}translateY(e){return this.translateOnAxis(Oc,e)}translateZ(e){return this.translateOnAxis(zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?_o.copy(e):_o.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(ws,_o,this.up):vi.lookAt(_o,ws,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),Pr.setFromRotationMatrix(vi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bc),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(O1),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bc),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,U1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,F1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}hn.DEFAULT_UP=new U(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class On extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z1={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const p=n.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&u>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new On;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function $a(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ct{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=St.workingColorSpace){return this.r=e,this.g=n,this.b=i,St.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=St.workingColorSpace){if(e=Bl(e,1),n=gt(n,0,1),i=gt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=$a(o,s,e+1/3),this.g=$a(o,s,e),this.b=$a(o,s,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,n=mn){function i(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=mn){const i=Zh[e.toLowerCase()];return i!==void 0?this.setHex(i,n):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return St.workingToColorSpace(Mn.copy(this),e),Math.round(gt(Mn.r*255,0,255))*65536+Math.round(gt(Mn.g*255,0,255))*256+Math.round(gt(Mn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=St.workingColorSpace){St.workingToColorSpace(Mn.copy(this),n);const i=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=f<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=St.workingColorSpace){return St.workingToColorSpace(Mn.copy(this),n),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=mn){St.workingToColorSpace(Mn.copy(this),e);const n=Mn.r,i=Mn.g,r=Mn.b;return e!==mn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+n,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Oi),e.getHSL(Mo);const i=Xs(Oi.h,Mo.h,n),r=Xs(Oi.s,Mo.s,n),s=Xs(Oi.l,Mo.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new ct;ct.NAMES=Zh;class B1 extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Zn=new U,_i=new U,Qa=new U,Mi=new U,Ir=new U,Dr=new U,Hc=new U,ja=new U,e0=new U,t0=new U,n0=new st,i0=new st,r0=new st;class $n{constructor(e=new U,n=new U,i=new U){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Zn.subVectors(e,n),r.cross(Zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Zn.subVectors(r,n),_i.subVectors(i,n),Qa.subVectors(e,n);const o=Zn.dot(Zn),a=Zn.dot(_i),l=Zn.dot(Qa),c=_i.dot(_i),f=_i.dot(Qa),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,h=(c*l-a*f)*u,g=(o*f-a*l)*u;return s.set(1-h-g,g,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return n0.setScalar(0),i0.setScalar(0),r0.setScalar(0),n0.fromBufferAttribute(e,n),i0.fromBufferAttribute(e,i),r0.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(n0,s.x),o.addScaledVector(i0,s.y),o.addScaledVector(r0,s.z),o}static isFrontFacing(e,n,i,r){return Zn.subVectors(i,n),_i.subVectors(e,n),Zn.cross(_i).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Zn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return $n.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return $n.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ir.subVectors(r,i),Dr.subVectors(s,i),ja.subVectors(e,i);const l=Ir.dot(ja),c=Dr.dot(ja);if(l<=0&&c<=0)return n.copy(i);e0.subVectors(e,r);const f=Ir.dot(e0),d=Dr.dot(e0);if(f>=0&&d<=f)return n.copy(r);const u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),n.copy(i).addScaledVector(Ir,o);t0.subVectors(e,s);const h=Ir.dot(t0),g=Dr.dot(t0);if(g>=0&&h<=g)return n.copy(s);const x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(Dr,a);const p=f*g-h*d;if(p<=0&&d-f>=0&&h-g>=0)return Hc.subVectors(s,r),a=(d-f)/(d-f+(h-g)),n.copy(r).addScaledVector(Hc,a);const m=1/(p+x+u);return o=x*m,a=u*m,n.copy(i).addScaledVector(Ir,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ji{constructor(e=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Kn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Kn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Kn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(s,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),yo.subVectors(this.max,Ts),Nr.subVectors(e.a,Ts),Ur.subVectors(e.b,Ts),Fr.subVectors(e.c,Ts),zi.subVectors(Ur,Nr),Bi.subVectors(Fr,Ur),ir.subVectors(Nr,Fr);let n=[0,-zi.z,zi.y,0,-Bi.z,Bi.y,0,-ir.z,ir.y,zi.z,0,-zi.x,Bi.z,0,-Bi.x,ir.z,0,-ir.x,-zi.y,zi.x,0,-Bi.y,Bi.x,0,-ir.y,ir.x,0];return!s0(n,Nr,Ur,Fr,yo)||(n=[1,0,0,0,1,0,0,0,1],!s0(n,Nr,Ur,Fr,yo))?!1:(bo.crossVectors(zi,Bi),n=[bo.x,bo.y,bo.z],s0(n,Nr,Ur,Fr,yo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Si=[new U,new U,new U,new U,new U,new U,new U,new U],Kn=new U,So=new ji,Nr=new U,Ur=new U,Fr=new U,zi=new U,Bi=new U,ir=new U,Ts=new U,yo=new U,bo=new U,rr=new U;function s0(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){rr.fromArray(t,s);const a=r.x*Math.abs(rr.x)+r.y*Math.abs(rr.y)+r.z*Math.abs(rr.z),l=e.dot(rr),c=n.dot(rr),f=i.dot(rr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Qt=new U,Eo=new fe;let H1=0;class ni extends wr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=o1,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Hl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Eo.fromBufferAttribute(this,n),Eo.applyMatrix3(e),this.setXY(n,Eo.x,Eo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Qt.fromBufferAttribute(this,n),Qt.applyMatrix3(e),this.setXYZ(n,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Qt.fromBufferAttribute(this,n),Qt.applyMatrix4(e),this.setXYZ(n,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Qt.fromBufferAttribute(this,n),Qt.applyNormalMatrix(e),this.setXYZ(n,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Qt.fromBufferAttribute(this,n),Qt.transformDirection(e),this.setXYZ(n,Qt.x,Qt.y,Qt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Wh(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Xh(e,this.array)}}class Kh extends ni{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Jh extends ni{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ot extends ni{constructor(e,n,i){super(new Float32Array(e),n,i)}}const G1=new ji,As=new U,o0=new U;class Ar{constructor(e=new U,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):G1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);const n=As.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(As,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(o0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(o0)),this.expandByPoint(As.copy(e.center).sub(o0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let V1=0;const Hn=new bt,a0=new hn,Or=new U,Nn=new ji,Rs=new ji,an=new U;class Wt extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(l1(e)?Jh:Kh)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,n,i){return Hn.makeTranslation(e,n,i),this.applyMatrix4(Hn),this}scale(e,n,i){return Hn.makeScale(e,n,i),this.applyMatrix4(Hn),this}lookAt(e){return a0.lookAt(e),a0.updateMatrix(),this.applyMatrix4(a0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Nn.min,Rs.min),Nn.expandByPoint(an),an.addVectors(Nn.max,Rs.max),Nn.expandByPoint(an)):(Nn.expandByPoint(Rs.min),Nn.expandByPoint(Rs.max))}Nn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)an.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(e,c),an.add(Or)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new U,l[I]=new U;const f=new U,d=new U,u=new U,h=new fe,g=new fe,x=new fe,p=new U,m=new U;function _(I,R,L){c[I]=c[R]=c[L]=1,f.fromBufferAttribute(i,I),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,L),h.fromBufferAttribute(s,I),g.fromBufferAttribute(s,R),x.fromBufferAttribute(s,L),d.sub(f),u.sub(f),g.sub(h),x.sub(h);const O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(O),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(O),a[I].add(p),a[R].add(p),a[L].add(p),l[I].add(m),l[R].add(m),l[L].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,R=y.length;I<R;++I){const L=y[I],O=L.start,G=L.count;for(let D=O,W=O+G;D<W;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new U,E=new U,b=new U,M=new U;function w(I){b.fromBufferAttribute(r,I),M.copy(b);const R=a[I];S.copy(R),S.sub(b.multiplyScalar(b.dot(R))).normalize(),E.crossVectors(M,R);const O=E.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,O)}for(let I=0,R=i.count;I<R;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ni(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,f=new U,d=new U;if(e)for(let u=0,h=e.count;u<h;u+=3){const g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,p),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,h=n.count;u<h;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,d=a.normalized,u=new c.constructor(l.length*f);let h=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*f;for(let m=0;m<f;m++)u[g++]=c[h++]}return new ni(u,f,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Wt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,d=c.length;f<d;f++){const u=c[f],h=e(u,i);l.push(h)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){const h=c[d];f.push(h.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(n))}const s=e.morphAttributes;for(const c in s){const f=[],d=s[c];for(let u=0,h=d.length;u<h;u++)f.push(d[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const l0=new U,W1=new U,X1=new Ke;class Gi{constructor(e=new U(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=l0.subVectors(i,n).cross(W1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(l0),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||X1.getNormalMatrix(e),r=this.coplanarPoint(l0).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let k1=0;class vs extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=Vs,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){it(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){it(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Gi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const yi=new U,c0=new U,wo=new U,To=new U;class $h{constructor(e=new U,n=new U(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=yi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,n),yi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){c0.copy(e).add(n).multiplyScalar(.5),wo.copy(n).sub(e).normalize(),To.copy(this.origin).sub(c0);const s=e.distanceTo(n)*.5,o=-this.direction.dot(wo),a=To.dot(this.direction),l=-To.dot(wo),c=To.lengthSq(),f=Math.abs(1-o*o);let d,u,h,g;if(f>0)if(d=o*l-a,u=o*a-l,g=s*f,d>=0)if(u>=-g)if(u<=g){const x=1/f;d*=x,u*=x,h=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),h=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(c0).addScaledVector(wo,u),h}intersectSphere(e,n){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);const i=yi.dot(this.direction),r=yi.dot(yi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,d=e.x-o.x,u=e.y-o.y,h=e.z-o.z,g=n.x-o.x,x=n.y-o.y,p=n.z-o.z,m=i.x-o.x,_=i.y-o.y,y=i.z-o.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(f);let M,w,I,R,L,O,G,D,W,J,q,ce;if(S>=E&&S>=b?(I=l,O=d,W=g,ce=m,l>=0?(M=c,w=f,R=u,L=h,G=x,D=p,J=_,q=y):(M=f,w=c,R=h,L=u,G=p,D=x,J=y,q=_)):E>=b?(I=c,O=u,W=x,ce=_,c>=0?(M=f,w=l,R=h,L=d,G=p,D=g,J=y,q=m):(M=l,w=f,R=d,L=h,G=g,D=p,J=m,q=y)):(I=f,O=h,W=p,ce=y,f>=0?(M=l,w=c,R=d,L=u,G=g,D=x,J=m,q=_):(M=c,w=l,R=u,L=d,G=x,D=g,J=_,q=m)),I===0)return null;const K=M/I,te=w/I,le=1/I,Fe=R-K*O,Ve=L-te*O,ee=G-K*W,Me=D-te*W,De=J-K*ce,Ye=q-te*ce,we=De*Me-Ye*ee,me=Fe*Ye-Ve*De,ke=ee*Ve-Me*Fe;if(r){if(we<0||me<0||ke<0)return null}else if((we<0||me<0||ke<0)&&(we>0||me>0||ke>0))return null;const ze=we+me+ke;if(ze===0)return null;const je=le*(we*O+me*W+ke*ce);return(ze>0?je<0:je>0)?null:this.at(je/ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _s extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gc=new bt,sr=new $h,Ao=new Ar,Vc=new U,Ro=new U,Co=new U,Po=new U,f0=new U,Lo=new U,Wc=new U,Io=new U;class Yt extends hn{constructor(e=new Wt,n=new _s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Lo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],d=s[l];f!==0&&(f0.fromBufferAttribute(d,e),o?Lo.addScaledVector(f0,f):Lo.addScaledVector(f0.sub(n),f))}n.add(Lo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(s),sr.copy(e.ray).recast(e.near),!(Ao.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Ao,Vc)===null||sr.origin.distanceToSquared(Vc)>(e.far-e.near)**2))&&(Gc.copy(s).invert(),sr.copy(e.ray).applyMatrix4(Gc),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,sr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=o[p.materialIndex],_=Math.max(p.start,h.start),y=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let S=_,E=y;S<E;S+=3){const b=a.getX(S),M=a.getX(S+1),w=a.getX(S+2);r=Do(this,m,e,i,c,f,d,b,M,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){const _=a.getX(p),y=a.getX(p+1),S=a.getX(p+2);r=Do(this,o,e,i,c,f,d,_,y,S),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=o[p.materialIndex],_=Math.max(p.start,h.start),y=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let S=_,E=y;S<E;S+=3){const b=S,M=S+1,w=S+2;r=Do(this,m,e,i,c,f,d,b,M,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,n.push(r))}}else{const g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){const _=p,y=p+1,S=p+2;r=Do(this,o,e,i,c,f,d,_,y,S),r&&(r.faceIndex=Math.floor(p/3),n.push(r))}}}}function q1(t,e,n,i,r,s,o,a){let l;if(e.side===Ln?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===_r,a),l===null)return null;Io.copy(a),Io.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Io);return c<n.near||c>n.far?null:{distance:c,point:Io.clone(),object:t}}function Do(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Ro),t.getVertexPosition(l,Co),t.getVertexPosition(c,Po);const f=q1(t,e,n,i,Ro,Co,Po,Wc);if(f){const d=new U;$n.getBarycoord(Wc,Ro,Co,Po,d),r&&(f.uv=$n.getInterpolatedAttribute(r,a,l,c,d,new fe)),s&&(f.uv1=$n.getInterpolatedAttribute(s,a,l,c,d,new fe)),o&&(f.normal=$n.getInterpolatedAttribute(o,a,l,c,d,new U),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new U,materialIndex:0};$n.getNormal(Ro,Co,Po,u.normal),f.face=u,f.barycoord=d}return f}class Ms extends fn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=cn,f=cn,d,u){super(null,o,a,l,c,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xc extends ni{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const zr=new bt,kc=new bt,No=[],qc=new ji,Y1=new bt,Cs=new Yt,Ps=new Ar;class La extends Yt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Xc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Y1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,zr),qc.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(qc)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,zr),Ps.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Ps)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(i),e.ray.intersectsSphere(Ps)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,zr),kc.multiplyMatrices(i,zr),Cs.matrixWorld=kc,Cs.raycast(e,No);for(let o=0,a=No.length;o<a;o++){const l=No[o];l.instanceId=s,l.object=this,n.push(l)}No.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(r*this.count),r,this.count,Er,Qn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const or=new Ar,Z1=new fe(.5,.5),Uo=new U;class io{constructor(e=new Gi,n=new Gi,i=new Gi,r=new Gi,s=new Gi,o=new Gi){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=jn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],d=s[5],u=s[6],h=s[7],g=s[8],x=s[9],p=s[10],m=s[11],_=s[12],y=s[13],S=s[14],E=s[15];if(r[0].setComponents(c-o,h-f,m-g,E-_).normalize(),r[1].setComponents(c+o,h+f,m+g,E+_).normalize(),r[2].setComponents(c+a,h+d,m+x,E+y).normalize(),r[3].setComponents(c-a,h-d,m-x,E-y).normalize(),i)r[4].setComponents(l,u,p,S).normalize(),r[5].setComponents(c-l,h-u,m-p,E-S).normalize();else if(r[4].setComponents(c-l,h-u,m-p,E-S).normalize(),n===jn)r[5].setComponents(c+l,h+u,m+p,E+S).normalize();else if(n===eo)r[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);const n=Z1.distanceTo(e.center);return or.radius=.7071067811865476+n,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Uo.x=r.normal.x>0?e.max.x:e.min.x,Uo.y=r.normal.y>0?e.max.y:e.min.y,Uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yc=new bt;class Vl{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Yc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new io),i[r].setFromProjectionMatrix(Yc,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new io),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Vl().copy(this)}}class K1 extends vs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Zc=new bt,pl=new $h,Fo=new Ar,Oo=new U;class J1 extends hn{constructor(e=new Wt,n=new K1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),Fo.radius+=s,e.ray.intersectsSphere(Fo)===!1)return;Zc.copy(r).invert(),pl.copy(e.ray).applyMatrix4(Zc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=u,x=h;g<x;g++){const p=c.getX(g);Oo.fromBufferAttribute(d,p),Kc(Oo,p,l,r,e,n,this)}}else{const u=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let g=u,x=h;g<x;g++)Oo.fromBufferAttribute(d,g),Kc(Oo,g,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Kc(t,e,n,i,r,s,o){const a=pl.distanceSqToPoint(t);if(a<n){const l=new U;pl.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Qh extends fn{constructor(e=[],n=ss,i,r,s,o,a,l,c,f){super(e,n,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ia extends fn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class as extends fn{constructor(e,n,i=ui,r,s,o,a=cn,l=cn,c,f=Ji,d=1){if(f!==Ji&&f!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:d};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class jh extends as{constructor(e,n=ui,i=ss,r,s,o=cn,a=cn,l,c=Ji){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class eu extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wn extends Wt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],d=[];let u=0,h=0;g("z","y","x",-1,-1,i,n,e,o,s,0),g("z","y","x",1,-1,i,n,-e,o,s,1),g("x","z","y",1,1,e,i,n,r,o,2),g("x","z","y",1,-1,e,i,-n,r,o,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function g(x,p,m,_,y,S,E,b,M,w,I){const R=S/M,L=E/w,O=S/2,G=E/2,D=b/2,W=M+1,J=w+1;let q=0,ce=0;const K=new U;for(let te=0;te<J;te++){const le=te*L-G;for(let Fe=0;Fe<W;Fe++){const Ve=Fe*R-O;K[x]=Ve*_,K[p]=le*y,K[m]=D,c.push(K.x,K.y,K.z),K[x]=0,K[p]=0,K[m]=b>0?1:-1,f.push(K.x,K.y,K.z),d.push(Fe/M),d.push(1-te/w),q+=1}}for(let te=0;te<w;te++)for(let le=0;le<M;le++){const Fe=u+le+W*te,Ve=u+le+W*(te+1),ee=u+(le+1)+W*(te+1),Me=u+(le+1)+W*te;l.push(Fe,Ve,Me),l.push(Ve,ee,Me),ce+=6}a.addGroup(h,ce,I),h+=ce,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class yn extends Wt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],d=[],u=[],h=[];let g=0;const x=[],p=i/2;let m=0;_(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function _(){const S=new U,E=new U;let b=0;const M=(n-e)/i;for(let w=0;w<=s;w++){const I=[],R=w/s,L=R*(n-e)+e;for(let O=0;O<=r;O++){const G=O/r,D=G*l+a,W=Math.sin(D),J=Math.cos(D);E.x=L*W,E.y=-R*i+p,E.z=L*J,d.push(E.x,E.y,E.z),S.set(W,M,J).normalize(),u.push(S.x,S.y,S.z),h.push(G,1-R),I.push(g++)}x.push(I)}for(let w=0;w<r;w++)for(let I=0;I<s;I++){const R=x[I][w],L=x[I+1][w],O=x[I+1][w+1],G=x[I][w+1];(e>0||I!==0)&&(f.push(R,L,G),b+=3),(n>0||I!==s-1)&&(f.push(L,O,G),b+=3)}c.addGroup(m,b,0),m+=b}function y(S){const E=g,b=new fe,M=new U;let w=0;const I=S===!0?e:n,R=S===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,p*R,0),u.push(0,R,0),h.push(.5,.5),g++;const L=g;for(let O=0;O<=r;O++){const D=O/r*l+a,W=Math.cos(D),J=Math.sin(D);M.x=I*J,M.y=p*R,M.z=I*W,d.push(M.x,M.y,M.z),u.push(0,R,0),b.x=W*.5+.5,b.y=J*.5*R+.5,h.push(b.x,b.y),g++}for(let O=0;O<r;O++){const G=E+O,D=L+O;S===!0?f.push(D,D+1,G):f.push(D+1,D,G),w+=3}c.addGroup(m,w,S===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const f=i[r],u=i[r+1]-f,h=(o-f)/u;return(r+h)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new fe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new U,r=[],s=[],o=[],a=new U,l=new bt;for(let h=0;h<=e;h++){const g=h/e;r[h]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const f=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(gt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(n===!0){let h=Math.acos(gt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Wl extends mi{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new fe){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,h=c-this.aY;l=u*f-h*d+this.aX,c=u*d+h*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $1 extends Wl{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Xl(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,f,d){let u=(o-s)/c-(a-s)/(c+f)+(a-o)/f,h=(a-o)/f-(l-o)/(f+d)+(l-a)/d;u*=f,h*=f,r(o,a,u,h)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const Jc=new U,$c=new U,h0=new Xl,u0=new Xl,d0=new Xl;class kl extends mi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new U){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,f;this.closed||a>0?c=r[(a-1)%s]:($c.subVectors(r[0],r[1]).add(r[0]),c=$c);const d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Jc.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Jc),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(u),h),p=Math.pow(u.distanceToSquared(f),h);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),h0.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,g,x,p),u0.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,g,x,p),d0.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,g,x,p)}else this.curveType==="catmullrom"&&(h0.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),u0.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),d0.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return i.set(h0.calc(l),u0.calc(l),d0.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Qc(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function Q1(t,e){const n=1-t;return n*n*e}function j1(t,e){return 2*(1-t)*t*e}function ep(t,e){return t*t*e}function ks(t,e,n,i){return Q1(t,e)+j1(t,n)+ep(t,i)}function tp(t,e){const n=1-t;return n*n*n*e}function np(t,e){const n=1-t;return 3*n*n*t*e}function ip(t,e){return 3*(1-t)*t*t*e}function rp(t,e){return t*t*t*e}function qs(t,e,n,i,r){return tp(t,e)+np(t,n)+ip(t,i)+rp(t,r)}class tu extends mi{constructor(e=new fe,n=new fe,i=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new fe){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qs(e,r.x,s.x,o.x,a.x),qs(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sp extends mi{constructor(e=new U,n=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new U){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qs(e,r.x,s.x,o.x,a.x),qs(e,r.y,s.y,o.y,a.y),qs(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nu extends mi{constructor(e=new fe,n=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new fe){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new fe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class op extends mi{constructor(e=new U,n=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new U){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new U){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iu extends mi{constructor(e=new fe,n=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new fe){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(ks(e,r.x,s.x,o.x),ks(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ru extends mi{constructor(e=new U,n=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new U){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(ks(e,r.x,s.x,o.x),ks(e,r.y,s.y,o.y),ks(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new fe){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],f=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Qc(a,l.x,c.x,f.x,d.x),Qc(a,l.y,c.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new fe().fromArray(r))}return this}}var ha=Object.freeze({__proto__:null,ArcCurve:$1,CatmullRomCurve3:kl,CubicBezierCurve:tu,CubicBezierCurve3:sp,EllipseCurve:Wl,LineCurve:nu,LineCurve3:op,QuadraticBezierCurve:iu,QuadraticBezierCurve3:ru,SplineCurve:su});class ap extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const f=l[c];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new ha[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class ua extends ap{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new nu(this.currentPoint.clone(),new fe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new iu(this.currentPoint.clone(),new fe(e,n),new fe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,o){const a=new tu(this.currentPoint.clone(),new fe(e,n),new fe(i,r),new fe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new su(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,r,s,o),this}absarc(e,n,i,r,s,o){return this.absellipse(e,n,i,i,r,s,o),this}ellipse(e,n,i,r,s,o,a,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,n+f,i,r,s,o,a,l),this}absellipse(e,n,i,r,s,o,a,l){const c=new Wl(e,n,i,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Di extends ua{constructor(e){super(e),this.uuid=Tr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new ua().fromJSON(r))}return this}}function lp(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=ou(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=dp(t,e,s,n)),t.length>80*n){a=t[0],l=t[1];let f=a,d=l;for(let u=n;u<r;u+=n){const h=t[u],g=t[u+1];h<a&&(a=h),g<l&&(l=g),h>f&&(f=h),g>d&&(d=g)}c=Math.max(f-a,d-l),c=c!==0?32767/c:0}return ro(s,o,n,a,l,c,0),o}function ou(t,e,n,i,r){let s;if(r===Ep(t,e,n,i)>0)for(let o=e;o<n;o+=i)s=jc(o/i|0,t[o],t[o+1],s);else for(let o=n-i;o>=e;o-=i)s=jc(o/i|0,t[o],t[o+1],s);return s&&ls(s,s.next)&&(oo(s),s=s.next),s}function Sr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(ls(n,n.next)||kt(n.prev,n,n.next)===0)){if(oo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function ro(t,e,n,i,r,s,o){if(!t)return;!o&&s&&vp(t,i,r,s);let a=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?fp(t,i,r,s):cp(t)){e.push(l.i,t.i,c.i),oo(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=hp(Sr(t),e),ro(t,e,n,i,r,s,2)):o===2&&up(t,e,n,i,r,s):ro(Sr(t),e,n,i,r,s,1);break}}}function cp(t){const e=t.prev,n=t,i=t.next;if(kt(e,n,i)>=0)return!1;const r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,c=i.y,f=Math.min(r,s,o),d=Math.min(a,l,c),u=Math.max(r,s,o),h=Math.max(a,l,c);let g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=d&&g.y<=h&&Os(r,a,s,l,o,c,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fp(t,e,n,i){const r=t.prev,s=t,o=t.next;if(kt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,f=r.y,d=s.y,u=o.y,h=Math.min(a,l,c),g=Math.min(f,d,u),x=Math.max(a,l,c),p=Math.max(f,d,u),m=ml(h,g,e,n,i),_=ml(x,p,e,n,i);let y=t.prevZ,S=t.nextZ;for(;y&&y.z>=m&&S&&S.z<=_;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&Os(a,f,l,d,c,u,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=h&&S.x<=x&&S.y>=g&&S.y<=p&&S!==r&&S!==o&&Os(a,f,l,d,c,u,S.x,S.y)&&kt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=m;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&Os(a,f,l,d,c,u,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=_;){if(S.x>=h&&S.x<=x&&S.y>=g&&S.y<=p&&S!==r&&S!==o&&Os(a,f,l,d,c,u,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function hp(t,e){let n=t;do{const i=n.prev,r=n.next.next;!ls(i,r)&&lu(i,n,n.next,r)&&so(i,r)&&so(r,i)&&(e.push(i.i,n.i,r.i),oo(n),oo(n.next),n=t=r),n=n.next}while(n!==t);return Sr(n)}function up(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sp(o,a)){let l=cu(o,a);o=Sr(o,o.next),l=Sr(l,l.next),ro(o,e,n,i,r,s,0),ro(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function dp(t,e,n,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,c=ou(t,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Mp(c))}r.sort(pp);for(let s=0;s<r.length;s++)n=mp(r[s],n);return n}function pp(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function mp(t,e){const n=gp(t,e);if(!n)return e;const i=cu(n,t);return Sr(i,i.next),Sr(n,n.next)}function gp(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,o;if(ls(t,n))return n;do{if(ls(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const d=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>s&&(s=d,o=n.x<n.next.x?n:n.next,d===i))return o}n=n.next}while(n!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let f=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&au(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const d=Math.abs(r-n.y)/(i-n.x);so(n,t)&&(d<f||d===f&&(n.x>o.x||n.x===o.x&&xp(o,n)))&&(o=n,f=d)}n=n.next}while(n!==a);return o}function xp(t,e){return kt(t.prev,t,e.prev)<0&&kt(e.next,t,t.next)<0}function vp(t,e,n,i){let r=t;do r.z===0&&(r.z=ml(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,_p(r)}function _p(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(e>1);return t}function ml(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Mp(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function au(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function Os(t,e,n,i,r,s,o,a){return!(t===o&&e===a)&&au(t,e,n,i,r,s,o,a)}function Sp(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!yp(t,e)&&(so(t,e)&&so(e,t)&&bp(t,e)&&(kt(t.prev,t,e.prev)||kt(t,e.prev,e))||ls(t,e)&&kt(t.prev,t,t.next)>0&&kt(e.prev,e,e.next)>0)}function kt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ls(t,e){return t.x===e.x&&t.y===e.y}function lu(t,e,n,i){const r=Bo(kt(t,e,n)),s=Bo(kt(t,e,i)),o=Bo(kt(n,i,t)),a=Bo(kt(n,i,e));return!!(r!==s&&o!==a||r===0&&zo(t,n,e)||s===0&&zo(t,i,e)||o===0&&zo(n,t,i)||a===0&&zo(n,e,i))}function zo(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Bo(t){return t>0?1:t<0?-1:0}function yp(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&lu(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function so(t,e){return kt(t.prev,t,t.next)<0?kt(t,e,t.next)>=0&&kt(t,t.prev,e)>=0:kt(t,e,t.prev)<0||kt(t,t.next,e)<0}function bp(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function cu(t,e){const n=gl(t.i,t.x,t.y),i=gl(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function jc(t,e,n,i){const r=gl(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function oo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function gl(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ep(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}class wp{static triangulate(e,n,i=2){return lp(e,n,i)}}class Jr{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Jr.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];ef(e),tf(i,e);let o=e.length;n.forEach(ef);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,tf(i,n[l]);const a=wp.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function ef(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function tf(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class gi extends Wt{constructor(e=new Di([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ot(r,3)),this.setAttribute("uv",new ot(s,2)),this.computeVertexNormals();function o(a){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1;let u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,h=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:h-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,p=n.bevelSegments!==void 0?n.bevelSegments:3;const m=n.extrudePath,_=n.UVGenerator!==void 0?n.UVGenerator:Tp;let y,S=!1,E,b,M,w;if(m){y=m.getSpacedPoints(f),S=!0,u=!1;const re=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(f,re),b=new U,M=new U,w=new U}u||(p=0,h=0,g=0,x=0);const I=a.extractPoints(c);let R=I.shape;const L=I.holes;if(!Jr.isClockWise(R)){R=R.reverse();for(let re=0,de=L.length;re<de;re++){const he=L[re];Jr.isClockWise(he)&&(L[re]=he.reverse())}}function G(re){const he=10000000000000001e-36;let Le=re[0];for(let _e=1;_e<=re.length;_e++){const nt=_e%re.length,Pe=re[nt],Je=Pe.x-Le.x,et=Pe.y-Le.y,mt=Je*Je+et*et,z=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Le.x),Math.abs(Le.y)),Vt=he*z*z;if(mt<=Vt){re.splice(nt,1),_e--;continue}Le=Pe}}G(R),L.forEach(G);const D=L.length,W=R;for(let re=0;re<D;re++){const de=L[re];R=R.concat(de)}function J(re,de,he){return de||At("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(de,he)}const q=R.length;function ce(re,de,he){let Le,_e,nt;const Pe=re.x-de.x,Je=re.y-de.y,et=he.x-re.x,mt=he.y-re.y,z=Pe*Pe+Je*Je,Vt=Pe*mt-Je*et;if(Math.abs(Vt)>Number.EPSILON){const ft=Math.sqrt(z),Ot=Math.sqrt(et*et+mt*mt),Ae=de.x-Je/ft,Zt=de.y+Pe/ft,Qe=he.x-mt/Ot,rt=he.y+et/Ot,P=((Qe-Ae)*mt-(rt-Zt)*et)/(Pe*mt-Je*et);Le=Ae+Pe*P-re.x,_e=Zt+Je*P-re.y;const T=Le*Le+_e*_e;if(T<=2)return new fe(Le,_e);nt=Math.sqrt(T/2)}else{let ft=!1;Pe>Number.EPSILON?et>Number.EPSILON&&(ft=!0):Pe<-Number.EPSILON?et<-Number.EPSILON&&(ft=!0):Math.sign(Je)===Math.sign(mt)&&(ft=!0),ft?(Le=-Je,_e=Pe,nt=Math.sqrt(z)):(Le=Pe,_e=Je,nt=Math.sqrt(z/2))}return new fe(Le/nt,_e/nt)}const K=[];for(let re=0,de=W.length,he=de-1,Le=re+1;re<de;re++,he++,Le++)he===de&&(he=0),Le===de&&(Le=0),K[re]=ce(W[re],W[he],W[Le]);const te=[];let le,Fe=K.concat();for(let re=0,de=D;re<de;re++){const he=L[re];le=[];for(let Le=0,_e=he.length,nt=_e-1,Pe=Le+1;Le<_e;Le++,nt++,Pe++)nt===_e&&(nt=0),Pe===_e&&(Pe=0),le[Le]=ce(he[Le],he[nt],he[Pe]);te.push(le),Fe=Fe.concat(le)}let Ve;if(p===0)Ve=Jr.triangulateShape(W,L);else{const re=[],de=[];for(let he=0;he<p;he++){const Le=he/p,_e=h*Math.cos(Le*Math.PI/2),nt=g*Math.sin(Le*Math.PI/2)+x;for(let Pe=0,Je=W.length;Pe<Je;Pe++){const et=J(W[Pe],K[Pe],nt);me(et.x,et.y,-_e),Le===0&&re.push(et)}for(let Pe=0,Je=D;Pe<Je;Pe++){const et=L[Pe];le=te[Pe];const mt=[];for(let z=0,Vt=et.length;z<Vt;z++){const ft=J(et[z],le[z],nt);me(ft.x,ft.y,-_e),Le===0&&mt.push(ft)}Le===0&&de.push(mt)}}Ve=Jr.triangulateShape(re,de)}const ee=Ve.length,Me=g+x;for(let re=0;re<q;re++){const de=u?J(R[re],Fe[re],Me):R[re];S?(M.copy(E.normals[0]).multiplyScalar(de.x),b.copy(E.binormals[0]).multiplyScalar(de.y),w.copy(y[0]).add(M).add(b),me(w.x,w.y,w.z)):me(de.x,de.y,0)}for(let re=1;re<=f;re++)for(let de=0;de<q;de++){const he=u?J(R[de],Fe[de],Me):R[de];S?(M.copy(E.normals[re]).multiplyScalar(he.x),b.copy(E.binormals[re]).multiplyScalar(he.y),w.copy(y[re]).add(M).add(b),me(w.x,w.y,w.z)):me(he.x,he.y,d/f*re)}for(let re=p-1;re>=0;re--){const de=re/p,he=h*Math.cos(de*Math.PI/2),Le=g*Math.sin(de*Math.PI/2)+x;for(let _e=0,nt=W.length;_e<nt;_e++){const Pe=J(W[_e],K[_e],Le);me(Pe.x,Pe.y,d+he)}for(let _e=0,nt=L.length;_e<nt;_e++){const Pe=L[_e];le=te[_e];for(let Je=0,et=Pe.length;Je<et;Je++){const mt=J(Pe[Je],le[Je],Le);S?me(mt.x,mt.y+y[f-1].y,y[f-1].x+he):me(mt.x,mt.y,d+he)}}}De(),Ye();function De(){const re=r.length/3;if(u){let de=0,he=q*de;for(let Le=0;Le<ee;Le++){const _e=Ve[Le];ke(_e[2]+he,_e[1]+he,_e[0]+he)}de=f+p*2,he=q*de;for(let Le=0;Le<ee;Le++){const _e=Ve[Le];ke(_e[0]+he,_e[1]+he,_e[2]+he)}}else{for(let de=0;de<ee;de++){const he=Ve[de];ke(he[2],he[1],he[0])}for(let de=0;de<ee;de++){const he=Ve[de];ke(he[0]+q*f,he[1]+q*f,he[2]+q*f)}}i.addGroup(re,r.length/3-re,0)}function Ye(){const re=r.length/3;let de=0;we(W,de),de+=W.length;for(let he=0,Le=L.length;he<Le;he++){const _e=L[he];we(_e,de),de+=_e.length}i.addGroup(re,r.length/3-re,1)}function we(re,de){let he=re.length;for(;--he>=0;){const Le=he;let _e=he-1;_e<0&&(_e=re.length-1);for(let nt=0,Pe=f+p*2;nt<Pe;nt++){const Je=q*nt,et=q*(nt+1),mt=de+Le+Je,z=de+_e+Je,Vt=de+_e+et,ft=de+Le+et;ze(mt,z,Vt,ft)}}}function me(re,de,he){l.push(re),l.push(de),l.push(he)}function ke(re,de,he){je(re),je(de),je(he);const Le=r.length/3,_e=_.generateTopUV(i,r,Le-3,Le-2,Le-1);tt(_e[0]),tt(_e[1]),tt(_e[2])}function ze(re,de,he,Le){je(re),je(de),je(Le),je(de),je(he),je(Le);const _e=r.length/3,nt=_.generateSideWallUV(i,r,_e-6,_e-3,_e-2,_e-1);tt(nt[0]),tt(nt[1]),tt(nt[3]),tt(nt[1]),tt(nt[2]),tt(nt[3])}function je(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function tt(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Ap(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=n[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ha[r.type]().fromJSON(r)),new gi(i,e.options)}}const Tp={generateTopUV:function(t,e,n,i,r){const s=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],f=e[r*3+1];return[new fe(s,o),new fe(a,l),new fe(c,f)]},generateSideWallUV:function(t,e,n,i,r,s){const o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],f=e[i*3+1],d=e[i*3+2],u=e[r*3],h=e[r*3+1],g=e[r*3+2],x=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-d),new fe(u,1-g),new fe(x,1-m)]:[new fe(a,1-l),new fe(f,1-d),new fe(h,1-g),new fe(p,1-m)]}};function Ap(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class uo extends Wt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=gt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],f=1/n,d=new U,u=new fe,h=new U,g=new U,x=new U;let p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,h.x=m*1,h.y=-p,h.z=m*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,h.x=m*1,h.y=-p,h.z=m*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(g)}for(let _=0;_<=n;_++){const y=i+_*f*r,S=Math.sin(y),E=Math.cos(y);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*S,d.y=e[b].y,d.z=e[b].x*E,o.push(d.x,d.y,d.z),u.x=_/n,u.y=b/(e.length-1),a.push(u.x,u.y);const M=l[3*b+0]*S,w=l[3*b+1],I=l[3*b+0]*E;c.push(M,w,I)}}for(let _=0;_<n;_++)for(let y=0;y<e.length-1;y++){const S=y+_*e.length,E=S,b=S+e.length,M=S+e.length+1,w=S+1;s.push(E,b,w),s.push(M,w,b)}this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.points,e.segments,e.phiStart,e.phiLength)}}class Jt extends Wt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,d=e/a,u=n/l,h=[],g=[],x=[],p=[];for(let m=0;m<f;m++){const _=m*u-o;for(let y=0;y<c;y++){const S=y*d-s;g.push(S,-_,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const y=_+c*m,S=_+c*(m+1),E=_+1+c*(m+1),b=_+1+c*m;h.push(y,S,b),h.push(S,E,b)}this.setIndex(h),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Da extends Wt{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],f=[];let d=e;const u=(n-e)/r,h=new U,g=new fe;for(let x=0;x<=r;x++){for(let p=0;p<=i;p++){const m=s+p/i*o;h.x=d*Math.cos(m),h.y=d*Math.sin(m),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/n+1)/2,g.y=(h.y/n+1)/2,f.push(g.x,g.y)}d+=u}for(let x=0;x<r;x++){const p=x*(i+1);for(let m=0;m<i;m++){const _=m+p,y=_,S=_+i+1,E=_+i+2,b=_+1;a.push(y,S,b),a.push(S,E,b)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ri extends Wt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],d=new U,u=new U,h=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const _=[],y=m/i,S=o+y*a,E=e*Math.cos(S),b=Math.sqrt(e*e-E*E);let M=0;m===0&&o===0?M=.5/n:m===i&&l===Math.PI&&(M=-.5/n);for(let w=0;w<=n;w++){const I=w/n,R=r+I*s;d.x=-b*Math.cos(R),d.y=E,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(I+M,1-y),_.push(c++)}f.push(_)}for(let m=0;m<i;m++)for(let _=0;_<n;_++){const y=f[m][_+1],S=f[m][_],E=f[m+1][_],b=f[m+1][_+1];(m!==0||o>0)&&h.push(y,S,b),(m!==i-1||l<Math.PI)&&h.push(S,E,b)}this.setIndex(h),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vt extends Wt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],f=[],d=[],u=new U,h=new U,g=new U;for(let x=0;x<=i;x++){const p=o+x/i*a;for(let m=0;m<=r;m++){const _=m/r*s;h.x=(e+n*Math.cos(p))*Math.cos(_),h.y=(e+n*Math.cos(p))*Math.sin(_),h.z=n*Math.sin(p),c.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(h,u).normalize(),f.push(g.x,g.y,g.z),d.push(m/r),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=r;p++){const m=(r+1)*x+p-1,_=(r+1)*(x-1)+p-1,y=(r+1)*(x-1)+p,S=(r+1)*x+p;l.push(m,_,S),l.push(_,y,S)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ql extends Wt{constructor(e=new ru(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new fe;let f=new U;const d=[],u=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function x(){for(let y=0;y<n;y++)p(y);p(s===!1?n:0),_(),m()}function p(y){f=e.getPointAt(y/n,f);const S=o.normals[y],E=o.binormals[y];for(let b=0;b<=r;b++){const M=b/r*Math.PI*2,w=Math.sin(M),I=-Math.cos(M);l.x=I*S.x+w*E.x,l.y=I*S.y+w*E.y,l.z=I*S.z+w*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=n;y++)for(let S=1;S<=r;S++){const E=(r+1)*(y-1)+(S-1),b=(r+1)*y+(S-1),M=(r+1)*y+S,w=(r+1)*(y-1)+S;g.push(E,b,w),g.push(b,M,w)}}function _(){for(let y=0;y<=n;y++)for(let S=0;S<=r;S++)c.x=y/n,c.y=S/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ql(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function cs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(nf(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(nf(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function An(t){const e={};for(let n=0;n<t.length;n++){const i=cs(t[n]);for(const r in i)e[r]=i[r]}return e}function nf(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Rp(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function fu(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const hu={clone:cs,merge:An};var Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(r.value);break;case"v2":this.uniforms[i].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new st().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Lp extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ip extends vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dp extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Np extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const p0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(rf(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!rf(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function rf(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class uu{constructor(e,n,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){const d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){const h=c[d],g=c[d+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Up=new uu;class Yl{constructor(e){this.manager=e!==void 0?e:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Br=new WeakMap;class Fp extends Yl{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=p0.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(o),s.manager.itemEnd(e)},0);else{let d=Br.get(o);d===void 0&&(d=[],Br.set(o,d)),d.push({onLoad:n,onError:r})}return o}const a=to("img");function l(){f(),n&&n(this);const d=Br.get(this)||[];for(let u=0;u<d.length;u++){const h=d[u];h.onLoad&&h.onLoad(this)}Br.delete(this),s.manager.itemEnd(e)}function c(d){f(),r&&r(d),p0.remove(`image:${e}`);const u=Br.get(this)||[];for(let h=0;h<u.length;h++){const g=u[h];g.onError&&g.onError(d)}Br.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),p0.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Op extends Yl{constructor(e){super(e)}load(e,n,i,r){const s=new fn,o=new Fp(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}}class Zl extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class zp extends Zl{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const m0=new bt,sf=new U,of=new U;class Bp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;sf.setFromMatrixPosition(e.matrixWorld),n.position.copy(sf),of.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(of),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){m0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(m0,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===eo||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(m0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ho=new U,Go=new Li,si=new U;class du extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ho,Go,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,si.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Ho,Go,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Go,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new U,af=new fe,lf=new fe;class Jn extends du{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,n){return this.getViewBounds(e,af,lf),n.subVectors(lf,af)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Ws*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Kl extends du{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Hp extends Bp{constructor(){super(new Kl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cf extends Zl{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Hp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class Gp extends Zl{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Hr=-90,Gr=1;class xl extends hn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jn(Hr,Gr,e,n);r.layers=this.layers,this.add(r);const s=new Jn(Hr,Gr,e,n);s.layers=this.layers,this.add(s);const o=new Jn(Hr,Gr,e,n);o.layers=this.layers,this.add(o);const a=new Jn(Hr,Gr,e,n);a.layers=this.layers,this.add(a);const l=new Jn(Hr,Gr,e,n);l.layers=this.layers,this.add(l);const c=new Jn(Hr,Gr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(d,u,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Vp extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function ff(t,e,n,i){const r=Wp(i);switch(n){case Fh:return t*e;case Er:return t*e/r.components*r.byteLength;case Fl:return t*e/r.components*r.byteLength;case $i:return t*e*2/r.components*r.byteLength;case Ol:return t*e*2/r.components*r.byteLength;case Oh:return t*e*3/r.components*r.byteLength;case ci:return t*e*4/r.components*r.byteLength;case zl:return t*e*4/r.components*r.byteLength;case Yo:case Zo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Jo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case z0:case H0:return Math.max(t,16)*Math.max(e,8)/4;case O0:case B0:return Math.max(t,8)*Math.max(e,8)/2;case G0:case V0:case X0:case k0:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case W0:case aa:case q0:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Y0:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Z0:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case K0:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case J0:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case $0:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Q0:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case j0:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case el:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case tl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case il:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case al:case ll:case cl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case fl:case hl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case la:case ul:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Wp(t){switch(t){case Fn:case Ih:return{byteLength:1,components:1};case js:case Dh:case di:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case ui:case Dl:case Qn:return{byteLength:4,components:1};case Nh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);function pu(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Xp(t){const e=new WeakMap;function n(a,l){const c=a.array,f=a.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),a.onUploadCallback();let h;if(c instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=t.SHORT;else if(c instanceof Uint32Array)h=t.UNSIGNED_INT;else if(c instanceof Int32Array)h=t.INT;else if(c instanceof Int8Array)h=t.BYTE;else if(c instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const f=l.array,d=l.updateRanges;if(t.bindBuffer(c,a),d.length===0)t.bufferSubData(c,0,f);else{d.sort((h,g)=>h.start-g.start);let u=0;for(let h=1;h<d.length;h++){const g=d[u],x=d[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let h=0,g=d.length;h<g;h++){const x=d[h];t.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
} // validated`,r2=`#ifdef USE_IRIDESCENCE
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
#endif`,s2=`#ifdef USE_BUMPMAP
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
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,h2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,u2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,m2=`vec3 transformedNormal = objectNormal;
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
#endif`,g2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M2="gl_FragColor = linearToOutputTexel( gl_FragColor );",S2=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,b2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E2=`#ifdef USE_ENVMAP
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
#endif`,w2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T2=`#ifdef USE_ENVMAP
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
#endif`,A2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C2=`#ifdef USE_FOG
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
}`,I2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D2=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F2=`#ifdef USE_ENVMAP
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
#endif`,O2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z2=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,H2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G2=`PhysicalMaterial material;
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
#endif`,V2=`uniform sampler2D dfgLUT;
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
#endif`,X2=`#if defined( RE_IndirectDiffuse )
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
#endif`,k2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,em=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rm=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,e3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n3=`uniform float scale;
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
}`,i3=`uniform vec3 diffuse;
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
}`,r3=`#include <common>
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
}`,s3=`uniform vec3 diffuse;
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
}`,o3=`#define LAMBERT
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
}`,a3=`#define LAMBERT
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
}`,l3=`#define MATCAP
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
}`,c3=`#define MATCAP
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
}`,f3=`#define NORMAL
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
}`,h3=`#define NORMAL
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
}`,u3=`#define PHONG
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
}`,d3=`#define PHONG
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
}`,p3=`#define STANDARD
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
}`,m3=`#define STANDARD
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
}`,g3=`#define TOON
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
}`,x3=`#define TOON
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
}`,v3=`uniform float size;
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
}`,_3=`uniform vec3 diffuse;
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
}`,M3=`#include <common>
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
}`,S3=`uniform vec3 color;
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
}`,y3=`uniform float rotation;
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
}`,b3=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:kp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:Zp,alphatest_fragment:Kp,alphatest_pars_fragment:Jp,aomap_fragment:$p,aomap_pars_fragment:Qp,batching_pars_vertex:jp,batching_vertex:e2,begin_vertex:t2,beginnormal_vertex:n2,bsdfs:i2,iridescence_fragment:r2,bumpmap_pars_fragment:s2,clipping_planes_fragment:o2,clipping_planes_pars_fragment:a2,clipping_planes_pars_vertex:l2,clipping_planes_vertex:c2,color_fragment:f2,color_pars_fragment:h2,color_pars_vertex:u2,color_vertex:d2,common:p2,defaultnormal_vertex:m2,displacementmap_pars_vertex:g2,displacementmap_vertex:x2,emissivemap_fragment:v2,emissivemap_pars_fragment:_2,colorspace_fragment:M2,colorspace_pars_fragment:S2,envmap_fragment:y2,envmap_common_pars_fragment:b2,envmap_pars_fragment:E2,envmap_pars_vertex:w2,envmap_physical_pars_fragment:F2,envmap_vertex:T2,fog_vertex:A2,fog_pars_vertex:R2,fog_fragment:C2,fog_pars_fragment:P2,gradientmap_pars_fragment:L2,lightmap_pars_fragment:I2,lights_lambert_fragment:D2,lights_lambert_pars_fragment:N2,lights_pars_begin:U2,lights_toon_fragment:O2,lights_toon_pars_fragment:z2,lights_phong_fragment:B2,lights_phong_pars_fragment:H2,lights_physical_fragment:G2,lights_physical_pars_fragment:V2,lights_fragment_begin:W2,lights_fragment_maps:X2,lights_fragment_end:k2,lightprobes_pars_fragment:q2,logdepthbuf_fragment:Y2,logdepthbuf_pars_fragment:Z2,logdepthbuf_pars_vertex:K2,logdepthbuf_vertex:J2,map_fragment:$2,map_pars_fragment:Q2,map_particle_fragment:j2,map_particle_pars_fragment:em,metalnessmap_fragment:tm,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:rm,morphnormal_vertex:sm,morphtarget_pars_vertex:om,morphtarget_vertex:am,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:fm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:xm,opaque_fragment:vm,packing:_m,premultiplied_alpha_fragment:Mm,project_vertex:Sm,dithering_fragment:ym,dithering_pars_fragment:bm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Lm,skinning_vertex:Im,skinnormal_vertex:Dm,specularmap_fragment:Nm,specularmap_pars_fragment:Um,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:zm,transmission_pars_fragment:Bm,uv_pars_fragment:Hm,uv_pars_vertex:Gm,uv_vertex:Vm,worldpos_vertex:Wm,background_vert:Xm,background_frag:km,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Km,depth_vert:Jm,depth_frag:$m,distance_vert:Qm,distance_frag:jm,equirect_vert:e3,equirect_frag:t3,linedashed_vert:n3,linedashed_frag:i3,meshbasic_vert:r3,meshbasic_frag:s3,meshlambert_vert:o3,meshlambert_frag:a3,meshmatcap_vert:l3,meshmatcap_frag:c3,meshnormal_vert:f3,meshnormal_frag:h3,meshphong_vert:u3,meshphong_frag:d3,meshphysical_vert:p3,meshphysical_frag:m3,meshtoon_vert:g3,meshtoon_frag:x3,points_vert:v3,points_frag:_3,shadow_vert:M3,shadow_frag:S3,sprite_vert:y3,sprite_frag:b3},Ie={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ai={basic:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:An([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:An([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:An([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ct(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:An([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:An([Ie.points,Ie.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:An([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:An([Ie.common,Ie.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:An([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:An([Ie.sprite,Ie.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:An([Ie.common,Ie.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:An([Ie.lights,Ie.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ai.physical={uniforms:An([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const Vo={r:0,b:0,g:0},E3=new bt,mu=new Ke;mu.set(-1,0,0,0,1,0,0,0,1);function w3(t,e,n,i,r,s){const o=new ct(0);let a=r===!0?0:1,l,c,f=null,d=0,u=null;function h(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const S=_.backgroundBlurriness>0;y=e.get(y,S)}return y}function g(_){let y=!1;const S=h(_);S===null?p(o,a):S&&S.isColor&&(p(S,1),y=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(_,y){const S=h(y);S&&S.isCubeTexture?(c===void 0&&(c=new Yt(new wn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:cs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E3.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mu),c.material.toneMapped=St.getTransfer(S.colorSpace)!==Dt,(f!==S||d!==S.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,u=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Yt(new Jt(2,2),new tn({name:"BackgroundMaterial",uniforms:cs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=St.getTransfer(S.colorSpace)!==Dt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,f=S,d=S.version,u=t.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Vo,fu(t)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,y,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:x,dispose:m}}function T3(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(L,O,G,D,W){let J=!1;const q=d(L,D,G,O);s!==q&&(s=q,c(s.object)),J=h(L,D,G,W),J&&g(L,D,G,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,S(L,O,G,D),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function f(L){return t.deleteVertexArray(L)}function d(L,O,G,D){const W=D.wireframe===!0;let J=i[O.id];J===void 0&&(J={},i[O.id]=J);const q=L.isInstancedMesh===!0?L.id:0;let ce=J[q];ce===void 0&&(ce={},J[q]=ce);let K=ce[G.id];K===void 0&&(K={},ce[G.id]=K);let te=K[W];return te===void 0&&(te=u(l()),K[W]=te),te}function u(L){const O=[],G=[],D=[];for(let W=0;W<n;W++)O[W]=0,G[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:D,object:L,attributes:{},index:null}}function h(L,O,G,D){const W=s.attributes,J=O.attributes;let q=0;const ce=G.getAttributes();for(const K in ce)if(ce[K].location>=0){const le=W[K];let Fe=J[K];if(Fe===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Fe=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Fe=L.instanceColor)),le===void 0||le.attribute!==Fe||Fe&&le.data!==Fe.data)return!0;q++}return s.attributesNum!==q||s.index!==D}function g(L,O,G,D){const W={},J=O.attributes;let q=0;const ce=G.getAttributes();for(const K in ce)if(ce[K].location>=0){let le=J[K];le===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(le=L.instanceColor));const Fe={};Fe.attribute=le,le&&le.data&&(Fe.data=le.data),W[K]=Fe,q++}s.attributes=W,s.attributesNum=q,s.index=D}function x(){const L=s.newAttributes;for(let O=0,G=L.length;O<G;O++)L[O]=0}function p(L){m(L,0)}function m(L,O){const G=s.newAttributes,D=s.enabledAttributes,W=s.attributeDivisors;G[L]=1,D[L]===0&&(t.enableVertexAttribArray(L),D[L]=1),W[L]!==O&&(t.vertexAttribDivisor(L,O),W[L]=O)}function _(){const L=s.newAttributes,O=s.enabledAttributes;for(let G=0,D=O.length;G<D;G++)O[G]!==L[G]&&(t.disableVertexAttribArray(G),O[G]=0)}function y(L,O,G,D,W,J,q){q===!0?t.vertexAttribIPointer(L,O,G,W,J):t.vertexAttribPointer(L,O,G,D,W,J)}function S(L,O,G,D){x();const W=D.attributes,J=G.getAttributes(),q=O.defaultAttributeValues;for(const ce in J){const K=J[ce];if(K.location>=0){let te=W[ce];if(te===void 0&&(ce==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),ce==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),te!==void 0){const le=te.normalized,Fe=te.itemSize,Ve=e.get(te);if(Ve===void 0)continue;const ee=Ve.buffer,Me=Ve.type,De=Ve.bytesPerElement,Ye=Me===t.INT||Me===t.UNSIGNED_INT||te.gpuType===Dl;if(te.isInterleavedBufferAttribute){const we=te.data,me=we.isInterleavedBuffer===!0?we.stride:we.itemSize,ke=te.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let ze=0;ze<K.locationSize;ze++)m(K.location+ze,we.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ze=0;ze<K.locationSize;ze++)p(K.location+ze);t.bindBuffer(t.ARRAY_BUFFER,ee);for(let ze=0;ze<K.locationSize;ze++)y(K.location+ze,Fe/K.locationSize,Me,le,me*De,(ke+Fe/K.locationSize*ze)*De,Ye)}else{if(te.isInstancedBufferAttribute){for(let we=0;we<K.locationSize;we++)m(K.location+we,te.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let we=0;we<K.locationSize;we++)p(K.location+we);t.bindBuffer(t.ARRAY_BUFFER,ee);for(let we=0;we<K.locationSize;we++)y(K.location+we,Fe/K.locationSize,Me,le,Fe*De,Fe/K.locationSize*we*De,Ye)}}else if(q!==void 0){const le=q[ce];if(le!==void 0)switch(le.length){case 2:t.vertexAttrib2fv(K.location,le);break;case 3:t.vertexAttrib3fv(K.location,le);break;case 4:t.vertexAttrib4fv(K.location,le);break;default:t.vertexAttrib1fv(K.location,le)}}}}_()}function E(){I();for(const L in i){const O=i[L];for(const G in O){const D=O[G];for(const W in D){const J=D[W];for(const q in J)f(J[q].object),delete J[q];delete D[W]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;const O=i[L.id];for(const G in O){const D=O[G];for(const W in D){const J=D[W];for(const q in J)f(J[q].object),delete J[q];delete D[W]}}delete i[L.id]}function M(L){for(const O in i){const G=i[O];for(const D in G){const W=G[D];if(W[L.id]===void 0)continue;const J=W[L.id];for(const q in J)f(J[q].object),delete J[q];delete W[L.id]}}}function w(L){for(const O in i){const G=i[O],D=L.isInstancedMesh===!0?L.id:0,W=G[D];if(W!==void 0){for(const J in W){const q=W[J];for(const ce in q)f(q[ce].object),delete q[ce];delete W[J]}delete G[D],Object.keys(G).length===0&&delete i[O]}}}function I(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function A3(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,f){f!==0&&(t.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let h=0;h<f;h++)u+=c[h];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function R3(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==ci&&i.convert(M)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const w=M===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Fn&&M!==Qn&&!w&&i.convert(M)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(it("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),b=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:b}}function C3(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Gi,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const h=d.length!==0||u||i!==0||r;return r=u,i=d.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){n=f(d,u,0)},this.setState=function(d,u,h){const g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=t.get(d);if(!r||g===null||g.length===0||s&&!p)s?f(null):c();else{const _=s?0:i,y=_*4;let S=m.clippingState||null;l.value=S,S=f(g,u,y,h);for(let E=0;E!==y;++E)S[E]=n[E];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,h,g){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=h+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,S=h;y!==x;++y,S+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class Jl extends ti{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Qh(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wn(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:ts});s.uniforms.tEquirect.value=n;const o=new Yt(r,s),a=n.minFilter;return n.minFilter===In&&(n.minFilter=en),new xl(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const hf=256,P3=3,L3=20,gu=256,xu=16,I3=3,D3=new U,N3=new ct;class da{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xl(1,10,null),this._boxMesh=new Yt(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=D3}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(N3));const p=new xl(i,r,f);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=h,l.autoClearStencil=g,e.background=x,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(hf,Vh(e))}_fromTexture(e,n){e.mapping===ss||e.mapping===Qs?this._setSize(e.image.length===0?hf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=uf(e,!1,!1),i=Math.log2(e)-P3;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uf(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ss||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=U3(),this._integrationMaterial=F3());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/xu);for(let o=0;o<=i;o++){const a=da.lodToRoughness(o,i);if(o>i-I3)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(gu*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=O3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function uf(t,e,n){return new Jl(t,{minFilter:In,generateMipmaps:e,type:di,colorSpace:ca,depthBuffer:n})}function po(t,e,n){return new tn({name:t,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:n,side:Ln,blending:ts,depthTest:!1,depthWrite:!1})}function U3(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gu}u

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
	`)}function F3(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xu}},`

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
	`)}function O3(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L3}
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
	`)}function df(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function z3(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,h=!1){return u==null?null:h?o(u):s(u)}function s(u){if(u&&u.isTexture){const h=u.mapping;if(h===Ga||h===Va)if(e.has(u)){const g=e.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const x=new Jl(g.height);return x.fromEquirectangularTexture(t,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const h=u.mapping,g=h===Ga||h===Va,x=h===ss||h===Qs;if(g||x){let p=n.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new da(t)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),p.texture;if(p!==void 0)return p.texture;{const _=u.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new da(t)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,n.set(u,p),u.addEventListener("dispose",f),p.texture):null}}}return u}function a(u,h){return h===Ga?u.mapping=ss:h===Va&&(u.mapping=Qs),u}function l(u){let h=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&h++;return h===g}function c(u){const h=u.target;h.removeEventListener("dispose",c);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function f(u){const h=u.target;h.removeEventListener("dispose",f);const g=n.get(h);g!==void 0&&(n.delete(h),g.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function B3(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&$o("WebGLRenderer: "+i+" extension not supported."),r}}}function H3(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++),x}function f(g){const x=g.attributes;for(const p in x)e.update(x[p],t.ARRAY_BUFFER)}function d(g){const x=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const _=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Jh:Kh,S=new y(Math.ceil(_/3)*6,1),E=S.array;if(x!==null){const M=x.array;m=x.version;for(let w=0,I=0;w<_;w+=3){const R=M[w+0],L=M[w+1],O=M[w+2];E[I++]=R,E[I++]=L,E[I++]=L,E[I++]=O,E[I++]=O,E[I++]=R}}else{m=p.version;for(let M=0,w=0;M<_;M+=3){const I=M+0,R=M+1,L=M+2;E[w++]=I,E[w++]=R,E[w++]=R,E[w++]=L,E[w++]=L,E[w++]=I}}S.version=m;const b=s.get(g);b&&e.remove(b),s.set(g,S)}function u(g){const x=s.get(g);if(x){const p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return s.get(g)}function h(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:u,dispose:h}}function G3(t,e,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){t.drawElements(i,u,s,d*o),n.update(u,i,1)}function c(d,u,h){h!==0&&(t.drawElementsInstanced(i,u,s,d*o,h),n.update(u,i,h))}function f(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,h);let x=0;for(let p=0;p<h;p++)x+=u[p];n.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function V3(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:At("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function W3(t,e,n){const i=new WeakMap,r=new st;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let I=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;h===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let S=a.attributes.position.count*y,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const b=new Float32Array(S*E*4*d),M=new kh(b,S,E,d);M.type=Qn,M.needsUpdate=!0;const w=y*4;for(let R=0;R<d;R++){const L=p[R],O=m[R],G=_[R],D=S*E*4*R;for(let W=0;W<L.count;W++){const J=W*w;h===!0&&(r.fromBufferAttribute(L,W),b[D+J+0]=r.x,b[D+J+1]=r.y,b[D+J+2]=r.z,b[D+J+3]=0),g===!0&&(r.fromBufferAttribute(O,W),b[D+J+4]=r.x,b[D+J+5]=r.y,b[D+J+6]=r.z,b[D+J+7]=0),x===!0&&(r.fromBufferAttribute(G,W),b[D+J+8]=r.x,b[D+J+9]=r.y,b[D+J+10]=r.z,b[D+J+11]=G.itemSize===4?r.w:1)}}u={count:d,texture:M,size:new fe(S,E)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];const g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function X3(t,e,n,i,r){let s=new WeakMap;function o(c){const f=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==f&&(h.update(),s.set(h,f))}return u}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const k3={[Eh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};function q3(t,e,n,i,r,s){const o=new ti(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new Wt;f.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ot([0,2,0,0,2,0],2));const d=new Lp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Yt(f,d),h=new Kl(-1,1,1,-1,0,1);let g=null,x=null,p=!1,m,_=null,y=[],S=!1;this.setSize=function(E,b){o.setSize(E,b),a!==null&&a.setSize(E,b),l!==null&&l.setSize(E,b);for(let M=0;M<y.length;M++){const w=y[M];w.setSize&&w.setSize(E,b)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const b=o.width,M=o.height;y.length>0&&a===null&&(a=new ti(b,M,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new ti(b,M,{type:di,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&y.some(I=>I.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new as(b,M),s===!0&&(c.format=ki,c.type=os)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let I=0;I<y.length;I++){const R=y[I];R.setSize&&R.setSize(b,M),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,b){if(p||E.toneMapping===Ri&&y.length===0)return!1;if(_=b,b!==null){const M=b.width,w=b.height;(o.width!==M||o.height!==w)&&this.setSize(M,w)}return S===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Ri,!0},this.hasRenderPass=function(){return S},this.end=function(E,b){E.toneMapping=m,p=!0;let M=o,w=a;for(let I=0;I<y.length;I++){const R=y[I];R.enabled!==!1&&(R.render(E,w,M,b),R.needsSwap!==!1&&(M=w,w=w===a?l:a))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,d.defines={},St.getTransfer(g)===Dt&&(d.defines.SRGB_TRANSFER="");const I=k3[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,E.setRenderTarget(_),E.render(u,h),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}const vu=new fn,_u=new as(1,1),Mu=new jh(1),Su=new kh,yu=new qh,bu=new Qh,mf=[],gf=[],xf=new Float32Array(16),vf=new Float32Array(9),_f=new Float32Array(4);function Ss(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=mf[r];if(s===void 0&&(s=new Float32Array(r),mf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function nn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function rn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Na(t,e){let n=gf[e];n===void 0&&(n=new Int32Array(e),gf[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Y3(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Z3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2fv(this.addr,e),rn(n,e)}}function K3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;t.uniform3fv(this.addr,e),rn(n,e)}}function J3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4fv(this.addr,e),rn(n,e)}}function $3(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;_f.set(i),t.uniformMatrix2fv(this.addr,!1,_f),rn(n,i)}}function Q3(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;vf.set(i),t.uniformMatrix3fv(this.addr,!1,vf),rn(n,i)}}function j3(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(nn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,i))return;xf.set(i),t.uniformMatrix4fv(this.addr,!1,xf),rn(n,i)}}function eg(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function tg(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2iv(this.addr,e),rn(n,e)}}function ng(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3iv(this.addr,e),rn(n,e)}}function ig(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4iv(this.addr,e),rn(n,e)}}function rg(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function sg(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;t.uniform2uiv(this.addr,e),rn(n,e)}}function og(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;t.uniform3uiv(this.addr,e),rn(n,e)}}function ag(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;t.uniform4uiv(this.addr,e),rn(n,e)}}function Ua(t){return t.version===0&&(t.compareFunction=Hh,t.needsUpdate=!0),t}function lg(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ua(_u):s=vu,n.setTexture2D(e||s,r)}function cg(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||yu,r)}function fg(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ua(Mu):s=bu,n.setTextureCube(e||s,r)}function hg(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Su,r)}function ug(t){switch(t){case 5126:return Y3;case 35664:return Z3;case 35665:return K3;case 35666:return J3;case 35674:return $3;case 35675:return Q3;case 35676:return j3;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return rg;case 36294:return sg;case 36295:return og;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return hg}}function dg(t,e){t.uniform1fv(this.addr,e)}function pg(t,e){const n=Ss(e,this.size,2);t.uniform2fv(this.addr,n)}function mg(t,e){const n=Ss(e,this.size,3);t.uniform3fv(this.addr,n)}function gg(t,e){const n=Ss(e,this.size,4);t.uniform4fv(this.addr,n)}function xg(t,e){const n=Ss(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function vg(t,e){const n=Ss(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function _g(t,e){const n=Ss(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Mg(t,e){t.uniform1iv(this.addr,e)}function Sg(t,e){t.uniform2iv(this.addr,e)}function yg(t,e){t.uniform3iv(this.addr,e)}function bg(t,e){t.uniform4iv(this.addr,e)}function Eg(t,e){t.uniform1uiv(this.addr,e)}function wg(t,e){t.uniform2uiv(this.addr,e)}function Tg(t,e){t.uniform3uiv(this.addr,e)}function Ag(t,e){t.uniform4uiv(this.addr,e)}function Rg(t,e,n){const i=this.cache,r=e.length,s=Na(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Ua(_u):o=vu;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function Cg(t,e,n){const i=this.cache,r=e.length,s=Na(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||yu,s[o])}function Pg(t,e,n){const i=this.cache,r=e.length,s=Na(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Ua(Mu):o=bu;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function Lg(t,e,n){const i=this.cache,r=e.length,s=Na(n,r);nn(i,s)||(t.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Su,s[o])}function Ig(t){switch(t){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return vg;case 35676:return _g;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return Eg;case 36294:return wg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}class Dg{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=ug(n.type)}}class Ng{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Ig(n.type)}}class Ug{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const g0=/(\w+)(\])?(\[|\.)?/g;function Mf(t,e){t.seq.push(e),t.map[e.id]=e}function Fg(t,e,n){const i=t.name,r=i.length;for(g0.lastIndex=0;;){const s=g0.exec(i),o=g0.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Mf(n,c===void 0?new Dg(a,t,e):new Ng(a,t,e));break}else{let d=n.map[a];d===void 0&&(d=new Ug(a),Mf(n,d)),n=d}}}class Qo{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);Fg(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Sf(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Og=37297;let zg=0;function Bg(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const yf=new Ke;function Hg(t){St._getMatrix(yf,St.workingColorSpace,t);const e=`mat3( ${yf.elements.map(n=>n.toFixed(4))} )`;switch(St.getTransfer(t)){case fa:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function bf(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+Bg(t.getShaderSource(e),a)}else return s}function Gg(t,e){const n=Hg(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Vg={[Eh]:"Linear",[wh]:"Reinhard",[Th]:"Cineon",[Ah]:"ACESFilmic",[Ch]:"AgX",[Ph]:"Neutral",[Rh]:"Custom"};function Wg(t,e){const n=Vg[e];return n===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Wo=new U;function Xg(){St.getLuminanceCoefficients(Wo);const t=Wo.x.toFixed(4),e=Wo.y.toFixed(4),n=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function qg(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Yg(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function zs(t){return t!==""}function Ef(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(t){return t.replace(Zg,Kg)}function Kg(t,e){const n=dt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vl(n)}const Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(t){return t.replace(Jg,$g)}function $g(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Af(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Qg={[Gs]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function jg(t){return Qg[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ex={[Qs]:"ENVMAP_MODE_REFRACTION"};function tx(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":ex[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const nx={[bh]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function ix(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":nx[t.combine]||"ENVMAP_BLENDING_NONE"}function rx(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=jg(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=tx(n),d=ix(n),u=kg(n),h=qg(s),g=r.createProgram();let x,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(zs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(x=[Af(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[Af(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ri?"#define TONE_MAPPING":"",n.toneMapping!==Ri?dt.tonemapping_pars_fragment:"",n.toneMapping!==Ri?Wg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Gg("linearToOutputTexel",n.outputColorSpace),Xg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(zs).join(`
`)),o=vl(o),o=Ef(o,n),o=wf(o,n),a=vl(a),a=Ef(a,n),a=wf(a,n),o=Tf(o),a=Tf(a),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",n.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=m+x+o,y=m+p+a,S=Sf(r,r.VERTEX_SHADER,_),E=Sf(r,r.FRAGMENT_SHADER,y);r.attachShader(g,S),r.attachShader(g,E),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function b(R){if(t.debug.checkShaderErrors){const L=r.getProgramInfoLog(g)||"",O=r.getShaderInfoLog(S)||"",G=r.getShaderInfoLog(E)||"",D=L.trim(),W=O.trim(),J=G.trim();let q=!0,ce=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(q=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,S,E);else{const K=bf(r,S,"vertex"),te=bf(r,E,"fragment");At("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+K+`
`+te)}else D!==""?it("WebGLProgram: Program Info Log:",D):(W===""||J==="")&&(ce=!1);ce&&(R.diagnostics={runnable:q,programLog:D,vertexShader:{log:W,prefix:x},fragmentShader:{log:J,prefix:p}})}r.deleteShader(S),r.deleteShader(E),M=new Qo(r,g),w=Yg(r,g)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(g,Og)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=zg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}let sx=0;class ox{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new ax(e),n.set(e,i)),i}}class ax{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}}function lx(t){return t===$i||t===aa||t===la}function cx(t,e,n,i,r,s){const o=new Yh,a=new ox,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,w,I,R,L,O){const G=R.fog,D=L.geometry,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=e.get(M.envMap||W,J),ce=u[M.type];let K=i.precision;M.precision!==null&&(K=i.getMaxPrecision(M.precision),K!==M.precision&&it("WebGLProgram.getParameters:",M.precision,"not supported, using",K,"instead."));const te=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=te!==void 0?te.length:0;let Fe=0;D.morphAttributes.position!==void 0&&(Fe=1),D.morphAttributes.normal!==void 0&&(Fe=2),D.morphAttributes.color!==void 0&&(Fe=3);let Ve,ee,Me,De;if(ce){const Ne=ai[ce];Ve=Ne.vertexShader,ee=Ne.fragmentShader}else{Ve=M.vertexShader,ee=M.fragmentShader;const Ne=a.getVertexShaderStage(M),It=a.getFragmentShaderStage(M);a.update(M,Ne,It),Me=Ne.id,De=It.id}const Ye=t.getRenderTarget(),we=t.state.buffers.depth.getReversed(),me=L.isInstancedMesh===!0,ke=L.isBatchedMesh===!0,ze=!!M.map,je=!!M.matcap,tt=!!q,re=tt&&q.isPMREMTexture===!0,de=!!M.aoMap,he=!!M.lightMap,Le=!!M.bumpMap&&M.wireframe===!1,_e=!!M.normalMap,nt=!!M.displacementMap,Pe=!!M.emissiveMap,Je=!!M.metalnessMap,et=!!M.roughnessMap,mt=M.anisotropy>0,z=M.clearcoat>0,Vt=M.diffuseRoughness>0,ft=M.dispersion>0,Ot=M.retroreflectivity>0,Ae=M.iridescence>0,Zt=M.sheen>0,Qe=M.transmission>0,rt=mt&&!!M.anisotropyMap,P=z&&!!M.clearcoatMap,T=z&&!!M.clearcoatNormalMap,k=z&&!!M.clearcoatRoughnessMap,ue=Vt&&!!M.diffuseRoughnessMap,ae=Ae&&!!M.iridescenceMap,Se=Ae&&!!M.iridescenceThicknessMap,Re=Zt&&!!M.sheenColorMap,ne=Zt&&!!M.sheenRoughnessMap,se=!!M.specularMap,be=!!M.specularColorMap,F=!!M.specularIntensityMap,oe=Qe&&!!M.transmissionMap,j=Qe&&!!M.thicknessMap,Ee=!!M.gradientMap,ve=!!M.alphaMap,ye=M.alphaTest>0,Ze=!!M.alphaHash,ut=!!M.extensions;let pe=Ri;M.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(pe=t.toneMapping);const $e=re?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ht={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:Ve,fragmentShader:ee,defines:M.defines,customVertexShaderID:Me,customFragmentShaderID:De,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:K,batching:ke,batchingColor:ke&&L._colorsTexture!==null,instancing:me,instancingColor:me&&L.instanceColor!==null,instancingMorph:me&&L.morphTexture!==null,outputColorSpace:Ye===null?t.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:je,envMap:tt,envMapMode:tt&&q.mapping,envMapPMREM:re,envMapMaxLod:re?$e.length-1:null,envMapSize:re?$e[0].width:null,aoMap:de,lightMap:he,bumpMap:Le,normalMap:_e,displacementMap:nt,emissiveMap:Pe,normalMapObjectSpace:_e&&M.normalMapType===jd,normalMapTangentSpace:_e&&M.normalMapType===dl,packedNormalMap:_e&&M.normalMapType===dl&&lx(M.normalMap.format),metalnessMap:Je,roughnessMap:et,anisotropy:mt,anisotropyMap:rt,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Vt,diffuseRoughnessMap:ue,dispersion:ft,retroreflection:Ot,iridescence:Ae,iridescenceMap:ae,iridescenceThicknessMap:Se,sheen:Zt,sheenColorMap:Re,sheenRoughnessMap:ne,specularMap:se,specularColorMap:be,specularIntensityMap:F,transmission:Qe,transmissionMap:oe,thicknessMap:j,gradientMap:Ee,opaque:M.transparent===!1&&M.blending===Vs&&M.alphaToCoverage===!1,alphaMap:ve,alphaTest:ye,alphaHash:Ze,combine:M.combine,mapUv:ze&&h(M.map.channel),aoMapUv:de&&h(M.aoMap.channel),lightMapUv:he&&h(M.lightMap.channel),bumpMapUv:Le&&h(M.bumpMap.channel),normalMapUv:_e&&h(M.normalMap.channel),displacementMapUv:nt&&h(M.displacementMap.channel),emissiveMapUv:Pe&&h(M.emissiveMap.channel),metalnessMapUv:Je&&h(M.metalnessMap.channel),roughnessMapUv:et&&h(M.roughnessMap.channel),anisotropyMapUv:rt&&h(M.anisotropyMap.channel),clearcoatMapUv:P&&h(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&h(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&h(M.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&h(M.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&h(M.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&h(M.sheenColorMap.channel),sheenRoughnessMapUv:ne&&h(M.sheenRoughnessMap.channel),specularMapUv:se&&h(M.specularMap.channel),specularColorMapUv:be&&h(M.specularColorMap.channel),specularIntensityMapUv:F&&h(M.specularIntensityMap.channel),transmissionMapUv:oe&&h(M.transmissionMap.channel),thicknessMapUv:j&&h(M.thicknessMap.channel),alphaMapUv:ve&&h(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_e||mt),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(ze||ve),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&_e===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Fe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:pe,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&St.getTransfer(M.map.colorSpace)===Dt,decodeVideoTextureEmissive:Pe&&M.emissiveMap.isVideoTexture===!0&&St.getTransfer(M.emissiveMap.colorSpace)===Dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Un,flipSided:M.side===Ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ut&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&M.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function x(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)w.push(I),w.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(p(w,M),m(w,M),w.push(t.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function p(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function m(M,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function _(M){const w=u[M.type];let I;if(w){const R=ai[w];I=hu.clone(R.uniforms)}else I=M.uniforms;return I}function y(M,w){let I=f.get(w);return I!==void 0?++I.usedTimes:(I=new rx(t,w,M,r),c.push(I),f.set(w,I)),I}function S(M){if(--M.usedTimes===0){const w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function E(M){a.remove(M)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:b}}function fx(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function hx(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Rf(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Cf(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function a(u,h,g,x,p,m){let _=t[e];return _===void 0?(_={id:u.id,object:u,geometry:h,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},t[e]=_):(_.id=u.id,_.object=u,_.geometry=h,_.material=g,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=m),e++,_}function l(u,h,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);const y=a(u,h,g,x,p,m);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):n.push(y)}function c(u,h,g,x,p,m){const _=a(u,h,g,x,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?r.unshift(_):n.unshift(_)}function f(u,h){n.length>1&&n.sort(u||hx),i.length>1&&i.sort(h||Rf),r.length>1&&r.sort(h||Rf)}function d(){for(let u=e,h=t.length;u<h;u++){const g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:f}}function ux(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Cf,t.set(i,[o])):r>=s.length?(o=new Cf,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function dx(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new ct};break;case"SpotLight":n={position:new U,direction:new U,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":n={color:new ct,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=n,n}}}function px(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let mx=0;function gx(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function xx(t){const e=new dx,n=px(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,s=new bt,o=new bt;function a(c){let f=0,d=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let h=0,g=0,x=0,p=0,m=0,_=0,y=0,S=0,E=0,b=0,M=0,w=0,I=0,R=0;c.sort(gx);for(let O=0,G=c.length;O<G;O++){const D=c[O],W=D.color,J=D.intensity,q=D.distance;let ce=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===$i?ce=D.shadow.map.texture:ce=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=W.r*J,d+=W.g*J,u+=W.b*J;else if(D.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(D.sh.coefficients[K],J);R++}else if(D.isSunLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,le=n.get(D);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[g]=le,i.sunShadowMap[g]=ce;const Fe=te.getViewportCount();for(let Ve=0;Ve<Fe;Ve++)i.sunShadowMatrix[x+Ve]=te.getMatrix(Ve),i.sunShadowCascade[x+Ve]=te._cascadeData[Ve];x+=Fe,g++}i.sun[h]=K,h++}else if(D.isDirectionalLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,le=n.get(D);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,i.directionalShadow[p]=le,i.directionalShadowMap[p]=ce,i.directionalShadowMatrix[p]=D.shadow.matrix,E++}i.directional[p]=K,p++}else if(D.isSpotLight){const K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(W).multiplyScalar(J),K.distance=q,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,i.spot[_]=K;const te=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,te.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[_]=te.matrix,D.castShadow){const le=n.get(D);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,i.spotShadow[_]=le,i.spotShadowMap[_]=ce,M++}_++}else if(D.isRectAreaLight){const K=e.get(D);K.color.copy(W).multiplyScalar(J),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=K,y++}else if(D.isPointLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){const te=D.shadow,le=n.get(D);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,le.shadowCameraNear=te.camera.near,le.shadowCameraFar=te.camera.far,i.pointShadow[m]=le,i.pointShadowMap[m]=ce,i.pointShadowMatrix[m]=D.shadow.matrix,b++}i.point[m]=K,m++}else if(D.isHemisphereLight){const K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(J),K.groundColor.copy(D.groundColor).multiplyScalar(J),i.hemi[S]=K,S++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;const L=i.hash;(L.sunLength!==h||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==y||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==M||L.numSpotMaps!==w||L.numLightProbes!==R)&&(i.sun.length=h,i.directional.length=p,i.spot.length=_,i.rectArea.length=y,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,L.sunLength=h,L.directionalLength=p,L.pointLength=m,L.spotLength=_,L.rectAreaLength=y,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=M,L.numSpotMaps=w,L.numLightProbes=R,i.version=mx++)}function l(c,f){let d=0,u=0,h=0,g=0,x=0,p=0;const m=f.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){const S=c[_];if(S.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),d++}else if(S.isDirectionalLight){const E=i.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),u++}else if(S.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),g++}else if(S.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){const E=i.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Pf(t){const e=new xx(t),n=[],i=[],r=[];function s(d){f.camera=d,n.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vx(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Pf(t),e.set(r,[a])):s>=o.length?(a=new Pf(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const _x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`,Sx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],yx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Lf=new bt,Ls=new U,x0=new U;function bx(t,e,n){let i=new io;const r=new fe,s=new fe,o=new st,a=new Dp,l=new Np,c={},f=n.maxTextureSize,d={[_r]:Ln,[Ln]:_r,[Un]:Un},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:_x,fragmentShader:Mx}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const g=new Wt;g.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Yt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let m=this.type;this.render=function(b,M,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Nd&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);const I=t.getRenderTarget(),R=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),O=t.state;O.setBlending(ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const G=m!==this.type;G&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=b.length;D<W;D++){const J=b[D],q=J.shadow;if(q===void 0){it("WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const ce=q.getFrameExtents();r.multiply(ce),s.copy(q.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ce.x),r.x=s.x*ce.x,q.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ce.y),r.y=s.y*ce.y,q.mapSize.y=s.y));const K=t.state.buffers.depth.getReversed();if(q.camera._reversedDepth=K,q.map===null||G===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Fs){if(J.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new ti(r.x,r.y,{format:$i,type:di,minFilter:en,magFilter:en,generateMipmaps:!1}),q.map.texture.name=J.name+".shadowMap",q.map.depthTexture=new as(r.x,r.y,Qn),q.map.depthTexture.name=J.name+".shadowMapDepth",q.map.depthTexture.format=Ji,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=cn,q.map.depthTexture.magFilter=cn}else J.isPointLight?(q.map=new Jl(r.x),q.map.depthTexture=new jh(r.x,ui)):(q.map=new ti(r.x,r.y),q.map.depthTexture=new as(r.x,r.y,ui)),q.map.depthTexture.name=J.name+".shadowMap",q.map.depthTexture.format=Ji,this.type===Gs?(q.map.depthTexture.compareFunction=K?Bh:zh,q.map.depthTexture.minFilter=en,q.map.depthTexture.magFilter=en):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=cn,q.map.depthTexture.magFilter=cn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);const te=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();J.isPointLight!==!0&&q.updateMatrices(J,w);const le=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let Fe=0;Fe<te;Fe++){const Ve=q.getCamera(Fe);if(J.isPointLight){const ee=q.camera,Me=q.matrix,De=J.distance||ee.far;De!==ee.far&&(ee.far=De,ee.updateProjectionMatrix()),Ls.setFromMatrixPosition(J.matrixWorld),ee.position.copy(Ls),x0.copy(ee.position),x0.add(Sx[Fe]),ee.up.copy(yx[Fe]),ee.lookAt(x0),ee.updateMatrixWorld(),Me.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Lf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Lf,ee.coordinateSystem,ee.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)t.setRenderTarget(q.map,Fe),t.clear();else{Fe===0&&(t.setRenderTarget(q.map),t.clear());const ee=q.getViewport(Fe);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),O.viewport(o)}i=q.getFrustum(Fe),S(M,w,Ve,J,le,this.type)}q.isPointLightShadow!==!0&&this.type===Fs&&_(q,w),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,t.setRenderTarget(I,R,L)};function _(b,M){const w=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new ti(r.x,r.y,{format:$i,type:di}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(M,null,w,u,x,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(M,null,w,h,x,null)}function y(b,M,w,I){let R=null;const L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?l:a,t.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const O=R.uuid,G=M.uuid;let D=c[O];D===void 0&&(D={},c[O]=D);let W=D[G];W===void 0&&(W=R.clone(),D[G]=W,M.addEventListener("dispose",E)),R=W}if(R.visible=M.visible,R.wireframe=M.wireframe,I===Fs?R.side=M.shadowSide!==null?M.shadowSide:M.side:R.side=M.shadowSide!==null?M.shadowSide:d[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=t.properties.get(R);O.light=w}return R}function S(b,M,w,I,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Fs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const D=e.update(b),W=b.material;if(Array.isArray(W)){const J=D.groups;for(let q=0,ce=J.length;q<ce;q++){const K=J[q],te=W[K.materialIndex];if(te&&te.visible){const le=y(b,te,I,L);b.onBeforeShadow(t,b,M,w,D,le,K),t.renderBufferDirect(w,null,D,le,b,K),b.onAfterShadow(t,b,M,w,D,le,K)}}}else if(W.visible){const J=y(b,W,I,L);b.onBeforeShadow(t,b,M,w,D,J,null),t.renderBufferDirect(w,null,D,J,b,null),b.onAfterShadow(t,b,M,w,D,J,null)}}const G=b.children;for(let D=0,W=G.length;D<W;D++)S(G[D],M,w,I,R,L)}function E(b){b.target.removeEventListener("dispose",E);for(const w in c){const I=c[w],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Ex(t,e){function n(){let F=!1;const oe=new st;let j=null;const Ee=new st(0,0,0,0);return{setMask:function(ve){j!==ve&&!F&&(t.colorMask(ve,ve,ve,ve),j=ve)},setLocked:function(ve){F=ve},setClear:function(ve,ye,Ze,ut,pe){pe===!0&&(ve*=ut,ye*=ut,Ze*=ut),oe.set(ve,ye,Ze,ut),Ee.equals(oe)===!1&&(t.clearColor(ve,ye,Ze,ut),Ee.copy(oe))},reset:function(){F=!1,j=null,Ee.set(-1,0,0,0)}}}function i(){let F=!1,oe=!1,j=null,Ee=null,ve=null;return{setReversed:function(ye){if(oe!==ye){const Ze=e.get("EXT_clip_control");ye?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),oe=ye;const ut=ve;ve=null,this.setClear(ut)}},getReversed:function(){return oe},setTest:function(ye){ye?we(t.DEPTH_TEST):me(t.DEPTH_TEST)},setMask:function(ye){j!==ye&&!F&&(t.depthMask(ye),j=ye)},setFunc:function(ye){if(oe&&(ye=h1[ye]),Ee!==ye){switch(ye){case C0:t.depthFunc(t.NEVER);break;case P0:t.depthFunc(t.ALWAYS);break;case L0:t.depthFunc(t.LESS);break;case $s:t.depthFunc(t.LEQUAL);break;case I0:t.depthFunc(t.EQUAL);break;case D0:t.depthFunc(t.GEQUAL);break;case N0:t.depthFunc(t.GREATER);break;case U0:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ee=ye}},setLocked:function(ye){F=ye},setClear:function(ye){ve!==ye&&(ve=ye,oe&&(ye=1-ye),t.clearDepth(ye))},reset:function(){F=!1,j=null,Ee=null,ve=null,oe=!1}}}function r(){let F=!1,oe=null,j=null,Ee=null,ve=null,ye=null,Ze=null,ut=null,pe=null;return{setTest:function($e){F||($e?we(t.STENCIL_TEST):me(t.STENCIL_TEST))},setMask:function($e){oe!==$e&&!F&&(t.stencilMask($e),oe=$e)},setFunc:function($e,ht,Ne){(j!==$e||Ee!==ht||ve!==Ne)&&(t.stencilFunc($e,ht,Ne),j=$e,Ee=ht,ve=Ne)},setOp:function($e,ht,Ne){(ye!==$e||Ze!==ht||ut!==Ne)&&(t.stencilOp($e,ht,Ne),ye=$e,Ze=ht,ut=Ne)},setLocked:function($e){F=$e},setClear:function($e){pe!==$e&&(t.clearStencil($e),pe=$e)},reset:function(){F=!1,oe=null,j=null,Ee=null,ve=null,ye=null,Ze=null,ut=null,pe=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let f={},d={},u={},h=new WeakMap,g=[],x=null,p=!1,m=null,_=null,y=null,S=null,E=null,b=null,M=null,w=new ct(0,0,0),I=0,R=!1,L=null,O=null,G=null,D=null,W=null;const J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ce=0;const K=t.getParameter(t.VERSION);K.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=ce>=1):K.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=ce>=2);let te=null,le={};const Fe=t.getParameter(t.SCISSOR_BOX),Ve=t.getParameter(t.VIEWPORT),ee=new st().fromArray(Fe),Me=new st().fromArray(Ve);function De(F,oe,j,Ee){const ve=new Uint8Array(4),ye=t.createTexture();t.bindTexture(F,ye),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ze=0;Ze<j;Ze++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(oe,0,t.RGBA,1,1,Ee,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(oe+Ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return ye}const Ye={};Ye[t.TEXTURE_2D]=De(t.TEXTURE_2D,t.TEXTURE_2D,1),Ye[t.TEXTURE_CUBE_MAP]=De(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[t.TEXTURE_2D_ARRAY]=De(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ye[t.TEXTURE_3D]=De(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(t.DEPTH_TEST),o.setFunc($s),Le(!1),_e(bc),we(t.CULL_FACE),de(ts);function we(F){f[F]!==!0&&(t.enable(F),f[F]=!0)}function me(F){f[F]!==!1&&(t.disable(F),f[F]=!1)}function ke(F,oe){return u[F]!==oe?(t.bindFramebuffer(F,oe),u[F]=oe,F===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=oe),F===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=oe),!0):!1}function ze(F,oe){let j=g,Ee=!1;if(F){j=h.get(oe),j===void 0&&(j=[],h.set(oe,j));const ve=F.textures;if(j.length!==ve.length||j[0]!==t.COLOR_ATTACHMENT0){for(let ye=0,Ze=ve.length;ye<Ze;ye++)j[ye]=t.COLOR_ATTACHMENT0+ye;j.length=ve.length,Ee=!0}}else j[0]!==t.BACK&&(j[0]=t.BACK,Ee=!0);Ee&&t.drawBuffers(j)}function je(F){return x!==F?(t.useProgram(F),x=F,!0):!1}const tt={[kr]:t.FUNC_ADD,[Ud]:t.FUNC_SUBTRACT,[Fd]:t.FUNC_REVERSE_SUBTRACT};tt[Od]=t.MIN,tt[zd]=t.MAX;const re={[_h]:t.ZERO,[R0]:t.ONE,[Bd]:t.SRC_COLOR,[Mh]:t.SRC_ALPHA,[Xd]:t.SRC_ALPHA_SATURATE,[Wd]:t.DST_COLOR,[Gd]:t.DST_ALPHA,[Hd]:t.ONE_MINUS_SRC_COLOR,[Sh]:t.ONE_MINUS_SRC_ALPHA,[yh]:t.ONE_MINUS_DST_COLOR,[Vd]:t.ONE_MINUS_DST_ALPHA,[kd]:t.CONSTANT_COLOR,[qd]:t.ONE_MINUS_CONSTANT_COLOR,[Yd]:t.CONSTANT_ALPHA,[Zd]:t.ONE_MINUS_CONSTANT_ALPHA};function de(F,oe,j,Ee,ve,ye,Ze,ut,pe,$e){if(F===ts){p===!0&&(me(t.BLEND),p=!1);return}if(p===!1&&(we(t.BLEND),p=!0),F!==vh){if(F!==m||$e!==R){if((_!==kr||E!==kr)&&(t.blendEquation(t.FUNC_ADD),_=kr,E=kr),$e)switch(F){case Vs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Js:t.blendFunc(t.ONE,t.ONE);break;case Ec:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case wc:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:At("WebGLState: Invalid blending: ",F);break}else switch(F){case Vs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Js:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Ec:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",F);break}y=null,S=null,b=null,M=null,w.set(0,0,0),I=0,m=F,R=$e}return}ve=ve||oe,ye=ye||j,Ze=Ze||Ee,(oe!==_||ve!==E)&&(t.blendEquationSeparate(tt[oe],tt[ve]),_=oe,E=ve),(j!==y||Ee!==S||ye!==b||Ze!==M)&&(t.blendFuncSeparate(re[j],re[Ee],re[ye],re[Ze]),y=j,S=Ee,b=ye,M=Ze),(ut.equals(w)===!1||pe!==I)&&(t.blendColor(ut.r,ut.g,ut.b,pe),w.copy(ut),I=pe),m=F,R=!1}function he(F,oe){F.side===Un?me(t.CULL_FACE):we(t.CULL_FACE);let j=F.side===Ln;oe&&(j=!j),Le(j),F.blending===Vs&&F.transparent===!1?de(ts):de(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Ee=F.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Pe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?we(t.SAMPLE_ALPHA_TO_COVERAGE):me(t.SAMPLE_ALPHA_TO_COVERAGE)}function Le(F){L!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),L=F)}function _e(F){F!==Id?(we(t.CULL_FACE),F!==O&&(F===bc?t.cullFace(t.BACK):F===Dd?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):me(t.CULL_FACE),O=F}function nt(F){F!==G&&(q&&t.lineWidth(F),G=F)}function Pe(F,oe,j){F?(we(t.POLYGON_OFFSET_FILL),(D!==oe||W!==j)&&(D=oe,W=j,o.getReversed()&&(oe=-oe,j=-j),t.polygonOffset(oe,j))):me(t.POLYGON_OFFSET_FILL)}function Je(F){F?we(t.SCISSOR_TEST):me(t.SCISSOR_TEST)}function et(F){F===void 0&&(F=t.TEXTURE0+J-1),te!==F&&(t.activeTexture(F),te=F)}function mt(F,oe,j){j===void 0&&(te===null?j=t.TEXTURE0+J-1:j=te);let Ee=le[j];Ee===void 0&&(Ee={type:void 0,texture:void 0},le[j]=Ee),(Ee.type!==F||Ee.texture!==oe)&&(te!==j&&(t.activeTexture(j),te=j),t.bindTexture(F,oe||Ye[F]),Ee.type=F,Ee.texture=oe)}function z(){const F=le[te];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Vt(){try{t.compressedTexImage2D(...arguments)}catch(F){At("WebGLState:",F)}}function ft(){try{t.compressedTexImage3D(...arguments)}catch(F){At("WebGLState:",F)}}function Ot(){try{t.texSubImage2D(...arguments)}catch(F){At("WebGLState:",F)}}function Ae(){try{t.texSubImage3D(...arguments)}catch(F){At("WebGLState:",F)}}function Zt(){try{t.compressedTexSubImage2D(...arguments)}catch(F){At("WebGLState:",F)}}function Qe(){try{t.compressedTexSubImage3D(...arguments)}catch(F){At("WebGLState:",F)}}function rt(){try{t.texStorage2D(...arguments)}catch(F){At("WebGLState:",F)}}function P(){try{t.texStorage3D(...arguments)}catch(F){At("WebGLState:",F)}}function T(){try{t.texImage2D(...arguments)}catch(F){At("WebGLState:",F)}}function k(){try{t.texImage3D(...arguments)}catch(F){At("WebGLState:",F)}}function ue(F){return d[F]!==void 0?d[F]:t.getParameter(F)}function ae(F,oe){d[F]!==oe&&(t.pixelStorei(F,oe),d[F]=oe)}function Se(F){ee.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),ee.copy(F))}function Re(F){Me.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),Me.copy(F))}function ne(F,oe){let j=c.get(oe);j===void 0&&(j=new WeakMap,c.set(oe,j));let Ee=j.get(F);Ee===void 0&&(Ee=t.getUniformBlockIndex(oe,F.name),t.uniformBlockBinding(oe,Ee,Ee),j.set(F,Ee))}function se(F,oe,j){const ve=c.get(oe).get(F);l[ve]!==j&&(t.bindBufferBase(t.UNIFORM_BUFFER,ve,j),l[ve]=j)}function be(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},d={},te=null,le={},u={},l={},h=new WeakMap,g=[],x=null,p=!1,m=null,_=null,y=null,S=null,E=null,b=null,M=null,w=new ct(0,0,0),I=0,R=!1,L=null,O=null,G=null,D=null,W=null,ee.set(0,0,t.canvas.width,t.canvas.height),Me.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:we,disable:me,bindFramebuffer:ke,drawBuffers:ze,useProgram:je,setBlending:de,setMaterial:he,setFlipSided:Le,setCullFace:_e,setLineWidth:nt,setPolygonOffset:Pe,setScissorTest:Je,activeTexture:et,bindTexture:mt,unbindTexture:z,compressedTexImage2D:Vt,compressedTexImage3D:ft,texImage2D:T,texImage3D:k,pixelStorei:ae,getParameter:ue,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:rt,texStorage3D:P,texSubImage2D:Ot,texSubImage3D:Ae,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Qe,scissor:Se,viewport:Re,reset:be}}function wx(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,f=new WeakMap,d=new Set;let u;const h=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return p?new OffscreenCanvas(P,T):to("canvas")}function _(P,T,k){let ue=1;const ae=rt(P);if((ae.width>k||ae.height>k)&&(ue=k/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Se=Math.floor(ue*ae.width),Re=Math.floor(ue*ae.height);u===void 0&&(u=m(Se,Re));const ne=T?m(Se,Re):u;return ne.width=Se,ne.height=Re,ne.getContext("2d").drawImage(P,0,0,Se,Re),it("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Se+"x"+Re+")."),ne}else return"data"in P&&it("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function y(P){return P.generateMipmaps}function S(P){t.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(P,T,k,ue,ae,Se=!1){if(P!==null){if(t[P]!==void 0)return t[P];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Re;ue&&(Re=e.get("EXT_texture_norm16"),Re||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===t.RED&&(k===t.FLOAT&&(ne=t.R32F),k===t.HALF_FLOAT&&(ne=t.R16F),k===t.UNSIGNED_BYTE&&(ne=t.R8),k===t.UNSIGNED_SHORT&&Re&&(ne=Re.R16_EXT),k===t.SHORT&&Re&&(ne=Re.R16_SNORM_EXT)),T===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(ne=t.R8UI),k===t.UNSIGNED_SHORT&&(ne=t.R16UI),k===t.UNSIGNED_INT&&(ne=t.R32UI),k===t.BYTE&&(ne=t.R8I),k===t.SHORT&&(ne=t.R16I),k===t.INT&&(ne=t.R32I)),T===t.RG&&(k===t.FLOAT&&(ne=t.RG32F),k===t.HALF_FLOAT&&(ne=t.RG16F),k===t.UNSIGNED_BYTE&&(ne=t.RG8),k===t.UNSIGNED_SHORT&&Re&&(ne=Re.RG16_EXT),k===t.SHORT&&Re&&(ne=Re.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(k===t.UNSIGNED_BYTE&&(ne=t.RG8UI),k===t.UNSIGNED_SHORT&&(ne=t.RG16UI),k===t.UNSIGNED_INT&&(ne=t.RG32UI),k===t.BYTE&&(ne=t.RG8I),k===t.SHORT&&(ne=t.RG16I),k===t.INT&&(ne=t.RG32I)),T===t.RGB_INTEGER&&(k===t.UNSIGNED_BYTE&&(ne=t.RGB8UI),k===t.UNSIGNED_SHORT&&(ne=t.RGB16UI),k===t.UNSIGNED_INT&&(ne=t.RGB32UI),k===t.BYTE&&(ne=t.RGB8I),k===t.SHORT&&(ne=t.RGB16I),k===t.INT&&(ne=t.RGB32I)),T===t.RGBA_INTEGER&&(k===t.UNSIGNED_BYTE&&(ne=t.RGBA8UI),k===t.UNSIGNED_SHORT&&(ne=t.RGBA16UI),k===t.UNSIGNED_INT&&(ne=t.RGBA32UI),k===t.BYTE&&(ne=t.RGBA8I),k===t.SHORT&&(ne=t.RGBA16I),k===t.INT&&(ne=t.RGBA32I)),T===t.RGB&&(k===t.UNSIGNED_SHORT&&Re&&(ne=Re.RGB16_EXT),k===t.SHORT&&Re&&(ne=Re.RGB16_SNORM_EXT),k===t.UNSIGNED_INT_5_9_9_9_REV&&(ne=t.RGB9_E5),k===t.UNSIGNED_INT_10F_11F_11F_REV&&(ne=t.R11F_G11F_B10F)),T===t.RGBA){const se=Se?fa:St.getTransfer(ae);k===t.FLOAT&&(ne=t.RGBA32F),k===t.HALF_FLOAT&&(ne=t.RGBA16F),k===t.UNSIGNED_BYTE&&(ne=se===Dt?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT&&Re&&(ne=Re.RGBA16_EXT),k===t.SHORT&&Re&&(ne=Re.RGBA16_SNORM_EXT),k===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function M(P,T){let k;return P?T===null||T===ui||T===os?k=t.DEPTH24_STENCIL8:T===Qn?k=t.DEPTH32F_STENCIL8:T===js&&(k=t.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ui||T===os?k=t.DEPTH_COMPONENT24:T===Qn?k=t.DEPTH_COMPONENT32F:T===js&&(k=t.DEPTH_COMPONENT16),k}function w(P,T){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){const T=new WeakRef(P);i.get(P).__ref=T,g.add(T),x.register(P,T,T)}function R(P){const T=i.get(P).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function L(P){G(P.target)}function O(P){D(P.target)}function G(P){P.removeEventListener("dispose",L),R(P),J(P),P.isVideoTexture&&f.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",O),R(P),ce(P)}function W(){for(const P of g){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):G(T))}g.clear(),d.clear()}function J(P){const T=i.get(P);if(T.__webglInit===void 0)return;const k=P.source,ue=h.get(k);if(ue){const ae=ue[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&q(P),Object.keys(ue).length===0&&h.delete(k)}i.remove(P)}function q(P){const T=i.get(P);t.deleteTexture(T.__webglTexture);const k=P.source,ue=h.get(k);delete ue[T.__cacheKey],o.memory.textures--}function ce(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const k=P.depthTexture;if(k&&k.renderTarget===P&&G(k),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let Se=0;Se<T.__webglFramebuffer[ae].length;Se++)t.deleteFramebuffer(T.__webglFramebuffer[ae][Se]);else t.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)t.deleteFramebuffer(T.__webglFramebuffer[ae]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ue=P.textures;for(let ae=0,Se=ue.length;ae<Se;ae++){const Re=i.get(ue[ae]);Re.__webglTexture&&(t.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(ue[ae])}i.remove(P)}let K=0;function te(){K=0}function le(){return K}function Fe(P){K=P}function Ve(){const P=K;return P>=r.maxTextures&&it("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,P}function ee(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function Me(P,T){const k=i.get(P);if(P.isVideoTexture&&Zt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const ue=P.image;if(ue===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{he(k,P,T);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+T)}function De(P,T){const k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){he(k,P,T);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+T)}function Ye(P,T){const k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){he(k,P,T);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+T)}function we(P,T){const k=i.get(P);if(P.version>0&&k.__version!==P.version){Le(k,P,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+T)}const me={[Mr]:t.REPEAT,[Ti]:t.CLAMP_TO_EDGE,[F0]:t.MIRRORED_REPEAT},ke={[cn]:t.NEAREST,[$d]:t.NEAREST_MIPMAP_NEAREST,[xo]:t.NEAREST_MIPMAP_LINEAR,[en]:t.LINEAR,[Wa]:t.LINEAR_MIPMAP_NEAREST,[In]:t.LINEAR_MIPMAP_LINEAR},ze={[t1]:t.NEVER,[Hh]:t.ALWAYS,[n1]:t.LESS,[zh]:t.LEQUAL,[i1]:t.EQUAL,[Bh]:t.GEQUAL,[r1]:t.GREATER,[s1]:t.NOTEQUAL};function je(P,T){if(T.type===Qn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===en||T.magFilter===Wa||T.magFilter===xo||T.magFilter===In||T.minFilter===en||T.minFilter===Wa||T.minFilter===xo||T.minFilter===In)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,me[T.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,me[T.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,me[T.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,ke[T.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,ke[T.minFilter]),T.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==xo&&T.minFilter!==In||T.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function tt(P,T){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),I(T));const ue=T.source;let ae=h.get(ue);ae===void 0&&(ae={},h.set(ue,ae));const Se=ee(T);if(Se!==P.__cacheKey){ae[Se]===void 0&&(ae[Se]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ae[Se].usedTimes++;const Re=ae[P.__cacheKey];Re!==void 0&&(ae[P.__cacheKey].usedTimes--,Re.usedTimes===0&&q(T)),P.__cacheKey=Se,P.__webglTexture=ae[Se].texture}return k}function re(P,T,k){return Math.floor(Math.floor(P/k)/T)}function de(P,T,k,ue){const Se=P.updateRanges;if(Se.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,k,ue,T.data);else{Se.sort((F,oe)=>F.start-oe.start);let Re=0;for(let F=1;F<Se.length;F++){const oe=Se[Re],j=Se[F],Ee=oe.start+oe.count,ve=re(j.start,T.width,4),ye=re(oe.start,T.width,4);j.start<=Ee+1&&ve===ye&&re(j.start+j.count-1,T.width,4)===ve?oe.count=Math.max(oe.count,j.start+j.count-oe.start):(++Re,Se[Re]=j)}Se.length=Re+1;const ne=n.getParameter(t.UNPACK_ROW_LENGTH),se=n.getParameter(t.UNPACK_SKIP_PIXELS),be=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let F=0,oe=Se.length;F<oe;F++){const j=Se[F],Ee=Math.floor(j.start/4),ve=Math.ceil(j.count/4),ye=Ee%T.width,Ze=Math.floor(Ee/T.width),ut=ve,pe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ze),n.texSubImage2D(t.TEXTURE_2D,0,ye,Ze,ut,pe,k,ue,T.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ne),n.pixelStorei(t.UNPACK_SKIP_PIXELS,se),n.pixelStorei(t.UNPACK_SKIP_ROWS,be)}}function he(P,T,k){let ue=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=t.TEXTURE_3D);const ae=tt(P,T),Se=T.source;n.bindTexture(ue,P.__webglTexture,t.TEXTURE0+k);const Re=i.get(Se);if(Se.version!==Re.__version||ae===!0){if(n.activeTexture(t.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const pe=St.getPrimaries(St.workingColorSpace),$e=T.colorSpace===Vi?null:St.getPrimaries(T.colorSpace),ht=T.colorSpace===Vi||pe===$e?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let se=_(T.image,!1,r.maxTextureSize);se=Qe(T,se);const be=s.convert(T.format,T.colorSpace),F=s.convert(T.type);let oe=b(T.internalFormat,be,F,T.normalized,T.colorSpace,T.isVideoTexture);je(ue,T);let j;const Ee=T.mipmaps,ve=T.isVideoTexture!==!0,ye=Re.__version===void 0||ae===!0,Ze=Se.dataReady,ut=w(T,se);if(T.isDepthTexture)oe=M(T.format===ki,T.type),ye&&(ve?n.texStorage2D(t.TEXTURE_2D,1,oe,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,oe,se.width,se.height,0,be,F,null));else if(T.isDataTexture)if(Ee.length>0){ve&&ye&&n.texStorage2D(t.TEXTURE_2D,ut,oe,Ee[0].width,Ee[0].height);for(let pe=0,$e=Ee.length;pe<$e;pe++)j=Ee[pe],ve?Ze&&n.texSubImage2D(t.TEXTURE_2D,pe,0,0,j.width,j.height,be,F,j.data):n.texImage2D(t.TEXTURE_2D,pe,oe,j.width,j.height,0,be,F,j.data);T.generateMipmaps=!1}else ve?(ye&&n.texStorage2D(t.TEXTURE_2D,ut,oe,se.width,se.height),Ze&&de(T,se,be,F)):n.texImage2D(t.TEXTURE_2D,0,oe,se.width,se.height,0,be,F,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ut,oe,Ee[0].width,Ee[0].height,se.depth);for(let pe=0,$e=Ee.length;pe<$e;pe++)if(j=Ee[pe],T.format!==ci)if(be!==null)if(ve){if(Ze)if(T.layerUpdates.size>0){const ht=ff(j.width,j.height,T.format,T.type);for(const Ne of T.layerUpdates){const It=j.data.subarray(Ne*ht/j.data.BYTES_PER_ELEMENT,(Ne+1)*ht/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,Ne,j.width,j.height,1,be,It)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,0,j.width,j.height,se.depth,be,j.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,pe,oe,j.width,j.height,se.depth,0,j.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ze&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,pe,0,0,0,j.width,j.height,se.depth,be,F,j.data):n.texImage3D(t.TEXTURE_2D_ARRAY,pe,oe,j.width,j.height,se.depth,0,be,F,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&ye&&n.texStorage2D(t.TEXTURE_2D,ut,oe,Ee[0].width,Ee[0].height);for(let pe=0,$e=Ee.length;pe<$e;pe++)j=Ee[pe],T.format!==ci?be!==null?ve?Ze&&n.compressedTexSubImage2D(t.TEXTURE_2D,pe,0,0,j.width,j.height,be,j.data):n.compressedTexImage2D(t.TEXTURE_2D,pe,oe,j.width,j.height,0,j.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ze&&n.texSubImage2D(t.TEXTURE_2D,pe,0,0,j.width,j.height,be,F,j.data):n.texImage2D(t.TEXTURE_2D,pe,oe,j.width,j.height,0,be,F,j.data)}else if(T.isDataArrayTexture)if(ve){if(ye&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ut,oe,se.width,se.height,se.depth),Ze)if(T.layerUpdates.size>0){const pe=ff(se.width,se.height,T.format,T.type);for(const $e of T.layerUpdates){const ht=se.data.subarray($e*pe/se.data.BYTES_PER_ELEMENT,($e+1)*pe/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,$e,se.width,se.height,1,be,F,ht)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,be,F,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,oe,se.width,se.height,se.depth,0,be,F,se.data);else if(T.isData3DTexture)ve?(ye&&n.texStorage3D(t.TEXTURE_3D,ut,oe,se.width,se.height,se.depth),Ze&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,be,F,se.data)):n.texImage3D(t.TEXTURE_3D,0,oe,se.width,se.height,se.depth,0,be,F,se.data);else if(T.isFramebufferTexture){if(ye)if(ve)n.texStorage2D(t.TEXTURE_2D,ut,oe,se.width,se.height);else{let pe=se.width,$e=se.height;for(let ht=0;ht<ut;ht++)n.texImage2D(t.TEXTURE_2D,ht,oe,pe,$e,0,be,F,null),pe>>=1,$e>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const pe=t.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),se.parentNode!==pe){pe.appendChild(se),d.add(T),pe.onpaint=$e=>{const ht=$e.changedElements;for(const Ne of d)ht.includes(Ne.image)&&(Ne.needsUpdate=!0)},pe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,se);else{const ht=t.RGBA,Ne=t.RGBA,It=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,ht,Ne,It,se)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(ve&&ye){const pe=rt(Ee[0]);n.texStorage2D(t.TEXTURE_2D,ut,oe,pe.width,pe.height)}for(let pe=0,$e=Ee.length;pe<$e;pe++)j=Ee[pe],ve?Ze&&n.texSubImage2D(t.TEXTURE_2D,pe,0,0,be,F,j):n.texImage2D(t.TEXTURE_2D,pe,oe,be,F,j);T.generateMipmaps=!1}else if(ve){if(ye){const pe=rt(se);n.texStorage2D(t.TEXTURE_2D,ut,oe,pe.width,pe.height)}Ze&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,be,F,se)}else n.texImage2D(t.TEXTURE_2D,0,oe,be,F,se);y(T)&&T.mipmapsAutoUpdate===!0&&S(ue),Re.__version=Se.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Le(P,T,k){if(T.image.length!==6)return;const ue=tt(P,T),ae=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+k);const Se=i.get(ae);if(ae.version!==Se.__version||ue===!0){n.activeTexture(t.TEXTURE0+k);const Re=St.getPrimaries(St.workingColorSpace),ne=T.colorSpace===Vi?null:St.getPrimaries(T.colorSpace),se=T.colorSpace===Vi||Re===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const be=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let Ne=0;Ne<6;Ne++)!be&&!F?oe[Ne]=_(T.image[Ne],!0,r.maxCubemapSize):oe[Ne]=F?T.image[Ne].image:T.image[Ne],oe[Ne]=Qe(T,oe[Ne]);const j=oe[0],Ee=s.convert(T.format,T.colorSpace),ve=s.convert(T.type);let ye=b(T.internalFormat,Ee,ve,T.normalized,T.colorSpace);const Ze=T.isVideoTexture!==!0,ut=Se.__version===void 0||ue===!0,pe=ae.dataReady;let $e=w(T,j);je(t.TEXTURE_CUBE_MAP,T);let ht;if(T.isDepthTexture){if(ye=M(T.format===ki,T.type),ut)if(Ze)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ye,j.width,j.height);else for(let Ne=0;Ne<6;Ne++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ye,j.width,j.height,0,Ee,ve,null)}else if(be){Ze&&ut&&n.texStorage2D(t.TEXTURE_CUBE_MAP,$e,ye,j.width,j.height);for(let Ne=0;Ne<6;Ne++){ht=oe[Ne].mipmaps;for(let It=0;It<ht.length;It++){const sn=ht[It];T.format!==ci?Ee!==null?Ze?pe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,It,0,0,sn.width,sn.height,Ee,sn.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,It,ye,sn.width,sn.height,0,sn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,It,0,0,sn.width,sn.height,Ee,ve,sn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,It,ye,sn.width,sn.height,0,Ee,ve,sn.data)}}}else{if(ht=T.mipmaps,Ze&&ut){ht.length>0&&$e++;const Ne=rt(oe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,$e,ye,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(F){Ze?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,oe[Ne].width,oe[Ne].height,Ee,ve,oe[Ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ye,oe[Ne].width,oe[Ne].height,0,Ee,ve,oe[Ne].data);for(let It=0;It<ht.length;It++){const Ni=ht[It].image[Ne].image;Ze?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,It+1,0,0,Ni.width,Ni.height,Ee,ve,Ni.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,It+1,ye,Ni.width,Ni.height,0,Ee,ve,Ni.data)}}else{Ze?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ee,ve,oe[Ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ye,Ee,ve,oe[Ne]);for(let It=0;It<ht.length;It++){const sn=ht[It];Ze?pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,It+1,0,0,Ee,ve,sn.image[Ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,It+1,ye,Ee,ve,sn.image[Ne])}}}y(T)&&T.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),Se.__version=ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function _e(P,T,k,ue,ae,Se){const Re=s.convert(k.format,k.colorSpace),ne=s.convert(k.type),se=b(k.internalFormat,Re,ne,k.normalized,k.colorSpace),be=i.get(T),F=i.get(k);if(F.__renderTarget=T,!be.__hasExternalTextures){const oe=Math.max(1,T.width>>Se),j=Math.max(1,T.height>>Se);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,Se,se,oe,j,T.depth,0,Re,ne,null):n.texImage2D(ae,Se,se,oe,j,0,Re,ne,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),Ae(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,ae,F.__webglTexture,0,Ot(T)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ue,ae,F.__webglTexture,Se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function nt(P,T,k){if(t.bindRenderbuffer(t.RENDERBUFFER,P),T.depthBuffer){const ue=T.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,Se=M(T.stencilBuffer,ae),Re=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ae(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ot(T),Se,T.width,T.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ot(T),Se,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Se,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Re,t.RENDERBUFFER,P)}else{const ue=T.textures;for(let ae=0;ae<ue.length;ae++){const Se=ue[ae],Re=s.convert(Se.format,Se.colorSpace),ne=s.convert(Se.type),se=b(Se.internalFormat,Re,ne,Se.normalized,Se.colorSpace);Ae(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ot(T),se,T.width,T.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ot(T),se,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,se,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Pe(P,T,k){const ue=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(T.depthTexture);ae.__renderTarget=T;const Se=ue?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||Se.width!==T.width||Se.height!==T.height)&&(Se.width=T.width,Se.height=T.height,T.depthTexture.needsUpdate=!0),ue?we(T.depthTexture,0):Me(T.depthTexture,0);const Re=ae.__webglTexture,ne=Ot(T),se=ue?t.TEXTURE_CUBE_MAP_POSITIVE_X+k:t.TEXTURE_2D,be=T.depthTexture.format===ki?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ji)Ae(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,be,se,Re,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,be,se,Re,0);else if(T.depthTexture.format===ki)Ae(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,be,se,Re,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,be,se,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(P){const T=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ue=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=ue}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let ue=0;ue<6;ue++)Pe(T.__webglFramebuffer[ue],P,ue);else P.texture.mipmaps.length>0?Pe(T.__webglFramebuffer[0],P,0):Pe(T.__webglFramebuffer,P,0);else if(k){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=t.createRenderbuffer(),nt(T.__webglDepthbuffer[ue],P,!1);else{const ae=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer[ue];t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,Se)}}else if(P.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),nt(T.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Se),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,Se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function et(P,T,k){const ue=i.get(P);T!==void 0&&_e(ue.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&Je(P)}function mt(P){const T=P.texture,k=i.get(P),ue=i.get(T);P.addEventListener("dispose",O),I(P);const ae=P.textures,Se=P.isWebGLCubeRenderTarget===!0,Re=ae.length>1;if(Re||(ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture()),ue.__version=T.version,o.memory.textures++),Se){k.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){k.__webglFramebuffer[ne]=[];for(let se=0;se<T.mipmaps.length;se++)k.__webglFramebuffer[ne][se]=t.createFramebuffer()}else k.__webglFramebuffer[ne]=t.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)k.__webglFramebuffer[ne]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(Re)for(let ne=0,se=ae.length;ne<se;ne++){const be=i.get(ae[ne]);be.__webglTexture===void 0&&(be.__webglTexture=t.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){const se=ae[ne];k.__webglColorRenderbuffer[ne]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[ne]);const be=s.convert(se.format,se.colorSpace),F=s.convert(se.type),oe=b(se.internalFormat,be,F,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),j=Ot(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,j,oe,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,k.__webglColorRenderbuffer[ne])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),nt(k.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Se){n.bindTexture(t.TEXTURE_CUBE_MAP,ue.__webglTexture),je(t.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)_e(k.__webglFramebuffer[ne][se],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else _e(k.__webglFramebuffer[ne],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);y(T)?S(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(Re){for(let ne=0,se=ae.length;ne<se;ne++){const be=ae[ne],F=i.get(be);let oe=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,F.__webglTexture),je(oe,be),_e(k.__webglFramebuffer,P,be,t.COLOR_ATTACHMENT0+ne,oe,0),y(be)&&S(oe)}n.unbindTexture()}else{let ne=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,ue.__webglTexture),je(ne,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)_e(k.__webglFramebuffer[se],P,T,t.COLOR_ATTACHMENT0,ne,se);else _e(k.__webglFramebuffer,P,T,t.COLOR_ATTACHMENT0,ne,0);y(T)?S(ne):T.mipmaps.length>0&&t.texParameteri(ne,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}P.depthBuffer&&Je(P)}function z(P){const T=P.textures;for(let k=0,ue=T.length;k<ue;k++){const ae=T[k];if(y(ae)&&ae.mipmapsAutoUpdate===!0){const Se=E(P),Re=i.get(ae).__webglTexture;n.bindTexture(Se,Re),S(Se),n.unbindTexture()}}}const Vt=[];function ft(P){if(P.samples>0){if(Ae(P)===!1){const T=P.textures,k=P.width,ue=P.height;let ae=t.COLOR_BUFFER_BIT;const Se=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Re=i.get(P),ne=T.length>1;if(ne)for(let be=0;be<T.length;be++)n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+be,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+be,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<T.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),ne){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const F=i.get(T[be]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,F,0)}t.blitFramebuffer(0,0,k,ue,0,0,k,ue,ae,t.NEAREST),l===!0&&(Vt.length=0,Vt.push(t.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Vt.push(Se),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Vt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ne)for(let be=0;be<T.length;be++){n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+be,t.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const F=i.get(T[be]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Re.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+be,t.TEXTURE_2D,F,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Ot(P){return Math.min(r.maxSamples,P.samples)}function Ae(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Zt(P){const T=o.render.frame;f.get(P)!==T&&(f.set(P,T),P.update())}function Qe(P,T){const k=P.colorSpace,ue=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==ca&&k!==Vi&&(St.getTransfer(k)===Dt?(ue!==ci||ae!==Fn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",k)),T}function rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=te,this.getTextureUnits=le,this.setTextureUnits=Fe,this.setTexture2D=Me,this.setTexture2DArray=De,this.setTexture3D=Ye,this.setTextureCube=we,this.rebindTextures=et,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ae,this.dispose=W}function Tx(t,e){function n(i,r=Vi){let s;const o=St.getTransfer(r);if(i===Fn)return t.UNSIGNED_BYTE;if(i===Nl)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ih)return t.BYTE;if(i===Dh)return t.SHORT;if(i===js)return t.UNSIGNED_SHORT;if(i===Dl)return t.INT;if(i===ui)return t.UNSIGNED_INT;if(i===Qn)return t.FLOAT;if(i===di)return t.HALF_FLOAT;if(i===Fh)return t.ALPHA;if(i===Oh)return t.RGB;if(i===ci)return t.RGBA;if(i===Ji)return t.DEPTH_COMPONENT;if(i===ki)return t.DEPTH_STENCIL;if(i===Er)return t.RED;if(i===Fl)return t.RED_INTEGER;if(i===$i)return t.RG;if(i===Ol)return t.RG_INTEGER;if(i===zl)return t.RGBA_INTEGER;if(i===Yo||i===Zo||i===Ko||i===Jo)if(o===Dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Yo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Yo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===O0||i===z0||i===B0||i===H0)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===O0)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===z0)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===B0)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===H0)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===G0||i===V0||i===W0||i===X0||i===k0||i===aa||i===q0)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===G0||i===V0)return o===Dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===W0)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===X0)return s.COMPRESSED_R11_EAC;if(i===k0)return s.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return s.COMPRESSED_RG11_EAC;if(i===q0)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Y0||i===Z0||i===K0||i===J0||i===$0||i===Q0||i===j0||i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===ol)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Y0)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Z0)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===K0)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===J0)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$0)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Q0)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===j0)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tl)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===il)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return o===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===al||i===ll||i===cl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===al)return o===Dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===hl||i===la||i===ul)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===fl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===la)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`;class Cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new eu(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new tn({vertexShader:Ax,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Yt(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Px extends wr{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,d=null,u=null,h=null,g=null;const x=typeof XRWebGLBinding<"u",p=new Cx,m={},_=n.getContextAttributes();let y=null,S=null;const E=[],b=[],M=new fe;let w=null,I=null;const R=new Jn;R.viewport=new st;const L=new Jn;L.viewport=new st;const O=[R,L],G=new Vp;let D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Me=E[ee];return Me===void 0&&(Me=new Ja,E[ee]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(ee){let Me=E[ee];return Me===void 0&&(Me=new Ja,E[ee]=Me),Me.getGripSpace()},this.getHand=function(ee){let Me=E[ee];return Me===void 0&&(Me=new Ja,E[ee]=Me),Me.getHandSpace()};function J(ee){const Me=b.indexOf(ee.inputSource);if(Me===-1)return;const De=E[Me];De!==void 0&&(De.update(ee.inputSource,ee.frame,c||o),De.dispatchEvent({type:ee.type,data:ee.inputSource}))}function q(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ce);for(let ee=0;ee<E.length;ee++){const Me=b[ee];Me!==null&&(b[ee]=null,E[ee].disconnect(Me))}D=null,W=null,p.reset();for(const ee in m)delete m[ee];if(e.setRenderTarget(y),h=null,u=null,d=null,r=null,S=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),I!==null){const ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ce),_.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ye=null,we=null;_.depth&&(we=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,De=_.stencil?ki:Ji,Ye=_.stencil?os:ui);const me={colorFormat:n.RGBA8,depthFormat:we,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(me),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new ti(u.textureWidth,u.textureHeight,{format:ci,type:Fn,depthTexture:new as(u.textureWidth,u.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const De={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,n,De),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new ti(h.framebufferWidth,h.framebufferHeight,{format:ci,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ce(ee){for(let Me=0;Me<ee.removed.length;Me++){const De=ee.removed[Me],Ye=b.indexOf(De);Ye>=0&&(b[Ye]=null,E[Ye].disconnect(De))}for(let Me=0;Me<ee.added.length;Me++){const De=ee.added[Me];let Ye=b.indexOf(De);if(Ye===-1){for(let me=0;me<E.length;me++)if(me>=b.length){b.push(De),Ye=me;break}else if(b[me]===null){b[me]=De,Ye=me;break}if(Ye===-1)break}const we=E[Ye];we&&we.connect(De)}}function K(ee,Me){Me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let Me=ee.near,De=ee.far;p.texture!==null&&(p.depthNear>0&&(Me=p.depthNear),p.depthFar>0&&(De=p.depthFar)),G.near=L.near=R.near=Me,G.far=L.far=R.far=De,(D!==G.near||W!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,W=G.far),G.layers.mask=ee.layers.mask|6,R.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;const Ye=ee.parent,we=G.cameras;K(G,Ye);for(let me=0;me<we.length;me++)K(we[me],Ye);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),te(ee,G,Ye)};function te(ee,Me,De){De===null?ee.matrix.copy(Me.matrixWorld):(ee.matrix.copy(De.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Me.projectionMatrix),ee.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=no*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ee)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(ee){return m[ee]};let le=null;function Fe(ee,Me){if(f=Me.getViewerPose(c||o),g=Me,f!==null){const De=f.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let Ye=!1;De.length!==G.cameras.length&&(G.cameras.length=0,Ye=!0);for(let ze=0;ze<De.length;ze++){const je=De[ze];let tt=null;if(h!==null)tt=h.getViewport(je);else{const de=d.getViewSubImage(u,je);tt=de.viewport,ze===0&&(e.setRenderTargetTextures(S,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(S))}let re=O[ze];re===void 0&&(re=new Jn,re.layers.enable(ze),re.viewport=new st,O[ze]=re),re.matrix.fromArray(je.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(je.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(tt.x,tt.y,tt.width,tt.height),ze===0&&(G.matrix.copy(re.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ye===!0&&G.cameras.push(re)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const ze=d.getDepthInformation(De[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,r.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let ze=0;ze<De.length;ze++){const je=De[ze].camera;if(je){let tt=m[je];tt||(tt=new eu,m[je]=tt);const re=d.getCameraImage(je);tt.sourceTexture=re}}}}for(let De=0;De<E.length;De++){const Ye=b[De],we=E[De];Ye!==null&&we!==void 0&&we.update(Ye,Me,c||o)}le&&le(ee,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),g=null}const Ve=new pu;Ve.setAnimationLoop(Fe),this.setAnimationLoop=function(ee){le=ee},this.dispose=function(){}}}const Lx=new bt,Eu=new Ke;Eu.set(-1,0,0,0,1,0,0,0,1);function Ix(t,e){function n(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,fu(t)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,_,y,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),f(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),u(p,m),m.isMeshPhysicalMaterial&&h(p,m,S)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=e.get(m),y=_.envMap,S=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Eu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,n(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Dx(t,e,n,i){let r={},s={};function o(_,y){const S=y.program;i.uniformBlockBinding(_,S,r[_.id])}function a(_,y){let S=r[_.id];S===void 0&&(g(_),S=l(_),r[_.id]=S,_.addEventListener("dispose",p));const E=y.program;i.updateUBOMapping(_,E);const b=e.render.frame;s[_.id]!==b&&(c(_),s[_.id]=b)}function l(_){const y=t.createBuffer(),S=_.__size,E=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,S,E),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function c(_){const y=r[_.id],S=_.uniforms,E=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let b=0,M=S.length;b<M;b++){const w=S[b];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)f(w[I],b,I,E);else f(w,b,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(_,y,S,E){if(u(_,y,S,E)===!0){const b=_.__offset,M=_.value;if(Array.isArray(M)){let w=0;for(let I=0;I<M.length;I++){const R=M[I],L=x(R,!0);d(R,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,b,_.__data)}}function d(_,y,S){typeof _=="number"||typeof _=="boolean"?y[S]=_:_.isMatrix3?(y[S]=_.elements[0],y[S+1]=_.elements[1],y[S+2]=_.elements[2],y[S+3]=0,y[S+4]=_.elements[3],y[S+5]=_.elements[4],y[S+6]=_.elements[5],y[S+7]=0,y[S+8]=_.elements[6],y[S+9]=_.elements[7],y[S+10]=_.elements[8],y[S+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-S),S):_.toArray(y,S)}function u(_,y,S,E){const b=_.value,M=y+"_"+S;if(Array.isArray(b)){E[M]===void 0&&(E[M]=[]);const w=E[M];let I=!1;for(let R=0;R<b.length;R++)h(b[R],w,R)===!0&&(I=!0);return I}return h(b,E,M)}function h(_,y,S){if(y[S]===void 0)return typeof _=="number"||typeof _=="boolean"?y[S]=_:ArrayBuffer.isView(_)?y[S]=_.slice():y[S]=_.clone(),!0;{const E=y[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return y[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){const y=_.uniforms;let S=0;const E=16;for(let M=0,w=y.length;M<w;M++){const I=Array.isArray(y[M])?y[M]:[y[M]];for(let R=0,L=I.length;R<L;R++){const O=I[R],G=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(y[M])||Array.isArray(O.value);let W=S;for(let q=0,ce=G.length;q<ce;q++){const K=G[q],te=x(K,D),le=S%E,Fe=le%te.boundary,Ve=le+Fe;S+=Fe,Ve!==0&&E-Ve<te.storage&&(S+=E-Ve),q===0&&(W=S),S+=te.storage}const J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((S-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}const b=S%E;return b>0&&(S+=E-b),_.__size=S,_.__cache={},this}function x(_,y){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):it("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(_){const y=_.target;y.removeEventListener("dispose",p),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(const _ in r)t.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:m}}const Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let oi=null;function Ux(){return oi===null&&(oi=new Ms(Nx,16,16,$i,di),oi.name="DFG_LUT",oi.minFilter=en,oi.magFilter=en,oi.wrapS=Ti,oi.wrapT=Ti,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}class Fx{constructor(e={}){const{canvas:n=c1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:h=Fn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const x=h,p=new Set([zl,Ol,Fl]),m=new Set([Fn,ui,js,os,Nl,Ul]),_=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,b=null;const M=[],w=[];let I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,O=null,G=null,D=null,W=null;this._outputColorSpace=mn;let J=0,q=0,ce=null,K=-1,te=null;const le=new st,Fe=new st;let Ve=null;const ee=new ct(0);let Me=0,De=n.width,Ye=n.height,we=1,me=null,ke=null;const ze=new st(0,0,De,Ye),je=new st(0,0,De,Ye);let tt=!1;const re=new io,de=new Vl;let he=!1,Le=!1;const _e=new bt,nt=new U,Pe=new st,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function mt(){return ce===null?we:1}let z=i;function Vt(A,B){return n.getContext(A,B)}let ft,Ot,Ae,Zt,Qe,rt,P,T,k,ue,ae,Se,Re,ne,se,be,F,oe,j,Ee,ve,ye,Ze;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Il}`),n.addEventListener("webglcontextlost",$e,!1),n.addEventListener("webglcontextrestored",ht,!1),n.addEventListener("webglcontextcreationerror",Ne,!1),z===null){const B="webgl2";if(z=Vt(B,A),z===null)throw Vt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(A){throw n.removeEventListener("webglcontextlost",$e,!1),n.removeEventListener("webglcontextrestored",ht,!1),n.removeEventListener("webglcontextcreationerror",Ne,!1),At("WebGLRenderer: "+A.message),A}function ut(){ft=new B3(z),ft.init(),ve=new Tx(z,ft),Ot=new R3(z,ft,e,ve),Ae=new Ex(z,ft),Ot.reversedDepthBuffer&&u&&Ae.buffers.depth.setReversed(!0),G=z.createFramebuffer(),D=z.createFramebuffer(),W=z.createFramebuffer(),Zt=new V3(z),Qe=new fx,rt=new wx(z,ft,Ae,Qe,Ot,ve,Zt),P=new z3(R),T=new Xp(z),ye=new T3(z,T),k=new H3(z,T,Zt,ye),ue=new X3(z,k,T,ye,Zt),oe=new W3(z,Ot,rt),se=new C3(Qe),ae=new cx(R,P,ft,Ot,ye,se),Se=new Ix(R,Qe),Re=new ux,ne=new vx(ft),F=new w3(R,P,Ae,ue,g,l),be=new bx(R,ue,Ot),Ze=new Dx(z,Zt,Ot,Ae),j=new A3(z,ft,Zt),Ee=new G3(z,ft,Zt),Zt.programs=ae.programs,R.capabilities=Ot,R.extensions=ft,R.properties=Qe,R.renderLists=Re,R.shadowMap=be,R.state=Ae,R.info=Zt}x!==Fn&&(I=new q3(x,n.width,n.height,a,r,s));const pe=new Px(R,z);this.xr=pe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(A){A!==void 0&&(we=A,this.setSize(De,Ye,!1))},this.getSize=function(A){return A.set(De,Ye)},this.setSize=function(A,B,$=!0){if(pe.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}De=A,Ye=B,n.width=Math.floor(A*we),n.height=Math.floor(B*we),$===!0&&(n.style.width=A+"px",n.style.height=B+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(De*we,Ye*we).floor()},this.setDrawingBufferSize=function(A,B,$){De=A,Ye=B,we=$,n.width=Math.floor(A*$),n.height=Math.floor(B*$),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===Fn){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(le)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,B,$,X){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,B,$,X),Ae.viewport(le.copy(ze).multiplyScalar(mt()).round())},this.getScissor=function(A){return A.copy(je)},this.setScissor=function(A,B,$,X){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,B,$,X),Ae.scissor(Fe.copy(je).multiplyScalar(mt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(A){Ae.setScissorTest(tt=A)},this.setOpaqueSort=function(A){me=A},this.setTransparentSort=function(A){ke=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,$=!0){let X=0;if(A){let Y=!1;if(ce!==null){const Ce=ce.texture.format;Y=p.has(Ce)}if(Y){const Ce=ce.texture.type,Be=m.has(Ce),Te=F.getClearColor(),Ue=F.getClearAlpha(),qe=Te.r,at=Te.g,_t=Te.b;Be?(_[0]=qe,_[1]=at,_[2]=_t,_[3]=Ue,z.clearBufferuiv(z.COLOR,0,_)):(y[0]=qe,y[1]=at,y[2]=_t,y[3]=Ue,z.clearBufferiv(z.COLOR,0,y))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){n.removeEventListener("webglcontextlost",$e,!1),n.removeEventListener("webglcontextrestored",ht,!1),n.removeEventListener("webglcontextcreationerror",Ne,!1),F.dispose(),Re.dispose(),ne.dispose(),rt.dispose(),Qe.dispose(),P.dispose(),ue.dispose(),k.dispose(),ye.dispose(),Ze.dispose(),ae.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",dc),pe.removeEventListener("sessionend",pc),er.stop()};function $e(A){A.preventDefault(),Rc("WebGLRenderer: Context Lost."),L=!0}function ht(){Rc("WebGLRenderer: Context Restored."),L=!1;const A=Zt.autoReset,B=be.enabled,$=be.autoUpdate,X=be.needsUpdate,Y=be.type;ut(),Zt.autoReset=A,be.enabled=B,be.autoUpdate=$,be.needsUpdate=X,be.type=Y}function Ne(A){At("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function It(A){const B=A.target;B.removeEventListener("dispose",It),sn(B)}function sn(A){Ni(A),Qe.remove(A)}function Ni(A){const B=Qe.get(A).programs;B!==void 0&&(B.forEach(function($){ae.releaseProgram($)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,$,X,Y,Ce){B===null&&(B=Je);const Be=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Te=Rd(A,B,$,X,Y);Ae.setMaterial(X,Be);let Ue=$.index,qe=1;if(X.wireframe===!0){if(Ue=k.getWireframeAttribute($),Ue===void 0)return;qe=2}const at=$.drawRange,_t=$.attributes.position;let He=at.start*qe,Mt=(at.start+at.count)*qe;Ce!==null&&(He=Math.max(He,Ce.start*qe),Mt=Math.min(Mt,(Ce.start+Ce.count)*qe)),Ue!==null?(He=Math.max(He,0),Mt=Math.min(Mt,Ue.count)):_t!=null&&(He=Math.max(He,0),Mt=Math.min(Mt,_t.count));const $t=Mt-He;if($t<0||$t===1/0)return;ye.setup(Y,X,Te,$,Ue);let Bt,zt=j;if(Ue!==null&&(Bt=T.get(Ue),zt=Ee,zt.setIndex(Bt)),Y.isMesh)X.wireframe===!0?(Ae.setLineWidth(X.wireframeLinewidth*mt()),zt.setMode(z.LINES)):zt.setMode(z.TRIANGLES);else if(Y.isLine){let xn=X.linewidth;xn===void 0&&(xn=1),Ae.setLineWidth(xn*mt()),Y.isLineSegments?zt.setMode(z.LINES):Y.isLineLoop?zt.setMode(z.LINE_LOOP):zt.setMode(z.LINE_STRIP)}else Y.isPoints?zt.setMode(z.POINTS):Y.isSprite&&zt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))zt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const xn=Y._multiDrawStarts,Ge=Y._multiDrawCounts,Tn=Y._multiDrawCount,Ct=Ue?T.get(Ue).bytesPerElement:1,tr=Qe.get(X).currentProgram.getUniforms();for(let vn=0;vn<Tn;vn++)tr.setValue(z,"_gl_DrawID",vn),zt.render(xn[vn]/Ct,Ge[vn])}else if(Y.isInstancedMesh)zt.renderInstances(He,$t,Y.count);else if($.isInstancedBufferGeometry){const xn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ge=Math.min($.instanceCount,xn);zt.renderInstances(He,$t,Ge)}else zt.render(He,$t)};function uc(A,B,$,X){O!==null&&A.isNodeMaterial&&O.setObject(X,A),he===!0&&se.setState(A,$,!1),A.transparent===!0&&A.side===Un&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,Es(A,B,X),A.side=_r,A.needsUpdate=!0,Es(A,B,X),A.side=Un):Es(A,B,X)}this.compile=function(A,B,$=null){$===null&&($=A),O!==null&&O.renderStart(A,B,$),b=ne.get($),b.init(B),w.push(b),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),A!==$&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Le=this.localClippingEnabled,he=se.init(this.clippingPlanes,Le),he===!0&&se.setGlobalState(this.clippingPlanes,B),O!==null&&be.render(b.state.shadowsArray,$,B);const X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ce=Y.material;if(Ce)if(Array.isArray(Ce))for(let Be=0;Be<Ce.length;Be++){const Te=Ce[Be];uc(Te,$,B,Y),X.add(Te)}else uc(Ce,$,B,Y),X.add(Ce)}),b=w.pop(),O!==null&&O.renderEnd(),X},this.compileAsync=function(A,B,$=null){const X=this.compile(A,B,$);return new Promise(Y=>{function Ce(){if(X.forEach(function(Be){const Ue=Qe.get(Be).currentProgram;(Ue===void 0||Ue.isReady())&&X.delete(Be)}),X.size===0){Y(A);return}setTimeout(Ce,10)}ft.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ba=null;function Td(A){Ba&&Ba(A)}function dc(){er.stop()}function pc(){er.start()}const er=new pu;er.setAnimationLoop(Td),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(A){Ba=A,pe.setAnimationLoop(A),A===null?er.stop():er.start()},pe.addEventListener("sessionstart",dc),pe.addEventListener("sessionend",pc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(A,B);const $=pe.enabled===!0&&pe.isPresenting===!0,X=I!==null&&(ce===null||$)&&I.begin(R,ce);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,ce),b=ne.get(A,w.length),b.init(B),b.state.textureUnits=rt.getTextureUnits(),w.push(b),_e.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?de.setFromArrayCamera(B):re.setFromProjectionMatrix(_e,jn,B.reversedDepth),Le=this.localClippingEnabled,he=se.init(this.clippingPlanes,Le),E=Re.get(A,M.length),E.init(),M.push(E),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const Be=R.xr.getDepthSensingMesh();Be!==null&&Ha(Be,B,-1/0,R.sortObjects)}Ha(A,B,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(me,ke),et=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,et&&F.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),he===!0&&se.beginShadows();const Y=b.state.shadowsArray;if(be.render(Y,A,B),he===!0&&se.endShadows(),(X&&I.hasRenderPass())===!1){const Be=E.opaque,Te=E.transmissive;if(b.setupLights(),B.isArrayCamera){const Ue=B.cameras;if(Te.length>0)for(let qe=0,at=Ue.length;qe<at;qe++){const _t=Ue[qe];gc(Be,Te,A,_t)}et&&F.render(A);for(let qe=0,at=Ue.length;qe<at;qe++){const _t=Ue[qe];mc(E,A,_t,_t.viewport)}}else Te.length>0&&gc(Be,Te,A,B),et&&F.render(A),mc(E,A,B)}ce!==null&&q===0&&(rt.updateMultisampleRenderTarget(ce),rt.updateRenderTargetMipmap(ce)),X&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),ye.resetDefaultState(),K=-1,te=null,w.pop(),w.length>0?(b=w[w.length-1],rt.setTextureUnits(b.state.textureUnits),he===!0&&se.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?E=M[M.length-1]:E=null,O!==null&&O.renderEnd()};function Ha(A,B,$,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){const Be=B.isArrayCamera?de:re;if(!A.frustumCulled||A.intersectsFrustum(Be)){X&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);const Te=ue.update(A),Ue=A.material;Ue.visible&&E.push(A,Te,Ue,$,Pe.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Be=B.isArrayCamera?de:re;if(!A.frustumCulled||A.intersectsFrustum(Be)){const Te=ue.update(A),Ue=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Pe.copy(Te.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(Ue)){const qe=Te.groups;for(let at=0,_t=qe.length;at<_t;at++){const He=qe[at],Mt=Ue[He.materialIndex];Mt&&Mt.visible&&E.push(A,Te,Mt,$,Pe.z,He,B)}}else Ue.visible&&E.push(A,Te,Ue,$,Pe.z,null,B)}}}const Ce=A.children;for(let Be=0,Te=Ce.length;Be<Te;Be++)Ha(Ce[Be],B,$,X)}function mc(A,B,$,X){const{opaque:Y,transmissive:Ce,transparent:Be}=A;b.setupLightsView($),he===!0&&se.setGlobalState(R.clippingPlanes,$),X&&Ae.viewport(le.copy(X)),Y.length>0&&mo(Y,B,$),Ce.length>0&&mo(Ce,B,$),Be.length>0&&mo(Be,B,$),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function gc(A,B,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){const He=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new ti(1,1,{generateMipmaps:!0,type:He?di:Fn,minFilter:In,samples:Math.max(4,Ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Ce=b.state.transmissionRenderTarget[X.id],Be=X.viewport||le;Ce.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);const Te=R.getRenderTarget(),Ue=R.getActiveCubeFace(),qe=R.getActiveMipmapLevel();R.setRenderTarget(Ce),R.getClearColor(ee),Me=R.getClearAlpha(),Me<1&&R.setClearColor(16777215,.5),R.clear(),et&&F.render($);const at=R.toneMapping;R.toneMapping=Ri;const _t=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),he===!0&&se.setGlobalState(R.clippingPlanes,X),mo(A,$,X),rt.updateMultisampleRenderTarget(Ce),rt.updateRenderTargetMipmap(Ce),ft.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Mt=0,$t=B.length;Mt<$t;Mt++){const Bt=B[Mt],{object:zt,geometry:xn,material:Ge,group:Tn}=Bt;if(Ge.side===Un&&zt.layers.test(X.layers)){const Ct=Ge.side;Ge.side=Ln,Ge.needsUpdate=!0,xc(zt,$,X,xn,Ge,Tn),Ge.side=Ct,Ge.needsUpdate=!0,He=!0}}He===!0&&(rt.updateMultisampleRenderTarget(Ce),rt.updateRenderTargetMipmap(Ce))}R.setRenderTarget(Te,Ue,qe),R.setClearColor(ee,Me),_t!==void 0&&(X.viewport=_t),R.toneMapping=at}function mo(A,B,$){const X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Ce=A.length;Y<Ce;Y++){const Be=A[Y],{object:Te,geometry:Ue,group:qe}=Be;let at=Be.material;at.allowOverride===!0&&X!==null&&(at=X),Te.layers.test($.layers)&&xc(Te,B,$,Ue,at,qe)}}function xc(A,B,$,X,Y,Ce){O!==null&&Y.isNodeMaterial&&O.setObject(A,Y),A.onBeforeRender(R,B,$,X,Y,Ce),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(R,B,$,X,A,Ce),Y.transparent===!0&&Y.side===Un&&Y.forceSinglePass===!1?(Y.side=Ln,Y.needsUpdate=!0,R.renderBufferDirect($,B,X,Y,A,Ce),Y.side=_r,Y.needsUpdate=!0,R.renderBufferDirect($,B,X,Y,A,Ce),Y.side=Un):R.renderBufferDirect($,B,X,Y,A,Ce),A.onAfterRender(R,B,$,X,Y,Ce)}function vc(A){let B=0;for(const $ of A)$.texture!==null&&B++;return B}function Es(A,B,$){B.isScene!==!0&&(B=Je);const X=Qe.get(A),Y=b.state.lights,Ce=b.state.shadowsArray,Be=Y.state.version,Te=ae.getParameters(A,Y.state,Ce,B,$,b.state.lightProbeGridArray),Ue=ae.getProgramCacheKey(Te);let qe=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;const at=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=P.get(A.envMap||X.environment,at),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",It),qe=new Map,X.programs=qe,X.programVariants=new Map);let _t=qe.get(Ue);if(_t!==void 0){if(X.currentProgram===_t&&X.lightsStateVersion===Be)return Mc(A,Te),_t}else Te.uniforms=ae.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,$,Te),A.onBeforeCompile(Te,R),_t=ae.acquireProgram(Te,Ue),qe.set(Ue,_t),X.uniforms=Te.uniforms;const He=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=se.uniform),Mc(A,Te),X.needsLights=Pd(A),X.lightsStateVersion=Be,X.needsLights&&(He.ambientLightColor.value=Y.state.ambient,He.lightProbe.value=Y.state.probe,He.sunLights.value=Y.state.sun,He.sunLightShadows.value=Y.state.sunShadow,He.directionalLights.value=Y.state.directional,He.directionalLightShadows.value=Y.state.directionalShadow,He.spotLights.value=Y.state.spot,He.spotLightShadows.value=Y.state.spotShadow,He.rectAreaLights.value=Y.state.rectArea,He.ltc_1.value=Y.state.rectAreaLTC1,He.ltc_2.value=Y.state.rectAreaLTC2,He.pointLights.value=Y.state.point,He.pointLightShadows.value=Y.state.pointShadow,He.hemisphereLights.value=Y.state.hemi,He.sunShadowMatrix.value=Y.state.sunShadowMatrix,He.sunShadowCascade.value=Y.state.sunShadowCascade,He.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,He.spotLightMatrix.value=Y.state.spotLightMatrix,He.spotLightMap.value=Y.state.spotLightMap,He.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=vc(b.state.lightProbeGridArray),X.currentProgram=_t,X.uniformsList=null,_t}function Ad(A,B,$,X,Y){const Ce=Qe.get(A),Be=Ce.currentProgram.id+","+X+","+Y;let Te=Ce.programVariants.get(Be);return Te===void 0?(Te=Es(A,B,$),Ce.programVariants.set(Be,Te)):(Ce.currentProgram=Te,Ce.uniformsList=null,Ce.outputColorSpace=X,Ce.toneMapping=Y),Te}function _c(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Qo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Mc(A,B){const $=Qe.get(A);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Rd(A,B,$,X,Y){B.isScene!==!0&&(B=Je),rt.resetTextureUnits();const Ce=B.fog,Be=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Te=ce===null?R.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:St.workingColorSpace,Ue=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qe=P.get(X.envMap||Be,Ue),at=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,_t=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),He=!!$.morphAttributes.position,Mt=!!$.morphAttributes.normal,$t=!!$.morphAttributes.color;let Bt=Ri;X.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Bt=R.toneMapping);const zt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xn=zt!==void 0?zt.length:0,Ge=Qe.get(X),Tn=b.state.lights;if(he===!0&&(Le===!0||A!==te)){const Xt=A===te&&X.id===K;se.setState(X,A,Xt)}let Ct=!1,tr=!1;X.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Tn.state.version||Y.isBatchedMesh&&Ge.batching===!1||!Y.isBatchedMesh&&Ge.batching===!0||Y.isBatchedMesh&&Ge.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ge.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ge.instancing===!1||!Y.isInstancedMesh&&Ge.instancing===!0||Y.isSkinnedMesh&&Ge.skinning===!1||!Y.isSkinnedMesh&&Ge.skinning===!0||Y.isInstancedMesh&&Ge.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ge.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ge.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ge.instancingMorph===!1&&Y.morphTexture!==null||Ge.envMap!==qe||X.fog===!0&&Ge.fog!==Ce||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==se.numPlanes||Ge.numIntersection!==se.numIntersection)||Ge.vertexAlphas!==at||Ge.vertexTangents!==_t||Ge.morphTargets!==He||Ge.morphNormals!==Mt||Ge.morphColors!==$t||Ge.morphTargetsCount!==xn||Ge.numLightProbeGrids!==vc(b.state.lightProbeGridArray)?Ct=!0:(Ge.outputColorSpace!==Te||Ge.toneMapping!==Bt)&&(tr=!0):(Ct=!0,Ge.__version=X.version);let vn=Ge.currentProgram;(Ct===!0||tr===!0)&&(vn=tr===!0?Ad(X,B,Y,Te,Bt):Es(X,B,Y),O&&X.isNodeMaterial&&O.onUpdateProgram(X,vn,Ge));let go=!1,Ui=!1,nr=!1;const Et=vn.getUniforms(),un=Ge.uniforms;if(Ae.useProgram(vn.program)&&(go=!0,Ui=!0,nr=!0),X.id!==K&&(K=X.id,Ui=!0),go||te!==A){Ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(z,"projectionMatrix",A.projectionMatrix),Et.setValue(z,"viewMatrix",A.matrixWorldInverse);const on=Et.map.cameraPosition;on!==void 0&&on.setValue(z,nt.setFromMatrixPosition(A.matrixWorld)),Ot.logarithmicDepthBuffer&&Et.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Et.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,Ui=!0,nr=!0)}if(Ge.needsLights&&(Tn.state.sunShadowMap.length>0&&Et.setValue(z,"sunShadowMap",Tn.state.sunShadowMap,rt),Tn.state.directionalShadowMap.length>0&&Et.setValue(z,"directionalShadowMap",Tn.state.directionalShadowMap,rt),Tn.state.spotShadowMap.length>0&&Et.setValue(z,"spotShadowMap",Tn.state.spotShadowMap,rt),Tn.state.pointShadowMap.length>0&&Et.setValue(z,"pointShadowMap",Tn.state.pointShadowMap,rt)),Y.isSkinnedMesh){Et.setOptional(z,Y,"bindMatrix"),Et.setOptional(z,Y,"bindMatrixInverse");const Xt=Y.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Et.setValue(z,"boneTexture",Xt.boneTexture,rt))}Y.isBatchedMesh&&(Et.setOptional(z,Y,"batchingTexture"),Et.setValue(z,"batchingTexture",Y._matricesTexture,rt),Et.setOptional(z,Y,"batchingIdTexture"),Et.setValue(z,"batchingIdTexture",Y._indirectTexture,rt),Et.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Et.setValue(z,"batchingColorTexture",Y._colorsTexture,rt));const qn=$.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&oe.update(Y,$,vn),(Ui||Ge.receiveShadow!==Y.receiveShadow)&&(Ge.receiveShadow=Y.receiveShadow,Et.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(un.envMapIntensity.value=B.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Ux()),Ui){if(Et.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights&&Cd(un,nr),Ce&&X.fog===!0&&Se.refreshFogUniforms(un,Ce),Se.refreshMaterialUniforms(un,X,we,Ye,b.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Xt=S;let on=0;for(const xi of b.state.lightProbeGridArray)xi.texture!==null&&(Xt.textures[on]=xi.texture,Xt.min[on]=xi.boundingBox.min,Xt.max[on]=xi.boundingBox.max,Xt.resolution[on]=xi.resolution,on++);for(const xi in Xt)Xt[xi].length=on;un.probesSH.value=Xt.textures,un.probesMin.value=Xt.min,un.probesMax.value=Xt.max,un.probesResolution.value=Xt.resolution}Qo.upload(z,_c(Ge),un,rt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Qo.upload(z,_c(Ge),un,rt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Et.setValue(z,"center",Y.center),Et.setValue(z,"modelViewMatrix",Y.modelViewMatrix),Et.setValue(z,"normalMatrix",Y.normalMatrix),Et.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Xt=X.uniformsGroups;for(let on=0,xi=Xt.length;on<xi;on++){const yc=Xt[on];Ze.update(yc,vn),Ze.bind(yc,vn)}}return vn}function Cd(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Pd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(A,B,$){const X=Qe.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Qe.get(A.texture).__webglTexture=B,Qe.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const $=Qe.get(A);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,$=0){ce=A,J=B,q=$;let X=null,Y=!1,Ce=!1;if(A){const Te=Qe.get(A);if(Te.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(z.FRAMEBUFFER,Te.__webglFramebuffer),le.copy(A.viewport),Fe.copy(A.scissor),Ve=A.scissorTest,Ae.viewport(le),Ae.scissor(Fe),Ae.setScissorTest(Ve),K=-1;return}else if(Te.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(Te.__hasExternalTextures)rt.rebindTextures(A,Qe.get(A.texture).__webglTexture,Qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const at=A.depthTexture;if(Te.__boundDepthTexture!==at){if(at!==null&&Qe.has(at)&&(A.width!==at.image.width||A.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}const Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);const qe=Qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?X=qe[B][$]:X=qe[B],Y=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?X=Qe.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?X=qe[$]:X=qe,le.copy(A.viewport),Fe.copy(A.scissor),Ve=A.scissorTest}else le.copy(ze).multiplyScalar(we).floor(),Fe.copy(je).multiplyScalar(we).floor(),Ve=tt;if($!==0&&(X=G),Ae.bindFramebuffer(z.FRAMEBUFFER,X)&&Ae.drawBuffers(A,X),Ae.viewport(le),Ae.scissor(Fe),Ae.setScissorTest(Ve),Y){const Te=Qe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Te.__webglTexture,$)}else if(Ce){const Te=B;for(let Ue=0;Ue<A.textures.length;Ue++){const qe=Qe.get(A.textures[Ue]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ue,qe.__webglTexture,$,Te)}}else if(A!==null&&$!==0){const Te=Qe.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,$)}K=-1};function Sc(A){const B=Qe.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Ot.textureFormatReadable(A.format),B.__typeReadable=Ot.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,$,X,Y,Ce,Be,Te=0){if(!(A&&A.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Ae.bindFramebuffer(z.FRAMEBUFFER,Ue);try{const qe=A.textures[Te],at=qe.format,_t=qe.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const He=Sc(qe);if(He.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&$>=0&&$<=A.height-Y&&z.readPixels(B,$,X,Y,ve.convert(at),ve.convert(_t),Ce)}finally{const qe=ce!==null?Qe.get(ce).__webglFramebuffer:null;Ae.bindFramebuffer(z.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,B,$,X,Y,Ce,Be,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(B>=0&&B<=A.width-X&&$>=0&&$<=A.height-Y){Ae.bindFramebuffer(z.FRAMEBUFFER,Ue);const qe=A.textures[Te],at=qe.format,_t=qe.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const He=Sc(qe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Mt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.bufferData(z.PIXEL_PACK_BUFFER,Ce.byteLength,z.STREAM_READ),z.readPixels(B,$,X,Y,ve.convert(at),ve.convert(_t),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const $t=ce!==null?Qe.get(ce).__webglFramebuffer:null;Ae.bindFramebuffer(z.FRAMEBUFFER,$t);const Bt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await f1(z,Bt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ce),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Mt),z.deleteSync(Bt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,$=0){const X=Math.pow(2,-$),Y=Math.floor(A.image.width*X),Ce=Math.floor(A.image.height*X),Be=B!==null?B.x:0,Te=B!==null?B.y:0;rt.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Be,Te,Y,Ce),Ae.unbindTexture()},this.copyTextureToTexture=function(A,B,$=null,X=null,Y=0,Ce=0){let Be,Te,Ue,qe,at,_t,He,Mt,$t;const Bt=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if($!==null)Be=$.max.x-$.min.x,Te=$.max.y-$.min.y,Ue=$.isBox3?$.max.z-$.min.z:1,qe=$.min.x,at=$.min.y,_t=$.isBox3?$.min.z:0;else{const Et=Math.pow(2,-Y);Be=Math.floor(Bt.width*Et),Te=Math.floor(Bt.height*Et),A.isDataArrayTexture?Ue=Bt.depth:A.isData3DTexture?Ue=Math.floor(Bt.depth*Et):Ue=1,qe=0,at=0,_t=0}X!==null?(He=X.x,Mt=X.y,$t=X.z):(He=0,Mt=0,$t=0);const zt=ve.convert(B.format),xn=ve.convert(B.type);let Ge;B.isData3DTexture?(rt.setTexture3D(B,0),Ge=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(rt.setTexture2DArray(B,0),Ge=z.TEXTURE_2D_ARRAY):(rt.setTexture2D(B,0),Ge=z.TEXTURE_2D),Ae.activeTexture(z.TEXTURE0),Ae.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Ae.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Ae.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const Tn=Ae.getParameter(z.UNPACK_ROW_LENGTH),Ct=Ae.getParameter(z.UNPACK_IMAGE_HEIGHT),tr=Ae.getParameter(z.UNPACK_SKIP_PIXELS),vn=Ae.getParameter(z.UNPACK_SKIP_ROWS),go=Ae.getParameter(z.UNPACK_SKIP_IMAGES);Ae.pixelStorei(z.UNPACK_ROW_LENGTH,Bt.width),Ae.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Bt.height),Ae.pixelStorei(z.UNPACK_SKIP_PIXELS,qe),Ae.pixelStorei(z.UNPACK_SKIP_ROWS,at),Ae.pixelStorei(z.UNPACK_SKIP_IMAGES,_t);const Ui=A.isDataArrayTexture||A.isData3DTexture,nr=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const Et=Qe.get(A),un=Qe.get(B),qn=Qe.get(Et.__renderTarget),Xt=Qe.get(un.__renderTarget);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,qn.__webglFramebuffer),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let on=0;on<Ue;on++)Ui&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.get(A).__webglTexture,Y,_t+on),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.get(B).__webglTexture,Ce,$t+on)),z.blitFramebuffer(qe,at,qe+Be,at+Te,He,Mt,He+Be,Mt+Te,z.DEPTH_BUFFER_BIT,z.NEAREST);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Qe.has(A)){const Et=Qe.get(A),un=Qe.get(B);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,D),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let qn=0;qn<Ue;qn++)Ui?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Et.__webglTexture,Y,_t+qn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Et.__webglTexture,Y),nr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,Ce,$t+qn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,Ce),Y!==0?z.blitFramebuffer(qe,at,qe+Be,at+Te,He,Mt,He+Be,Mt+Te,z.COLOR_BUFFER_BIT,z.NEAREST):nr?z.copyTexSubImage3D(Ge,Ce,He,Mt,$t+qn,qe,at,Be,Te):z.copyTexSubImage2D(Ge,Ce,He,Mt,qe,at,Be,Te);Ae.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else nr?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Ge,Ce,He,Mt,$t,Be,Te,Ue,zt,xn,Bt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ge,Ce,He,Mt,$t,Be,Te,Ue,zt,Bt.data):z.texSubImage3D(Ge,Ce,He,Mt,$t,Be,Te,Ue,zt,xn,Bt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ce,He,Mt,Be,Te,zt,xn,Bt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ce,He,Mt,Bt.width,Bt.height,zt,Bt.data):z.texSubImage2D(z.TEXTURE_2D,Ce,He,Mt,Be,Te,zt,xn,Bt);Ae.pixelStorei(z.UNPACK_ROW_LENGTH,Tn),Ae.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ct),Ae.pixelStorei(z.UNPACK_SKIP_PIXELS,tr),Ae.pixelStorei(z.UNPACK_SKIP_ROWS,vn),Ae.pixelStorei(z.UNPACK_SKIP_IMAGES,go),Ce===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ge),Ae.unbindTexture()},this.initRenderTarget=function(A){Qe.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){J=0,q=0,ce=null,Ae.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),n.unpackColorSpace=St._getUnpackColorSpace()}}const _l={body:1.76,eye:1.76,rail:1.05,fov:68,deck:10,pad:14},Nt=(t,e,n,i)=>({x0:t,x1:e,z0:n,z1:i}),Ox=14,Tt={width:13,depth:13,ceiling:3.45,door:3,walk:2},{width:lt,depth:qt,door:If}=Tt,Kt={x:4.8,z:qt-3.7,width:1.3,head:2.55},zn=.15,Pi=Kt.x+zn/2,hr={x:lt/2,z:6.1,width:1.1,depth:2.2},Pt={front:qt-9.035,back:qt-5.585},Df=Pt.front-zn/2,ei={x:(.24+Pi)/2,z:(.24+Df)/2,back:Df},Ml=Pt.back-1.215,Xn=qt-2.115,Ys=1.14,wu=1.63,jo=(qt-4.3)/2;function qr(t,e,n,i,r="plain"){const s=zn;return{...t===n?Nt(t-s/2,t+s/2,e,i):Nt(t,n,e-s/2,e+s/2),finish:r}}const Tu=qr(lt-4.09,3.89,lt,3.89,"banded"),Au=[qr(.24,Pt.front,Pi,Pt.front),qr(.24,Pt.back,Pi,Pt.back),qr(.24,Xn,Pi,Xn),qr(Kt.x,Pt.back+zn/2,Kt.x,Kt.z-Kt.width/2),qr(Kt.x,Kt.z+Kt.width/2,Kt.x,Xn-zn/2),Tu],Sl={zone:"nook",sill:.84,head:2.65},yl=Sl.head+.08,ii={garage:{zone:"door",side:"front",start:lt/2-5.9,end:lt/2-2.9,sill:0,head:2.4+.5125},entry:{zone:"door",side:"front",start:(lt-If)/2,end:(lt+If)/2,sill:0,head:2.5},side:{zone:"door",side:"port",start:qt-1.84,end:qt-.44,sill:0,head:2.45}},$l=[ii.garage,ii.entry,{...Sl,side:"front",start:lt-4.3,end:lt-.24,join:1},{zone:"bedroom",side:"port",start:Pt.front+zn/2,end:Pt.back-zn/2,sill:1.285,head:2.219},{zone:"bath",side:"port",start:qt-4.96,end:qt-2.55,sill:1.94,head:2.71},ii.side,{...Sl,side:"starboard",start:0,end:3.38,join:-1},{zone:"kitchen",side:"starboard",start:4.54,end:6.56,sill:1.17,head:2.83},{zone:"lounge",side:"starboard",start:7.69,end:qt-.52,sill:.58,head:2.85},{zone:"passage",side:"aft",start:1.86,end:5.68,sill:.94,head:2.67},{zone:"lounge",side:"aft",start:lt-5.35,end:lt-1.6,sill:1.06,head:2.67}],{garage:pa,entry:ma,side:ga}=ii,Zs={offset:.29,width:.198},fs=Nt(ma.end+Zs.offset+Zs.width/2,lt-.24,.24,Tu.z0),zx=[Nt(0,.24,0,ga.start),Nt(0,.24,ga.end,qt),Nt(lt-.24,lt,0,qt),Nt(.24,lt-.24,qt-.24,qt),Nt(.24,pa.start,0,.24),Nt(pa.end,ma.start,0,.24),Nt(ma.end,lt-.24,0,.24),...Au];function pt(t,e,n,i,r,s){return{kind:t,x:e,z:n,w:i,d:r,h:s,area:Nt(e,e+i,n,n+r)}}const Wi=pt("deskReturn",lt-3.72,.42,3.3,.77,.79),v0=pt("console",Wi.area.x1-Wi.d,Wi.area.z1,Wi.d,2.2,Wi.h),fi=pt("arcade",lt-6.86,qt-1.42,.86,.96,1.97),Sn=pt("sofa",fi.area.x1+.84,qt-4.3,.92,3.07,.87),bl=pt("chaise",Sn.area.x1,Sn.area.z1-Sn.d/3,1.07,Sn.d/3,.87),Bx=pt("credenza",bl.area.x1+.72,qt-.83,1.19,.52,.74),xa=Sn.z+Sn.d/2,Ru=pt("kitchen",lt-3.83,4.1,3.48,.73,.92),qi=(Ru.area.z1+Sn.z)/2-.1,Nf=2.09,Cu=pt("island",lt-4.94,qi-Nf/2,.97,Nf,1),Uf=(Cu.area.z1+Sn.z)/2,Pu=fi.z-.76,Ff=2.55,Of=.79,Hx=ei.back-.07,Ql=pt("bench",ei.x-Ff/2,Hx-Of,Ff,Of,.93),Lu=.8,Gx=(Ql.area.x1+Pi-Lu)/2,Xo=.31,Vx=pt("shopStool",ei.x-.54-Xo,Ql.z-.54-Xo,Xo*2,Xo*2,.64),Fa=[Ql,Vx,pt("fabricator",Gx,ei.back-.68,Lu,.63,1.54),v0,Wi,pt("chair",v0.x-.96,v0.z+.16,.8,.8,1.32),pt("trunk",Wi.x-.75,.44,.61,1.26,.56),pt("plant",lt-3.93,3.08,.56,.56,1.08),pt("shower",.31,Pt.back+.135,1.51,1.57,2.58),pt("sink",2.74,Pt.back+.145,1.88,.66,.87),pt("toilet",.31,Xn-1.065,.95,.66,.48),pt("washer",3.86,Xn-.845,.71,.73,1.1),Ru,pt("coffee",lt-1.09,4.85,.74,1.67,.92),pt("fridge",lt-1.1,6.65,.77,.75,2.06),Cu,pt("stool",lt-5.61,qi-.69,.44,.44,.73),pt("stool",lt-5.61,qi+.25,.44,.44,.73),pt("wardrobe",.94,Pt.front+zn/2,1.8,.67,2.38),pt("bed",.33,Ml-.6,2.1,1.2,.52),pt("nightstand",.33,Ml-1.3,.53,.53,.48),Sn,bl,pt("table",Sn.area.x1+.97,bl.z-.6-1.49,.79,1.49,.42),pt("screen",lt-.85,xa-1.18,.49,2.36,.46),fi,Bx,pt("plant",lt-.96,xa-1.74,.44,.44,.96),pt("plant",lt-1.2,qt-1.08,.62,.62,1.23)],$r=3.2,Ai={radius:.3,reach:4.55,lift:2.46};function _0(t,e,n,i,r,s,o){const a=o*Math.PI/180,l=Math.abs(Math.cos(a)),c=Math.abs(Math.sin(a)),f=i*l+r*c,d=r*l+i*c;return{...pt(t,e-f/2,n-d/2,f,d,s),yaw:Math.PI/2+a}}function Wx(t,e){const n=pt("seat",2.96,-2.54-$r,1.01,2.14,.94),i=pt("table",4.29,-2.04-$r,.86,.86,.46),r=pt("pot",4.3,-.93-$r,.48,.48,.49),s=pt("folding",5.02,-1.04-$r,.7,.78,.91),o=pt("scope",4.83,1.83-t,1.38,1.38,1.72),a=pt("optics",3.77,.92-t,.81,.65,.84),l=pt("rack",-6.76,.34-t,1.26,3.48,2.02),c=pt("eva",l.x,l.z+l.d+.32,1.33,1.93,2.99),f=.195*e,d=Math.min(1.85-f,-.88),u=_0("power",d,-t-.86,.88,.86,1.24,17),h=_0("cargo",d-2.25,-t-.8,1.13,1.73,1.08,90),g=Ai.radius,x=pt("emitter",f+.4-g,-t-1.8-g,g*2,g*2,.16),p=_0("toolCart",c.area.x1+.16,c.area.z1+1.16,.63,1.08,.94,-84),m=pt("pole",-6.94,-3.08,.21,.21,2.84);return{seat:n,table:i,pot:r,folding:s,scope:o,optics:a,rack:l,eva:c,power:u,cargo:h,pole:m,emitter:x,toolCart:p}}const kn={ladder:{x:lt/2-.84,width:.78,reach:.48},fan:{z:1.79,width:1.854,reach:.353},pipes:{z:3.96,width:.76,reach:.44}},pn=.5,Iu=lt/2+kn.ladder.x,Du=kn.ladder.width/2+.056,xr=.012,Nu=Iu+Du,Oa={port:xr+.825,starboard:lt-Nu};function zf(t,e){return[{side:"front",...t==="port"?{start:xr,end:e}:{start:e,end:lt-xr}},{side:t,start:xr,end:Oa[t]}]}const Uu=$l.filter(t=>t.zone!=="door").map(t=>{const{side:e,start:n,end:i,join:r}=t,s=e==="front"?{side:e,start:n,end:Iu-Du}:{side:e,start:r===-1?Oa.starboard+xr:n-.15,end:i+.15};return{...t,skirt:s}}),va=[...zf("port",pa.start-.215),{side:"front",start:pa.end+.215,end:ma.start-.625,plate:!0},...zf("starboard",Nu)];for(const t of["port","aft","starboard"]){const e=$l.filter(s=>s.side===t).map(s=>{const o=s.zone==="door"?.09:.176;return[s.start-o,s.end+o]}),n=t==="port"?kn.fan:t==="starboard"?kn.pipes:null;n&&e.push([n.z-n.width/2-.026,n.z+n.width/2+.026]);let i=t==="aft"?xr:Oa[t];const r=(t==="aft"?lt:qt)-xr;for(const[s,o]of e.sort(([a],[l])=>a-l))s-i>.25&&va.push({side:t,start:i,end:s}),i=Math.max(i,o);r-i>.25&&va.push({side:t,start:i,end:r})}const ao={height:Tt.ceiling+.94,run:Nt(lt/2-2.33,lt/2-.06,0,qt-.07),lookout:Nt(.99,lt/2-2.33,qt-2.29,qt-.07)};function Xx(t=_l){const{pad:e,deck:n}=t,i=lt/2,r=Ox/2,s=i+Tt.walk,o=e+n,a=o+qt,l=o-Tt.walk,c=a+Tt.walk,f=Wx(n,e),d={x:f.emitter.x+Ai.radius,z:f.emitter.z+Ai.radius},u=[Nt(-e/2,e/2,0,e),Nt(-r,r,e,l),Nt(-s,s,l,c)],h=S=>Nt(S.x0-i,S.x1-i,S.z0+o,S.z1+o),{ladder:g,fan:x,pipes:p}=kn;function m({side:S,start:E,end:b}){switch(S){case"front":return Nt(E-i,b-i,o-pn,o);case"aft":return Nt(E-i,b-i,a,a+pn);case"port":return Nt(-i-pn,-i,o+E,o+b);case"starboard":return Nt(i,i+pn,o+E,o+b)}}const _=[...zx.map(h),...va.map(m),...Uu.map(S=>m(S.skirt)),...Fa.map(S=>{const E=h(S.area);return S.kind==="shower"?{...E,corner:Ys}:S.kind==="shopStool"?{...E,circle:S.w/2}:E}),Nt(g.x-g.width/2,g.x+g.width/2,o-g.reach,o+.02),Nt(-i-x.reach,-i,o+x.z-x.width/2,o+x.z+x.width/2),Nt(i,i+p.reach,o+p.z-p.width/2,o+p.z+p.width/2),...Object.values(f).map(S=>Nt(S.x,S.x+S.w,o+S.z,o+S.z+S.d)),...[-1,1].map(S=>Nt(S*1.91-.19,S*1.91+.19,o-pn,o)),...[o,a].flatMap(S=>{const E=S===o?S-pn:S;return[Nt(-i-pn,-i,E,E+pn),Nt(i,i+pn,E,E+pn)]})],y=[ao.run,ao.lookout].map(S=>Nt(S.x0,S.x1,S.z0+o,S.z1+o));return{...t,half:i,deckHalf:r,outer:s,front:o,back:a,end:c,bridge:l,terrace:f,projection:d,floors:u,roofFloors:y,blocked:_}}function kx(t){const e=(i,r,s,o=0,a=-.14)=>({label:i,x:r-t.half,z:t.front+s,yaw:o,pitch:a}),{eva:n}=t.terrace;return{cabin:e("舱内",lt/2,Pu),bedroom:e("卧室",4.12,Ml-.55,1.71,-.24),workshop:e("维修间",ei.x+.56,1.49,2.86,-.22),comms:e("通信区",lt-3.8,2.48,-1.04,-.25),prep:e("进舱",lt/2,1.21,Math.PI,-.084),side:e("侧廊",5.38,(ga.start+ga.end)/2,Math.PI/2,-.067),skylight:e("天窗",hr.x,hr.z+1.75,0,Math.atan2(Tt.ceiling-t.eye,1.75)),nook:e("窗边",lt-2.47,3.12,-.7,-.155),bath:e("卫浴",3.36,Kt.z+.28,1.02,-.17),kitchen:e("厨房",lt-3.49,Uf,-.45,-.104),lounge:e("起居区",Sn.area.x1+.64,Uf,3.01,-.32),arcade:e("街机",fi.x+fi.w/2,fi.z-1.54,Math.PI,-.23),door:e("主门",lt/2,0,0,-.11),deck:{label:"主平台",x:0,z:t.front-3,yaw:-Math.PI/2,pitch:.072},terrace:{label:"露台",x:2.32,z:t.front-6.62,yaw:-2.42,pitch:-.217},eva:{label:"航天服",x:n.x+n.w+2.23,z:t.front+n.z+n.d/2+.94,yaw:1.193,pitch:-.1},hologram:{label:"全息台",x:t.projection.x-3.2,z:t.front+t.projection.z+2.72,yaw:-Math.atan2(3.2,2.72),pitch:.47},ladder:{label:"检修梯",x:kn.ladder.x,z:t.front-1.44,yaw:Math.PI,pitch:0},roof:{label:"屋顶",x:kn.ladder.x,z:t.front+.97,yaw:-2.57,pitch:-.067},rail:{label:"扶栏",x:t.deckHalf-1,z:t.front-3,yaw:-Math.PI/2,pitch:.08},facade:{label:"斜外墙",x:t.outer-.57,z:t.bridge+.48,yaw:Math.PI*.75,pitch:.025},hull:{label:"回望舱门",x:1.38,z:t.pad+.32,yaw:Math.PI-.135,pitch:.105},pad:{label:"停机坪",x:0,z:t.pad-.85,yaw:0,pitch:-.27}}}const ur=.26,Bf=1.5;function ko(t,e,n){const i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)}const Fu=(t,e,n,i=0)=>e>=t.x0-i&&e<=t.x1+i&&n>=t.z0-i&&n<=t.z1+i;function qx(t,e,n){if(!Fu(t,e,n,ur))return!1;if(t.circle){const s=e-t.x0-t.circle,o=n-t.z0-t.circle;return s*s+o*o<=(t.circle+ur)**2}if(!t.corner)return!0;const i=Math.max(0,e-t.x1+t.corner),r=Math.max(0,n-t.z1+t.corner);return i*i+r*r<=(t.corner+ur)**2}class Yx{onRoof=!1;climbTime=null;x=0;z=0;yaw=0;pitch=0;station;constructor(e){this.station=e,this.visit("cabin")}visit(e){this.climbTime=null;const{x:n,z:i,yaw:r,pitch:s}=kx(this.station)[e];this.onRoof=e==="roof",Object.assign(this,{x:n,z:i,yaw:r,pitch:s})}get nearLadder(){const e=this.z-this.station.front;return Math.abs(this.x-kn.ladder.x)<.97&&(this.onRoof?e>=0&&e<1.58:e<-.48&&e>-1.93)}get nearProjector(){const{projection:e,front:n}=this.station,i=this.x-e.x,r=this.z-n-e.z,s=Math.hypot(i,r);return!this.onRoof&&s<=Ai.reach&&i*Math.sin(this.yaw)+r*Math.cos(this.yaw)>.32*s}get climbing(){return this.climbTime!==null}climb(){!this.climbing&&this.nearLadder&&(this.climbTime=0)}advanceClimb(e){if(this.climbTime===null)return;this.climbTime=Math.min(Bf,this.climbTime+e);const n=this.climbTime/Bf,i=this.onRoof?1-n:n,r=this.station.front,s=kn.ladder.x,o=this.onRoof?r-1.16:this.z,a=this.onRoof?this.z:r+.83,l=r-kn.ladder.reach-.52,c=ko(0,.34,n),f=this.x+(s-this.x)*c,d=o+(l-o)*ko(0,.35,i)+(a-l)*ko(.6,1,i),u=ao.height*ko(0,.96,i);return n===1&&(this.onRoof=!this.onRoof,this.x=f,this.z=d,this.climbTime=null),{x:f,y:u,z:d}}canStand(e,n){const i=this.onRoof?this.station.roofFloors:this.station.floors;if(!this.onRoof&&this.station.blocked.some(r=>qx(r,e,n)))return!1;for(const r of[e-ur,e+ur])for(const s of[n-ur,n+ur])if(!i.some(o=>Fu(o,r,s)))return!1;return!0}move(e,n){if(this.climbing)return;const i=Math.ceil(Math.max(Math.abs(e),Math.abs(n))/.1);for(let r=0;r<i;r++)this.canStand(this.x+e/i,this.z)&&(this.x+=e/i),this.canStand(this.x,this.z+n/i)&&(this.z+=n/i)}}const Is=new U;function Gn(t,e,n,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Is.copy(e),Is[i]=0,Is.normalize();const c=.5*o/(o+a),f=1-Is.angleTo(t)/l;return Math.sign(Is[n])===1?f*c:a/(o+a)+c+c*(1-f)}class za extends wn{constructor(e=1,n=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,n/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,c=new U,f=new U(e,n,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,g=d.length/6,x=new U,p=.5/o;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=f.x*Math.sign(l.x)+c.x*s,d[m+1]=f.y*Math.sign(l.y)+c.y*s,d[m+2]=f.z*Math.sign(l.z)+c.z*s,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),h[_+0]=Gn(x,c,"z","y",s,i),h[_+1]=1-Gn(x,c,"y","z",s,n);break;case 1:x.set(-1,0,0),h[_+0]=1-Gn(x,c,"z","y",s,i),h[_+1]=1-Gn(x,c,"y","z",s,n);break;case 2:x.set(0,1,0),h[_+0]=1-Gn(x,c,"x","z",s,e),h[_+1]=Gn(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),h[_+0]=1-Gn(x,c,"x","z",s,e),h[_+1]=1-Gn(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),h[_+0]=1-Gn(x,c,"x","y",s,e),h[_+1]=1-Gn(x,c,"y","x",s,n);break;case 5:x.set(0,0,-1),h[_+0]=Gn(x,c,"x","y",s,e),h[_+1]=1-Gn(x,c,"y","x",s,n);break}}static fromJSON(e){return new za(e.width,e.height,e.depth,e.segments,e.radius)}}const Zx={box:()=>new wn,soft:()=>new za(1,1,1,2,.115),drum:()=>new yn(.5,.5,1,20),orb:()=>new ri(.5,20,12),lit:()=>new wn},Kx=new U(0,1,0);class Jx{pieces=new Map;add(e,[n,i,r,s,o,a,l],c=new Li){this.pieces.has(e)||this.pieces.set(e,[]),this.pieces.get(e).push({matrix:new bt().compose(new U(n,i,r),c,new U(s,o,a)),color:l})}box=(...e)=>this.add("box",e);soft=(...e)=>this.add("soft",e);drum=(...e)=>this.add("drum",e);orb=(...e)=>this.add("orb",e);lit=(...e)=>this.add("lit",e);beam(e,n,i,r,s,o,a,l){const c=new U(r-e,s-n,o-i);this.add("box",[(e+r)/2,(n+s)/2,(i+o)/2,a,c.length(),a,l],new Li().setFromUnitVectors(Kx,c.normalize()))}flush(e){for(const[n,i]of this.pieces){const r=n==="lit"?new _s:new Ip({roughness:.79}),s=new La(Zx[n](),r,i.length);i.forEach(({matrix:o,color:a},l)=>{s.setMatrixAt(l,o),s.setColorAt(l,new ct(a))}),s.castShadow=s.receiveShadow=n!=="lit",e.add(s)}this.pieces.clear()}}const $x=`#include <common>
#include <shadowmap_pars_fragment>

// Soft blue fill from the illuminated Earth, independent of the direct beam.
uniform vec3 ambientLightColor;

// Both batches are translation-only. Their baked normals and eye vectors are
// in world axes. Three places shadow-casting directional lights first.
#if NUM_DIR_LIGHTS > 0
  struct DirectionalLight { vec3 direction; vec3 color; };
  uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];
#endif
vec3 sunlight(vec3 normal,vec3 view,vec3 diffuse,float specular,float exponent){
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    vec3 L=transformDirectionByInverseViewMatrix(directionalLights[0].direction,viewMatrix);
    float cosine=dot(normal,L);
    if(cosine<=0.||directionalLights[0].color.r<=0.)return vec3(0.);
    DirectionalLightShadow s=directionalLightShadows[0];
    float shadow=getShadow(directionalShadowMap[0],s.shadowMapSize,s.shadowIntensity,
      s.shadowBias,s.shadowRadius,vDirectionalShadowCoord[0]);
    float shine=pow(max(0.,dot(normal,normalize(L+view))),exponent);
    return directionalLights[0].color*shadow*(diffuse*cosine+specular*shine*min(1.,cosine*3.));
  #else
    return vec3(0.);
  #endif
}
`,_a=`uniform sampler2D nebulaMap;
uniform vec2 nebulaSpan;
uniform mat3 worldToNebula;
uniform float nebulaPower,nebulaHorizon;
uniform vec3 nebulaUp,nebulaWarm,nebulaCool;

// World-space directions keep the sky and the specular image in step
// through a full orbit. Alpha measures how much starlight the dust hides.
vec4 nebulaAt(vec3 dir,float level){
  vec3 d=worldToNebula*dir;
  if(nebulaPower<=0. || d.z<-.18)return vec4(0.);
  vec2 uv=d.xy/((1.+d.z)*nebulaSpan);
  if(dot(uv,uv)>.25)return vec4(0.);
  vec4 gas=textureLod(nebulaMap,uv+.5,level);
  return vec4(2.*gas.rgb*gas.rgb*nebulaPower,gas.a*min(1.,nebulaPower));
}

vec3 nebulaReflection(vec3 ray,float level){
  float above=dot(ray,nebulaUp)+nebulaHorizon;
  if(above<-.04)return vec3(0.);
  return nebulaAt(ray,level).rgb*smoothstep(-.04,.04,above);
}

// The two extended lobes give broad fill without extra shadow maps.
vec3 nebulaFill(vec3 n){
  return vec3(.164,.122,.034)*max(0.,dot(n,nebulaWarm))
        +vec3(.018,.103,.057)*max(0.,dot(n,nebulaCool));
}
`,bn=0,v=1,Oe=2,Q=3,xe=4,Ma=5,Hf=6,pi=7,Sa=8,Vn=9,Qx=10,Ou=11,zu=12,jx=13,ev=14,tv=new Jt,nv=new wn,M0=new bt,Vr=new U,Ds=new U,Gf=new Ke,Ns=new ct,El={origin:[0,0,0],size:[Tt.width,Tt.ceiling,Tt.depth],texels:16};function iv(t){const{origin:e,size:n,texels:i}=t,[r,s,o]=n.map(h=>Math.ceil(h*i)),a=new U(...e).negate(),l=new Uint8Array(r*s*o),c=new qh(l,r,s,o);c.format=Er,c.magFilter=en,c.minFilter=In,c.generateMipmaps=!0,c.needsUpdate=!0;const f=new ji,d=(h,g,x,p,m,_,y)=>{f.min.set(g-m/2,x-_/2,p-y/2),f.max.set(g+m/2,x+_/2,p+y/2),f.applyMatrix4(h).translate(a);const S=f.min.multiplyScalar(i).round(),E=f.max.multiplyScalar(i).round(),b=Math.max(0,S.x),M=Math.min(r,E.x);if(!(b>=M))for(let w=Math.max(0,S.z);w<Math.min(E.z,o);w++)for(let I=Math.max(0,S.y);I<Math.min(E.y,s);I++){const R=r*(I+w*s);l.fill(255,R+b,R+M)}};function u(h,g,x,p,m,_,y){if(m*_*y<.0012)return;if(t===El||_<=4*y)return d(h,g,x,p,m,_,y);const S=Math.abs(h.elements[5]),E=_*Math.min(S,Math.sqrt(Math.max(0,1-S*S))),b=Math.ceil(E*i);if(b<=1)return d(h,g,x,p,m,_,y);for(let M=0;M<b;M++)d(h,g,x+_*((M+.5)/b-.5),p,m,_/b,y)}return{map:c,write:u}}function Bu(){const t=new Uint8Array(65536);let e=124;for(let i=0;i<t.length;i++)e=Math.imul(1664525,e)+1013904223>>>0,t[i]=e>>>24;const n=new Ms(t,256,256,Er);return n.wrapS=n.wrapT=Mr,n.magFilter=en,n.minFilter=In,n.generateMipmaps=!0,n.needsUpdate=!0,n}class Hu{constructor(e,n,i,r=El){this.nebula=n,this.field=iv(r),r===El&&(this.depthMaterial=new tn({colorWrite:!1,vertexShader:`
        attribute vec4 finish;
        void main(){
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          if(finish.a==${Ma}.||finish.a==${Hf}.)gl_Position=vec4(-2.,0.,0.,1.);
        }`,fragmentShader:"void main(){gl_FragColor=vec4(0.);}"})),this.atlas.width=this.atlas.height=2048,this.ctx=this.atlas.getContext("2d");const s=new Ia(this.atlas);s.colorSpace=mn,s.anisotropy=4,this.material=new tn({lights:!0,uniforms:{...hu.clone(Ie.lights),...n,...i,print:{value:s},density:{value:this.field.map},extent:{value:new U(...r.size)},fieldOrigin:{value:new U(...r.origin)}},vertexShader:`
        #include <shadowmap_pars_vertex>
        attribute vec4 finish;
        varying vec3 p,N,eye;
        varying vec4 skin;
        varying vec2 st;
        void main(){
          p=position; N=normal; skin=finish; st=uv;
          eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
          #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
            vec3 offset=normal*directionalLightShadows[0].shadowNormalBias;
            vDirectionalShadowCoord[0]=directionalShadowMatrix[0]*modelMatrix*vec4(position+offset,1.);
          #endif
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:[$x,_a,e].join(`
`)});const o=this.field.map;this.material.addEventListener("dispose",()=>{s.dispose(),o.dispose();for(const a of Object.values(i))a.value instanceof fn&&a.value.dispose()})}nebula;field;frame=new bt;separate=[];positions=[];normals=[];colors=[];uv=[];indices=[];atlas=document.createElement("canvas");ctx;tiles=[];artwork=new Map;material;depthMaterial;at(e,n,i,r,s,o=0,a=0){const l=this.frame;this.frame=l.clone().multiply(new bt().makeRotationFromEuler(new Ii(o,r,a,"YXZ")).setPosition(e,n,i)),s(),this.frame=l}lightAnchor(e,n,i,r){this.material.uniforms[e].value.set(n,i,r,1).applyMatrix4(this.frame)}push(e,n,i){this.positions.push(Vr.x,Vr.y,Vr.z),this.normals.push(Ds.x,Ds.y,Ds.z),this.colors.push(Ns.r,Ns.g,Ns.b,e),this.uv.push(n,i)}shape(e,n,i,r,s,o,a=1,l=1,c=1,f){const{position:d,normal:u,uv:h}=e.attributes,g=this.positions.length/3;Ns.set(s),M0.makeScale(a,l,c).setPosition(n,i,r).premultiply(this.frame),Gf.getNormalMatrix(M0);for(let p=0;p<d.count;p++)Vr.fromBufferAttribute(d,p).applyMatrix4(M0),Ds.fromBufferAttribute(u,p).applyNormalMatrix(Gf),this.push(o,f?f[0]+h.getX(p)*f[2]:h.getX(p),f?f[1]+h.getY(p)*f[3]:h.getY(p));const x=e.index;for(let p=0;p<(x?.count??d.count);p++)this.indices.push(g+(x?x.getX(p):p))}box=(e,n,i,r,s,o,a,l=bn)=>{l!==xe&&this.field.write(this.frame,e,n,i,r,s,o),this.shape(nv,e,n,i,a,l,r,s,o)};soft=(e,n,i,r,s,o,a,l,c=Q,f=2)=>{this.field.write(this.frame,e,n,i,r,s,o),this.shape(new za(r,s,o,f,l),e,n,i,a,c)};drum=(e,n,i,r,s,o,a=v,l=r)=>this.shape(new yn(l,r,s,24),e,n,i,o,a);tube(e,n,i,r=Q){const s=new kl(e.map(o=>new U(...o)));this.shape(new ql(s,e.length*4,n,8),0,0,0,i,r)}panel=(e,n,i,r,s,o,a,l=.035,c=bn)=>{c!==xe&&this.field.write(this.frame,e,n,i-o/2,r,s,o);const f=r/2,d=s/2,u=Math.min(f*.8,d*.8,l),h=Math.min(.009,o*.38,u*.55),g=(y,S)=>{const E=f-y,b=d-y,M=u-y*.58;return[[E-M,b],[-E+M,b],[-E,b-M],[-E,-b+M],[-E+M,-b],[E-M,-b],[E,-b+M],[E,b-M]].map(([w,I])=>new U(e+w,n+I,i-S).applyMatrix4(this.frame))},x=g(h,0),p=g(0,h),m=g(0,o),_=(y,S=1)=>{const E=this.positions.length/3;Ds.subVectors(y[1],y[0]).cross(Vr.subVectors(y[2],y[0])).normalize(),Ns.set(a).multiplyScalar(S);for(const b of y)Vr.copy(b),this.push(c,0,0);for(let b=2;b<y.length;b++)this.indices.push(E,E+b-1,E+b)};_(x);for(let y=0;y<8;y++){const S=(y+1)%8;_([x[y],p[y],p[S],x[S]],1.32),_([p[y],m[y],m[S],p[S]],.81)}_(m.reverse())};reserve(e,n,i,r){const s=this.artwork.get(e);if(s)return s;const o=this.atlas.width,a=Math.max(1,Math.round(r*i/n));let l=0,c=1/0;for(const u of[2,...this.tiles.map(h=>h.right)]){if(u+r+2>o)continue;let h=2;for(const g of this.tiles)u<g.right&&u+r+4>g.x&&(h=Math.max(h,g.bottom));(h<c||h===c&&u<l)&&(l=u,c=h)}if(c+a+2>o)throw Error("Fitout print atlas is full");this.tiles.push({x:l,right:l+r+4,bottom:c+a+4});const f=this.ctx;f.save(),f.translate(l,c),f.beginPath(),f.rect(0,0,r,a),f.clip(),e(f,r,a),f.restore();const d=[(l+.5)/o,1-(c+a-.5)/o,(r-1)/o,(a-1)/o];return this.artwork.set(e,d),d}print=(e,n,i,r,s,o,a=256,l=!1)=>{this.shape(tv,e,n,i,16777215,l?Hf:Ma,r,s,1,this.reserve(o,r,s,a))};insert(e){e.applyMatrix4(this.frame),this.separate.push(e)}flush(e){for(const r of this.separate)e.add(r);if(this.separate.length=0,!this.positions.length)return;const n=new Wt;if(n.setAttribute("position",new ot(this.positions,3)),n.setAttribute("normal",new ot(this.normals,3)),n.setAttribute("finish",new ot(this.colors,4)),n.setAttribute("uv",new ot(this.uv,2)),n.setIndex(this.indices),this.depthMaterial){const r=new Yt(n,this.depthMaterial);r.renderOrder=-6,e.add(r)}const i=new Yt(n,this.material);i.castShadow=!0,i.receiveShadow=!0,e.add(i),this.positions=[],this.normals=[],this.colors=[],this.uv=[],this.indices=[]}}const En=t=>`bold ${t}px Arial, sans-serif`;function Bn(t,e="#e3e8e5"){return(n,i,r)=>{n.fillStyle=e,n.font=En(Math.floor(r*.97)),n.textAlign="center",n.fillText(t,i*.5,r*.83,i*.96)}}const rv=(t,e,n)=>{t.scale(e/600,n/360),t.fillStyle="#061920",t.fillRect(0,0,600,360);const i=(r,s,o,a,l="#99f3ef")=>{t.font=En(a),t.fillStyle=l,t.fillText(r,s,o)};i("CABIN CLIMATE",26,39,22),i("AUTO",508,39,22,"#ff9154"),i("21.5",24,163,101,"#cbfffb"),i("°C",232,111,32),i("HUMIDITY",354,95,22),i("OXYGEN",354,134,22),t.textAlign="right",i("46 %",574,95,22),i("20.9 %",574,134,22);for(let r=0;r<64;r++)t.fillStyle=r<40?"#4ba8b2":"#21434b",t.fillRect(26+8.6*r,193,5,r%8===0?21:13);t.textAlign="center";for(const[r,s]of["READ","REST","WAKE"].entries()){const o=26+r*186;t.fillStyle=r===1?"#ef8046":"#133541",t.fillRect(o,249,169,77),i(s,o+84.5,298,26,r===1?"#0b151f":"#7bd8e7")}},sv=(t,e,n)=>{t.scale(e/360,n/472);const i="#e2c796",r="#143540",s="#cd482a";t.fillStyle=i,t.fillRect(0,0,360,472),t.fillStyle=r,t.fillRect(12,12,336,448),t.fillStyle=s,t.beginPath(),t.arc(180,209,137,0,2*Math.PI),t.fill(),t.fillStyle=r;for(let o=0;o<15;o++)t.fillRect(12,201+o*9,336,.4+o*.3);for(let o=0;o<42;o++){const a=12+8*o,l=309-72*Math.sin(o*141.6)**4;t.fillStyle=r,t.fillRect(a,l,8,99),t.fillStyle=i;for(let c=0;c<5;c++)(o*c+2)%5<2&&t.fillRect(a+3,l+6+c*8,3,2)}t.fillStyle=i,t.beginPath(),t.moveTo(40,297),t.lineTo(198,179),t.lineTo(338,302),t.lineTo(224,227),t.lineTo(216,237),t.lineTo(193,215),t.lineTo(180,238),t.lineTo(169,223),t.fill(),t.strokeStyle=r,t.lineWidth=4;for(let o=0;o<3;o++)t.beginPath(),t.moveTo(12,161+11*o),t.quadraticCurveTo(236,119+12*o,348,199+10*o),t.stroke();t.fillStyle=r,t.fillRect(98,115,7,173),t.fillRect(74,138,51,7),t.fillStyle=i,t.font="900 73px Arial",t.fillText("TOKYO",22,408,311),t.font="bold 15px monospace",t.fillText("LAST TRAIN   23:58",26,438),t.font='bold 21px "Microsoft YaHei", sans-serif',t.fillText("東京",282,47),t.fillStyle=s,t.fillRect(28,32,57,12),t.globalAlpha=.18;for(let o=1;o<9600;o++)t.fillStyle=o%2?r:i,t.fillRect(o*13477.1%360,Math.sin(o*3.22)*236+236,1+o%3,.9)},ov=(t,e,n)=>{t.scale(e/336,n/246),t.fillStyle="#ede3ca",t.fillRect(0,0,336,246);const i=t.createLinearGradient(0,0,0,192);i.addColorStop(0,"#245466"),i.addColorStop(1,"#ef8d6a"),t.fillStyle=i,t.fillRect(11,11,314,181),t.fillStyle="#ffe3b4",t.beginPath(),t.arc(210,87,24,0,Math.PI*2),t.fill();for(let r=0;r<26;r++){const s=109+Math.sin(7*r)*32;t.fillStyle=r%2?"#203340":"#182835",t.fillRect(11+r*12,s,14,192-s);for(let o=0;o<6;o++)t.fillStyle=(r+o)%4?"#44656e":"#ffc679",t.fillRect(14+r*12,s+o*7+3,6,3)}t.fillStyle="#1b2c34",t.fillRect(101,32,3,120),t.fillRect(95,68,15,14),t.fillRect(92,95,21,12),t.font="italic bold 19px monospace",t.fillText("SUMIDA    08.12",19,227)},av=(t,e,n)=>{let i=1831;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}t.scale(e/1200,n/480);const s=t.createLinearGradient(0,0,0,480);s.addColorStop(0,"#627885"),s.addColorStop(.49,"#e2b688"),s.addColorStop(1,"#c25c42"),t.fillStyle=s,t.fillRect(0,0,1200,480),t.fillStyle="#e44525",t.beginPath(),t.arc(795,176,122,0,Math.PI*2),t.fill();for(let c=0;c<70;c++)t.fillStyle=c%3?"#ffe3b83c":"#55667c18",t.fillRect(r()*1250-150,70+r()*210,10+r()*260,1+r()*5);const o=(c,f,d)=>{t.fillStyle=f,t.beginPath(),t.moveTo(0,480);let u=0;for(let h=0;h<=1200;h+=2)u=.87*u+(r()-.5)*d,t.lineTo(h,c(h)+u);t.lineTo(1200,480),t.closePath(),t.fill()};o(c=>290+27*Math.sin(c/87)+32*Math.sin(c/214),"#966c65",5);const a=c=>128+240*(1-Math.exp(-Math.max(0,Math.abs(c-553)-26)/234));o(a,"#394760",2);const l=c=>Math.max(0,1-Math.abs(c-550)/154);for(let c=0;c<570;c++){const f=420+r()*266,d=a(f),u=(6+r()**2*83)*l(f);t.strokeStyle=f>559?"#ffe2ae9c":"#ccdad967",t.lineWidth=1+r()*4,t.beginPath(),t.moveTo(f,d),t.lineTo(f+(f-553)*u/67,d+u),t.stroke()}for(let c=0;c<3;c++)o(f=>304+c*29+32*Math.sin(f/130+c*3.45)+12*Math.cos(f/33),["#705865","#384756","#163340"][c],3.5);for(let c=0;c<370;c++)t.fillStyle=c%3?"#ffc077":"#ea7140",t.fillRect(80+r()*1070,385+r()*18,r()*3.5,1.8);t.fillStyle="#163340",t.fillRect(0,413,1200,67);for(let c=0;c<300;c++)t.fillStyle=c%4?"#ffa67765":"#ffe5bc88",t.fillRect(785+(r()-.5)*265+(r()-.5)*235,r()*66+414,2+r()*32,1);o(c=>417+125*Math.sin(c/370)-10*Math.cos(c/52),"#0a222f",5),t.fillStyle="#b53626",t.fillRect(67,62,45,109),t.fillStyle="#ffe6c2",t.font='bold 27px "Microsoft YaHei",sans-serif',Array.from("富士山").forEach((c,f)=>t.fillText(c,76,95+31*f));for(let c=0;c<24e3;c++)t.fillStyle=c%2?"#fff0b512":"#17141d16",t.fillRect(r()*1200,r()*480,r()*3,r()*2)},N=4409159,H=2303527,V=988695,C=7633013,Xe=11840917,ge=14783015,We=9910314,yt=16760438,Ft=8776419,Rt=14868177,ie=3160386,Zi=1068617,Gt=14790241,Z=Math.PI/2,{width:wt,depth:dn,ceiling:Pn}=Tt,bi=Pn-.0585,ya=.083,lv=6844528,Gu=2240577,cv=Bn("LAMINATED GLASS"),Vu=.398,Vf=ii.entry.head+Vu/2,Wu=.03,Xu=ii.entry.head-Wu/2,ba={inside:{x:wt/2,face:.3875,wall:.24,width:3.92,cut:.101,color:H,text:"TERRACE",px:512,lamp:3.312,depth:.108},outside:{x:0,face:.1625,wall:0,width:3.426,cut:.078,color:N,text:"HABITAT",px:384,lamp:3.224,depth:.114}},fv=new st(wt/2,Xu,ba.inside.face+.014,ba.inside.lamp/2);function Lt(t,e,n,i,r,s,o){t.panel(e,n,i,r,s,.022,V,.018);for(let a=0;a<o;a++)t.box(e,n+s*((a+.5)/o-.5),i+.008,r-.045,.012,.023,N,v)}function jl(t,e){switch(t){case"front":return[e,0,.24,0];case"aft":return[e,0,dn-.24,Math.PI];case"port":return[.24,0,e,Z];case"starboard":return[wt-.24,0,e,-Z]}}function ec(t){return new tn({uniforms:t.nebula,transparent:!0,side:Un,depthWrite:!1,forceSinglePass:!0,vertexShader:`
      varying vec2 pane;
      varying vec3 V,N;
      void main(){
        pane=uv;
        vec4 q=modelViewMatrix*vec4(position,1.);
        V=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        N=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*q;
      }`,fragmentShader:_a+`
      varying vec2 pane;
      varying vec3 V,N;
      void main(){
        vec2 d=min(pane,1.-pane);
        float edge=exp(-min(d.x*150.,d.y*72.));
        vec3 v=normalize(V),n=normalize(N);
        float angle=clamp(1.-abs(dot(v,n)),0.,1.);
        float line=abs(pane.x+.19*pane.y-.26);
        float sheen=.7*exp(-line*24.)+.4*exp(-abs(line-.092)*155.);
        float a=.051+.29*pow(angle,2.)+.16*edge+.042*sheen;
        vec3 tint=mix(vec3(.105,.23,.245),vec3(.47,.73,.78),edge+sheen*.4);
        // Pane normals face inside. Only an exterior observer sees the
        // reflected sky. The interior keeps a clear view through the glass.
        if(!gl_FrontFacing){
          vec3 r=reflect(-v,n);
          vec3 glow=sqrt(nebulaReflection(r,1.6))*(.14+.31*angle*angle)*smoothstep(-.08,.13,r.y);
          float opacity=min(1.,a+max(glow.r,max(glow.g,glow.b)));
          tint=(tint*a+glow)/opacity;
          a=opacity;
        }
        gl_FragColor=vec4(tint,a);
      }`})}function hv(t,e){const{box:n,panel:i}=t,r=e.side==="front",s=wt-.24,o=.412,a=(r?s-e.start:e.end-.24)+.14-o,l=o+a/2,c=r?s-l:.24+l,f=yl-.007;t.at(...jl(e.side,c),()=>{n(0,f+.265,.109,a-.012,.517,.216,H,v);const d=r?3:2,u=a/d;for(let h=0;h<d;h++){const g=(h+.5)*u-a/2;t.at(g,f+.389,.284,0,()=>{i(0,0,.051,u-.023,.318,.167,10067868,.054,v),i(0,0,.059,u-.072,.266,.018,12763829,.041);for(const x of[-1,1])n(x*(u/2-.103),-.065,.06,.058,.021,.009,N,v)},.35),Lt(t,g,f+.16,.224,u-.074,.122,3)}n(0,f+.048,.191,a-.014,.081,.377,N,v),i(0,f+.063,.412,a-.024,.125,.063,ie,.033,v);for(const h of[-1,1])n(h*a*.218,yl,.284,a*.4,.015,.067,16767650,xe),i(h*(a/2-.084),f+.064,.421,.096,.083,.026,C,.014,v);t.lightAnchor(r?"frontWash":"sideWash",0,f-.018,.284)}),r&&(n(s-o/2,f+.263,.24+o/2,o,.516,o,ie,v),t.at(s-o,f+.26,.24+o,-Z/2,()=>{i(0,0,.107,.438,.508,.278,N,.067,v),i(0,0,.123,.358,.446,.036,ie,.048,v),Lt(t,0,.052,.143,.238,.184,5),n(0,-.119,.128,.103,.029,.016,ge)}))}function uv(t,e,n,i){const{side:r,sill:s,head:o,zone:a,join:l=0}=e;l&&hv(t,e);const c=.114,f=.24-c,d=.078,u=Oa.starboard-f,h=l===1?d-.012:l===-1?u-.012:0,g=l===-1?f:e.start,x=l===1?wt-f:e.end,p=x-g,m=o-s,_=(s+o)/2,[y,,S,E]=jl(r,(g+x)/2),b=new Jt(p-h,m).translate(-l*h/2,0,0),M=new Yt(b,i);M.name=a+" glazing",M.rotation.y=E,M.position.set(y-c*Math.sin(E),_,S-c*Math.cos(E)),M.renderOrder=3,n.add(M);const{box:w,print:I}=t;t.at(y,0,S,E,()=>{function R(L,O,G,D,W,J,q=v){a==="bedroom"&&(G=0);const ce=l===-1?c+O-W/2:-G,K=l===1?-c-O-W/2:G;w((ce+K)/2,L,O,p+K-ce,D,W,J,q)}for(const L of[-1,1]){const O=_+L*m/2,G=L*p/2;if(R(O,-.119,.12,.12,.366,H),R(O,.068,.1365,.061,.057,C),R(O-L*.057,-.079,0,.031,.058,V,Q),L!==l){if(a==="bedroom"){w(G+L*.042,_,-.157,.107,m,.292,H,v),w(G-L*.017,_,-.065,.024,m,.067,V,Q),w(G-L*.014,_,.027,.026,m+.04,.071,C,v);continue}w(G,_,-.119,.147,m,.366,H,v),w(G,_,.073,.083,m+.104,.062,C,v),w(G-L*.069,_,-.079,.044,m,.053,V,Q);for(const D of[-1,1])t.at(G-L*.091,_+D*(m/2-.085),-.104,0,()=>{w(0,0,0,.262,.098,.294,N,v),w(0,0,.17,.263,.027,.074,C,v)},0,-L*D*Math.PI/4),w(G+L*.04,_+D*(m/2-.214),.09,.094,.043,.052,ge)}}if(l===1){const L=f+.016;t.at(p/2,_,-c,0,()=>{w((L-d)/2,0,(u-L)/2,L+d,m-.116,L+u,ie,v),w(-d,0,0,.017,m-.118,.066,V,Q),w(0,0,u,.066,m-.118,.017,V,Q)})}if(!l&&p>3.4){const L=a==="lounge"?-p*.235:p*.185;w(L,_,-.11,.083,m,.264,N,v),w(L,_,.025,.028,m,.025,C,v)}R(s-.023,.096,.095,.064,.116,N),I(p/2-.41,s-.017,.156,.43,.043,cv,224),a==="lounge"&&r==="starboard"&&(t.box(0,o+.114,.092,p+.21,.184,.212,H,v),t.box(0,o+.048,.175,p-.24,.044,.061,C),t.box(-1.49,o+.109,.203,.038,.026,.016,Ft,xe))})}function tc(t,e,n,i,r,s){const o=s==="hull",a=.02,l=o?a:zn/2;t.box(0,n,o?-.12:0,e,i,o?.24:zn-2*a,N,v);const c=Math.ceil(e/1.38),f=e/c;function d(){for(let u=0;u<c;u++){const h=(u+.5)*f-e/2;t.panel(h,n,l,f-.016,i-.023,.027,r?Gu:ie,.044,r?bn:v),o&&i>.28&&t.box(h,n,-.244,f-.023,i-.036,.025,lv,v)}}d(),o||t.at(0,0,0,Math.PI,d)}function Wf(t,e,n){const i=n?null:ec(t);for(const r of["front","port","starboard","aft"]){let s=function(l,c,f,d){const u=Math.max(n?0:.94,f),h=Math.min(n?.94:Pn,d);h<=u||c<=l||t.at(...jl(r,(l+c)/2),()=>{tc(t,c-l,(u+h)/2,h-u,n,"hull")})};const o=r==="port"||r==="starboard";let a=o?0:.24;for(const l of $l.filter(c=>c.side===r)){const c=l===ii.garage?.04:0,f=l.start-c,d=l.end+c;s(a,f,0,Pn),s(f,d,0,l.sill),s(f,d,l.head,Pn),i&&l.zone!=="door"&&uv(t,l,e,i),a=d}s(a,o?dn:wt-.24,0,Pn)}}function ku(t,e){const{x:n,face:i,wall:r,width:s,cut:o,color:a,text:l,px:c,lamp:f,depth:d}=ba[e];t.panel(n,Vf,i,s,Vu,i-r,a,o,v),t.print(n,Vf-.011,i+.003,1.018,.165,Bn(l),c),t.box(n,Xu,i-d/2,f,Wu,d,yt,xe)}function dv(t){const{box:e}=t,{width:n,head:i}=Kt;t.at(Kt.x,0,Kt.z,Z,()=>{tc(t,n,(Pn+i)/2,Pn-i,!1,"partition"),e(0,i-.01,0,n-.143,.02,.09,yt,xe);for(const r of[-1,1]){const s=r*(n/2+.053);e(s,i/2,0,.131,i,.27,H,v),e(s,(i+.96)/2,.143,.048,i-1.15,.044,ge),e(s,.653,.146,.103,.925,.073,C,v),e(s,1.344,.17,.039,.177,.017,Ft,xe),t.at(s-r*.028,i-.101,.104,0,()=>{e(0,0,0,.103,.328,.123,N,v)},0,-r*.75)}});for(const r of[-1,1]){const s=wt/2+r*(Tt.door/2+Zs.offset);e(s,ii.entry.head/2,ba.inside.face-.501/2,Zs.width,ii.entry.head,.501,H,v),e(s,1.27,.397,.151,2.48,.118,N,v),e(s,1.915,.462,.027,.926,.02,Ft,xe),e(s,.926,.457,.09,.771,.041,ge),e(s,1.1,-.12,.036,1.69,.03,yt,xe);const o=s-r*Zs.width/2,a=o-r*.145;for(const l of[.385,2.09])e(o,l,.289,.042,.122,.119,N,v);t.tube([[o,.385,.289],[a,.49,.289],[a,.74,.289],[a,1.74,.289],[a,1.985,.289],[o,2.09,.289]],.031,ge,v);for(const l of[.734,1.624])e(a,l,.289,.077,.085,.077,N,v)}ku(t,"inside")}function pv(t,e){const{start:n,end:i,head:r}=ii.garage,s=(n+i)/2,o=i-n,{box:a,panel:l}=t;t.at(s,0,.12,Math.PI,()=>{for(const d of[-1,1]){const u=d*(o/2+.095);a(u,r/2,0,.19,r,.455,H,v);for(const h of[-1,1]){a(u,r/2,h*.23,.142,r,.043,N,v),a(u-d*.041,1.26,h*.254,.032,2.35,.012,ge),a(u+d*.025,1.53,h*.254,.038,.135,.014,Ft,xe);for(let g=0;g<3;g++)a(u,.21+g*.074,h*.256,.126,.026,.017,C,v)}a(u-d*.069,1.31,0,.041,2.62,.142,V,Q)}l(0,r+.187,.388,o+.42,.457,.388,N,.074,v),l(0,r+.187,.407,o+.26,.333,.028,ie,.058,v);for(let d=-1;d<=1;d++)Lt(t,d*o/3,r+.187,.422,o/3-.15,.213,5);a(0,r-.045,0,o,.104,.183,H,v);for(let d=0;d<2;d++)a(0,r-.126-d*.055,0,o,.05,.093,C,v);const f=(o-.08)/3;for(let d=0;d<=3;d++)a((d-1.5)*f,r-.29,0,.08,.232,.105,H,v);a(0,r-.451,0,o,.102,.132,N,v),a(0,r-.5,0,o-.024,.025,.146,V,Q);for(const d of[-1,1])a(0,r-.44,d*.067,o-.083,.023,.008,ge);a(0,r-.051,-.103,o-.245,.023,.033,yt,xe)});const c=new Yt(new Jt(o-.09,.232),ec(t));c.position.set(s,r-.29,.12),c.name="workshop shutter glazing",c.renderOrder=3,e.add(c)}function mv(t){const{start:e,end:n,head:i}=ii.side,r=n-e;t.at(.12,0,(e+n)/2,Z,()=>{const{box:s}=t;s(0,i+.078,0,r+.14,.156,.441,H,v),s(0,i+.006,0,r-.17,.025,.249,yt,xe);for(const o of[-1,1]){const a=o*(r/2+.034);s(a,i/2,0,.068,i,.412,N,v);for(const l of[-1,1])s(a,1.23,l*.205,.058,2.39,.039,H,v),s(a,1.91,l*.228,.023,.817,.011,Ft,xe),s(a,.61,l*.228,.042,.958,.012,ge)}})}function gv(t,e,n,i,r=.231){const{box:s,panel:o}=t;t.at(e,0,n,i,()=>{const a=bi-ya;s(0,bi/2,0,.169,bi,.164,H,v),o(0,(bi+.063)/2,.098,.138,bi-.063,.06,ge,.044,v),s(0,1.652,.098,.082,1.751,.015,V);for(let u=0;u<3;u++)s(-.026+u*.026,1.643,.111,.014,1.736,.019,u===0?We:C,v);for(const u of[.34,.747,1.225,2.038,2.563]){o(0,u,.129,.167,.067,.028,N,.015,v);for(const h of[-1,1])s(h*.055,u,.144,.015,.019,.033,Xe,v)}s(0,.17,0,.24,.321,.23,N,v),s(0,Pn-.5,.043,.257,.24,.26,N,v);const l=Pn-.629,c=a-.044,f=2*r,d=Math.hypot(c-l,f);s(0,(a+bi-.072)/2,f,.216,ya+.072,.252,N,v),t.at(0,(c+l)/2,r,0,()=>{s(0,0,0,.14,d,.125,N,v),s(0,.02,.062,.084,d+.04,.024,ge,v)},Math.atan2(f,c-l))})}function Xf(t,e){const{box:n}=t,i=e?.47:(Pn+.94)/2,r=e?.94:Pn-.94;for(const s of Au){const o=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2,l=s.x1-s.x0,c=s.z1-s.z0;if(s.finish==="plain"){t.at(o,0,a,l>c?0:Z,()=>{tc(t,Math.max(l,c),i,r,e,"partition")});continue}n(o,i,a,l,r,c,e?Gu:ie,e?bn:v),e?n(o,.906,a,l+.025,.054,c+.025,C,v):(n(o,Pn-.366,a,l+.039,.282,c+.039,H,v),n(o,1.005,a,l+.016,.067,c+.016,N,v))}}function xv(t){const{box:e}=t;e(wt/2,-.036,dn/2,wt,.086,dn,V,Q);const n=Math.ceil(wt/2);for(let i=-n;i<n;i++){const r=Math.max(0,wt/2+i),s=Math.min(wt,wt/2+i+1),o=i===-1||i===0?4805470:3752781;for(let a=0;a<dn;a++)e((r+s)/2,.009,a+.5,s-r-.005,.019,.995,o,Qx)}for(const i of[-1,1])for(let r=0;r<8;r++){const s=wt/2+i*.973,o=.5+r;e(s,.021,o,.045,.004,.992,ie,v),e(s,.024,o,.009,.003,.933,C,v),(r===0||r===3||r===6)&&e(s,.024,o-.124,.046,.005,.208,ge)}e(Kt.x,.022,Kt.z,.175,.021,Kt.width+.044,C,v)}function vv(t,e){const{box:n,panel:i}=t,{x:r,z:s,width:o,depth:a}=hr,l=s-a/2,c=s+a/2;function f(h,g,x,p,m,_,y){function S(M,w,I,R){w>M&&R>I&&n((M+w)/2,m,(I+R)/2,w-M,_,R-I,y,v)}const E=Math.max(h,r-o/2),b=Math.min(g,r+o/2);if(E>=b)return S(h,g,x,p);S(h,E,x,p),S(b,g,x,p),S(E,b,x,l),S(E,b,c,p)}f(-.02,wt+.02,-.02,dn+.02,Pn+.01,.137,H);const d=Math.ceil(wt/2);for(let h=0;h<d;h++)f(h*wt/d+.0215,(h+1)*wt/d-.0215,.015,dn-.015,Pn+.126,.121,C);const u=new Yt(new Jt(o,a),ec(t));u.name="skylight glazing",u.position.set(r,Pn+.04,s),u.rotation.x=Z,u.renderOrder=3,e.add(u),t.at(0,bi,0,0,()=>{for(const m of[-1,1]){const _=r+m*(o/2-.02),y=s+m*(a/2-.02);n(_,s,-.048,.043,a,.413,ie,v),n(r,y,-.048,o-.04,.043,.413,ie,v);for(const S of[-.12,-.076])n(_-m*.026,s,S,.014,a-.08,.036,V,Q),n(r,y-m*.026,S,o-.08,.014,.036,V,Q);n(_+m*.023,s,.144,.113,a,.048,C,v),n(r,y+m*.046,.144,o+.118,.132,.048,C,v),n(_+m*.026,s,-.254,.106,a,.024,N,v),n(r,y+m*.04,-.254,o+.104,.12,.024,N,v);for(const S of[-1,1])t.at(_-m*.046,s+S*(a/2-.066),0,0,()=>{n(0,0,.018,.204,.058,.24,N,v)},0,-m*S*Z/2),n(_,s+S*.84,.177,.094,.18,.025,H),n(_,s+S*.84,.194,.049,.126,.013,ge)}function h(m,_,y,S,E,b){const M=(_-m)/E,w=(S-y)/b;for(let I=0;I<E;I++)for(let R=0;R<b;R++){const L=m+(I+.5)*M,O=y+(R+.5)*w;i(L,O,ya,M-.022,w-.024,ya,5462359,.064,v)}}const g=wt/2-.96,x=wt/2+.96;h(.36,g,.43,Pt.front-.155,4,2),h(Pi+.034,g,Pt.front+.115,Pt.back-.075,1,2),h(.36,4.66,Pt.back+.155,Xn-.155,3,2),h(4.94,g,Pt.back+.155,Xn-.035,1,2),h(.36,g,Xn+.145,dn-.45,4,1),h(x,wt-.47,.43,3.76,4,2),h(x,wt-.47,4.03,7.46,4,2),h(x,wt-.47,7.46,dn-.45,4,3);for(const m of[-1,1]){const _=wt/2+m*.79;n(_,dn/2,.054,.336,dn-1.02,.108,V);for(const y of[-1,1])n(_+y*.153,dn/2,.193,.03,dn-1.02,.172,N,v);for(const y of[-1,1])n(_+y*.055,dn/2,.132,.046,dn-1.04,.048,y>0?We:C,v);for(let y=0;y<3;y++){const S=1.9+y*jo;i(_,S,.238,.272,1.56,.08,ie,.063,v),i(_,S,.248,.148,1.35,.012,V,.046),n(_,S,.252,.072,1.21,.008,16764049,xe);for(const E of[-1,1])n(_,S+E*.861,.188,.27,.104,.156,C,v),n(_,S+E*.861,.27,.123,.047,.009,E===m?ge:ie);if(y<2){i(_,S+jo/2,.271,.264,1.54,.112,N,.04,v);for(let E=-2;E<=2;E++)n(_,S+jo/2+E*.066,.274,.149,.027,.008,V)}}}const p=(dn-1.03)/6;for(let m=0;m<6;m++){const _=.515+p*(m+.5),y=p/2-.013,S=_<s?_-y:Math.max(_-y,c+.103),E=_<s?Math.min(_+y,l-.103):_+y;if(!(E-S<.2)){i(wt/2,(S+E)/2,.134,1.194,E-S,.134,ie,.104,v),i(wt/2,(S+E)/2,.148,1.117,E-S-.08,.016,6843237,.087);for(const b of[-1,1])n(wt/2+b*.474,E-.28,.152,.087,.104,.012,H),n(wt/2+b*.474,E-.282,.161,.053,.016,.007,C,v)}}t.lightAnchor("benchLight",ei.x,ei.z,.264);for(const[m,_]of[[ei.x,ei.z],[2.48,Kt.z-.13],[2.94,dn-1.14],[wt-2.99,5.53]]){i(m,_,.22,1.914,.536,.137,H,.091,v),i(m,_,.249,1.78,.391,.029,N,.049,v);for(const y of[-1,1])n(m,_+y*.081,.256,1.43,.067,.014,16769982,xe),n(m+y*.842,_,.278,.062,.298,.058,ge);for(let y=-2;y<=2;y++)n(m+y*.3,_,.3,.019,.422,.058,ie,v);for(const y of[-1,1])n(m,_+y*.201,.26,1.35,.024,.083,ie,v)}for(const m of[2.19,xa]){const _=wt-3.18;i(_,m,.141,3.14,2.64,.058,V,.204);for(const y of[-1,1]){const S=_+y*.784;i(S,m,.191,1.381,2.531,.05,ie,.17,v);for(const E of[-1,1])i(S,m+E*.602,.213,1.287,1.175,.022,11974311,.131,Ou),n(S+y*.557,m+E*.449,.22,.024,.132,.014,C,v);n(_+y*.087,m,.29,.075,1.974,.016,yt,xe)}n(_,m,.221,.062,2.327,.16,N,v),i(_,m,.346,.317,2.357,.048,ie,.082,v);for(const y of[-1,1])n(_,m+y*1.038,.35,.132,.037,.01,ge)}},Z)}function _v(t,e,n){xv(t),Wf(t,n,!0),Xf(t,!0),t.flush(e),Wf(t,n,!1),Xf(t,!1),dv(t),pv(t,n),mv(t),vv(t,n);for(const i of[Pt.front,Pt.back])t.box(Pi-.019,bi/2,i,.04,bi,.17,N,v),t.box(Pi-.019,1.51,i,.046,.19,.177,ge);for(const[i,r,s]of[[4.97,Xn-.105,Z],[wt-4.033,3.777,Math.PI],[wt-4.013,4.013,0],[wt-.386,7.54,-Z]])gv(t,i,r,s);t.flush(n)}const yr=11122863,ys=5462094,Ki=13852201,lo=11033906,hs=16768677,Mv=Bn("LIFT","#1b3136"),Sv=Bn("AIR RETURN"),S0=t=>Fa.find(e=>e.kind===t);function yv(t,e,n,i){t.panel(e,n,i,.145,.095,.022,V,.014),t.panel(e,n,i+.009,.097,.052,.01,C,.007,v),t.box(e,n+.012,i+.019,.084,.013,.016,yr,v)}function bv(t,e,n,i,r,s=.009){const o=new Di(e.map(([l,c])=>new fe(l,c))),a=new gi(o,{depth:i-s*2,bevelSegments:1,bevelSize:s,bevelThickness:s});t.shape(a,0,0,n-i+s,r,bn)}function Ev(t){function r(s){for(let o=0;o<s.length-1;o++){const[a,l,c,f,d]=s[o],[u,h,g,x]=s[o+1],p=new yn(1,1,u-a,20,Math.ceil((u-a)*32),!0),m=p.attributes.position;for(let _=0;_<m.count;_++){const y=p.attributes.uv.getY(_),S=m.getY(_)+(u+a)/2,E=m.getX(_),b=m.getZ(_),M=1+.034*Math.sin(16*E+5*b+S*7)+.047*Math.cos(S*66+E*9+2*b);m.setXYZ(_,l+(h-l)*y+E*(c+(g-c)*y)*M,S+.007*Math.sin(7*E+b*3+S*7),b*(f+(x-f)*y)*M)}p.computeVertexNormals(),t.shape(p,0,0,0,d,Oe)}}r([[1.026,0,.195,.095,3489343],[1.09,0,.206,.106,12339232],[1.137,0,.238,.131,12339232],[1.418,0,.215,.114,12339232],[1.595,0,.255,.122,3489343],[1.681,0,.244,.11,3489343],[1.75,0,.097,.082,3489343],[1.79,0,.104,.08,3489343]]),t.soft(0,1.055,0,.39,.058,.189,3489343,.026,Oe);for(const s of[-1,1]){const o=s>0?1.337:1.36;r([[o-.351,.29*s,.054,.06,3489343],[o-.275,.29*s,.065,.069,12339232],[o-.235,.299*s,.084,.076,12339232],[o,.316*s,.085,.086,12339232],[1.476,.291*s,.093,.095,15317624],[1.515,.283*s,.093,.095,12339232],[1.553,.267*s,.095,.096,3489343],[1.646,.239*s,.092,.101,3489343],[1.698,.198*s,.058,.069,3489343],[1.716,.152*s,.025,.035,3489343]]),t.drum(.29*s,o-.345,0,.052,.012,V,Q),t.tube([[s*.046,1.305,.124],[s*.129,1.22,.111],[s*.181,1.193,.082]],.009,3489343),t.tube([[s*.099,1.752,.041],[s*.083,1.707,.088],[s*.018,1.62,.126]],.012,N)}t.tube([[0,1.033,.102],[.009,1.145,.135],[-.006,1.408,.119],[0,1.62,.132]],.012,H),t.box(0,1.596,.144,.015,.048,.012,yr,v),t.panel(.101,1.531,.123,.109,.052,.02,3489343,.008,Oe),t.box(.103,1.534,.124,.072,.012,.003,15317624,Oe),t.tube([[-.19,1.664,0],[0,1.811,0],[.19,1.664,0]],.014,lo),t.tube([[0,1.772,0],[0,1.861,0],[0,1.909,-.035],[0,1.946,0],[0,1.908,.037]],.008,yr,v)}function wv(t,e){const{panel:n,box:i}=t;n(0,1.349,-.5,e,1.75,.08,4802883,.04);for(let r=-5;r<=5;r++)i(.075*r,1.435,-.483,.014,1.444,.03,N,v);for(const r of[-1,1])i(r*(e/2-.023),1.346,-.245,.045,1.76,.51,H),i(r*(e/2-.052),1.409,-.132,.017,1.33,.19,C,v),i(r*(e/2-.028),1.907,-.241,.074,.085,.093,yr,v);t.at(0,1.907,-.241,0,()=>t.drum(0,0,0,.022,e,yr),0,Z),i(0,2.105,-.237,e,.156,.588,N,v),i(0,2.015,-.094,e-.134,.024,.138,hs,xe),t.at(.022,0,-.241,-.23,()=>Ev(t)),i(0,.558,-.237,e,.164,.553,H);for(let r=0;r<3;r++)t.soft(-.076+r*.022,.696+r*.089,-.254,.52-r*.034,.096,.353,[ys,11773319,5532016][r],.04,Oe,1),i(-.217,.695+r*.089,-.074,.061,.032,.011,r?Xe:Ki,Oe);i(0,.623,-.11,e,.024,.334,C,v)}function Tv(t,e){const{box:n,panel:i,print:r}=t,{w:s,d:o}=e;t.at(e.x+s/2,0,e.z+o,0,()=>{n(0,e.h/2,-o+.04,s,e.h-.08,.08,V);for(const c of[-1,1]){const f=c*(s/2-.026);n(f,1.2,-o/2,.052,2.3,o,N,v),i(f,1.22,.032,.05,2.22,.052,C,.013,v),n(f,1.79,.037,.034,.181,.012,Ki)}t.at(.394,0,0,0,()=>wv(t,.91)),t.at(-.454,0,0,0,()=>{n(0,1.339,-.311,.776,1.75,.516,H,v),i(0,1.34,-.045,.769,1.723,.06,V,.078);const c=(f,d,u)=>bv(t,f.map(([h,g])=>[-h*.89,g]),d,.06,u);c([[-.395,2.077],[-.29,2.182],[.296,2.182],[.413,2.066],[.413,1.023],[.176,1.023],[.046,.893],[-.395,.893],[-.395,1.04],[-.218,1.216],[-.218,1.546],[-.395,1.721]],.003,Rt),c([[-.395,.855],[.029,.855],[.157,.985],[.412,.985],[.412,.58],[.333,.509],[-.281,.509],[-.395,.62]],-.006,ie),i(.283,1.368,-.021,.121,.448,.046,N,.044,v),t.tube([[.283,1.197,0],[.273,1.241,.052],[.273,1.501,.052],[.283,1.565,0]],.021,C,v),i(.273,1.516,.079,.112,.057,.065,Ki,.008),r(.273,1.516,.08,.081,.032,Mv,96);for(const f of[.76,1.72])n(-.345,f,.008,.068,.168,.063,N,v),n(-.345,f,.041,.04,.087,.005,C,v);Lt(t,0,.693,.008,.539,.149,4),Lt(t,-.056,1.586,.017,.407,.317,7),n(-.247,2.076,.008,.144,.051,.012,Ki)});for(const[c,f]of[[.394,.91],[-.454,.78]])n(c,.285,-.275,f,.406,.533,N),i(c,.31,.008,f-.019,.317,.045,ys,.034,v),yv(t,c,.348,.021);n(0,e.h-.078,.05-o/2,s,.156,o+.1,H,v),Lt(t,0,e.h-.079,.103,s-.33,.082,3),n(-.454,2.215,.052,.661,.026,.086,hs,xe)})}function kf(t,e,n,i,r,s){const o=new wn(t,e,n,r,6,s),a=o.attributes.position,l=new U(t/2-i,e/2-i,n/2-i),c=l.clone().negate(),f=new U,d=new U;for(let u=0;u<a.count;u++)d.fromBufferAttribute(a,u),f.copy(d).clamp(c,l),d.sub(f).setLength(i).add(f),a.setXYZ(u,d.x,d.y,d.z);return o}function Av(t,e){const{w:n,d:i,h:r}=e,{box:s,panel:o,soft:a}=t;t.at(e.x+n/2,0,e.z+i/2,Z,()=>{s(0,.16,0,i-.24,.268,n-.18,V,Q),s(0,.14,.02,i-.116,.021,n-.099,yt,xe),a(0,.251,0,i,.182,n,H,.045,v);for(const m of[-1,1]){const _=m*i*.228;o(_,.251,n/2+.021,i*.429,.143,.053,ys,.032,v),o(_,.262,n/2+.027,.271,.071,.031,V,.024),s(_,.284,n/2+.037,.209,.023,.026,yr,v);for(let y=0;y<3;y++)s(_-m*(.165+y*.025),.244,n/2+.044,.012,.056,.01,N);o(m*(i/2-.059),.26,n/2+.033,.093,.184,.086,C,.026,v),s(m*(i/2-.056),.264,n/2+.034,.039,.083,.01,Ki)}s(0,.333,n/2+.015,i-.181,.019,.035,N,v),a(0,r-.098,0,i-.025,.215,n-.01,9801082,.057,Oe),a(0,r+.008,-.02,i-.02,.046,n-.077,15194559,.022,Oe);const l=kf(i+.038,.193,n-.43,.094,48,26),c=l.attributes.position;for(let m=0;m<c.count;m++){const _=c.getX(m),y=c.getY(m),S=c.getZ(m),E=Math.cos(_*11+S*5)*.014+Math.sin(_*16+.6*Math.sin(S*10))*.012,b=Math.sin((_+.033*Math.sin(S*5))*17),M=.026*Math.pow(Math.abs(b),12),w=(.043*Math.cos(_*3)+E-M+.066*Math.exp(-240*(S+.701)**2))*(.55+5*y);c.setXYZ(m,_+.013*Math.sin(11*S),y+w,S+.035*Math.sin(6*_)+.017*b)}l.computeVertexNormals(),t.shape(l,0,r+.107,.227,4872542,Oe);const f=kf(.794,.23,.475,.11,22,12),d=f.attributes.position;for(let m=0;m<d.count;m++){const _=d.getX(m),y=d.getY(m),S=d.getZ(m),E=.52+.48*Math.cos(_*4.6)*Math.cos(S*7);d.setY(m,y*E+.012*Math.sin(_*29+S*13))}f.computeVertexNormals(),t.at(.043,r+.135,-.707,-.056,()=>{t.shape(f,0,0,0,14998467,Oe)},.32,.045);const u=i/2-.095,h=new wn(i+.55,.038,.44,52,1,8),{position:g,uv:x,normal:p}=h.attributes;for(let m=0;m<g.count;m++){Math.abs(p.getZ(m))>.5&&x.setY(m,.5);const _=g.getX(m),y=g.getZ(m),S=Math.abs(_),E=Math.max(0,S-u),b=Math.min(E/.125,Z),M=u+.125*Math.sin(b)+Math.max(E-.196,0)*.07,w=S<u?_:Math.sign(_)*(M+g.getY(m)*Math.sin(b)),I=g.getY(m)*Math.cos(b)+.043*Math.cos(w*3)+.014*Math.cos(11*w+y*5+2.36)+.012*Math.sin(16*w+.6*Math.sin(y*10+4.72))+.125*(Math.cos(b)-1)-Math.max(E-.196,0);g.setXYZ(m,w,I,y+.028*Math.sin(_*5))}h.computeVertexNormals(),t.shape(h,0,r+.234,.699,12209196,Sa)})}function Rv(t,e){const{box:n,panel:i,soft:r,drum:s}=t,{w:o,h:a,d:l}=e;t.at(e.x+o/2,0,e.z+l/2,Z,()=>{r(0,a/2,0,l,a-.061,o,H,.035),i(0,.288,o/2+.006,l-.035,.29,.037,ys),n(0,.36,o/2+.01,.18,.035,.021,V),r(0,a,0,l+.035,.044,o+.008,lo,.012,pi),s(.045,a+.034,.083,.093,.023,V,Q),s(.045,a+.108,.083,.055,.126,15194540,bn,.067),s(.045,a+.172,.083,.059,.004,2561549,Q),t.shape(new vt(.043,.009,8,20),.111,a+.113,.083,15590081,v)})}function Cv(t,e){const{box:n,panel:i,soft:r}=t,s=Pt.back-Pt.front-zn,o=(Pt.front+Pt.back)/2;t.at(e.x-.08,0,o,Z,()=>{const a=s-.052;i(0,.61,.087,a,1.208,.094,N,.07,v),n(0,1.187,.123,a,.047,.239,lo,pi),n(0,1.157,.226,a-.072,.016,.03,H,v),i(0,2.565,.368,a,.454,.359,H,.082,v),n(0,2.326,.208,a-.137,.042,.374,C,v),n(0,2.318,.401,a-.233,.012,.017,yr,v);for(const l of[-1,1]){const c=l*a/4,f=l*(a/2-.128);i(c,2.565,.394,a/2-.052,.364,.032,N,.047,v),Lt(t,c-l*.095,2.566,.412,a/2-.406,.209,5),i(f,2.562,.427,.146,.35,.109,ie,.032,v),n(f,2.568,.431,.031,.115,.009,ge);for(const d of[2.458,2.686])t.at(f,d,.43,0,()=>t.drum(0,0,0,.017,.01,C),Z)}for(const l of[-1,1]){const c=l*.113;t.tube([[c,2.752,.26],[c,2.85,.334],[c,2.886,.534],[c,3.037,.544]],.027,V),n(c,2.886,.471,.099,.091,.052,C,v)}}),t.at(e.x-.08,0,e.z+e.d/2,Z,()=>{r(0,.824,.142,1.31,.659,.143,V,.055);for(let l=-1;l<=1;l++){const c=l*.407;r(c,.857,.178,.404,.592,.142,7816505,.054,Oe),r(c,.883,.203,.365,.481,.114,7291445,.056,Oe),n(c,1.027,.26,.283,.006,.004,9987156,Oe),n(c,.678,.256,.067,.023,.009,12747334,Oe)}const a=.876;i(a,.866,.158,.349,.329,.075,V,.027);for(let l=-1;l<=1;l++)i(a+l*.083,.866,.187,.066,.123,.037,C,.01,v),n(a+l*.083,.899,.189,.039,.011,.013,l===0?yt:N,l===0?xe:v);t.at(a,1.096,.241,0,()=>t.drum(0,0,0,.048,.303,C),Z),t.at(a,1.075,.381,0,()=>{i(0,0,.094,.351,.114,.199,N,.029,v),n(0,-.042,.095,.267,.022,.018,hs,xe);for(let l=-2;l<=2;l++)n(l*.049,.02,.09,.028,.011,.008,V);n(0,-.058,0,.257,.017,.149,hs,xe),n(.141,0,.098,.02,.052,.012,Ki)},.234)})}function Pv(t){const{box:e,panel:n,print:i}=t;t.at(3.92,0,Pt.front+.079,0,()=>{n(0,1.568,.033,1.31,.818,.034,N,.055,v),e(0,1.568,.038,1.234,.736,.016,ys),t.at(-.269,1.558,.055,0,()=>{e(0,0,0,.582,.45,.015,Xe),i(0,0,.01,.544,.406,ov,336),e(-.197,.213,.012,.085,.039,.012,lo)},0,.048),t.at(.304,1.633,.054,0,()=>{e(0,0,0,.497,.239,.019,Xe),i(0,0,.011,.462,.191,av,352),e(.04,.117,.018,.12,.03,.01,lo)},0,-.081),n(0,2.04,.193,1.324,.092,.186,H,.023,v),e(0,1.99,.145,1.142,.012,.058,hs,xe)}),t.at(4.18,0,Pt.back-.079,Math.PI,()=>{n(0,1.54,.073,1.164,2.753,.069,N,.091,v),n(0,.417,.086,1.062,.427,.023,H,.04,v),Lt(t,0,.432,.102,.82,.193,6),n(0,1.595,.099,.892,.874,.026,H,.059,v),n(0,1.606,.105,.74,.468,.01,V,.022),i(0,1.609,.107,.683,.41,rv,448,!0);for(let r=-2;r<=2;r++)n(r*.088,1.25,.138,.075,.046,.036,r===2?Ki:C,.007,v);i(0,2.22,.076,.77,.067,Sv),Lt(t,0,2.413,.086,.856,.244,6)})}function Lv(t){const{box:e,panel:n,print:i}=t;t.at(2.23,0,Pt.back-.079,Math.PI,()=>{n(0,1.614,.108,2.693,1.623,.103,V,.124,v);for(let r=0;r<12;r++){const s=(r-5.5)*.21;t.soft(s,1.61,.132,.201,1.437,.045,5525578,.021,Oe,1),e(s,1.046,.156,.122,.011,.006,C,v)}t.at(0,1.674,.164,0,()=>{e(0,0,0,.678,.886,.012,Xe),i(0,0,.007,.674,.882,sv,360);for(const r of[-1,1])e(r*.211,.428,.012,.093,.054,.007,12027726,Oe)},0,-.034),e(0,2.497,.143,2.796,.154,.277,H,v),e(0,2.424,.246,1.76,.021,.063,yt,xe);for(const r of[-1,1]){const s=r*1.344;n(s,1.627,.206,.114,1.794,.201,N,.032,v),e(s,2.122,.208,.051,.157,.009,ge)}})}function Iv(t,e){const{box:n,panel:i}=t;t.at(2.63,Tt.ceiling-.125,e,0,()=>{t.at(0,0,0,0,()=>{n(-.51,0,.0065,3.68,3.23,.146,V);for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++)i(r*1.22-.51,s*1.07,.118,1.195,1.047,.039,8489354,.089,Ou);i(0,0,.172,1.456,2.676,.111,H,.143,v),i(0,0,.183,1.067,2.448,.066,ys,.102);for(const r of[-1,1])n(r*.608,0,.183,.046,1.52,.025,hs,xe),n(r*.785,0,.161,.09,3.18,.161,C,v),n(r*.785,0,.237,.055,3.185,.026,N,v);Lt(t,0,.293,.208,.706,1.17,27);for(let r=-1;r<=1;r++)i(-1.84,r*1.07,.298,.854,1.05,.252,H,.087,v),i(-1.84,r*1.07,.321,.72,.94,.129,N,.077,v),Lt(t,-1.84,r*1.07,.349,.33,.742,17);i(1.77,0,.118,.862,3.16,.039,ie,.09,v)},Z),n(1.84,-.157,0,.379,.078,3.18,V);for(const r of[-1,1])n(1.84+r*.155,-.226,0,.043,.064,3.18,N,v),n(1.84+r*.056,-.216,0,.053,.041,3.15,r<0?C:Ki,v),n(1.84,-.237,r*.665,.35,.081,1.135,ie,v),n(1.84,-.281,r*1.137,.125,.012,.044,ge)})}function Dv(t,e){const n=e.x+e.w+.35,i=e.z+e.d/2-.18,r=1.78,s=1.94;t.soft(n,.0275,i,r,.018,s,4013112,.009,Oe);for(const o of[-1,1])for(let a=0;a<3;a++){const l=.05+a*.044,c=a?11033402:13539704;t.box(n+o*(r/2-l),.0365,i,.022,.004,s-.1,c,Oe),t.box(n,.0365,i+o*(s/2-l),r-.1,.004,.021,c,Oe)}}function Nv(t,e,n){const i=S0("bed"),r=S0("wardrobe");Dv(t,i),Tv(t,r),Av(t,i),Rv(t,S0("nightstand")),t.flush(e),Cv(t,i),Pv(t),Lv(t),Iv(t,(Pt.front+Pt.back)/2),t.flush(n)}function qu(t,e,n,i,r,s){const o=Math.min(.012,e*.019);t.panel(0,0,-.002,e,n,i-.002,ie,o,v),t.panel(0,0,-.001,e-.003,n-.003,.0015,V,o*.83),t.print(0,.001,0,e-2*o,n-2*o-.003,r,s,!0),t.box(e*.38,-n/2+o*.51,0,o*1.6,.002,.001,Ft,xe)}function Yu(t,e,n,i,r,s){t.at(0,0,-.012,0,()=>{t.panel(0,0,.01,.234,.156,.01,V,.024,Q),t.panel(0,0,.024,.228,.15,.016,N,.022,v),t.panel(0,-.049,.026,.148,.012,.004,C,.004,v)},-Z),t.at(0,.403/2,-.066,0,()=>{t.panel(0,0,.018,.081,.403-.016,.036,ie,.013,v),t.panel(0,-.08,.022,.053,.168,.01,13158843,.009),t.box(0,-.139,.024,.038,.017,.007,ge)},-.21),t.box(0,.403,-.106,.089,.056,.045,N,v),t.tube([[.032,.403,-.081],[.058,.29,-.126],[.051,.102,-.099],[.063,.022,-.066]],.005,V),t.at(0,.403,0,0,()=>{Uv(t,e,n,i,r),t.lightAnchor(s,0,0,.094)})}function Uv(t,e,n,i,r){t.panel(0,0,-.014+.001,.147,.092,.033,N,.018,v),t.box(0,0,-.085,.047,.031,.096,ie,v),t.at(0,0,-.053,0,()=>{t.drum(0,0,0,.026,.098,C);for(const o of[-1,1])t.drum(0,o*.049,0,.023,.009,We)},0,Z),qu(t,e,n,.014,i,r)}const Fv=(t,e,n)=>{t.scale(e/480,n/270);const i=t.createLinearGradient(0,0,0,233);i.addColorStop(0,"#0b132b"),i.addColorStop(.58,"#994559"),i.addColorStop(.7,"#e38556"),i.addColorStop(1,"#072232"),t.fillStyle=i,t.fillRect(0,0,480,270);const r=["#e0bb81","#fd5935","#86eeef","#6e83bc"];for(let s=0;s<42;s++){const o=s*12,a=69+s*49%67;t.fillStyle=s%3?"#1e2441":"#30365b",t.fillRect(o,a,15,173-a);for(let l=0;l<8;l++)t.fillStyle=r[(s+l)%4],t.fillRect(o+2+l%2*5,a+3+l*4,3,1.7),t.fillRect(o+2+l*7%9,179+(l*37+s*47)%43,3+s*l%16,1.2)}t.strokeStyle="#fe7042",t.lineWidth=3;for(const s of[-1,1])t.beginPath(),t.moveTo(335,27),t.lineTo(335+s*8,90),t.lineTo(335+s*24,150),t.stroke();for(const s of[39,52,62,77,86,103]){const o=(s-17)*.144;t.fillStyle="#ffdc94",t.fillRect(335-o,s,o*2,3)}t.fillStyle="#091623",t.fillRect(0,154,480,18);for(let s=0;s<5;s++){const o=69*s+25;t.fillStyle="#ee765d",t.fillRect(o,142,67,13),t.fillStyle="#fff6b4";for(let a=0;a<7;a++)t.fillRect(o+3+a*9,144,6,6)}t.fillStyle="#080e1c",t.fillRect(0,212,480,6),t.fillRect(0,235,480,35);for(let s=0;s<9;s++)t.fillRect(s*59,215,4,31);t.fillRect(89,0,13,246),t.fillRect(71,48,56,6),t.fillStyle="#ecf3e5",t.font=En(14),t.fillText("TOKYO AT NIGHT",18,24),t.fillRect(18,244,4,13),t.fillRect(26,244,4,13),t.fillRect(48,250,408,2),t.fillStyle="#ee6346",t.fillRect(48,249,154,4)};function Ov(t){const{box:e,panel:n}=t;t.at(0,.016,0,0,()=>{n(0,0,0,.392,.266,.015,ie,.011,v),n(0,.038,.001,.355,.119,.003,V,.005);for(let i=0;i<6;i++)for(let r=0;r<17;r++){if(i===5&&r>4&&r<12)continue;const s=(r-8)*.02;e(s,.086-i*.019,.003,.017,.015,.004,i===0&&r===0?We:N),i!==5&&r%3===0&&e(s,.086-i*.019,.0052,.006,.001,6e-4,Xe)}e(0,-.009,.003,.154,.015,.004,N),n(0,-.074,.001,.144,.083,.002,C,.004),n(0,-.074,.002,.14,.079,.002,H,.004);for(let i=0;i<19;i++)e((i-9)*.012,.111,.001,.007,.002,.002,V)},-Z);for(const i of[-1,1]){t.at(i*.137,.019,-.123,0,()=>{t.drum(0,0,0,.009,.074,12465958),t.drum(0,i*.038,0,.01,.008,C)},0,Z);for(let r=0;r<3;r++)e(i*.196,.009,-.078+.026*r,.002,.005,.018,V)}e(.141,.009,.133,.017,.003,.002,yt,xe),t.at(0,.02,-.123,0,()=>{t.at(0,.116,0,0,()=>qu(t,.392,.228,.006,Fv,384))},-.36)}const qf=(t,e,n)=>{t.scale(e/180,n/96),t.fillStyle="#e7d9bc",t.fillRect(0,0,180,96),t.fillStyle="#182228",t.font=En(40),t.fillText("HND",9,47,86),t.font=En(14),t.fillText("PRIORITY",103,46,67);for(let i=0;i<36;i++)t.fillRect(10+i*4.5,61,1+i*23%4,26);t.fillStyle="#be4f32",t.fillRect(104,14,66,11)};function zv(t,e,n,i){const{box:r,panel:s,soft:o}=t,a=i/2;for(const l of[-1,1])for(const c of[-1,1])r(l*(e*.5-.11),.049,c*(a-.089),.139,.061,.106,V,Q);o(0,.269,0,e-.026,.389,i-.028,6582385,.043,v),o(0,n-.061,0,e-.018,.122,i-.026,9015690,.03,v),r(0,.435,0,e-.019,.016,i-.019,H,Q);for(const l of[-1,1]){const c=l*(e*.5-.24);r(c,.309,0,.078,.517,i,6569006,Oe);for(const f of[-1,1])r(c+f*.03,.309,a+.001,.003,.497,.003,Xe,Oe);s(c,.41,a+.019,.099,.138,.024,C,.013,v),s(c,.423,a+.027,.061,.082,.017,ie,.009);for(const f of[.13,.493])o(l*(e*.5-.074),f,0,.148,.109,i,N,.023,v);r(l*.129,.351,a,.047,.064,.036,C,v)}t.tube([[-.129,.351,a],[-.117,.322,a+.043],[0,.31,a+.055],[.117,.322,a+.043],[.129,.351,a]],.016,H),t.at(-.219,.215,a-.007,0,()=>t.print(0,0,0,.196,.107,qf,144),0,-.093),t.at(.155,n+.007,-.051,0,()=>{r(0,0,0,.237,.157,.011,12163953,Oe),r(-.008,.003,.006,.211,.131,.002,14932409),t.print(.013,0,.008,.153,.085,qf,144)},-Z,.23)}const Ea=[{x:-.202,z:.12,footX:-.355,footZ:.219,lift:.048},{x:-.216,z:0,footX:-.514,footZ:.023,lift:0},{x:-.188,z:-.12,footX:-.416,footZ:-.204,lift:0},{x:.202,z:.12,footX:.326,footZ:.219,lift:0},{x:.216,z:0,footX:.506,footZ:-.009,lift:0},{x:.188,z:-.12,footX:.431,footZ:-.196,lift:0}],us=14252343,Rn=new yn(1,1,1,20).rotateX(Z),br=new yn(1,1,1,6).rotateX(Z),Bv=new yn(.49,1,1,8).rotateY(Math.PI/8),Hv=new vt(.049,.006,6,24),ds=.057;function nc(t,e=!1){t.shape(Rn,0,0,.008,ie,v,ds,.016,ds),t.shape(Rn,0,0,.018,e?N:C,v,.052,.008,.052),t.shape(Rn,0,0,.024,H,v,.039,.006,.039),t.shape(Rn,0,0,.028,N,v,.031,.005,.031),t.shape(br,0,0,.032,V,v,.014,.004,.014);for(let n=0;n<6;n++){const i=n*Math.PI/3;t.shape(br,.045*Math.sin(i),.045*Math.cos(i),.023,V,v,.003,.004,.003)}t.box(0,.04,.029,.009,.021,.007,e?C:us)}function Gv(t){t.shape(Hv,0,0,.004,C,v),t.shape(Rn,0,0,.004,V,Q,.044,.008,.044),t.shape(br,0,0,.016,Gt,v,.014,.023,.014);for(let e=0;e<6;e++){const n=e*Math.PI/3;t.shape(br,.049*Math.sin(n),.049*Math.cos(n),.01,V,v,.004,.003,.004)}t.box(.03,0,.012,.014,.029,.012,us);for(const e of[-.008,0,.008])t.box(.03,e,.019,.008,.004,.004,Gt,v)}function Vv(t){t.shape(Rn,0,0,0,ie,v,.022,.044,.022),t.shape(br,0,0,.024,C,v,.012,.006,.012),t.drum(0,-.017,0,.035,.019,N,v,.02),t.drum(0,-.028,0,.043,.011,C),t.drum(0,-.038,0,.041,.012,V,Q)}function Wv(t,e){const{x:n,z:i,footX:r,footZ:s,lift:o}=e,a=Math.sign(n),l=.224,c=l-.044-o,f=Math.hypot(r-n,s-i),d=-a*Math.atan2(s-i,Math.abs(r-n)),u=e===Ea[0],h=.205,g=.326,x=Math.hypot(f,c),p=(h*h-g*g+x*x)/(2*x),m=Math.sqrt(h*h-p*p),_=a*(f*p+c*m)/x,y=(f*m-c*p)/x,{box:S,panel:E}=t;S(n*.78,l,i,.104,.068,.066,N,v),t.at(n,l,i,d,()=>{t.shape(Rn,0,0,0,H,v,.061,.069,.061),t.at(0,0,.034,0,()=>u?Gv(t):nc(t)),t.at(_/2,y/2,0,0,()=>{E(0,0,.023,.061,h,.046,N,.02,v),E(0,.009,.03,.068,h-.068,.056,Rt,.021),S(0,-.027,.031,.044,.011,.004,u?us:ie),S(a*.036,0,0,.012,h-.053,.017,C,v)},0,-Math.atan2(_,y));const b=a*f-_,M=-c-y;t.at(_+b/2,y+M/2,0,0,()=>{t.shape(Bv,0,0,0,ie,v,.031,g,.024),E(0,-.073,.026,.058,.142,.05,N,.018,v),E(0,-.088,.029,.048,.105,.012,Rt,.014),S(a*.028,.007,0,.011,g-.049,.012,C,v),S(0,.116,0,.047,.022,.04,H,v)},0,-Math.atan2(b,M)),t.shape(Rn,_,y,0,H,v,.039,.075,.039),t.shape(Rn,_,y,.04,C,v,.03,.009,.03),t.shape(br,_,y,.046,ie,v,.017,.005,.017),t.at(a*f,-c,0,0,()=>Vv(t),u?-.65:0)})}function Xv(t){const{panel:e,box:n}=t;e(0,0,.058,.218,.107,.105,N,.031,v),e(0,0,.066,.202,.094,.046,V,.026,Q),e(0,.052,.078,.229,.026,.103,Rt,.011),t.shape(Rn,-.042,0,.073,C,v,.043,.025,.043),t.shape(Rn,-.042,0,.085,H,v,.038,.019,.038),t.shape(Rn,-.042,0,.095,1391689,v,.028,.005,.028),t.shape(Rn,-.042,0,.098,661796,v,.018,.004,.018),n(-.054,.013,.101,.012,.005,.002,Ft,xe);for(const i of[.029,.067])t.shape(Rn,i,.01,.068,ie,v,.016,.009,.016),t.shape(Rn,i,.01,.074,2315108,v,.011,.005,.011);n(.048,-.016,.068,.062,.006,.005,Ft,xe)}function kv(t){const{panel:e,box:n}=t;t.at(0,.255,0,0,()=>{e(0,0,0,.35,.346,.112,H,.065,v),e(0,0,.019,.359,.352,.036,C,.067,v),e(0,0,.028,.341,.328,.024,V,.057,Q),e(0,.018,.046,.137,.296,.041,ie,.029,v),e(0,.017,.051,.109,.242,.018,N,.018,v);for(let i=0;i<6;i++)n(0,.01+i*.017,.052,.084,.009,.005,V);n(0,-.076,.055,.068,.022,.009,H),n(-.015,-.076,.061,.022,.008,.003,us);for(const i of[-1,1]){e(i*.119,0,.056,.096,.301,.051,Rt,.031),n(i*.12,-.081,.057,.061,.023,.005,us),n(i*.12,-.058,.057,.061,.008,.005,ie);for(const r of[-.112,.113])t.shape(br,i*.117,r,.058,C,v,.008,.005,.008)}},-Z),t.at(0,.213,.156,0,()=>Xv(t),-.17);for(const i of[-.067,.067])n(i,.289,-.153,.022,.092,.027,N,v);n(0,.334,-.153,.154,.02,.025,ie,v)}function qv(t){t.panel(0,.012,.091,.234,.024,.182,ie,.012,v),t.drum(0,.059,0,.049,.07,N),t.drum(0,.089,0,.054,.015,us),t.drum(0,.114,0,.034,.041,C),t.box(0,.137,0,.196,.019,.149,V,Q),kv(t);for(const e of Ea)Wv(t,e)}const Zu="#bde8ee",ps="#67c9d2",is="#ffab5d",wl="#365766";function ic(t,e){return(n,i,r)=>{n.scale(i/t,r/240),n.fillStyle="#081a26",n.fillRect(0,0,t,240),n.font=En(18),n.fillStyle=Zu,n.strokeStyle=ps,n.lineWidth=2,e(n)}}const Yv=ic(348,t=>{t.fillText("HULL CRAWLER",15,28),t.fillStyle=is,t.font=En(15),t.fillText("LEG DRIVE  01",222,27),t.fillStyle="#143142";for(let s=0;s<17;s++)t.fillRect(14+s*20,44,1,180);for(let s=0;s<10;s++)t.fillRect(14,44+s*20,321,1);const e=(s,o,a)=>{t.beginPath(),t.arc(s,o,a,0,Math.PI*2),t.stroke()};t.lineJoin="round",t.lineWidth=3;const n=s=>111+s*170,i=s=>125+s*170;t.beginPath(),t.roundRect(82,96,58,58,11),t.stroke(),t.strokeRect(102,102,18,43),t.strokeRect(93,154,36,10);for(const[s,o]of Ea.entries()){const a=n(o.x),l=i(o.z),c=n(o.footX),f=i(o.footZ);t.strokeStyle=s===0?is:ps,t.beginPath(),t.moveTo(a,l),t.lineTo(c,f),t.stroke(),e(c,f,5),e(a,l,s===0?9:6),s===0&&e(a,l,4)}t.strokeStyle=is,t.lineWidth=2;const r=Ea[0];t.beginPath(),t.moveTo(n(r.x),i(r.z)+9),t.lineTo(n(r.x),208),t.lineTo(214,208),t.lineTo(243,180),t.stroke(),e(272,134,54),t.strokeStyle=Zu;for(const s of[38,27,12])e(272,134,s);for(let s=0;s<6;s++){const o=s*Math.PI/3;e(272+46*Math.sin(o),134+46*Math.cos(o),3)}t.fillRect(269,90,6,15)}),Zv=ic(382,t=>{t.textAlign="center",t.fillText("SHOWER",191,100),t.font=En(82),t.fillText("38",173,177),t.font=En(29),t.fillText("°C",244,142);for(let e=0;e<=40;e++)t.save(),t.translate(191,148),t.rotate((e-20)*.096),t.fillStyle=e===30?is:e<30?ps:wl,t.fillRect(e===30?-4:-2,-123,e===30?8:4,e===30?26:e%5===0?16:9),t.restore();t.fillStyle=ps,t.fillRect(48,209,27,4),t.fillStyle=is,t.fillRect(307,209,27,4),t.fillRect(319,197,4,28)}),Kv=ic(490,t=>{const e=[82,76,83,95],n=e.reduce((i,r)=>i+r,0)/e.length;t.font=En(22),t.fillText("FUEL RESERVE",24,64,170),t.font=En(87),t.fillText(String(Math.round(n)),20,157),t.font=En(34),t.fillText("%",124,155),t.fillStyle=ps,t.fillRect(26,191,144,4);for(const[i,r]of e.entries()){const s=213+i*67;t.fillStyle=wl,t.fillRect(s+14,29,19,10),t.beginPath(),t.roundRect(s,40,47,170,12),t.fill(),t.fillStyle="#081a26",t.fillRect(s+4,52,39,146);for(let o=0;o<18;o++)t.fillStyle=o<Math.round(r*.18)?i===3?is:ps:wl,t.fillRect(s+7,190-o*8,33,5)}}),ea=14736588,hi=10922661,co=3559767,Jv=Bn("FLUSH");function $v(t){const{panel:e,box:n}=t;e(0,0,.039,.626,.531,.042,H,.044,v),e(0,0,.129,.554,.431,.094,ie,.042,v),e(0,0,.192,.548,.418,.056,We,.044),e(0,0,.199,.41,.313,.012,11226165,.03),n(0,0,.201,.068,.215,.008,Rt);for(const i of[-1,1])n(i*.071,0,.201,.074,.068,.008,Rt),e(i*.261,0,.196,.055,.116,.107,N,.009,v),e(i*.261,0,.207,.044,.077,.014,C,.007,v),n(i*.261,.021,.211,.035,.009,.005,ge),n(i*.164,-.227,.112,.079,.029,.162,N,v),e(i*.164,-.21,.207,.076,.063,.022,C,.009,v);t.tube([[-.116,.21,.109],[-.108,.273,.111],[-.073,.288,.111],[.073,.288,.111],[.108,.273,.111],[.116,.21,.109]],.015,C,v),t.soft(0,.288,.111,.149,.038,.036,V,.011)}function Qv(t){for(const i of[-.154,.154]){for(const r of[-.267,.245])t.panel(i,r,.022,.048,.079,.025,H,.01,v),t.box(i,r,.035,.024,.046,.044,C,v);t.soft(i,0,.054,.035,.662,.038,ie,.012,v,1),t.panel(i,.283,.108,.035,.049,.052,C,.01,v)}t.at(0,0,0,0,()=>{for(const i of[-.304,-.232,-.11,.012,.134])t.drum(i,0,.05,.01,.302,hi);t.drum(.283,0,.094,.014,.302,hi)},0,Z);const e=new wn(.246,1,.008,20,18,1),n=e.attributes.position;for(let i=0;i<n.count;i++){const r=n.getX(i),s=n.getY(i)*18,o=Ht.clamp(s/3,-1,1)*Z,a=Math.max(0,Math.abs(s)-3)/6,l=.021+n.getZ(i),c=Math.sin(77*r+a)+.52*Math.sin(138*r-.4),f=l*Math.cos(o)-a*((s<0?.47:.37)+.05*r+.003*c),d=-l*Math.sin(o)+a*.004*c;n.setXYZ(i,r,f,d)}e.computeVertexNormals(),t.shape(e,0,.283,.094,14079177,Oe),t.box(.079,-.184,.119,.028,.039,.009,14969385,Oe),t.box(.079,-.177,.124,.018,.003,.002,H,Oe)}function dr(t,e,n,i=bn){const r=[],s=[],o=[];for(const[c,[f,d,u,h=1,g=0]]of e.entries()){const x=p=>Math.abs(p)<1e-8?0:Math.sign(p)*Math.pow(Math.abs(p),h);for(let p=0;p<48;p++){const m=p*Math.PI*2/48;r.push(d*x(Math.sin(m)),f,g+u*x(Math.cos(m))),s.push(p/48,c/(e.length-1));const _=c*48+p,y=c*48+(p+1)%48;c&&o.push(_-48,y-48,_,_,y-48,y)}}const l=new Wt;l.setAttribute("position",new ot(r,3)),l.setAttribute("uv",new ot(s,2)),l.setIndex(o),l.computeVertexNormals(),t.shape(l,0,0,0,n,i)}function jv(t){const{box:e,panel:n,drum:i}=t;n(0,.729,-.308,.607,1.422,.15,ie,.062,v),n(0,.765,-.285,.548,1.294,.04,C,.054),n(0,1.261,-.268,.465,.214,.048,H,.037,v),t.print(-.092,1.264,-.264,.166,.031,Jv,128);for(const r of[-1,1])n(.107+r*.053,1.26,-.249,.093,.121,.032,r>0?We:N,.017),e(.107+r*.053,1.282,-.247,.043,.009,.008,r>0?yt:Ft,xe),e(r*.23,.854,-.279,.016,.362,.018,co,v);t.soft(0,.23,-.268,.422,.407,.108,ie,.039,v,1),t.at(0,0,.09,0,()=>{dr(t,[[.017,.188,.23],[.048,.191,.23],[.072,.156,.202],[.2,.15,.205]],N,v),dr(t,[[.067,.149,.195],[.101,.157,.207],[.187,.168,.237],[.289,.227,.291],[.354,.244,.315],[.399,.245,.319],[.416,.237,.307],[.419,.208,.267],[.413,.172,.218],[.377,.153,.207],[.272,.131,.162],[.21,.076,.095],[.205,.063,.073]],ea),i(0,.206,0,.078,.012,C),i(0,.214,0,.062,.009,2308418,Q);for(const r of[-1,1])e(r*.199,.424,0,.049,.023,.055,V,Q),e(r*.115,.45,-.309,.058,.089,.072,C,v);dr(t,[[.435,.16,.22],[.43,.225,.307],[.441,.243,.319],[.466,.24,.317],[.48,.224,.3],[.485,.171,.231],[.474,.154,.211],[.443,.15,.21],[.435,.16,.22]],Rt)}),t.at(0,.482,-.227,0,()=>i(0,0,0,.032,.35,N),0,Z),t.at(0,.802,-.241,0,()=>{dr(t,[[-.02,.229,.305],[0,.24,.312],[.018,.232,.307],[.023,.207,.278],[.007,.193,.26],[.006,.002,.002]],ea),i(0,0,0,.017,.012,ea,bn);for(const r of[-1,1])for(const s of[-1,1])i(r*.141,.026,s*.203,.014,.011,N,Q)},Z)}function e4(t,e,n,i){const{box:r,panel:s,drum:o}=t,a=i+.047;r(0,.105,0,e-.12,.169,n-.088,V,Q),r(0,.419,0,e-.045,.492,n-.065,ie,v),r(0,.736,-n/2+.031,e-.048,.27,.06,N,v);for(const l of[-1,1])r(l*(e/2-.048),.53,0,.064,.686,n-.052,N,v),s(l*e*.236,.507,n/2-.004,e*.462,.635,.051,Rt,.044),s(l*e*.236,.747,n/2+.007,.393,.073,.023,H,.018),r(l*e*.236,.757,n/2+.016,.312,.021,.032,C,v),r(l*(e/2-.151),.296,n/2,.089,.025,.009,We);r(0,.176,n/2-.064,e-.22,.014,.039,yt,xe),dr(t,[[i-.005,e/2-.018,n/2-.018,.13],[i+.007,e/2,n/2,.13],[a-.009,e/2,n/2,.13],[a,e/2-.014,n/2-.014,.13],[a,.439,.233,.51,.036],[a-.009,.418,.219,.51,.036],[a-.113,.36,.179,.5,.036],[a-.151,.31,.136,.57,.033],[a-.165,.168,.094,.73,.03],[a-.175,.045,.045,1,.026]],ea),o(0,a-.177,.026,.057,.016,N),o(0,a-.163,.026,.042,.014,hi),r(0,a-.068,-.162,.091,.012,.015,ie),t.at(0,a,-.241,0,()=>{o(0,.011,0,.052,.022,V),o(0,.118,0,.041,.204,C),o(0,.217,0,.042,.018,co),o(0,.248,0,.039,.044,hi),r(0,.265,.048,.067,.018,.139,C,v),r(0,.276,.085,.029,.004,.012,We),t.tube([[0,.164,.005],[0,.184,.081],[0,.19,.181],[0,.177,.225],[0,.148,.233]],.023,hi,v),o(0,.146,.233,.027,.025,N)}),s(0,1.729,-.252,e-.045,1.007,.148,ie,.079,v),r(.558,1.261,-.244,.376,.022,.022,ge);for(const l of[-1,1])r(.851*l,1.261,-.239,.09,.041,.029,C,v);s(0,1.74,-.235,e-.217,.876,.029,C,.057,v),s(0,1.74,-.229,e-.256,.842,.014,4743274,.047,v);for(const l of[-1,1])r(.861*l,1.676,-.217,.038,.839,.069,V),r(.861*l,1.676,-.181,.017,.77,.011,16771268,xe);s(-.536,1.904,-.225,.451,.289,.008,V,.012),t.print(-.536,1.904,-.223,.424,.266,Zv,256,!0),r(0,2.26,-.186,1.786,.079,.428,H,v),r(0,2.219,-.056,1.52,.016,.103,16771268,xe),t.lightAnchor("mirrorLight",0,2.219,-.056),t.at(.645,a,-.036,0,()=>{t.soft(0,.012,0,.365,.023,.226,ie,.011,Q,1),o(-.077,.109,0,.062,.173,We,bn,.052),o(-.077,.121,0,.058,.071,Xe,bn,.056),o(-.077,.206,0,.036,.031,H),o(-.077,.238,0,.012,.044,C),r(-.098,.261,.016,.08,.021,.036,H),o(.085,.092,0,.054,.139,co,bn,.061),o(.085,.163,0,.054,.005,V),t.at(.085,.16,0,0,()=>{r(0,.07,0,.014,.146,.016,Rt),r(0,.145,.009,.016,.038,.022,Ft)},0,-.22)}),t.soft(-.638,a+.043,.014,.304,.082,.199,6516592,.021,Oe,1),t.soft(-.638,a+.121,.016,.302,.078,.194,Xe,.022,Oe,1),r(-.578,a+.121,.115,.035,.063,.005,We,Oe)}function t4(t,e,n,i,r){const s=e/2-Ys,o=n/2-Ys,a=Ys-.065,l=s+e/2-.035,c=a*Z,f=l+c+o+n/2-.101;function d(E){const b=E-l,M=Ht.clamp(b/a,0,Z),w=Math.sin(M),I=Math.cos(M);return{x:s+w*a+Math.min(0,b),z:o+I*a-Math.max(0,b-c),angle:M,nx:w,nz:I}}const u=16,h=l-.025,g=new vt(.031,.004,6,14),x=[];for(let E=0;E<=u;E++){const{x:b,z:M}=d(f*E/u);x.push([b,i,M]);const w=d(h*E/u);if(t.at(w.x,i-.016,w.z,Z,()=>t.shape(g,0,0,0,hi,v)),E===2||E===14){const I=Tt.ceiling-.14;t.drum(b,(I+i)/2,M,.011,I-i,C),t.drum(b,I-.011,M,.045,.026,N)}}t.tube(x,.014,C,v);const p=new Jt(1,1,u*10,10),{position:m,uv:_}=p.attributes;for(let E=0;E<m.count;E++){const b=_.getX(E),M=_.getY(E),{x:w,z:I,nx:R,nz:L}=d(b*(h+.084*(1-M))),O=b*u*2*Math.PI,D=Math.sin(O+.33*(1-M)*Math.sin(O*.25))*(.032+.008*(1-M))-.018*Math.sin(M*Math.PI),W=r+(i-.042-r)*M-.009*(1-Math.cos(O))*M;m.setXYZ(E,w+R*D,W,I+L*D)}p.computeVertexNormals();const y=new tn({transparent:!0,depthWrite:!1,side:Un,forceSinglePass:!0,vertexShader:`
      varying vec2 st;
      varying vec3 V,N;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        st=uv; V=-p.xyz; N=normalMatrix*normal;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 st;
      varying vec3 V,N;
      void main(){
        vec2 edge=min(st,1.-st);
        float hem=1.-smoothstep(.003,.009,min(edge.x,edge.y));
        float rim=max(0.,1.-abs(dot(normalize(V),normalize(N))));
        float sheen=pow(rim,3.);
        gl_FragColor=vec4(mix(vec3(.22,.34,.37),vec3(.79,.88,.89),sheen),
                          .064+.22*sheen+.24*hem);
      }`}),S=new Yt(p,y);S.name="Clear shower curtain",S.renderOrder=4,t.insert(S)}function n4(t,e,n,i){const{box:r,drum:s,panel:o}=t,a=.2175,l=a+2.15,c=-n/2,f=Ys,d=e/2-f,u=n/2-f,h=new Di;h.moveTo(-e/2,c),h.lineTo(e/2,c),h.lineTo(e/2,u),h.absarc(d,u,f,0,Z,!1),h.lineTo(-e/2,n/2),h.closePath();const g=new gi(h,{depth:.164,bevelThickness:.008,bevelSize:.008,bevelSegments:2});t.shape(g.rotateX(Z),0,a-.025,0,ie,v);for(let p=-6;p<=6;p++){const m=p*.102,_=c+.155,y=u+Math.sqrt((f-.046)**2-Math.max(0,m+.04-d)**2);r(m,a-.0085,(_+y)/2,.079,.017,y-_,C,v)}r(0,.209,c+.115,e-.14,.021,.052,V);for(let p=-7;p<=7;p++)r(p*.084,.221,c+.115,.042,.005,.036,N,v);r(0,i/2,c+.006,e,i,.132,Xe),t.at(e/2+.44,1.52,c-.06,0,()=>Qv(t)),t4(t,e,n,i-.085,a+.038);for(const p of[-1,1])o(p*.509,1.357,c+.087,.442,2.19,.028,10657423,.049),r(p*.263,1.383,c+.098,.021,2.285,.055,N,v);o(0,1.38,c+.128,.456,2.266,.07,ie,.056,v),o(0,1.424,c+.141,.376,1.867,.034,co,.032),Lt(t,0,.738,c+.152,.277,.148,4),t.tube([[0,1.23,-.584],[0,2.212,-.584],[0,l+.119,-.57],[0,l+.14,-.464],[0,l+.14,-.173],[0,l+.075,-.126]],.023,hi,v);for(const p of[1.72,2.26])r(0,p,-.614,.094,.061,.107,C,v);s(0,l+.081,-.126,.041,.077,N),s(0,l+.049,-.126,.173,.048,hi,v,.079),s(0,l+.023,-.126,.182,.031,C),s(0,l+.008,-.126,.163,.012,V,Q);const x=new yn(.005,.004,.005,7);for(let p=1;p<=3;p++){const m=p*8;for(let _=0;_<m;_++){const y=2*Math.PI*_/m;t.shape(x,.045*p*Math.cos(y),l+.0025,-.126+.045*p*Math.sin(y),Xe,Q)}}t.at(0,1.256,-.576,0,()=>{o(0,0,.055,.486,.136,.136,N,.038,v);for(const p of[-1,1])t.at(.165*p,0,.064,0,()=>{s(0,0,0,.059,.043,C),s(0,.026,0,.05,.013,p<0?We:co),s(0,.038,0,.047,.017,hi),r(0,.049,-.033,.009,.005,.018,V)},Z);r(0,0,.063,.086,.032,.017,V),r(0,0,.073,.061,.009,.006,Ft,xe)}),s(.412,1.694,-.625,.016,1.188,C);for(const p of[1.129,2.262])r(.412,p,-.662,.077,.065,.095,N,v);r(.412,1.902,-.557,.091,.061,.163,C,v),t.tube([[.095,1.214,-.554],[.145,.83,-.501],[.356,.669,-.409],[.467,1.149,-.442],[.412,1.79,-.48]],.014,hi,v),t.at(.412,1.922,-.48,0,()=>{s(0,-.014,0,.022,.267,ie,v,.032),s(0,-.094,0,.027,.041,C),t.at(0,.146,.025,0,()=>{s(0,0,0,.046,.061,C,v,.084),s(0,.029,0,.077,.014,H,Q);for(let p=0;p<10;p++)t.shape(x,.054*Math.sin(p*.628),.037,.054*Math.cos(p*.628),Xe,Q)},Z+.22)},.14)}const fo=11055019,i4=(t,e,n)=>{t.scale(e/260,n/68),t.fillStyle="#091b23",t.fillRect(0,0,260,68),t.fillStyle="#a3f0e3",t.font=En(41),t.fillText("24",11,43),t.font=En(19),t.fillText("min",62,43),t.textAlign="right",t.font=En(18),t.fillText("RINSE",248,35);for(let i=0;i<20;i++)t.fillStyle=i<13?"#ffb36e":"#365363",t.fillRect(13+i*12,53,9,5)};function r4(t,e,n,i){const s=n-.96;t.box(0,s/2,-i/2,e-.07,s,i-.085,V,Q),t.soft(0,s/2+.031,-i/2,e-.014,s-.014,i-.024,N,.018,v),t.panel(0,s/2+.033,-.008,e-.079,s-.042,.022,ie,.018,v),t.box(0,s-.014,-.005,.213,.016,.011,C,v),t.at(0,s,0,0,()=>s4(t,e,.96,i))}function s4(t,e,n,i){const{box:r,panel:s,soft:o,drum:a}=t,l=.448;o(0,n/2+.037,-(i+.196)/2,e-.029,n-.079,i-.2,ie,.036,v),r(0,.073,-i/2,e-.073,.101,i-.113,V,Q);for(const h of[-1,1])r(h*(e/2-.049),.453,-.172,.064,.689,.202,N,v),r(h*(e/2-.049),.458,-.067,.018,.436,.013,C,v);const c=new Di,f=e/2-.081;c.moveTo(-f,-.33),c.lineTo(f,-.33),c.lineTo(f,.319),c.lineTo(-f,.319),c.closePath();const d=new ua;d.absarc(0,0,.247,0,Math.PI*2,!0),c.holes.push(d),t.shape(new gi(c,{depth:.076,bevelSegments:2,bevelThickness:.004,bevelSize:.004,curveSegments:24}),0,l,-.164,11383465,v),t.at(0,l,0,0,()=>{a(0,-.196,0,.25,.024,V),a(0,-.169,0,.213,.027,N),a(0,-.136,0,.188,.019,1912887,zu)},Z);const u=(h,g,x,p,m=v)=>{t.shape(new vt(h,g,8,48),0,l,x,p,m)};u(.277,.019,-.075,N),u(.245,.039,-.064,H,Q),u(.251,.019,-.028,fo),u(.208,.014,-.093,C),u(.194,.014,-.114,V,Q),s(-.292,l,-.038,.081,.185,.059,C,.021,v);for(const h of[-1,1])a(-.268,l+h*.062,-.039,.022,.062,N);s(.279,l,-.029,.071,.195,.068,ie,.023,v),r(.294,l,-.019,.019,.134,.031,Xe),s(0,.862,-.075,e-.026,.173,.21,H,.02,v),s(-.245,.863,-.073,.164,.126,.047,C,.019,v),s(-.245,.887,-.069,.112,.028,.014,V,.006),t.at(-.089,.866,-.074,0,()=>{a(0,.017,0,.057,.033,fo),a(0,.036,0,.046,.007,N),r(0,.042,-.033,.006,.006,.019,yt,xe)},Z),t.print(.115,.868,-.072,.25,.0655,i4,192,!0);for(let h=0;h<2;h++)s(.292,.833+.061*h,-.063,.07,.043,.021,h?We:N,.01),r(.292,.833+.061*h,-.061,.026,.006,.004,h?yt:Ft,xe);o(0,n-.003,-i/2,e,.022,i-.012,C,.01,v)}const wa={rise:.049,thickness:.054,overhang:.01};function o4(t,e,n,i){const{box:r,drum:s}=t,o=-.967,{thickness:a,overhang:l}=wa,c=n+wa.rise-a,f=.744;r(0,.384,0,e-.035,.72,i-.038,N,v),r(0,.103,0,e,.167,i,H,Q);function d(u,h,g,x,p){for(const y of[-1,1]){const S=y<0?-u:o+.37,E=y<0?o-.37:u;r((S+E)/2,g,0,E-S,x,2*h,p,v),r(o,g,y*(h+.178)/2,2*.37,x,h-.178,p,v)}}d(e/2,i/2,(f+c)/2,c-f,N),d(e/2+l,i/2+l,c+a/2,a,12232579),t.at(o,n,0,0,()=>{dr(t,[[.04,.433,.224,.23],[.053,.434,.224,.23],[.061,.421,.214,.23],[.061,.376,.183,.25],[.044,.355,.169,.23],[-.1,.326,.146,.29],[-.127,.298,.134,.32],[-.141,.061,.061],[-.141,.001,.001]],fo,v),s(0,-.14,0,.055,.005,V),s(0,-.136,0,.046,.004,C);for(let u=0;u<9;u++)t.at(0,0,0,u*2*Math.PI/9,()=>s(0,-.132,.032,.006,.006,V));s(.292,.073,-.288,.054,.057,N),t.tube([[.292,.092,-.288],[.292,.298,-.288],[.271,.392,-.269],[.17,.421,-.224],[.018,.421,-.107],[-.029,.358,-.049]],.023,C,v),s(-.029,.349,-.049,.032,.063,ie),s(-.029,.319,-.049,.033,.017,fo),r(.356,.167,-.288,.094,.022,.02,N,v)})}function a4(t){const{panel:e,box:n,drum:i}=t;e(0,.281,-.01,.548,.551,.233,ie,.049,v),e(0,.467,.165,.554,.197,.211,C,.03,v),e(0,.473,.171,.494,.141,.026,V,.018),t.print(-.061,.481,.174,.266,.052,Bn("ESPRESSO","#99e3db"),144,!0),t.at(.153,.474,.191,0,()=>i(0,0,0,.04,.052,Xe),Z),n(0,.034,.079,.508,.065,.308,N,v);for(let r=-5;r<=5;r++)n(r*.038,.069,.114,.021,.009,.219,C,v);i(0,.346,.101,.091,.051,H),i(0,.311,.101,.061,.027,fo),i(0,.281,.101,.019,.046,N),dr(t,[[.074,.052,.052,1,.101],[.18,.07,.07,1,.101],[.187,.069,.069,1,.101],[.187,.061,.061,1,.101],[.089,.047,.047,1,.101]],Rt),i(0,.165,.101,.059,.005,5517085),t.shape(new vt(.038,.008,8,18),.081,.132,.101,Rt,v)}const l4=(t,e,n)=>{t.scale(e/220,n/300),t.fillStyle="#152937",t.fillRect(0,0,220,300),t.fillStyle="#ca5b38",t.beginPath(),t.arc(100,130,82,0,2*Math.PI),t.fill();for(let i=0;i<9;i++)t.strokeStyle="#f5ca7d",t.lineWidth=3,t.beginPath(),t.ellipse(157,147,158-i*8,70-i*5,-.41,0,Math.PI*2),t.stroke();t.fillStyle="#f4dfbb",t.font="bold 35px monospace",t.fillText("TIDES",19,259),t.font="13px monospace",t.fillText("A FIELD JOURNAL",19,282)};function c4(t){for(let e=0;e<2;e++)t.at(0,.018+e*.037,0,e?.17:0,()=>{const n=e?.27:.319,i=e?.373:.428,r=e?ie:We;t.box(0,0,0,n-.01,.029,i-.013,14797732);for(const s of[-1,1])t.box(0,.016*s,0,n,.003,i,r,Oe);t.box(-n/2,0,0,.008,.034,i,r,Oe),e&&t.at(0,.019,0,0,()=>t.print(0,0,0,n-.002,i-.002,l4,160),-Z)})}const f4=["M30.36 44 A50 50 0 0 1 129.64 44 H119.55 A40 40 0 0 0 40.45 44Z","M80 13 Q83 25 100 28 Q83 30 80 43 Q77 30 60 28 Q77 25 80 13Z","M0 53 H23 Q80 40 137 53 H160 L151 62 H136 Q80 49 24 62 H9Z","M16 68 H24 Q80 55 136 68 H144 L135 77 Q80 64 25 77Z","M40 80 A50 50 0 0 0 120 80 L107 79 A40 40 0 0 1 53 79Z"].join(" "),h4="M32.5-1.5 C55-1.5 65 11 65 39 V61 C65 89 55 101.5 32.5 101.5 S0 89 0 61 V39 C0 11 10-1.5 32.5-1.5Z M32.5 11.5 C19 11.5 14.5 20 14.5 39 V61 C14.5 80 19 88.5 32.5 88.5 S50.5 80 50.5 61 V39 C50.5 20 46 11.5 32.5 11.5Z",u4="M0 100 V0 H31 Q61 0 61 31 Q61 54 44 60 L65 100 H48.5 L29 62 H14.5 V100Z M14.5 13 V49 H31 Q46.5 49 46.5 31 Q46.5 13 31 13Z",d4="M0 0 H32 Q58 0 58 26 Q58 42 46 48 Q60 53 60 72 Q60 100 33 100 H0Z M14.5 12.5 V42.5 H30 Q44 42.5 44 27.5 Q44 12.5 30 12.5Z M14.5 55 V87.5 H31 Q45.5 87.5 45.5 71 Q45.5 55 31 55Z",p4="M1.75 0 H16.25 V100 H1.75Z",Yf="M0 0 H58 V13 H36.25 V100 H21.75 V13 H0Z",m4="M0 100 L26 0 H44 L70 100 H54.5 L49.5 79 H20.5 L15.5 100Z M23.5 66.5 H46.5 L35 16Z",g4="M0 0 H14.5 V87 H51 V100 H0Z",y0="M58.5 29 H44.5 C44 17 40 11 29 11 Q15.5 11 15.5 25.5 C15.5 34 19 38 28 41 L40 45 C55 50 60 57 60 72 Q60 101.5 30 101.5 Q0 101.5 0 70 H14 Q14.5 89 30.5 89 Q45.5 89 45.5 73 C45.5 64 42 60 32 57 L20 53 C7 48.5 1 41 1 27 Q1-1.5 30-1.5 Q58-1.5 58.5 29Z",x4="M0 0 H15.5 L32.5 45 L49.5 0 H65 L39.75 59 V100 H25.25 V59Z",v4="M0 0 H53 V13 H14.5 V42.5 H48 V55.5 H14.5 V87 H53 V100 H0Z",_4="M0 100 V0 H19 L39 73 L59 0 H78 V100 H64 V26 L44.5 100 H33.5 L14 26 V100Z",M4=[[0,h4],[75,u4],[145,d4],[215,p4],[241,Yf],[286,m4],[363,g4],[452,y0],[512,x4],[578,y0],[643,Yf],[708,v4],[771,_4],[858,y0]],S4=[[0,"M45-1.5 C76-1.5 90 13 90 47 V53 C90 87 76 101.5 45 101.5 S0 87 0 53 V47 C0 13 14-1.5 45-1.5Z M45 16 C27 16 21 24 21 46 V54 C21 76 27 84 45 84 S69 76 69 54 V46 C69 24 63 16 45 16Z"],[98,"M79 30 H59 C58 20 52 15 39 15 C27 15 21 19 21 27 C21 34 26 37 39 39 L52 42 C73 46 82 54 82 71 C82 91 67 101.5 41 101.5 C14 101.5 1 91 0 69 H20 C21 80 27 85 42 85 C55 85 61 81 61 73 C61 66 57 63 43 60 L29 57 C10 53 1 45 1 29 C1 10 15-1.5 40-1.5 C65-1.5 78 9 79 30Z"],[0,"M195 43 H248 V59 H195Z"],[263,"M42-1 Q84-1 84 45 V55 Q84 101 42 101 Q0 101 0 55 V45 Q0-1 42-1Z M42 16 Q21 16 21 45 V55 Q21 84 42 84 Q63 84 63 55 V45 Q63 16 42 16Z"],[355,"M1 29 Q3-1 41-1 C66-1 79 9 79 26 Q79 41 65 48 Q82 55 82 71 C82 91 67 101 41 101 Q1 101 0 70 H20 Q21 84 41 84 Q61 84 61 70 Q61 56 41 56 H30 V40 H41 Q58 40 58 28 Q58 16 41 16 Q22 16 21 29Z"]];function rc(t){let e;return(n,i,r,s)=>{if(!e){e=new Path2D;for(const[o,a]of t)e.addPath(new Path2D(a),new DOMMatrix().translate(o,0))}n.save(),n.translate(i,r),n.scale(s,s),n.fill(e,"evenodd"),n.restore()}}const Ku=rc([[0,f4]]),y4=rc(M4),Ju=rc(S4);function $u(t){return(e,n,i)=>{const r=Math.min(n/500,i/100);e.save(),e.translate((n-500*r)/2,(i-100*r)/2),e.scale(r,r),e.fillStyle=t,Ku(e,0,0,1),Ju(e,188,15,.7),e.restore()}}const b4=$u("#232c30"),E4=$u("#343334");function Qu(t,e,n,i){const r=i/98;Ku(t,e,n,.98*r),y4(t,e+191*r,n+9.05*r,.799*r)}const w4=(t,e,n)=>{t.scale(e/320,n/144),t.fillStyle="#ebdfbf",t.fillRect(0,0,320,144),t.fillStyle="#a43923",t.fillRect(0,0,320,32),t.fillStyle="#fff2d9",Qu(t,10,5,22),t.font="bold 16px Arial, sans-serif",t.fillText("FREIGHT",234,22),t.fillStyle="#1c2d36",t.font="900 41px Arial, sans-serif",t.fillText("NRT",13,81),t.fillRect(106,65,17,4),Ju(t,132,53,.28),t.font="bold 18px Arial, sans-serif",t.fillText("LEG DRIVE   × 2",14,125);for(let i=0;i<40;i++)t.fillRect(175+i*3.2,97,1+i*11%7*.28,34);t.strokeStyle="#be4827",t.lineWidth=4,t.beginPath(),t.arc(281,65,22,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(269,64),t.lineTo(279,74),t.lineTo(295,54),t.stroke()};function Bs(t,e,...n){t.fillStyle=e,t.beginPath(),t.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)t.lineTo(n[i],n[i+1]);t.closePath(),t.fill()}const T4=(t,e,n)=>{t.scale(e/300,n/400),t.fillStyle="#efe9cf",t.fillRect(0,0,300,400),t.fillStyle="#1e3033",t.font="bold 18px sans-serif",t.fillText("AERIS",21,33),t.fillRect(20,45,260,2);for(let i=0;i<3;i++)t.save(),t.translate(150,167),t.rotate(i*2*Math.PI/3),t.fillStyle=["#cb3422","#972d23","#e35435"][i],t.beginPath(),t.moveTo(10,-3),t.bezierCurveTo(31,-19,23,-62,-32,-87),t.bezierCurveTo(16,-116,72,-75,80,-39),t.lineTo(55,7),t.closePath(),t.fill(),t.restore();t.fillStyle="#222d31",t.font="bold 35px sans-serif",t.fillText("Breathe like",20,310),t.fillText("you're home.",20,346),t.fillStyle="#2c373a",Qu(t,20,360,20)},A4=(t,e,n)=>{t.scale(e/300,n/400);const i="#12212d",r="#f3b852",s="#bc432e";t.fillStyle=i,t.fillRect(0,0,300,400),t.fillStyle=s,t.beginPath(),t.arc(174,159,122,0,Math.PI*2),t.fill();for(let o=0;o<9;o++)Bs(t,r,62,290,42+38*o,0,50+38*o,0);t.save(),t.translate(145,179),t.rotate(-.55),t.fillStyle=i,t.fillRect(-188,-13,267,36),t.fillStyle=r,t.fillRect(-190,-6,225,6),t.beginPath(),t.moveTo(-48,-12),t.quadraticCurveTo(51,-10,69,-89),t.lineTo(72,92),t.quadraticCurveTo(46,8,-48,9),t.fill(),t.beginPath(),t.ellipse(73,0,35,92,0,0,2*Math.PI),t.fill(),t.fillStyle=i,t.beginPath(),t.ellipse(78,0,26,81,0,0,2*Math.PI),t.fill();for(let o=0;o<3;o++){const a=-52-o*20;t.fillStyle=i,t.fillRect(a,-36,11,75),t.fillStyle=r,t.fillRect(a-2,-39,15,6),t.fillRect(a+2,-31,3,61)}t.restore(),t.save(),t.translate(19,302),t.rotate(-.142),t.fillStyle="#ffe4af",t.font="italic bold 64px serif",t.fillText("Night",0,0),t.fillText("Express",26,51,245),t.restore(),t.fillStyle=r,t.fillRect(22,361,256,2),t.font="bold 13px monospace",t.fillText("LIVE AT THE MERIDIAN    22:00",23,384)},R4=(t,e,n)=>{t.scale(e/300,n/400);const i="#f4daae",r="#172636",s="#cb3825";t.fillStyle=i,t.fillRect(0,0,300,400),t.fillStyle=r,t.fillRect(10,10,280,378);for(let o=0;o<87;o++){const a=o%9?1:3;t.fillStyle=i,t.fillRect(16+117*o%269,21+o*o*23%244,a,a)}t.save(),t.translate(148,153),t.rotate(-.44),t.fillStyle=s,t.beginPath(),t.arc(0,0,113,0,Math.PI*2),t.fill(),t.fillStyle=r,t.beginPath(),t.arc(0,-23,97,.05,Math.PI-.05),t.fill();for(let o=0;o<6;o++)t.beginPath(),t.ellipse(0,0,193+o*4,21+o*4,0,0,Math.PI),t.lineWidth=o===1?6:2,t.strokeStyle=o%3?i:r,t.stroke();t.restore(),Bs(t,r,10,295,66,242,89,251,127,221,189,262,242,240,290,291,290,312,10,312),Bs(t,i,105,308,202,177,136,311),Bs(t,s,138,303,202,177,157,302),Bs(t,i,183,186,210,162,204,194,199,183),t.fillStyle=r,t.fillRect(10,286,280,102),t.fillStyle=i,t.font="italic 900 65px Arial, sans-serif",t.fillText("TRANSIT",19,349,258),t.fillStyle="#ea6341",t.font="bold 12px Arial, sans-serif",t.fillText("A JOURNEY BEYOND THE RINGS",24,373)};function C4(t){const e=(n,i,r=!1)=>{const s=n*4/3;t.panel(0,0,.028,n+.085,s+.085,.046,r?5781537:H,.012,r?pi:v),t.box(0,0,.03,n+.031,s+.031,.008,r?12163155:C,v),t.box(0,0,.036,n+.014,s+.014,.008,2367259),t.print(0,0,.042,n,s,i,240)};t.at(Tt.width/2-2.305,2.122,.262,0,()=>e(.627,T4)),t.at(Tt.width-.746,1.362,7.391,0,()=>e(.48,A4)),t.at(2.72,0,Xn+.08,0,()=>{t.panel(0,1.524,.082,.991,1.198,.088,ie,.049,v),t.box(0,2.029,.211,1.06,.106,.38,N,v),t.box(0,1.96,.28,.846,.035,.087,yt,xe),t.lightAnchor("posterLight",0,1.96,.28),t.at(0,1.511,.085,0,()=>e(.593,R4))})}const li={w:.62,h:.465,y:1.445,z:.085},ju=new U(fi.x+fi.w/2,li.y,fi.z+fi.d/2-li.z),P4=(t,e,n)=>{t.scale(e/360,n/66),t.fillStyle="#131928",t.fillRect(0,0,360,66);for(let i=0;i<4;i++)t.fillStyle=["#e3534a","#ed7649","#ffb14a","#ffe893"][i],t.fillRect(0,47-i*9,44+4*i,6),t.fillRect(310+4*i,47-i*9,56,6);t.font="italic 900 42px Arial, sans-serif",t.fillStyle="#bc3746",t.fillText("SUNSET RELAY",55,52,255),t.fillStyle="#ffeabb",t.fillText("SUNSET RELAY",55,47,255)};function L4(t){const{box:e,panel:n,drum:i,soft:r}=t,s=11810599;n(0,.12,.448,.85,.223,.894,V,.045,Q),n(0,.568,.219,.81,.832,.674,We),n(0,.564,.226,.705,.714,.041,H),n(0,1.415,.057,.801,1.056,.501,N);const o=.983,a=.237,l=o+a/2,c=.006,f=l+c,d=1.9185,u=f+.012,h=1.864;for(const g of[-1,1]){const x=g*.397;n(x,(f+d)/2,.136,.063,d-f,.596,Xe,.012),n(x,(u+h)/2,.149,.041,h-u,.013,s,.012),e(x,l+c/2,-.143,.051,c+.024,.538,V,Q),n(x,o,.359,.063,a,.781,s,.012),e(x,.991,.362,.045,.047,.013,yt,xe);for(const p of[1.19,1.68])e(x,p,.153,.014,.014,.011,C,v);t.at(g*.43,1.45,-.123,g*Z,()=>{for(let p=0;p<3;p++)e(0,-p*.061,0,.525,.043,.006,[s,ge,N][p]);Lt(t,0,.203,.007,.343,.121,4)})}n(0,1.843,.206,.852,.231,.651,H),n(0,1.843,.217,.755,.161,.05,V),t.print(0,1.843,.22,.71,.13,P4,256,!0),n(0,li.y,li.z-.009,.732,.558,.064,V,.041,Q),n(0,li.y,li.z-.003,li.w+.027,li.h+.028,.02,N,.013,v),n(0,1.025,.326,.762,.215,.446,N,.035,v),e(0,.937,.331,.696,.017,.008,Ft,xe),Lt(t,-.126,.639,.237,.341,.241,7),n(.182,.64,.263,.17,.359,.064,C,.022,v),n(.182,.674,.276,.126,.238,.022,V,.011),e(.184,.723,.281,.084,.036,.013,yt,xe),e(.184,.723,.289,.061,.008,.004,H),e(.184,.609,.292,.062,.04,.042,s);for(const g of[-.202,-.035])t.at(g,.285,.305,0,()=>{n(0,0,0,.106,.165,.035,C,.012,v);for(let x=-2;x<=2;x++)e(0,x*.028,.004,.088,.009,.012,V,Q)},-.56);t.at(-.076,1.078,.431,0,()=>{t.at(0,0,-.055,0,()=>i(0,0,0,.062,.168,H,Q,.047),Z),t.shape(new vt(.146,.018,8,36),0,0,0,V,Q);for(const g of[-Z,Z,Math.PI])t.at(0,0,0,0,()=>e(0,.079,0,.035,.126,.017,C,v),0,g);n(0,0,.023,.103,.094,.046,H,.026),e(0,0,.025,.04,.019,.004,ge),e(0,.146,0,.024,.036,.038,ge)},-.32),i(.245,1.155,.236,.054,.047,V,Q,.036),i(.245,1.208,.236,.012,.099,C),r(.245,1.271,.236,.069,.072,.069,s,.033);for(const g of[.181,.265])t.at(g,1.032,.339,0,()=>{i(0,0,0,.033,.025,V),i(0,.015,0,.025,.014,g>.2?yt:Ft,xe)},Z)}function I4(){const t=document.createElement("canvas");t.width=320,t.height=105;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,105);n.addColorStop(0,"#182459"),n.addColorStop(.55,"#ca416c"),n.addColorStop(1,"#ff9848"),e.fillStyle=n,e.fillRect(0,0,320,105),e.fillStyle="#ffdf87";for(let i=-34;i<=34;i++){const r=Math.round(Math.sqrt(1156-i*i));(i<0||i%6>1)&&e.fillRect(210-r,63+i,r*2,1)}for(let i=0;i<320;i++){const r=Math.round(13+8*Math.cos(i*.037)+6*Math.sin(i*.09)+3*Math.sin(i*.37));e.fillStyle="#70416f",e.fillRect(i,105-r,1,r)}for(let i=0;i<65;i++){const r=Math.floor(4+17*i%31*Math.abs(i/32-1));e.fillStyle="#231e46",e.fillRect(i*5,105-r,5,r),e.fillStyle=i%3?"#f4775f":"#6fdedf";for(let s=109-r;s<104;s+=5)e.fillRect(i*5+1,s,2,1)}return t}function Zf(t,e,n){const i=Math.sin(n*.74);t.drawImage(e,0,0);const r=(o,a,l,c)=>{t.fillStyle=c,t.fillRect(o,105+a,l,1)};for(let o=0;o<135;o++){const a=(o+3)/138,l=Math.round(160+56*i*(1-a)**2),c=Math.round(251*a),f=Math.floor(4/a-n*12);r(0,o,320,f%2?"#352547":"#43264e"),r(l-c,o,2*c,f%2?"#27294a":"#292c50");const d=1+Math.floor(4*a);for(const u of[-1,1])r(l+u*c,o,d*3,f%2?"#f64973":"#ffbe8f"),r(l+u*(c+d*7),o,d,"#45d8e1"),f%2&&r(l+u*Math.round(c/3),o,d,"#aaa5c3")}t.save(),t.translate(160-Math.round(13*i),183);const s=(o,a,l,c)=>{t.fillStyle=c,t.fillRect(-o/2,a,o,l)};s(112,13,7,"#101630");for(const o of[-45,30])t.fillRect(o,0,15,22);s(58,-26,13,"#ff6351"),s(66,-22,11,"#e64148"),s(54,-23,4,"#251c40"),s(60,-19,9,"#35294e"),s(80,-13,27,"#b02746"),s(94,-7,17,"#f4454d"),s(88,-3,11,"#521937"),s(90,11,5,"#291934"),s(96,-14,4,"#fd754c"),s(100,-15,2,"#ffc892"),t.fillStyle="#ffcf88";for(const o of[-41,-26,14,29])t.fillRect(o,-1,12,5);s(16,4,7,"#ebdfb3"),t.restore(),t.font="bold 14px monospace",t.fillStyle="#fff1bc",t.fillText("STAGE  04",12,21),t.fillText("HI  083450",224,21),n%2<1.58&&t.fillText("DEMO  RUN",122,229),t.fillStyle="#0e103b33";for(let o=0;o<240;o+=2)t.fillRect(0,o,320,1)}function D4(t,e){const n=document.createElement("canvas");n.width=320,n.height=240;const i=n.getContext("2d"),r=I4();Zf(i,r,0);const s=new Ia(n);s.magFilter=cn,s.colorSpace=mn;const o=new Yt(new Jt(li.w,li.h),new _s({map:s}));o.position.copy(ju),o.rotation.y=Math.PI,t.add(o);let a=0;const l=new U;e&&(o.onBeforeRender=(c,f,d)=>{const u=Math.floor(performance.now()*.018);u!==a&&(l.copy(d.position).sub(t.position).sub(o.position),!(l.z>=0||l.lengthSq()>64)&&(a=u,Zf(i,r,a/18),s.needsUpdate=!0))})}function N4(t){const n=[[-.151,-.324],[-.148,-.178],[-.149,-.061],[-.125,-.013],[-.083,.004],[.026,.005],[.104,.003],[.144,-.013],[.177,-.052],[.182,-.128],[.19,-.272],[.206,-.384]],i=new Jt(1,1,24,n.length-1),r=i.attributes.position;for(let s=0;s<r.count;s++){const[o,a]=n[Math.floor(s/25)],l=r.getX(s)*.619,c=.011*Math.cos(49*l+3*a)+.005*Math.sin(87*l-2*a);r.setXYZ(s,l+a*.064,a+.03*l+Math.max(0,c),o+Math.sign(o)*c)}i.computeVertexNormals(),t.shape(i,0,0,0,2577234,Oe),t.tube([[-.089,-.017,-.151],[-.097,.042,-.07],[.009,.049,-.025],[.105,.031,-.08],[.096,-.023,-.148]],.021,1586742,Oe),t.tube([[.23,-.221,-.182],[.253,-.007,-.115],[.246,.038,.039],[.277,-.039,.157],[.278,-.219,.225],[.144,-.381,.282],[.032,-.457,.443]],.06,2577234,Oe),t.tube([[-.204,-.224,-.179],[-.261,-.033,-.169],[-.273,.028,.012],[-.293,-.074,.195],[-.247,-.288,.238]],.058,2577234,Oe),t.tube([[.016,-.033,.176],[.008,-.145,.202],[-.009,-.377,.224]],.005,Gt,v),t.at(.052,-.443,.421,-.52,()=>{t.drum(0,0,0,.059,.075,1518897,Oe),t.drum(0,.035,0,.06,.013,ge,Oe)},-1.19),t.panel(-.124,-.178,.207,.127,.115,.014,3433053,.012,Oe),t.box(-.124,-.133,.212,.13,.031,.012,1852737,Oe),t.box(-.09,-.135,.22,.038,.013,.005,ge,Oe)}const U4=(t,e,n)=>{t.scale(e/420,n/280),t.fillStyle="#eee1c2",t.fillRect(0,0,420,280),t.fillStyle="#1a2c36",t.fillRect(0,0,207,280),t.fillStyle="#c53520",t.fillRect(218,12,192,8),t.fillStyle="#fda945",t.font="italic 900 44px Arial",t.fillText("CHICANE",9,50,184),t.fillStyle="#f7eac9",t.font="bold 13px Arial",t.fillText("ENDURANCE SPECIAL",12,70);for(let i=0;i<8;i++)t.fillRect(0,124+i*9,128-i*11,3);t.fillStyle="#e54123",t.beginPath();for(const[i,r]of[[13,184],[23,153],[92,132],[113,109],[147,106],[173,128],[194,137],[194,181]])t.lineTo(i,r);t.fill(),t.fillStyle="#132437",t.fillRect(106,119,43,13),t.fillStyle="#cee3dd",t.fillRect(130,115,12,59),t.fillRect(155,106,43,7);for(const i of[52,163])for(const r of[25,14,7])t.fillStyle=r===14?"#d6a852":"#0d131d",t.beginPath(),t.arc(i,178,r,0,7),t.fill();t.fillStyle="#efe5cd",t.font="italic 900 34px Arial",t.fillText("24 HOURS",12,255),t.fillStyle="#202630",t.fillText("AFTER DARK",219,56,191),t.strokeStyle="#ba3726",t.lineWidth=6,t.beginPath(),t.moveTo(232,128),t.bezierCurveTo(226,92,353,125,340,86),t.bezierCurveTo(395,49,451,169,330,132),t.lineTo(255,148),t.closePath(),t.stroke();for(let i=0;i<2;i++)for(let r=0;r<15;r++)t.fillRect(222+i*96,171+6*r,r%5?84:59,2);t.fillStyle="#070e1833",t.fillRect(207,0,6,280)};function F4(t){const{box:e,soft:n,drum:i}=t;t.at(-.051,0,-.083,-Z+.13,()=>{const[r,s,o,a]=t.reserve(U4,.51,.34,224);for(const l of[-1,1])t.at(0,.009,0,0,()=>{e(l*.128,0,0,.256,.013,.34,14930350),t.at(l*.128,.007,0,0,()=>t.shape(new Jt(.256,.34),0,0,0,16777215,Ma,1,1,1,[r+(l+1)*o/4,s,o/2,a]),-Z)},0,l*.047)}),t.at(.165,0,-.457,0,()=>{i(0,.003,0,.067,.006,H,Q),i(0,.087,0,.044,.146,11285032),i(0,.161,0,.044,.012,C,v,.037),i(0,.168,0,.037,.004,Xe),i(0,.075,0,.0446,.025,Rt),i(0,.103,0,.0446,.009,ge),i(0,.171,.015,.011,.002,V),t.shape(new vt(.036,.0024,5,22).rotateX(Z),0,.171,0,C,v),t.shape(new vt(.009,.0027,5,12).rotateX(Z),0,.173,-.009,H,v)}),t.at(-.197,0,-.51,.97,()=>{n(0,.013,0,.065,.026,.217,H,.012,Q,1),i(0,.027,-.039,.023,.006,C),i(0,.031,-.039,.014,.004,V);for(const r of[-.014,.014])for(let s=0;s<4;s++)e(r,.027,.012+s*.022,.017,.006,.01,Xe);e(-.014,.027,-.083,.016,.006,.009,We)})}const ed=(t,e,n)=>{t.scale(e/480,n/264);const i=t.createLinearGradient(0,0,0,264);for(const[r,s]of[[0,"#081729"],[.41,"#32526a"],[.62,"#d48167"],[.66,"#324d60"],[1,"#07111e"]])i.addColorStop(r,s);t.fillStyle=i,t.fillRect(0,0,480,264),t.fillStyle="#ffdeb1",t.beginPath(),t.arc(337,90,36,0,7),t.fill();for(let r=0;r<79;r++){const s=r*6.2,o=154-r*37%55*(.5+.6*Math.cos(r*.21)**2);t.fillStyle=r%2?"#172939":"#263649",t.fillRect(s,o,9,174-o),r%11===0&&t.fillRect(s+3,o-28,2,28),t.fillStyle=r%3?"#73c9c6":"#ffb17b";for(let a=o+4;a<168;a+=9)t.fillRect(s+2,a,4,2);for(let a=0;a<4;a++)t.fillRect(s+Math.sin(a*r)*8,175+(r+a*17)%41,a+2,1)}t.strokeStyle="#061629",t.lineWidth=4,t.beginPath(),t.moveTo(0,58),t.quadraticCurveTo(121,181,225,54),t.quadraticCurveTo(370,182,480,101),t.stroke(),t.fillStyle="#081420",t.fillRect(218,38,12,140),t.fillRect(0,135,480,9);for(let r=0;r<41;r++)t.fillStyle=r%4?"#f8b371":"#fa6449",t.fillRect(r*12,133,3,2);t.fillStyle="#d4e0dd",t.font="italic bold 28px sans-serif",t.fillText("Night Express",20,43),t.font="bold 11px sans-serif",t.fillText("LIVE AT THE MERIDIAN",23,61);for(let r=0;r<103;r++)t.fillRect(21+r*4.26,237,2,2+7*Math.sin(r*1.7)**2);t.fillStyle="#ed835a",t.fillRect(21,237,163,3)};function O4(t){const{box:e,panel:n,drum:i}=t;n(0,.033,.071,.343,.039,.142,We,.012),n(.036,.062,.059,.169,.046,.118,1582385,.02,v),e(.038,.085,0,.104,.008,.112,We),e(-.106,.054,0,.132,.004,.026,Rt);for(const r of[-1,1]){e(.139,.068,r*.044,.008,.058,.005,N),e(-.172,.039,r*.05,.005,.012,.026,Rt);for(const s of[-.105,.109])t.at(s,.031,r*.066,0,()=>{i(0,0,0,.031,.029,V,Q),i(0,r*.015,0,.018,.004,Gt)},Z)}e(.148,.096,0,.039,.006,.161,H)}function z4(t){const{box:e,panel:n,drum:i}=t;for(const r of[-.65,.65])e(r,.315,-.27,.081,.246,.177,N,v),e(r,.722,-.142,.042,.558,.045,H,v);n(0,.318,.179,1.676,.246,.403,ie,.026,v),e(0,.444,0,1.699,.032,.453,7816497,pi);for(const r of[-.538,0,.538])n(r,.32,.187,.529,.192,.043,H,.012),e(r,.393,.193,.293,.013,.016,C,v);n(0,1.123,-.097,1.639,.918,.024,V,.014,v),t.print(0,1.123,-.095,1.6,.88,ed,384,!0),e(.764,.674,-.094,.013,.006,.005,Ft,xe);for(const r of[-1,1])t.at(1.012*r,0,0,0,()=>{n(0,.607,.176,.287,1.124,.354,H,.023,v),e(0,.047,0,.319,.061,.418,V,Q);for(const s of[.303,.608,.932])t.at(0,s,.183,0,()=>{const o=s>.8?.057:.107;i(0,0,0,o,.026,C),i(0,.016,0,o*.94,.016,V,Q),i(0,.025,0,o*.58,.017,N,v,o*.31),i(0,.035,0,o*.31,.012,s>.8?Gt:H)},Z);e(0,.115,.178,.087,.014,.006,Gt)});t.at(-.264,.469,.089,.13,()=>{e(0,0,0,.438,.018,.197,H),O4(t)}),n(.468,.512,.142,.453,.097,.269,V,.009),e(.391,.512,.144,.188,.015,.007,N),e(.639,.512,.145,.014,.008,.006,yt,xe)}const Ks="#081922",Ta="#e0eee5",Ei="#6ed4d1",Wn="#ffad53",Qr="#284550";function gn(t,e,n,i,r=17,s=Ta){t.fillStyle=s,t.font=En(r),t.fillText(i,e,n)}function Aa(t,e,n,i,r,s=1.5){t.strokeStyle=r,t.lineWidth=s,t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.stroke()}const B4=(t,e,n)=>{t.scale(e/480,n/260),t.fillStyle=Ks,t.fillRect(0,0,480,260),t.save(),t.beginPath(),t.rect(0,0,314,260),t.clip();const i=t.createRadialGradient(170,128,20,170,128,190);i.addColorStop(0,"#165271"),i.addColorStop(1,"#0c2330"),t.fillStyle=i,t.fillRect(0,0,314,260);const r=new Path2D("M46 22L68 14 57 37 87 33 76 54 62 68 88 66 97 79 82 104 110 118 104 130 122 143 116 157 142 164 145 178 125 192 142 198 114 207 82 205 42 225 56 204 77 193 41 192 62 170 52 156 81 150 82 121 65 116 48 128 49 102 61 98 35 93 43 69 29 77Z M-8 103L13 93 35 103 48 126 25 136 23 169 -9 185Z M218 -5L208 12 225 18 203 24 218 33 207 47 227 62 254 49 266 31 275 51 265 71 276 87 285 90 303 69 324 75 324 -5Z M274 92L252 82 260 64 239 78 239 112 253 119 249 139 221 144 206 141 184 152 175 188 147 206 130 222 77 239 24 241 44 268 325 268 325 98 301 108 289 120 269 109Z");t.fillStyle="#387d87",t.fill(r),t.strokeStyle="#8bced0",t.lineWidth=1.6,t.stroke(r),t.fillStyle="#a0ece226";for(let o=13;o<314;o+=30)t.fillRect(o,0,1,260);for(let o=15;o<260;o+=36)t.fillRect(0,o,314,1);for(const[o,a]of[[91,131],[122,185],[68,116],[193,172],[262,113],[111,80]])t.fillStyle=Ta,t.fillRect(o-2,a-2,4,4);const s=new Path2D("M-10 180 Q170 77 334 174");t.lineWidth=3,t.strokeStyle=Wn,t.stroke(s),Aa(t,170,127,66,"#9cfcff69"),Aa(t,170,127,15,Ta,2.5),t.fillStyle=Wn,t.fill(new Path2D("M160 127L177 120 174 127 177 134Z")),t.fillStyle=Ks,t.fillRect(0,0,146,34),gn(t,10,24,"NORTH SEA",20),t.restore(),t.fillStyle=Wn,t.fillRect(330,18,132,31),gn(t,347,41,"REPLAY",21,Ks),gn(t,330,78,"04:23 UTC",21),gn(t,330,115,"LAT",15,Ei),gn(t,330,143,"54.5° N",26),gn(t,330,176,"LON",15,Ei),gn(t,330,204,"004.0° E",26);for(let o=0;o<19;o++)t.fillStyle=o<11?Wn:Qr,t.fillRect(331+o*7,231,4,o%3?9:16)},H4=(t,e,n)=>{t.scale(e/480,n/260),t.fillStyle=Ks,t.fillRect(0,0,480,260),t.save(),t.translate(139,130);for(let i=1;i<=4;i++)Aa(t,0,0,i*25,i===4?Ei:Qr);for(let i=0;i<48;i++)t.fillStyle=i%4?Qr:Ei,t.fillRect(-1,-113,2,i%4?5:10),i%6===0&&(t.fillStyle=Qr,t.fillRect(-1,-98,2,98)),t.rotate(Math.PI/24);t.save(),t.rotate(28.4*Math.PI/180),t.fillStyle="#5ce7db40",t.beginPath(),t.moveTo(0,0),t.arc(0,0,99,-1.81,-1.33),t.fill(),t.fillStyle=Ei,t.fillRect(-1,-99,2,99),Aa(t,0,-26,11,Wn,4),t.restore(),t.restore(),gn(t,279,43,"ANTENNA",21,Ei),gn(t,279,62,"REPLAY",14,Wn),gn(t,279,89,"AZ",17),gn(t,325,91,"028.4°",28),gn(t,279,132,"EL",17),gn(t,325,134,"+66.8°",28),gn(t,279,188,"SIGNAL",16,Wn);for(let i=0;i<17;i++)t.fillStyle=i>13?Qr:i>10?Wn:Ei,t.fillRect(279+10*i,221-i,7,12+i)},G4=(t,e,n)=>{t.scale(e/240,n/430),t.fillStyle=Ks,t.fillRect(0,0,240,430),gn(t,15,34,"PASS LOG",24),gn(t,182,32,"UTC",17,Ei);for(let i=0;i<70;i++){const r=16+i*3,s=Math.exp(-.088*(i-28)**2),o=18+Math.sin(i*2.3)*10+76*s;t.fillStyle=i===28?Wn:Ei,t.fillRect(r,146-o,2,o);for(let a=0;a<24;a++)t.fillStyle=s>.7?Wn:"#57cadb",t.globalAlpha=.09+.21*(1+Math.sin(i*16.3+a*a*4.7))+s*.48,t.fillRect(r,151+a*3,3,3)}t.globalAlpha=1;for(const[i,r]of["04:18   ACQUIRE","04:19   LOCK","04:23   UPLINK","04:31   SYNC"].entries()){const s=263+40*i;t.fillStyle=i===2?Wn:Qr,t.fillRect(15,s-16,5,18),gn(t,32,s,r,19,i===2?Wn:Ta)}},td=[Tt.width-4.235,1.96,.349],nd={x:-.422,y:.129,z:-.081,face:.091,w:.667,h:.154};function V4(t,e){const{x:n,y:i,z:r,face:s,w:o,h:a}=nd,l=Wi,c=document.createElement("canvas");c.width=544,c.height=126;const f=c.getContext("2d"),d=new Ia(c);d.colorSpace=mn;const u=new Yt(new Jt(o,a),new _s({map:d}));u.name="Duty clock",u.position.set(l.x+l.w/2+n,l.h+i,l.z+l.d/2+r+s),t.add(u);let h=-1;function g(){const x=e();if(x!==h){h=x,f.fillStyle="#101516",f.fillRect(0,0,544,126),f.textAlign="center";for(let p=0;p<2;p++){const m=(x+p*9*60)%1440,_=p*272,y=String(Math.floor(m/60)).padStart(2,"0")+String(m%60).padStart(2,"0");f.font="bold 23px Arial, sans-serif",f.fillStyle=p?"#ffc784":"#9adcd7",f.fillText(p?"TOKYO":"UTC",_+136,26),f.font="bold 78px Arial, sans-serif";for(let S=0;S<4;S++){const E=_+43+S*58+(S>1?12:0);f.fillStyle="#30393c",f.fillRect(E-27,35,54,83),f.fillStyle="#222a2d",f.fillRect(E-27,77,54,41),f.fillStyle="#f5e7c8",f.fillText(y[S],E,104),f.fillStyle="#111719",f.fillRect(E-27,75,54,3)}f.fillStyle="#dac29e";for(const S of[60,90])f.fillRect(_+132,S,8,8)}d.needsUpdate=!0}}u.onBeforeRender=g}function W4(t,e){let n=0,i=NaN;V4(t,()=>n);const r=new La(new wn(1,1,1).translate(0,.445,0),new _s({toneMapped:!1}),3);r.name="UTC clock hands",r.position.set(...td),r.position.z+=.123,r.boundingSphere=new Ar(new U,.27),r.instanceMatrix.setUsage(a1),r.setColorAt(0,new ct(16772304)),r.setColorAt(1,new ct(16772304)),r.setColorAt(2,new ct(16744529)),e.add(r);const s=new bt,o=new U;function a(l,c,f,d){s.makeRotationZ(-c*Math.PI*2),s.scale(o.set(f,d,.005)),s.setPosition(0,0,(l-1)*.008),r.setMatrixAt(l,s)}return l=>{if(l===i)return;i=l;const c=(l%86400+86400)%86400;n=Math.floor(c/60),a(0,c/43200,.019,.141),a(1,c/3600,.013,.212),a(2,c/60,.005,.254),r.instanceMatrix.needsUpdate=!0}}const X4=new Set([sd,rd,od,id]),k4={walls:[[rd,...td,0],[Z4,2.29,.691,.255,0]],trunk:[[sd,-.157,.003,.021,-.082]],desk:[[J4,.95,0,-.012,-.41]],returnDesk:[[od,-1.136,0,-.013,.14]],toolRail:[[id,.756,1.763,.076,0],[Y4,-.619,1.181,.003,0]],coffee:[[$4,.157,0,.405,-Z]],media:[[Q4,.443,.56,.025,0]],cabinet:[[j4,.443,0,.028,0]]};function Yi(t,e){for(const[n,i,r,s,o]of k4[e])X4.has(n)&&t.at(i,r,s,o,()=>n(t))}const q4=(t,e,n)=>{t.scale(e/160,n/160),t.translate(80,80),t.fillStyle="#d7cea9",t.beginPath(),t.arc(0,0,80,0,7),t.fill(),t.fillStyle="#26363b",t.font="bold 15px sans-serif",t.textAlign="center",t.fillText("bar",0,42);for(let i=-20;i<=20;i++)t.save(),t.rotate(i*.112),t.fillStyle=i>12?"#b92c14":"#25353b",t.fillRect(-1.5,-71,3,i%5===0?15:7),i%5===0&&t.fillText(String((i+20)/5),0,-38),t.restore()};function id(t){t.panel(0,0,.032,.664,.367,.058,N,.044,v);for(const e of[-1,1])t.at(.156*e,0,.034,0,()=>{t.at(0,0,.018,0,()=>{t.drum(0,0,0,.146,.044,V),t.drum(0,.023,0,.136,.008,Gt)},Z),t.print(0,0,.047,.252,.252,q4,128),t.at(0,0,.055,0,()=>t.box(0,.042,0,.007,.132,.006,We),0,e*.69),t.at(0,0,.056,0,()=>t.drum(0,0,0,.015,.011,C),Z),t.tube([[0,-.112,.016],[0,-.22,.016],[.066*e,-.286,.016],[.066*e,-.306,-.077]],.016,V),t.drum(0,-.176,.016,.031,.068,Gt)})}function Y4(t){const{box:e,panel:n,drum:i}=t;e(0,0,.129,.683,.034,.251,N,v);for(const r of[-1,1])t.at(r*.161,0,.123,0,()=>{const s=r===1?We:Zi;e(0,.04,0,.302,.044,.214,s);for(const o of[-1,1])e(.144*o,.112,0,.014,.144,.212,s);e(0,.12,-.099,.292,.182,.02,s),n(0,.074,.118,.291,.077,.018,s,.012),e(0,.081,.119,.122,.034,.004,Xe);for(let o=0;o<4;o++){const a=(o-1.5)*.065;i(a,.103,-.011,.026,.082,C),i(a,.148,-.011,.02,.013,o%2?H:Gt)}})}function Z4(t){const{box:e,panel:n}=t;n(0,0,.031,1.535,.694,.059,H,.055,v);for(let i=-1;i<=1;i++)n(i*.441,-.019,.113,.42,.443-i*.061,.1,i===0?7758658:4740955,.048,Oe),e(i*.441,.113-i*.032,.125,.362,.082,.034,3160375,Oe),e(i*.441,.084-i*.032,.145,.051,.086,.021,C);for(const i of[-1,1]){e(0,i*.295,.068,1.424,.034,.072,C,v);for(let r=-3;r<=3;r++){const s=r*.194;t.tube([[s-.097*i,-.296,.083],[s-.076*i,-.238,.151],[s,0,.168],[s+.076*i,.238,.151],[s+.097*i,.296,.083]],.009,V)}}for(let i=-3;i<=3;i++)e(i*.194,0,.169,.034,.029,.022,i===0?ge:N)}function rd(t){t.lightAnchor("clockGlow",0,0,.157),t.at(0,0,.046,0,()=>{t.drum(0,0,0,.316,.093,N),t.drum(0,.048,0,.303,.013,V)},Z),t.shape(new vt(.288,.008,6,48),0,0,.104,16745553,xe);for(let e=0;e<12;e++)t.at(0,0,.106,0,()=>{t.box(0,.231,0,.013,e%3?.028:.06,.009,e%3?Xe:yt,xe)},0,e*Math.PI/6);t.print(0,-.116,.103,.083,.03,Bn("UTC"),64),t.at(0,0,.135,0,()=>t.drum(0,0,0,.018,.016,Gt),Z)}const K4=(t,e,n)=>{t.scale(e/320,n/192),t.fillStyle="#d6c8a2",t.fillRect(0,0,320,192),t.fillStyle="#7099a2",t.beginPath(),t.moveTo(0,0),t.lineTo(97,0),t.bezierCurveTo(35,84,164,103,154,192),t.lineTo(0,192),t.fill();for(let i=0;i<23;i++){const r=135+i*19%160,s=i*41%184;t.fillStyle="#95a37d",t.beginPath(),t.moveTo(r-13,s+9),t.lineTo(r,s-13),t.lineTo(r+10,s+9),t.fill()}t.lineWidth=5,t.strokeStyle="#b73320",t.beginPath(),t.moveTo(171,193),t.bezierCurveTo(192,125,104,138,129,86),t.bezierCurveTo(199,57,235,85,246,0),t.stroke(),t.fillStyle="#1e3837",t.font="bold 19px sans-serif",t.fillText("SIERRA",22,33);for(const[i,r]of[[179,155],[124,95],[204,64],[240,27]])t.beginPath(),t.arc(i,r,5,0,7),t.fill(),t.fillRect(i+9,r-2,33,4);t.fillStyle="#422d2233",t.fillRect(105,0,6,192),t.fillRect(0,92,320,4),t.fillStyle="#fff6ce99",t.fillRect(211,0,6,192)};function sd(t){t.box(0,0,0,.339,.006,.208,Xe),t.at(0,.004,0,0,()=>t.print(0,0,0,.338,.207,K4,208),-Z)}function od(t){const{box:e,drum:n,panel:i}=t;i(0,.081,.113,.392,.162,.229,8405543,.017,pi),i(0,.083,.119,.361,.134,.017,ie,.011,v),Lt(t,-.093,.083,.126,.153,.106,5),e(.077,.11,.126,.145,.031,.005,yt,xe);for(let r=0;r<12;r++)e(.013+r*.011,.115,.13,.003,r%3?.011:.018,.004,H);for(const r of[.036,.121])t.at(r,.052,.142,0,()=>n(0,0,0,.024,.031,Gt),Z);for(const r of[-.133,-.058,.017]){n(r,.176,-.021,.032,.029,N),n(r,.222,-.021,.025,.067,12941366,xe,.021),n(r,.262,-.021,.021,.016,C);for(const s of[-1,1])e(r+.017*s,.22,.002,.005,.082,.005,H)}e(.115,.212,-.034,.107,.104,.115,H,v),e(.1,.112,.132,.004,.026,.003,We),t.at(-.093,.153,.124,0,()=>e(0,0,0,.082,.021,.008,14202224,Oe),0,-.075),t.at(.158,.266,-.067,0,()=>{n(0,.009,0,.018,.023,Gt),t.at(0,.019,0,0,()=>{n(0,.081,0,.007,.162,C),n(0,.238,0,.004,.162,Xe),n(0,.32,0,.007,.016,We)},-.16,-.32)}),t.lightAnchor("radioGlow",-.056,.234,.024),t.tube([[-.171,.086,-.101],[-.171,.02,-.176],[-.061,.012,-.214],[.138,.02,-.267]],.006,V)}function J4(t){const{box:e,drum:n}=t;n(0,.017,0,.115,.034,Zi,v,.092),e(0,.118,-.028,.038,.196,.039,N,v),t.at(0,.245,0,0,()=>{t.at(0,0,0,0,()=>{n(0,-.062,0,.06,.118,Zi),n(0,.058,0,.036,.025,Gt)},Z);const i=new ri(.5,10,6);for(let r=0;r<4;r++)t.at(0,0,0,0,()=>{t.shape(i,.009,.065,0,6855566,v,.077,.136,.016)},.14,r*Z);for(const r of[.062,.102,.142])t.shape(new vt(r,.004,5,28),0,0,.052,C,v);t.shape(new vt(.142,.009,6,32),0,0,.006,Zi,v);for(let r=0;r<12;r++)t.at(0,0,0,0,()=>{e(0,.085,.057,.004,.118,.004,C,v),e(0,.142,.035,.004,.005,.052,C,v)},0,r*Math.PI/6)},-.107)}function $4(t){const{box:e,drum:n,panel:i}=t;t.lightAnchor("growGlow",0,.419,.011),i(0,.07,.135,.657,.14,.273,Rt,.025),i(0,.137,.131,.651,.032,.263,ie,.011,v);for(const o of[-1,1])e(.301*o,.297,-.079,.024,.339,.032,C,v),e(.301*o,.457,0,.024,.03,.204,C,v);e(0,.469,0,.67,.047,.172,ie,v),e(0,.44,0,.604,.014,.139,16766202,xe),e(-.201,.069,.138,.174,.021,.007,H),e(-.23,.069,.142,.106,.011,.003,Ft,xe);const r=new Jt(1,1,4,7),s=r.attributes.position;for(let o=0;o<s.count;o++){const a=s.getX(o),l=s.getY(o)+.5;s.setXYZ(o,a*Math.sin(l*Math.PI)**.65,l,-.27*l*l+.45*a*a)}r.computeVertexNormals();for(const o of[-.21,0,.21]){n(o,.155,0,.076,.035,H,Q,.084),n(o,.174,0,.064,.009,4863265);for(let a=0;a<11;a++)t.at(o,.167,0,a*2.4+o*5,()=>{const l=.177-.006*a+.012*Math.sin(a*5+o);t.shape(r,0,0,0,[6198069,8299322,5079083,4223800][a%4],Oe,.09,l,.114)},-.11-a*.092)}}function Q4(t){const{box:e,panel:n}=t;n(0,.04,.097,.324,.079,.2,Xe,.015),n(0,.048,.103,.29,.035,.013,H,.006),e(.072,.049,.111,.083,.006,.006,Ft,xe),e(-.093,.052,.11,.038,.013,.008,We),e(0,.084,-.022,.184,.006,.025,V);for(let i=0;i<6;i++)e(.127,.084,-.047+i*.018,.028,.005,.006,N);t.at(-.321,-.099,.089,-.18,()=>{t.soft(0,.023,0,.183,.044,.092,ie,.02,Q,1);for(const i of[-1,1])t.soft(i*.071,.02,.033,.043,.039,.08,ie,.019,Q,1);for(const i of[0,Z])t.at(-.047,.048,-.005,i,()=>e(0,0,0,.042,.009,.014,Xe));for(const i of[.041,.069])t.drum(i,.048,-.007,.009,.012,i>.05?We:ge)}),t.tube([[-.094,.047,.113],[-.189,-.09,.142],[-.291,-.094,-.005],[-.316,-.075,.048]],.005,V)}function j4(t){const{box:e,drum:n}=t;t.lightAnchor("lanternGlow",0,.165,0),n(0,.032,0,.098,.065,Zi),n(0,.081,0,.083,.04,C,v,.062),n(0,.165,0,.059,.15,16762755,xe);for(const i of[-1,1])e(i*.077,.163,0,.009,.196,.012,N,v);n(0,.256,0,.098,.047,Zi,v,.056),n(0,.286,0,.029,.021,H),t.tube([[-.078,.233,0],[-.095,.311,0],[0,.365,0],[.095,.311,0],[.078,.233,0]],.005,C,v)}const ad=9590071,Ra=13158843;function ld(t,e,n,i,r){const{box:s,panel:o}=t;s(0,n-.027,0,e,.054,i,ad,pi),s(0,n-.065,0,e-.024,.022,i-.027,V,Q),s(0,n-.095,-.26,e-.104,.052,.109,ie,v);const a=.46+(r<0?i:0),l=e-a;o(r*a/2,n-.059,i/2+.003,l-.014,.082,.086,ie,.022,v),s(r*a/2,n-.039,i/2+.005,l-.123,.011,.009,C,v);const c=r*(e/2-.048);t.at(c,0,0,r*Z,()=>{o(0,n-.046,.052,i+.01,.102,.098,Ra,.032),o(-r*.248,n-.046,.055,.134,.048,.009,ie,.011,v),s(-r*.268,n-.047,.058,.053,.019,.008,ge)});const f=e-.12;t.at(0,n,-i/2+.047,0,()=>{o(0,.037,.041,f,.074,.082,H,.016,v),s(0,.063,.044,f-.08,.009,.012,C,v);for(const d of[-1,1])o(d*(f/2-.083),.038,.049,.075,.059,.022,N,.011,v)})}function e_(t,e){for(const n of[-1,1])t.at(e,.352,n*.263,0,()=>t.box(0,0,0,.051,.662,.049,ie,v),-n*.189);t.box(e,.046,0,.093,.06,.713,V,Q),t.box(e,.241,0,.042,.03,.546,C,v)}function cd(t,e,n,i){const{box:r,panel:s}=t;t.at(e,0,0,0,()=>{s(0,.048,.277,n-.076,.094,.57,V,.029,Q),s(0,.373,.269,n-.066,.588,.571,ie,.047,v),s(0,.654,.292,n-.019,.043,.599,N,.016,v);const o=n-.137,a=.505/i;for(let l=0;l<i;l++){const c=.112+(l+.5)*a;s(0,c,.29,o,a-.013,.036,l===0?6830130:9978678,.028);const f=Math.min(.324,o*.56);s(0,c+.022,.294,f+.053,.067,.013,V,.018,Q),s(0,c+.038,.313,f,.027,.026,C,.009,v),r(f*.38,c+.038,.314,.037,.015,.005,ge),l===0&&r(0,c-.047,.294,o*.61,.009,.009,H)}for(const l of[-1,1]){const c=l*(n/2-.034);t.at(c,.365,.306,0,()=>{s(0,0,.035,.067,.588,.143,Ra,.022),s(0,-.164,.039,.03,.146,.012,ie,.009,v),r(0,-.19,.042,.018,.042,.009,ge)},-.112),t.at(c,0,-.017,l*Z,()=>{s(0,.362,.037,.547,.554,.061,Ra,.076),s(0,.366,.042,.466,.461,.013,N,.067,v),s(0,.366,.044,.444,.439,.009,11909033,.063),Lt(t,0,.245,.058,.254,.083,3)})}})}function fd(t){const{panel:e,box:n,drum:i}=t;n(0,.01,0,.178,.02,.146,V,Q),e(0,.154,.084,.2,.272,.168,ie,.02,v),e(0,.154,.089,.182,.254,.014,H,.016);for(const[r,s]of[[.116,.074],[.235,.034]])t.at(0,r,.09,0,()=>{i(0,0,0,s,.012,V,Q),i(0,.007,0,s*.876,.007,s>.06?12620624:N),i(0,.014,0,s*.45,.013,H,Q,s*.32)},Z),t.shape(new vt(s*.87,.005,5,24),0,r,.099,V,Q);n(.065,.25,.091,.009,.006,.004,Ft,xe),t.tube([[-.04,.096,-.078],[-.05,.063,-.114],[0,.039,-.204]],.005,V)}function t_(t){const e=new vt(.109,.015,8,24,Math.PI);t.at(0,.015,0,0,()=>t.shape(e,0,0,0,H,Vn),-Z);const n=new vt(.043,.013,8,24);for(const i of[-1,1])t.tube([[i*.109,.015,0],[i*.109,.036,.012],[i*.09,.04,.036]],.008,C,v),t.at(i*.082,0,.066,0,()=>{t.at(0,.013,0,0,()=>t.shape(n,0,0,0,V,Vn),-Z),t.drum(0,.034,0,.054,.022,ie,v,.05),t.drum(0,.047,0,.048,.006,We),t.drum(0,.057,0,.046,.015,N,v,.039),t.drum(0,.065,0,.03,.003,H,Q)})}function n_(t){const{x:e,y:n,z:i,face:r,w:s,h:o}=nd;Yi(t,"returnDesk"),t.at(.165,0,-.11,.15,()=>fd(t)),t.at(-.174,0,.189,-.26,()=>t_(t)),t.at(e,n,i,0,()=>{for(const a of[-1,1])t.box(a*.26,-.115,0,.076,.028,.142,V,Q),t.box(a*.345,.002,0,.036,.204,.172,N,v);t.panel(0,0,r-.009,s+.058,o+.052,.165,12303018,.023,v),t.panel(0,0,r-.002,s+.016,o+.014,.021,V,.009),t.box(0,.103,0,.112,.021,.068,We),t.box(.269,.09,.084,.066,.008,.01,ge)}),t.at(-.619,.006,.187,-.145,()=>{t.box(.011,-.003,.006,.328,.15,.004,9597777),t.print(0,0,0,.32,.144,w4,192),t.box(-.104,.068,.003,.047,.015,.007,C,v)},-Z)}function i_(t){function i(r,s,o,a,l,c){t.at(r*.378,0,0,s,()=>t.at(r*o/2,0,0,0,()=>{Yu(t,o,a,l,o<a?160:320,c)}))}i(0,0,.74,.416,B4,"commsLight"),i(-1,.58,.326,.59,G4,"telemetryLight"),i(1,-.57,.74,.416,H4,"antennaLight")}function r_(t){const e=new Di;e.moveTo(0,0),e.lineTo(-.46,0),e.lineTo(0,.46),e.closePath();const n=new gi(e,{depth:.054,bevelEnabled:!1});t.shape(n.rotateX(Z),0,0,0,ad,pi),t.at(0,0,0,-Z/2,()=>{t.panel(0,-.053,.329,.648,.073,.033,ie,.018,v),t.box(0,-.039,.33,.56,.011,.005,C,v),t.box(0,.004,.079,.784,.008,.287,3033417,Q),t.soft(-.084,.026,.088,.485,.036,.168,V,.013,Q,1);for(let i=0;i<5;i++)for(let r=-7;r<=7;r++)t.box(r*.031-.084,.048,.088+(i-2)*.031,.026,.012,.022,r===7?We:i===0?C:Xe);t.soft(.264,.03,.092,.07,.045,.11,C,.02)}),t.at(.19,0,-.19,-Z/2,()=>i_(t))}function s_(t,e,n,i){const{box:r}=t;ld(t,e,n,i,-1),t.at(0,n,0,0,()=>n_(t)),t.at(e/2-.047,n,.073,-Z,()=>{t.panel(0,.037,.041,i-.032,.074,.082,H,.016,v),r(0,.063,.044,i-.112,.009,.012,C,v)}),e_(t,e/2-i/2);const s=-e/2;cd(t,s+.626,1.065,2),t.at(e/2-i,n,i/2,0,()=>r_(t))}function o_(t){const{box:e,panel:n,drum:i}=t;for(const r of[-1,1])e(.229*r,.024,-.164,.073,.048,.17,V,Q);t.at(0,.152,-.072,0,()=>{n(0,0,-.007,.62,.224,.196,Ra,.034),n(0,0,.001,.586,.201,.031,ie,.022,v),n(0,0,.004,.551,.178,.012,H,.014);for(const r of[-1,1])n(.303*r,0,.038,.046,.227,.243,N,.017,v),e(.303*r,.063,.04,.029,.019,.009,ge),t.tube([[.298*r,-.067,.037],[.298*r,-.054,.076],[.298*r,.054,.076],[.298*r,.067,.037]],.009,C,v);for(let r=0;r<8;r++)e(-.18+.024*r,.112,-.111,.011,.003,.094,V);n(-.143,.028,.012,.211,.093,.016,V,.012),n(-.143,.028,.014,.194,.079,.006,16232018,.009,xe);for(let r=-7;r<=7;r++)t.at(-.143,-.103,.017,0,()=>{e(0,.146,0,.003,r%3?.009:.017,.003,r>4?We:H)},0,-r*.082);t.at(-.143,-.01,.019,0,()=>e(0,.034,0,.003,.07,.004,We),0,-.41);for(let r=0;r<5;r++){const s=-.225+.041*r;n(s,-.047,.023,.033,.033,.024,r===0?We:C,.005),r===1&&e(s,-.021,.012,.023,.005,.007,Ft,xe)}for(const[r,s,o]of[[.159,0,.072],[.014,-.041,.027],[.014,.042,.027]])t.at(r,s,.012,0,()=>{i(0,0,0,o,.016,C),i(0,.024,0,o*.84,.038,ie,Q),i(0,.045,0,o*.72,.01,N)},Z),t.at(r,s,.064,0,()=>e(0,o*.48,0,.005,o*.44,.006,yt),0,r>.1?.78:-.57);t.at(.238,-.057,.015,0,()=>i(0,0,0,.014,.037,Gt),Z)},-.17),t.tube([[.238,.094,-.039],[.235,.092,.013],[.153,.043,.028],[.142,.009,.118],[.19,.008,.17],[.245,.013,.153]],.005,V)}function a_(t){t.box(0,.013,0,.216,.022,.253,7882539,Vn),t.box(0,.029,0,.203,.013,.244,15061928);for(let e=0;e<8;e++)t.box(-.016,.036,-.081+e*.021,.129-e%3*.022,.001,.002,N),t.box(-.099,.032,-.092+e*.026,.019,.013,.007,C,v);t.at(.038,.043,.033,-.59,()=>{t.box(0,0,0,.012,.012,.155,ge),t.box(0,0,-.058,.013,.013,.042,N,v)})}function l_(t){t.drum(0,.014,0,.072,.026,N),t.tube([[0,.016,0],[0,.115,0],[.022,.155,.036]],.009,C,v),t.at(.023,.189,.042,-.39,()=>{t.soft(0,0,0,.075,.122,.06,ie,.025,Q,1);for(let e=0;e<5;e++)t.box(0,.036-e*.013,.03,.052,.005,.006,C,v);t.box(0,-.041,.032,.025,.013,.006,We)},.145)}function c_(t,e,n,i){ld(t,e,n,i,1),cd(t,e/2-.356,.572,3),t.tube([[-.612,n-.077,-.265],[-.415,.417,-.241],[.161,.364,-.267],[.434,.568,-.27]],.013,V),t.at(0,n,0,0,()=>{t.at(-.145,0,-.11,-.355,()=>fd(t)),t.at(.33,0,0,0,()=>o_(t)),t.at(.022,0,.182,.135,()=>a_(t)),t.at(.6,0,.134,0,()=>l_(t)),t.at(.823,0,.222,0,()=>{t.drum(0,.065,0,.048,.127,Rt,0,.055),t.drum(0,.13,0,.056,.009,N),t.drum(0,.135,0,.05,.003,3217938),t.shape(new vt(.04,.007,6,15),.054,.069,0,Rt,v)}),Yi(t,"desk")})}function hd(t,e){const{box:n,soft:i,drum:r}=t,s=new yn(.034,.034,.021,12).rotateZ(Z),o=e-.007;for(let a=0;a<5;a++)t.at(0,0,0,a*Math.PI*2/5,()=>{t.at(0,.117,(e+.039)/2,0,()=>i(0,0,0,.055,.038,o,N,.012,v,1),Math.asin(.053/o)),r(0,.078,e,.022,.052,C),t.at(0,.036,e,a*.44-.91,()=>{n(0,.012,.014,.021,.04,.054,ie,v);for(const l of[-1,1])t.shape(s,l*.019,0,.02,V,Q),t.shape(s,l*.03,0,.02,C,v,.18,.46,.46)})});r(0,.134,0,.08,.076,ie,v,.064),r(0,.218,0,.049,.153,H),r(0,.295,0,.047,.013,We)}function f_(t){const{box:e,soft:n,drum:i}=t;hd(t,.327),i(0,.344,0,.032,.095,C),n(0,.394,0,.331,.072,.287,N,.027,v,1),e(.216,.39,.065,.164,.012,.019,C,v),n(.304,.39,.065,.082,.029,.053,We,.012,Q,1),n(0,.447,.02,.542,.069,.489,ie,.032,v,1),n(0,.495,.035,.546,.101,.495,8668981,.047,Vn);for(const o of[-1,1])e(o*.225,.416,-.041,.174,.032,.061,N,v),e(o*.308,.537,-.041,.04,.267,.057,C,v),e(o*.308,.648,-.041,.051,.128,.069,ie,v),n(o*.308,.711,.029,.084,.047,.311,V,.022,Q,1);const r=new wn(1,1,.029,12,10,1),s=r.attributes.position;for(let o=0;o<s.count;o++){const a=s.getX(o),l=s.getY(o),c=a*(.445+.076*Math.sin(5*l));s.setXYZ(o,c,.866+.524*l,s.getZ(o)-.254+.99*c*c-.104*l)}r.computeVertexNormals(),t.shape(r,0,0,0,4278602,Oe);for(const o of[-1,1])t.tube([[o*.2,.61,-.16],[o*.188,.712,-.184],[o*.226,.866,-.205],[o*.263,1.018,-.217],[o*.246,1.127,-.246]],.019,H,v),t.tube([[0,.427,-.09],[o*.088,.469,-.232],[o*.112,.648,-.275],[o*.118,.823,-.304],[o*.252,.997,-.234]],.023,N,v),e(o*.081,1.134,-.334,.022,.18,.027,C,v);n(0,.684,-.171,.386,.142,.079,7816754,.036,Vn),t.panel(0,.823,-.293,.301,.114,.05,ie,.022,v),e(0,.825,-.346,.174,.023,.011,We),n(0,1.071,-.312,.313,.097,.057,N,.024,v,1),t.at(0,1.236,-.284,0,()=>{n(0,0,-.046,.293,.128,.051,ie,.024,v,1),n(0,0,0,.329,.157,.103,9523772,.047,Vn)},-.15)}function h_(t,e){const{box:n,drum:i}=t;hd(t,.25),i(0,.22,0,.058,.039,N);for(let a=0;a<3;a++)t.at(0,.22,0,a*Math.PI*2/3,()=>{n(0,0,.125,.025,.016,.165,C,v)});t.shape(new vt(.207,.012,8,36).rotateX(Z),0,.22,0,C,v);const r=e-.118;i(0,(.29+r)/2,0,.028,r-.29,C),i(0,r,0,.063,.046,ie),n(.117,r,.012,.162,.012,.018,C,v),t.soft(.201,r,.012,.075,.023,.045,N,.011,Q,1),i(0,e-.092,0,.112,.036,N,v,.186),i(0,e-.074,0,.187,.016,V,Q);const s=[[0,-.069],[.174,-.069],[.19,-.061],[.198,-.046],[.198,-.03],[.191,-.013],[.175,-.003],[.151,0],[.09,-.005],[0,-.008]],o=new uo(s.map(([a,l])=>new fe(a,l)),40);t.shape(o,0,e,0,3554368,Vn),t.shape(new vt(.198,.003,5,40).rotateX(Z),0,e-.035,0,ie,Q)}function u_(t){const{box:e,panel:n,drum:i}=t;n(0,1.654,.014,2.381,1.488,.032,ie,.089,v);for(const r of[-.732,0,.732])n(r,1.648,.022,.698,1.328,.012,N,.042);for(const r of[-1,1])n(r*1.156,1.66,.065,.092,1.4,.056,C,.026),n(r*1.156,1.138,.072,.096,.201,.032,ie,.018);e(0,1.684,.035,.055,1.289,.03,C,v);for(const r of[1.068,1.302,1.738,2.186])n(0,r,.068,2.417,.083,.046,ie,.023,v),e(0,r+.023,.07,2.262,.011,.015,C,v);n(0,2.378,.261,2.48,.107,.284,N,.034,v),e(0,2.316,.199,2.102,.022,.093,16772559,xe);for(const r of[-1.112,1.112])e(r,2.376,.266,.093,.079,.014,C);t.at(-.706,1.79,.071,0,()=>{t.at(0,0,0,0,()=>{i(0,.058,0,.171,.113,N),i(0,.012,0,.313,.019,ie),i(0,.131,0,.082,.057,C),i(0,.159,0,.043,.027,ge)},Z);for(const r of[.042,.081,.118])t.shape(new vt(.257,.021,7,36),0,0,r,V,Q);t.shape(new vt(.302,.02,8,36),0,0,.138,C,v);for(let r=0;r<5;r++)t.at(0,0,.148,0,()=>{e(0,.18,0,.052,.251,.022,N),e(0,.276,.014,.019,.021,.008,C,v)},0,r*2*Math.PI/5);t.tube([[.105,-.228,.119],[.257,-.113,.121],[.323,-.202,.117],[.326,-.405,.115]],.017,V),i(.326,-.424,.115,.03,.072,Gt),i(.326,-.476,.115,.017,.04,C)});for(let r=0;r<4;r++){const s=-.209+r*.16,o=.52+r*.063,a=.038+r*.005;e(s,2.186,.113,.019,.025,.116,C,v),e(s,2.202,.166,.02,.055,.017,C,v),t.shape(new vt(a,.011,6,18),s,2.186-a+.019,.128,C,v),e(s,2.184-o/2-a*.5,.128,.035,o-a,.021,C,v),e(s,2.113-o*.6,.129,.044,o*.39,.028,H,Q),t.shape(new vt(a,.015,6,16,Math.PI*1.41).rotateZ(-.546),s,2.172-o,.128,C,v)}t.at(.767,1.277,.143,0,()=>{for(const r of[-.126,.117])n(r,.036,-.032,.044,.164,.061,C,.011,v);n(.09,.037,.059,.246,.132,.119,Rt,.03),n(.178,.038,.063,.104,.136,.126,H,.018,Q);for(let r=0;r<3;r++)e(.151+r*.025,.046,.064,.011,.069,.008,N);t.at(-.038,.039,0,0,()=>{i(0,.019,0,.06,.081,N,v,.04),i(0,.083,0,.039,.064,V,Q),i(0,.146,0,.01,.067,C)},0,Z),t.at(.076,-.093,0,0,()=>n(0,0,.037,.08,.187,.083,V,.018,Q),0,.205),n(.079,-.182,.057,.186,.071,.117,ie,.014,v),e(.078,-.181,.058,.096,.014,.008,ge),e(.012,-.042,0,.036,.036,.046,ge)}),e(-.078,1.068,.114,.799,.041,.172,H,v);for(let r=0;r<8;r++){const s=-.391+r*.087,o=.017+r*.0025;i(s,1.127,.136,o,.078,C),i(s,1.166,.136,o*.7,.003,V)}for(const r of[-.947,-.718]){e(r,1.252,.111,.029,.032,.111,C,v);for(const s of[-1,1])t.at(r,1.222,.143,0,()=>{e(0,0,s*.009,.019,.195,.017,C,v),e(0,-.116,s*.009,.031,.14,.032,r<-.8?We:H,Q)},0,s*.262);t.at(r,1.222,.166,0,()=>i(0,0,0,.019,.018,N),Z)}}function ud(t,e,n,i,r){const{panel:s,box:o}=t;o(0,.049,-i*.52,e-.089,.098,i-.11,V,Q),s(0,(n+.08)/2,-.043,e-.024,n-.08,i-.043,H,.048,v);for(const l of[-1,1])s(l*(e/2-.033),(n+.085)/2,0,.066,n-.085,.114,Rt,.022),o(l*(e/2-.034),.218,.002,.053,.043,.006,C),o(l*(e/2-.009),n*.54,-i*.56,.027,n*.76,i*.68,N,v);const a=(n-.174)/r;for(let l=0;l<r;l++){const c=.133+a*(l+.5);s(0,c,-.013,e-.155,a-.014,.062,ie,.025),s(0,c+a*.188,-.005,e-.232,.061,.015,V,.013,Q),o(0,c+a*.188+.013,.004,e-.272,.021,.024,C,v),o(e/2-.149,c-a*.221,-.011,.074,.022,.006,Xe)}}function d_(t){const{box:e,drum:n,panel:i}=t;n(-1.046,.032,.11,.146,.064,ie),n(-1.046,.072,.11,.12,.027,ge),n(-1.046,.1,.11,.098,.031,N);const r=[[-1.046,.142],[-1.1,.722],[-.811,.507],[-.813,.277]];for(const[s,[o,a]]of r.entries()){const l=.088-.012*s;if(t.at(o,a,.11,0,()=>{n(0,0,0,l,.139,H),n(0,.074,0,l*.77,.02,C),n(0,.087,0,l*.52,.011,ie),n(0,.096,0,l*.22,.009,Gt)},Z),!s)continue;const[c,f]=r[s-1],d=Math.hypot(o-c,a-f);t.at((c+o)/2,(f+a)/2,.11,0,()=>{i(0,0,.041,d,.102-s*.011,.082,N,.021,v),i(0,0,.053,d-l*1.5,.158-s*.018,.106,s===3?Rt:ge,.031),s<3&&(i(0,0,.057,d*.44,.046,.012,ie,.018,v),e(0,0,.059,d*.28,.013,.005,C))},0,Math.atan2(a-f,o-c))}t.tube([[-1.138,.067,.096],[-1.203,.43,.1],[-1.18,.784,.11],[-1.067,.826,.114],[-.798,.598,.111],[-.742,.51,.11],[-.787,.322,.11]],.015,V),t.at(-.655,.277,.11,0,()=>{t.at(0,0,-.016,0,()=>nc(t,!0)),i(-.145,0,.034,.062,.162,.068,N,.017,v);for(const s of[-1,1])e(-.069,s*(ds+.018),0,.184,.024,.033,C,v),e(0,s*(ds+.005),-.006,.046,.014,.026,V,Q)})}function p_(t){t.drum(0,.026,0,.162,.052,N),t.drum(0,.057,0,.134,.016,C),t.panel(0,.106,.173,.181,.103,.353,We,.027);for(const e of[-1,1])t.box(0,.167,e*.071,.191,.137,.084,We),t.box(0,.217,e*.055,.211,.041,.066,C,v);t.at(0,.096,.203,0,()=>{t.drum(0,.012,0,.029,.089,C),t.box(.037,0,0,.31,.016,.016,C,v);for(const e of[-.119,.192])t.drum(e,0,0,.017,.025,ie)},Z,.42)}function m_(t){const{panel:e,box:n}=t;e(0,1.653,.048,2.44,1.045,.055,ie,.062,v);for(const i of[-1,1])e(i*.58,1.652,.064,1.128,.953,.021,N,.04,v),e(i*1.17,1.654,.09,.087,1.048,.084,C,.017,v);for(const i of[1.353,1.67,1.997])e(0,i,.082,2.288,.057,.025,H,.012,v),n(0,i+.015,.083,2.225,.009,.009,C,v);t.at(-.58,1.967,.125,0,()=>{for(const i of[-.24,.24])e(i,-.005,.024,.052,.128,.079,ie,.012,v);n(0,0,0,.696,.031,.031,C,v),e(-.244,0,.024,.268,.057,.048,V,.019,Q),n(-.149,0,.026,.024,.048,.009,ge),t.at(.359,0,0,0,()=>{t.drum(0,0,0,.054,.038,C),t.drum(0,.025,0,.036,.019,N),n(0,.041,0,.029,.021,.029,C,v)},Z)});for(let i=0;i<5;i++){const r=.23+i*.184,s=.29+i*.051;n(r,1.993,.106,.065,.068,.073,C,v),n(r,1.987,.151,.14,.035,.032,V,Q),t.drum(r,1.983-s/2,.151,.009,s,C),t.drum(r,1.944,.151,.017,.058,ie)}for(const i of[-.8,-.43,-.06])n(i,1.344,.118,.35,.149,.118,H),e(i,1.326,.192,.347,.115,.021,ie,.017),n(i,1.338,.192,.119,.026,.005,Xe);e(0,2.213,.277,2.49,.115,.283,H,.03,v),e(0,2.218,.283,2.436,.086,.04,Rt,.024),n(0,2.15,.206,2.022,.018,.074,16769978,xe),t.lightAnchor("rackLight",0,2.141,.206)}function g_(t,e,n,i){const{box:r,panel:s}=t,o=n-.112,a=-e/2+.24,l=e/2-.365;r(0,n-.036,0,e-.09,.072,i,9590071,pi),r(0,n-.078,0,e-.058,.012,i-.014,V,Q),r(0,n-.098,0,e-.082,.028,i-.024,ie,v);for(const f of[-1,1])t.at(f*(e/2-.022),n,0,f*Z,()=>{s(0,-.055,.022,i-.003,.106,.05,C,.019,v);for(const d of[-.285,.285])r(d,-.048,.023,.054,.018,.005,ie)}),t.at(0,n,0,f>0?0:Math.PI,()=>{s(0,-.087,i/2-.004,e-.094,.054,.051,ie,.018,v),r(0,-.076,i/2-.002,e-.186,.009,.008,C,v)}),t.at(a,(o+.07)/2,f*.253,0,()=>{r(0,0,0,.097,o-.048,.077,ie,v),r(-.05,0,0,.015,o-.14,.052,C,v)},-f*.154);r(a,.055,0,.151,.089,i-.059,V,Q),r(a,o-.029,0,.166,.058,i-.092,N,v),r(a,.265,0,.072,.069,.557,N,v);const c=l-.32-a;r(a+c/2,.265,0,c,.094,.077,ie,v),t.at(l,0,i/2-.028,0,()=>ud(t,.676,o,i-.056,3)),t.at(l,.442,-i/2+.028,Math.PI,()=>{s(0,0,.007,.574,.634,.021,N,.035,v),Lt(t,0,-.176,.015,.374,.114,4),s(0,.227,.018,.164,.05,.013,V,.011,Q)})}function x_(t,e,n,i){const{box:r}=t;g_(t,e,n,i),t.at(.95,n,-.215,-.33,()=>Yu(t,.555,.392,Yv,288,"driveLight")),r(.057,n+.011,.05,1.498,.022,.629,H,Q),t.at(.044,n+.022,.048,.071,()=>qv(t)),t.at(0,n,0,0,()=>d_(t)),t.at(.643,n+.022,.177,0,()=>nc(t),-Z),t.at(1.025,n,.069,0,()=>p_(t))}function v_(t,e){const{box:n,panel:i,drum:r}=t,s=e/2,o=-s,a=.718,l=.859,c=1.4,f=(l+c)/2,d=c-l;t.at(0,0,s-.02,0,()=>ud(t,.76,a,e-.04,2)),i(0,(a+l)/2,s,.796,l-a,e,ie,.042,v),Lt(t,-.214,.782,s+.006,.248,.074,3),n(.144,.785,s+.002,.297,.021,.01,C,v);const u=.343,h=.034,g=.072,x=2*(u+h-g);n(0,f,o+.03,x,d,.06,H,v),i(0,1.146,o+.067,.535,.465,.023,N,.026,v),Lt(t,0,1.31,o+.075,.452,.08,3);for(const y of[-1,1])t.at(y*u,f,0,y*Z,()=>{i(0,0,h,e-.044,d,g,Rt,.034),i(0,0,h+.006,e-.155,.468,.012,N,.048,v),Lt(t,.032,-.131,.046,.292,.092,4)}),r(y*.252,1.14,0,.014,.57,C),n(y*.252,1.256,0,.068,.128,.088,H,v),n(y*.252,1.255,.052,.049,.091,.029,ge),n(y*.157,.883,.035,.047,.054,.466,N,v);i(0,c+.07,s-.024,.796,.14,e-.024,Rt,.039),i(0,1.467,s-.016,.695,.094,.022,V,.02),t.print(-.082,1.468,s-.014,.224,.041,Bn("FABRICATOR"),128,!0),n(-.257,1.466,s-.013,.041,.009,.009,Ft,xe),t.at(.239,1.467,s-.005,0,()=>{r(0,0,0,.038,.034,C),n(0,.018,-.022,.006,.004,.023,V)},Z),n(0,1.395,.198,.529,.018,.048,16769724,xe),t.lightAnchor("fabLight",0,1.385,.198),n(0,.922,.042,.455,.038,.43,C,v),n(0,.947,.042,.438,.012,.406,V,Q);const p=new Di,m=ds+.028;p.absarc(0,0,m,0,Math.PI*2,!0);const _=new ua;_.absarc(0,0,ds+.005,0,Math.PI*2,!1),p.holes.push(_),t.at(0,.953,.035,0,()=>{t.shape(new gi(p,{depth:.048,bevelEnabled:!1,curveSegments:16}).rotateX(-Z),0,0,0,C,v);for(let y=0;y<6;y++)t.at(0,0,0,y*Math.PI/3,()=>{n(0,.023,m+.005,.032,.046,.026,C,v),r(0,.046,m+.008,.006,.003,N)})}),n(0,1.256,0,.515,.046,.049,C,v),i(.104,1.215,.107,.145,.157,.139,ie,.025),Lt(t,.104,1.245,.117,.111,.073,3),r(.104,1.134,.063,.042,.061,V),r(.104,1.079,.063,.008,.049,Gt,v,.032),t.tube([[.104,1.287,.025],[.126,1.37,-.039],[-.035,1.329,-.099],[-.129,1.414,-.19]],.012,V)}const Xi="#f4dfb0",ar="#c34532",Yr="#edaa54",Kf="#186268",Zr="#112f39";function Ut(t,e,n){t.fillStyle=e,t.beginPath(),t.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)t.lineTo(n[i],n[i+1]);t.closePath(),t.fill()}function pr(t,e,n,i,r){t.fillStyle=r,t.beginPath(),t.arc(e,n,i,0,2*Math.PI),t.fill()}function dd(t,e,n,i,r){const s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296;for(let o=0;o<i;o++)t.fillStyle=o%3?"#211e1f33":"#fff1cb47",t.fillRect(s()*e,s()*n,1+s()**4*9,.6+s()*1.8);t.globalCompositeOperation="destination-out",t.fillStyle="#000";for(let o=0;o<i/6;o++){const a=s()*e,l=s()*n;t.fillRect(a,l,1+s()**6*14,1+s()*2),t.fillRect(o%2?e:0,l,(o%2?-1:1)*s()**4*e*.052,s()*7)}}const __=(t,e,n)=>{t.scale(e/1200,n/616);let i=438;const r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s="#102833",o="#192b32",a="#ffdb81",l=t.createRadialGradient(666,251,3,626,202,479);l.addColorStop(0,"#fff7ca"),l.addColorStop(.39,"#ffe290"),l.addColorStop(.69,"#84b698"),l.addColorStop(1,"#235361"),t.fillStyle=l,t.fillRect(0,0,1200,616);for(const[p,m]of["#d9cc8a","#a1b389","#6a9682","#3e7368"].entries())for(let _=0;_<28;_++){const y=_%2?1:-1,S=571+y*(r()*618+19+p*48),E=4+r()*(6+5*p),b=(575-S)*.12;Ut(t,m,[S-E,348,S-E*.61+b,0,S+E*.53+b,0,S+E,350]);for(let M=0;M<12;M++){const w=r()*267,I=S+b*(1-w/350),R=E*(1.4+r()*2.6);Ut(t,m,[I-R,w+7,I+3,w-16,I+R,w+11,I,w+3])}}const c=p=>571-75*Math.sin(3.3*p)+41*p,f=p=>327+289*p;function d(p,m,_,y=0,S=1){const E=[];for(let b=0;b<=40;b++){const M=y+(S-y)*(b<=20?b:40-b)/20;E.push(c(M)+(b<=20?p:m)*(M+.018),f(M))}Ut(t,_,E)}t.fillStyle="#a46d3b",t.fillRect(0,327,1200,289),d(-593,593,"#f3bc61"),d(-547,547,"#56535a"),d(-510,510,"#39414a");for(const p of[-1,1])d(497*p,506*p,"#f3ddac"),d(5*p,12*p,"#f8af3d"),d(139*p,208*p,"#303742"),d(333*p,391*p,"#46474c");for(let p=0;p<510;p++){const m=r()*1070-535,_=r();d(m,m+r()*2.8,p%2?"#f3da9e49":"#10243f5e",_,_+.006+r()*.093)}for(const[p,m]of[[386,17],[421,23],[492,44],[595,66]])Ut(t,"#0d294486",[0,p+98,1200,p-133,1200,p-133+m,0,p+98+m]),Ut(t,"#ffbd5c75",[0,p+95,1200,p-136,1200,p-128,0,p+100]);function u(p,m,_){const y=p<570?1:-1;t.save(),t.translate(p,m),t.transform(y,0,-y*.118,1,0,0);const S=t.createLinearGradient(-_,0,_,0);for(const[E,b]of[[0,"#102f36"],[.35,"#392735"],[.72,"#8b402a"],[1,"#f18739"]])S.addColorStop(E,b);t.fillStyle=S,t.beginPath(),t.moveTo(-1.55*_,0),t.bezierCurveTo(-.82*_,-_,-.67*_,-m*.63,-.62*_,-m-2),t.lineTo(.54*_,-m-2),t.bezierCurveTo(.57*_,-.56*m,.73*_,-.32*_,1.49*_,0),t.fill();for(let E=0;E<65;E++){const b=r()*1.32-.71,M=_*(.008+r()*.074),w=-r()*m,I=_*b*.72,R=b*_*(.83+r()*.2);Ut(t,b>.27&&E%3?"#e9793573":E%4?"#241e2e91":"#bf513858",[I,w-m*.6,R+M,w,R*1.25+M,w+m*.39,R-M,w])}for(let E=0;E<14;E++){const b=r()*1.55-.68;Ut(t,E%2?o:"#6d372d",[b*_*.61,-_*(.53+r()*1.4),b*_*2.1,r()*21,(b-.18)*_*2,0])}t.restore()}function h(p,m,_,y){for(let S=0;S<22;S++){const E=r()*Math.PI,b=_*(.27+r()*.73);Ut(t,y,[p-_*.22,m,p+Math.cos(E)*b,m-Math.sin(E)*b,p+_*.24,m+3])}}for(const p of[-1,1]){for(const[m,_,y]of[[119,347,21],[181,358,35],[257,386,53],[372,425,87],[532,502,144]]){const S=572+p*m+(p>0?46:0);u(S,_,y);for(let E=0;E<10;E++){const b=S+(r()-.5)*y*2.8,M=_+r()*23;h(b,M,y*(.16+r()*.41),E%3?"#244e42":"#778137")}}for(let m=0;m<43;m++){const _=600+p*(125+r()*503),y=r()*133-8;h(_,y,40+r()*81,m%3?s:"#224f44")}}const g=t.createLinearGradient(771,0,448,423);g.addColorStop(0,"#fff7b78c"),g.addColorStop(1,"#ffdf8610");for(const[p,m]of[[717,12],[742,49],[814,9],[850,28],[959,18]])t.fillStyle=g,t.beginPath(),t.moveTo(p,0),t.lineTo(p+m,0),t.lineTo(p-370+m*1.6,477),t.lineTo(p-415,477),t.fill();for(let p=0;p<170;p++)pr(t,278+r()*630,40+r()*341,r()*1.65,"#ffef9fbc");for(const p of[-1,1]){for(const m of[.12,.23,.45,.82]){const _=c(m)+p*(m+.018)*570,y=f(m);t.fillStyle=s,t.fillRect(_-8*m,y-106*m,16*m,106*m),t.fillStyle="#f9df98",t.fillRect(_-7*m,y-103*m,14*m,32*m)}for(let m=0;m<27;m++)h(600+p*(513+r()*150),464+r()*220,43+r()*108,m%4?s:"#427253")}t.save(),t.translate(663,477),t.rotate(-.024),t.scale(.96,.96);const x=(p,...m)=>Ut(t,p,m);x("#0e1f2cd9",-164,1,136,14,-161,156,-510,156),t.fillStyle="#0b1d28",t.beginPath(),t.ellipse(-14,16,169,23,0,0,2*Math.PI),t.fill();for(const p of[-123,89])t.fillRect(p,-26,43,50);x("#b73719",-163,-37,-141,-61,-114,-68,-78,-98,46,-98,91,-68,126,-60,143,-34,134,1,-123,1,-149,-12),x("#ff8831",-161,-40,-140,-63,-113,-65,-77,-99,45,-99,96,-68,126,-60,144,-33,88,-43,-114,-43),x("#ffce63",-123,-68,-77,-100,43,-100,70,-80,39,-94,-73,-94),x(s,-101,-66,-72,-91,41,-91,83,-65),x("#5d867f",-91,-69,-69,-88,23,-88,-14,-81,-31,-71),x("#ffb94f",-156,-45,-110,-63,97,-61,128,-46),x("#ab361c",-128,-47,-94,-56,79,-56,117,-47),t.fillStyle="#20242a",t.fillRect(-144,-49,287,6),t.fillRect(-109,-47,7,11),t.fillRect(98,-47,7,11),x("#211d29",-136,-37,139,-37,133,-11,-130,-11),x("#0c2730",-122,-3,130,-3,112,13,-109,13);for(const p of[-126,49]){t.fillStyle="#d62528",t.fillRect(p,-34,80,17),t.fillStyle="#ff7444",t.fillRect(p,-33,80,7),t.fillStyle="#ffe58a",t.fillRect(p+1,-32,78,3);for(let m=1;m<4;m++)t.fillStyle="#801f29",t.fillRect(p+20*m,-34,2,17);for(let m=0;m<2;m++)pr(t,p+26+m*14,4,5,"#869893")}t.fillStyle=a,t.fillRect(-19,-26,40,15),t.fillStyle=s,t.font="bold 11px sans-serif",t.fillText("SR 86",-14,-14),t.restore(),dd(t,1200,616,4900,318)},M_=(t,e,n)=>{t.scale(e/960,n/400);const i="#fff9df",r="#225794",s="#123c63",o="#11475a",a=t.createLinearGradient(0,0,0,400);for(const[d,u]of[[0,"#53afd0"],[.32,"#b8e4dd"],[.55,"#ffe6b5"],[.55,"#89d6d2"],[.73,"#289dba"],[1,"#154a91"]])a.addColorStop(d,u);t.fillStyle=a,t.fillRect(0,0,960,400),pr(t,682,110,49,"#fff7cd"),pr(t,682,110,44,"#ffd184");const l=(d,u,h)=>{t.fillStyle="#fff8dfd9";for(const[g,x,p]of[[0,0,1],[.25,-7,.45],[.41,-13,.19],[-.19,8,.53]])t.beginPath(),t.ellipse(d+h*g,u+x,h*p,4,0,0,2*Math.PI),t.fill()};l(57,65,116),l(775,133,133),l(535,87,67),Ut(t,r,[0,212,89,183,177,148,237,114,319,47,333,49,353,44,376,49,443,108,509,149,610,188,725,222,0,222]),Ut(t,"#427eaf",[56,211,226,132,313,67,257,133,304,108,206,185,244,143]),Ut(t,"#83b3c9",[351,52,376,49,443,108,509,149,610,188,697,218,539,193,465,150,494,179,404,119,435,156,374,95,379,123]),Ut(t,i,[207,131,237,114,319,47,333,49,353,44,376,49,443,108,486,135,417,109,428,126,377,86,390,117,358,79,350,136,339,102,318,128,329,80,266,153,289,109,249,130,266,110]),Ut(t,"#b6daea",[242,116,319,47,333,49,353,44,307,81,316,63,285,95,292,78]),l(100,151,135),l(511,177,91),Ut(t,"#5a94a4",[0,172,71,157,160,186,248,165,340,201,461,177,549,196,611,193,678,213,776,184,960,158,960,220,0,220]),Ut(t,"#286981",[0,178,67,190,157,180,260,208,301,205,404,220,0,220]),Ut(t,o,[0,181,64,206,137,210,171,222,0,226]),Ut(t,"#29637b",[960,172,882,179,830,201,769,203,711,220,960,220]);for(let d=0;d<3;d++){const u=502+d*34,h=[55,39,49][d];Ut(t,s,[u-14,h-5,u,h,u+14,h-7,u,h+4])}let c=721;const f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let d=0;d<410;d++){const u=f(),h=f()*960,g=221+u*177,x=4+f()*(16+48*u),p=Math.abs(h-682)<f()*(41+u*103)?"#ffedb3cf":d%3?"#c5f2e382":"#12589675";Ut(t,p,[h-x,g,h,g-1-u*2,h+x,g,h+x*.3,g+1])}Ut(t,i,[426,292,567,279,683,280,643,285,517,287]),Ut(t,s,[550,267,689,264,669,281,561,281]),Ut(t,"#df5333",[556,275,676,275,669,281,561,281]),t.fillStyle=i,t.fillRect(565,252,99,14),t.fillRect(612,243,43,10),t.fillRect(627,230,2,14),t.fillRect(623,235,11,2),t.fillStyle="#e5562e",t.fillRect(581,235,14,17),t.fillStyle=s,t.fillRect(581,234,14,4),t.fillRect(619,246,36,4);for(let d=0;d<11;d++)t.fillRect(570+d*8.4,256,5,5);for(const[d,u,h]of[[-27,312,1],[300,373,.71],[570,339,.81],[84,385,1.14]]){t.save(),t.translate(d,u),t.scale(h,h),t.fillStyle="#15518e",t.beginPath(),t.moveTo(-80,64),t.bezierCurveTo(64,66,88,-63,184,-11),t.bezierCurveTo(128,-13,184,59,343,46),t.lineTo(343,130),t.lineTo(-80,130),t.fill();for(const[g,x]of[[0,i],[12,"#73ccd1"],[27,"#328bad"]])t.fillStyle=x,t.beginPath(),t.moveTo(-80,64+g),t.bezierCurveTo(64,66+g,88,-63+g,184,-11+g),t.bezierCurveTo(110,-42+g,76,84+g,-80,64+g),t.fill();for(let g=0;g<16;g++)pr(t,166+f()*35,-10-f()*24,1+f()*2,i);t.restore()}Ut(t,s,[960,251,896,285,887,311,819,329,787,369,692,400,960,400]),Ut(t,o,[960,324,914,303,900,241,834,212,782,212,837,202,906,226,933,186,951,154,960,151,933,222,922,248]);for(const[d,u,h]of[[816,195,47],[876,203,35],[945,159,59],[954,239,42],[863,309,44]])for(let g=0;g<22;g++){const x=f()*2-1;pr(t,d+h*x,u-f()*h*.37*(1-x*x),h*(.16+f()*.18),g<12?"#388879":o)}},S_=(t,e,n)=>{const i="#702f32",r="#a14c3a",s="#26383e",o="#d0a87a";function a(f,d,u,h){t.fillStyle=h;const g=u/5;for(let x=-4;x<=4;x++){const p=u-Math.abs(x)*g;t.fillRect(f-p,d+(x-.5)*g,p*2,g+.5)}}for(const[f,d]of[[0,"#402c2e"],[5,r],[9,o],[12,s],[34,o],[37,i],[45,r],[48,i]])t.fillStyle=d,t.fillRect(f,f,e-2*f,n-2*f);for(const[f,d]of[[e,!1],[n,!0]]){const u=Math.floor((f-76)/30)+1;for(let h=0;h<u;h++){const g=(f-(u-1)*30)/2+h*30,x=h%3?r:o;for(const p of[23,(d?e:n)-23])d?a(p,g,9,x):a(g,p,9,x)}}const l=1+Math.floor((e-202)/132),c=Math.floor((n/2-96)/74);for(let f=-c;f<=c;f++){const d=n/2+f*74;for(let u=0;u<l;u++){let h=(e-(l-1)*132)/2+u*132;if(f%2){if(a(h,d,19,r),a(h,d,8,o),u===l-1)continue;h+=66}const g=(u+f)%2===0;a(h,d,53,g?s:r),a(h,d,43,g?r:i),a(h,d,25,g?i:s),a(h,d,12,o),a(h,d,6,i)}}for(let f=0;f<n;f+=3)t.fillStyle=f%2?"#34182040":"#ffd3a318",t.fillRect(0,f,e,1)},y_=(t,e,n)=>{t.scale(e/620,n/490);for(const[r,s]of[Zr,Yr,ar,Xi,Zr,Kf,Zr].entries()){const o=[0,6,9,15,18,36,44][r];t.fillStyle=s,t.fillRect(o,o,620-o*2,490-o*2)}function i(r,s,o,a){Ut(t,a,[r-o,s,r,s-o,r+o,s,r,s+o])}for(let r=0;r<2;r++){for(let s=0;s<23;s++)i(35+25*s,r?463:27,6,s%2?ar:Xi);for(let s=0;s<17;s++)i(r?593:27,45+25*s,6,s%2?Yr:ar)}t.save(),t.translate(310,245);for(let r=0;r<4;r++){t.rotate(Math.PI/2);const s=r%2?184:251;Ut(t,"#933f34",[-95,24,-95,s,-40,s,-40,s-24,40,s-24,40,s,95,s,95,24]),i(0,s-44,45,Yr),i(0,s-44,35,Zr),i(0,s-44,17,Xi);for(let o=0;o<(r%2?5:3);o++)i(133+o*24,141,9,o%2?Xi:ar)}for(const[r,s]of[Yr,Kf,Xi,Zr,ar,Yr].entries())i(0,0,164-26*r,s);t.restore();for(let r=0;r<490;r+=3)t.fillStyle="#170d1733",t.fillRect(0,r,620,1);dd(t,620,490,4800,83)};function sc(t,e,n){return(i,r,s)=>{i.scale(r/160,s/100),Ut(i,Xi,[0,0,149,0,160,11,160,100,0,100]),i.fillStyle=e,i.fillRect(5,5,150,90),pr(i,111,39,29,n),Ut(i,Zr,[5,60,42,35,57,48,82,19,126,57,155,43,155,95,5,95]),i.fillStyle=Xi,i.font="bold 32px sans-serif",i.textAlign="center",i.fillText(t,80,88,134)}}const pd=sc("TOKYO","#e9a453",ar),b_=sc("OSLO","#5999aa",Xi),E_=sc("LISBOA",ar,Yr),ta=3.16,Jf=.97,Tl=[ta*Jf,1.62*Jf,__,1184],md=[3.44,2.73,y_,704],na=12,ia=5,lr=.18,gd=[na*lr,ia*lr,M_,768];function w_(t){for(const[e,n,i,r]of[Tl,md,gd])t.reserve(i,e,n,r)}function T_(t){const[e,n,i,r]=gd,[s,o,a,l]=t.reserve(i,e,n,r);t.panel(0,0,.009,e+.01,n+.01,.012,12174781,.006);const c=new Jt(1,1,3,3),{position:f,uv:d}=c.attributes,u=lr/2-.0015,h=[-u,-u+.003,u-.003,u];for(let g=0;g<f.count;g++){const x=h[g%4],p=h[3-Math.floor(g/4)],m=Math.max(Math.abs(x),Math.abs(p))===u;f.setXYZ(g,x,p,m?0:.003),d.setXY(g,.5+x/lr,.5+p/lr)}c.computeVertexNormals();for(let g=0;g<ia;g++)for(let x=0;x<na;x++)t.shape(c,(x+.5)*lr-e/2,(g+.5)*lr-n/2,.0091,16777215,Ma,1,1,1,[s+x*a/na,o+g*l/ia,a/na,l/ia])}function A_(t){for(const[e,n,i,r]of[[-.164,1.283,.103,pd],[.137,1.026,-.141,b_],[-.109,1.076,-.063,E_]])t.at(e,n,.035,0,()=>t.print(0,0,0,.217,.135,r,112),0,i)}const ra=fs.x1-fs.x0,sa=fs.z1-fs.z0;function R_(){const t=document.createElement("canvas");t.width=Math.round(ra*220),t.height=Math.round(sa*220),S_(t.getContext("2d"),t.width,t.height);const e=new Ia(t);return e.colorSpace=mn,e.anisotropy=4,e}function C_(t){const e=fs.x0+ra/2,n=fs.z0+sa/2;t.box(e,.022,n,ra,.011,sa,4336170,Oe);const i=new Jt().rotateX(-Z);t.shape(i,e,.03,n,16777215,ev,ra,1,sa)}function P_(t){t.at(Sn.area.x1+1.33,.025,xa,0,()=>{t.box(0,0,-.004,3.46,2.75,.007,6694955,Oe),t.print(0,0,0,...md)},-Z)}function L_(t){t.at(2.56,1.7,Xn-zn/2,Math.PI,()=>T_(t));const[e,n]=Tl,i=n/2+.062;t.at(Tt.width-2.17,yl-i,3.81,Math.PI,()=>{const o=e+.068;t.panel(0,0,.014,o-.002,n+2*(.006+.028)-.002,.019,V,.006),t.print(0,0,.018,...Tl);for(const l of[-1,1])t.panel(0,l*(n/2+.006+.028/2),.033,o,.028,.02,ie,.006,v),t.panel(l*(e/2+.006+.028/2),0,.033,.028,n+2*.006-.002,.02,ie,.006,v);const a=.184;t.panel(0,i+.045,.174,ta,.034,.183,H,.012,v),t.panel(0,i+.036,.19,ta+.012,.056,.032,ie,.012,v),t.panel(0,i,a,ta-.18,.022,.042,9865073,.005,xe),t.lightAnchor("muralLight",0,i,a)}),t.at(Tt.width-3.71,2.66,Tt.depth-.4,Math.PI,()=>{for(const[r,s]of[[-.153,.19],[.111,.334]])t.box(r,0,0,.056,.073,.146,H,v),t.box(r,0,.073,.044,.031,.027,Gt,v),t.tube([[r-.012,0,.072],[r-.007,-s/2,.072],[r,-s,.072],[r+.015,-s/2,.072],[r+.033,0,.072]],.005,V),t.shape(new vt(.024,.005,6,16),r,-s,.072,Gt,v);t.at(-.153,-.326,.072,0,()=>{t.panel(0,0,.003,.165,.231,.009,14858883,.021,Oe),t.at(0,.008,.005,0,()=>t.print(0,0,0,.204,.128,pd,112),0,Z),t.box(0,.103,.004,.044,.036,.021,Gt,v)},0,-.13),t.at(.111,-.448,.072,0,()=>{t.shape(new vt(.096,.009,6,32),0,0,0,Gt,v);for(let r=0;r<4;r++)t.at(0,0,0,0,()=>{t.drum(0,.047,0,.028,.092,Gt,v,.002)},0,r*Z);t.shape(new ri(.032,12,8),0,0,0,4438453,v)})})}const $f=15911304,xd=13533238,I_=9653024,D_=new ri(.5,12,8);function Wr(t,e,n,i,r=1,s=0){const o=[[-.09,-.03],[-.088,-.025],[-.004,.058],[.005,.058],[.09,-.026],[.09,-.03]],a=[];for(const[f,[d,u]]of o.entries()){const[h,g]=o[(f+1)%o.length],x=s?Math.ceil(Math.hypot(h-d,g-u)/.009):1;for(let p=0;p<x;p++){const m=r+s*Math.sin(1.91*a.length);a.push(new fe((d+(h-d)*p/x)*m,(u+(g-u)*p/x)*m))}}const l=Math.min(.002,n*.23),c=new gi(new Di(a),{depth:n-l*2,bevelThickness:l,bevelSize:l,bevelSegments:1});if(c.rotateX(-Z),s){const f=c.attributes.position;for(let d=0;d<f.count;d++)f.setY(d,f.getY(d)+.004*Math.sin(178*f.getX(d)+92*f.getZ(d)));c.computeVertexNormals()}t.shape(c,0,e+l,0,i,Q)}function N_(t,e){const{box:n,drum:i}=t;for(const r of[0,.061])Wr(t,r,.019,I_),n(0,r+.0095,.032,.173,.015,.0018,$f,Q),Wr(t,r+.018,.003,r?xd:$f,.946);Wr(t,.022,.009,6919223,1.08,.1),Wr(t,.03,.006,9550147,1.04,.115);for(const r of[-1,1])i(r*.036,.04,.007,.033,.011,13121309,Q),i(r*.036,.046,.007,.028,.002,15885368,Q);Wr(t,.047,.006,16758058,1.065),Wr(t,.054,.008,13005657,1,.031);for(let r=-2;r<=2;r++)t.at(r*.021,.082,-.004+Math.abs(r)*.009,.17,()=>{n(0,0,0,.005,.0014,.073-Math.abs(r)*.021,9785377,Q)});t.at(0,.081,-.005,0,()=>{i(0,.022,0,.0016,.069,13540440,bn),t.shape(D_,0,.023,0,7962932,Q,.026,.021,.022),n(e*.011,.052,0,.024,.014,.002,We),n(e*.015,.052,.001,.006,.009,.001,Rt)},0,-e*.11)}function U_(t){const n=[[0,0],[.093,0],[.137,.005],[.154,.02],[.154,.026],[.149,.03],[.143,.027],[.137,.015],[.132,.012],[0,.012]],i=new uo(n.map(([r,s])=>new fe(r,s)),48);t.shape(i,0,0,0,Rt,bn,1.55,1,1),t.at(0,.03,0,0,()=>{t.shape(new vt(.149,.002,6,48),0,0,0,2642522,bn,1.55,1,1)},Z);for(const r of[-1,1])t.at(r*.103,.012,-r*.008,-r*.235,()=>N_(t,r));for(let r=0;r<9;r++)t.box(-.067+r*.014,.014,.062+.013*Math.sin(r*5),.004,.003,.003,xd)}const F_=`// Station-local coordinates. One light and material response for the complete cabin.\r
// Rough specular highlights follow the viewer, diffuse pools stay on the walls.\r
varying vec3 p,N,eye;\r
varying vec4 skin;\r
varying vec2 st;\r
uniform sampler2D print,grain,kilim;\r
uniform highp sampler3D density;\r
uniform vec3 extent, arcadeScreen, bathLight;\r
uniform vec4 commsLight, antennaLight, telemetryLight, frontWash, sideWash, muralLight;\r
uniform vec4 mirrorLight, benchLight, rackLight, driveLight, fabLight, posterLight;\r
uniform vec4 clockGlow, coastGlow, growGlow, lanternGlow, radioGlow;\r
uniform vec4 skylight; // plan centre and half extents\r
uniform vec4 entryLight; // centre and half length of the strip under TERRACE\r
\r
float contact(vec3 normal){\r
  float small=textureLod(density,(p+normal*.077)/extent,1.).r;\r
  float broad=textureLod(density,(p+normal*.174)/extent,2.25).r;\r
  float corner=textureLod(density,(p+normal*.343)/extent,3.18).r;\r
  return exp(-1.55*small-1.33*broad-1.11*corner);\r
}\r
\r
// Trace a diffuse shadow towards the nearest hanging work light. Use\r
// successively coarser occupancy levels for a broad penumbra on the deck.\r
float overheadShadow(vec3 axis){\r
  if(N.y<.6||p.y>1.16)return 1.;\r
  vec3 dir=normalize(axis-p);\r
  float hit=0.;\r
  for(int i=0;i<10;i++){\r
    float t=float(i)/9.;\r
    vec3 q=p+N*.036+dir*(.069+1.515*t*t);\r
    hit=max(hit,textureLod(density,q/extent,.36+t*2.37).r*(1.-t*.42));\r
  }\r
  return 1.-.73*hit;\r
}\r
uniform vec4 bed;     // head, centre Z, foot, half width\r
uniform vec2 berthWalls;\r
uniform vec4 sofaBounds; // back and front X, then both ends along Z\r
uniform float partitionEnd, bathBack, toolWallZ, aisleLampPitch, barAxis;\r
uniform vec2 locker;  // centre X and front Z\r
\r
float noise(vec2 uv){return texture2D(grain,uv).r-.5;}\r
float rectSDF(vec2 q,vec2 size){\r
  vec2 d=abs(q)-size;\r
  return length(max(d,0.))+min(max(d.x,d.y),0.);\r
}\r
vec3 albedo,n,v;\r
float gloss,reflectance;\r
vec3 light(vec3 origin,vec3 axis,vec3 power,float width){\r
  vec3 dir=origin-p;\r
  vec3 delta=axis*clamp(dot(dir,axis)/max(dot(axis,axis),.00001),-1.,1.);\r
  vec3 L=dir-delta;\r
  float d2=dot(L,L);\r
  L*=inversesqrt(d2+.00001);\r
  float diffuse=max(0.,dot(n,L));\r
  vec3 H=normalize(v+L);\r
  float spec=pow(max(dot(n,H),0.),gloss);\r
  float fresnel=.22+.78*pow(1.-clamp(dot(v,n),0.,1.),4.);\r
  return power*(albedo*(.07+.93*diffuse)+reflectance*fresnel*spec*min(1.,4.*diffuse))/(width+d2);\r
}\r
\r
// Approximate bloom around a line source in its plane, clipped against the\r
// visible surface. No full-screen pass or extra render target.\r
float halo(vec3 center,vec3 normal,vec3 along,float halfWidth,float r){\r
  vec3 d=center-p;\r
  float front=dot(normal,v);\r
  float t=dot(d,normal)/max(.02,front);\r
  vec3 delta=d-v*t;\r
  delta-=along*clamp(dot(delta,along),-halfWidth,halfWidth);\r
  float q=dot(delta,delta)/(r*r);\r
  return smoothstep(.01,.4,front)*step(-.023,t)*step(t,length(eye))*(.7/(1.+q*7.)+.3/(1.+q*.62));\r
}\r
\r
void main(){\r
  bool carpet=abs(skin.a-14.)<.5;\r
  float f=carpet?2.:skin.a; // The kilim shares the cloth finish.\r
  float centre=extent.x*.5;\r
  float earthWall=extent.x;\r
  bool decal=f>4.5&&f<6.5;\r
  bool tread=f>9.5&&f<10.5;\r
  vec4 art=carpet?texture2D(kilim,st):texture2D(print,st);\r
  if(decal&&art.a<.225) discard;\r
  n=normalize(N);\r
  v=normalize(eye);\r
  vec3 an=abs(n);\r
  vec2 uv=an.y>max(an.x,an.z)?p.xz:(an.x>an.z?p.zy:p.xy);\r
  float micro=noise(uv*1.66),coarse=noise(uv*.045);\r
  float marks=noise(uv*.21);\r
  albedo=(decal||carpet)?art.rgb:skin.rgb;\r
  gloss=45.; reflectance=.13;\r
  float relief=micro*.22+coarse*.19+marks*.133+noise(uv*.012)*.21;\r
  if(f>.5&&f<1.5){\r
    float brushed=noise(uv*vec2(.075,2.5));\r
    relief+=brushed*.34;\r
    reflectance=.81;gloss=53.;\r
    if(p.y>.055){\r
      reflectance=.31+marks*.064;\r
      gloss=26.+brushed*5.;\r
      relief+=.12*noise(uv*vec2(.018,.42));\r
    }\r
    float chip=noise(uv*vec2(.75,1.5))+marks*.52;\r
    albedo+=vec3(.22,.19,.15)*smoothstep(.55,.76,chip);\r
  }else if(f>11.5){\r
    reflectance=.57;gloss=84.;\r
    relief=0.;\r
  }else if(f>10.5){\r
    // Resolve perforations at arm's length and fade to felt at a distance.\r
    vec2 cell=uv*49.;\r
    float aa=min(.49,length(fwidth(cell)));\r
    float hole=length(fract(cell)-.5);\r
    float holes=1.-smoothstep(.155-aa*.5,.155+aa*.5+.001,hole);\r
    albedo*=1.-.64*mix(holes,.075,smoothstep(.18,.49,aa));\r
    reflectance=.032;gloss=9.;\r
  }else if(tread){\r
    // Rolled rubber. Raised ribs soften under shoes and disappear at distance.\r
    vec2 chair=vec2(p.x-(earthWall-5.39),abs(p.z-barAxis)-.47);\r
    float buff=exp(-3.*dot(chair,chair))+exp(-.83*pow(abs(p.x-centre),2.)-.37*p.z*p.z);\r
    float closeUp=1.-smoothstep(.002,.012,length(fwidth(uv)));\r
    float rib=sin(uv.x*465.)*closeUp;\r
    relief+=.088*rib+.24*micro+.17*buff;\r
    n.x+=.047*rib*(1.-.7*buff);\r
    reflectance=.052+buff*.104;\r
    gloss=19.+buff*18.;\r
  }else if(f>8.5){\r
    float fold=noise(uv*vec2(.16,.79)+marks*.02);\r
    relief+=.26*micro+.21*fold;\r
    reflectance=.15+.09*fold;\r
    gloss=25.;\r
    albedo+=vec3(.053,.039,.029)*pow(1.-clamp(dot(v,n),0.,1.),3.);\r
  }else if((f>1.5&&f<2.5)||f>7.5){\r
    float weave=sin(uv.x*1520.)*sin(uv.y*1640.);\r
    relief+=micro*.41+weave*.10*(1.-smoothstep(.001,.004,length(fwidth(uv))));\r
    reflectance=.032;gloss=9.;\r
    albedo+=vec3(.053,.06,.068)*pow(1.-clamp(dot(v,n),0.,1.),3.);\r
    if(f>7.5){\r
      float border=abs(st.y-.5);\r
      float band=1.-smoothstep(.009,.017,abs(border-.384));\r
      band+=.5*(1.-smoothstep(.004,.010,abs(border-.329)));\r
      albedo=mix(albedo,vec3(.83,.51,.25),band);\r
      relief+=.06*sin(65.*st.x+sin(240.*st.y));\r
    }\r
  }else if(f>2.5&&f<3.5){\r
    reflectance=.038;gloss=19.;\r
  }else if(f>6.5){\r
    relief+=noise(uv*vec2(.025,1.2))*.42;\r
    reflectance=.18;gloss=36.;\r
  }\r
  if(f<.5||abs(f-1.)<.1){\r
    if(p.y>.055&&f<.5){\r
      // Warm baked enamel and sun-faded yellow on exposed safety trims.\r
      reflectance=.096+.035*marks;\r
      gloss=24.;\r
      float yellow=smoothstep(.23,.48,albedo.r-albedo.g)*smoothstep(.07,.18,albedo.g-albedo.b);\r
      albedo=mix(albedo,vec3(.56,.295,.058),yellow*.62);\r
    }\r
    // Small directional scuffs, strongest at the exposed bevels.\r
    float edge=1.-smoothstep(.72,.93,max(max(an.x,an.y),an.z));\r
    float scratch=noise(uv*vec2(.18,4.5)+.23*marks);\r
    albedo+=vec3(.31,.29,.24)*(edge*.96+.08)*smoothstep(.38,.6,scratch+.47*marks);\r
  }\r
  if(f<1.5 && n.y>.9 && p.y<.055){\r
    float wear=noise(uv*vec2(.036,.008))+.5*noise(uv*.063);\r
    relief+=wear*.52;\r
    reflectance*=.55+smoothstep(-.2,.26,wear);\r
  }\r
  albedo*=max(.13,1.+relief);\r
  if(f<11.5)n=normalize(n+vec3(micro,marks,coarse)*.036);\r
  vec3 X=vec3(1,0,0), Z=vec3(0,0,1);\r
\r
  vec3 Y=vec3(0,1,0);\r
  vec3 gold=vec3(1.,.53,.245),white=vec3(1.,.806,.579),sky=vec3(.30,.69,.81);\r
  vec3 camera=p+eye;\r
  float occ=contact(n);\r
  // Soft, neutral ambient bounce and the same white balance in every bay.\r
  vec3 col=albedo*(vec3(.052,.054,.056)+vec3(.019,.018,.017)*n.y);\r
  col+=albedo*ambientLightColor*(.09+.19*max(0.,n.x));\r
  vec3 glare=vec3(0.);\r
  float roomZ=(berthWalls.x+berthWalls.y)*.5;\r
  float loungeZ=(sofaBounds.z+sofaBounds.w)*.5;\r
  bool inBerth=p.x<partitionEnd&&p.z>berthWalls.x&&p.z<berthWalls.y;\r
  float bedSpill=smoothstep(3.15,partitionEnd,p.x);\r
  if(inBerth){\r
    float bedside=abs(p.z-bed.y);\r
    vec2 b=p.xz-vec2((bed.x+bed.z)*.5,bed.y);\r
    float foot=rectSDF(b,vec2((bed.z-bed.x)*.5,bed.w));\r
    vec3 reading=vec3(bed.x+.30,1.018,bed.y-.876);\r
    float beam=1.-smoothstep(.91,1.18,p.y);\r
    col+=light(reading+X*.089-Y*.043,Z*.114,gold*(.024+.746*beam),.098);\r
    glare+=gold*.266*halo(reading+X*.094,X,Z,.129,.108);\r
    // The recess sees its own hooded light, not the strips over the doors.\r
    float bay=abs(p.x-(locker.x+.394));\r
    float recess=p.z-locker.y;\r
    float opening=1.-smoothstep(.355,.474,bay);\r
    float inset=opening*(1.-smoothstep(-.14,.13,recess));\r
    vec3 rail=vec3(locker.x+.394,2.015,locker.y-.094);\r
    float wash=1.-smoothstep(1.961,2.12,p.y);\r
    col+=light(rail-Y*.074,X*.323,vec3(1.,.675,.369)*wash*(.036+.884*inset),.107);\r
    glare+=gold*.28*halo(rail,Z,X,.34,.11);\r
    vec3 strip=vec3(locker.x-.454,2.215,locker.y+.052);\r
    float shutter=(1.-smoothstep(2.10,2.34,p.y))*(1.-inset);\r
    col+=light(strip+Z*.127-Y*.061,X*.301,white*(.019+.645*shutter),.146);\r
    glare+=white*.255*halo(strip,Z,X,.331,.126);\r
    // Recess and post shadows follow the jacket even in the side view.\r
    float clothShadow=exp(-pow(max(bay-.234,0.)*7.,2.)-pow(max(abs(p.y-1.434)-.266,0.)*9.,2.));\r
    occ*=1.-.86*clothShadow*(1.-smoothstep(-.49,-.364,recess));\r
\r
    vec3 picture=vec3(3.92,1.99,berthWalls.x+.224);\r
    col+=light(picture+Z*.12-Y*.045,X*.51,gold*(.018+.46*(1.-smoothstep(1.76,2.04,p.y))),.104);\r
    glare+=gold*.25*halo(picture,Z,X,.57,.083);\r
    vec3 sideLight=vec3(2.23,2.424,berthWalls.y-.325);\r
    col+=light(sideLight-Z*.289-Y*.102,X*.799,vec3(1.,.623,.34)*.693,.168);\r
    glare+=gold*.254*halo(sideLight,-Z,X,.88,.112);\r
\r
    // The paired strips use the same warm white as the central aisle.\r
    vec3 ceiling=vec3(2.63,extent.y-.308,roomZ);\r
    for(int side=-1;side<=1;side+=2){\r
      vec3 stripLight=ceiling+X*(float(side)*.608);\r
      col+=light(stripLight-Y*.055,Z*.76,white*.27,.42);\r
      glare+=white*.134*halo(stripLight,-Y,Z,.76,.085);\r
    }\r
    col+=light(vec3(centre-.79,extent.y-.356,1.90+aisleLampPitch),Z*.605,white*(.33*bedSpill),.31);\r
    occ*=overheadShadow(ceiling);\r
    // The blanket wraps over the base. Keep a tight occlusion band at\r
    // their seam, with a larger penumbra under the overhanging drawers.\r
    float edgeDistance=max(0.,foot);\r
    occ*=1.-.64*exp(-edgeDistance*6.5-abs(p.y-.0275)*12.);\r
    occ*=1.-.57*exp(-abs(p.x-bed.x-.49)*8.-abs(p.y-.58)*11.)*step(bedside,bed.w-.02);\r
    occ*=1.-.69*exp(-abs(p.y-.534)*37.-edgeDistance*13.);\r
    // Small contact details below the resolution of the cabin density field.\r
    if(f>1.5&&f<2.5&&bedside<bed.w&&p.y>.54&&p.y<.87){\r
      float hem=abs(b.x-.699+.028*sin(5.*(p.z-bed.y)))-.22;\r
      occ*=1.-.62*exp(-max(hem,0.)*39.);\r
    }\r
    if(f>6.5&&f<7.5&&abs(p.y-.502)<.01&&bedside>bed.w){\r
      float prop=length(p.xz-(bed.xy+vec2(.348,-1.08)))-.093;\r
      occ*=1.-.78*exp(-max(prop,0.)*29.);\r
    }\r
    if(p.y<.3)col+=gold*exp(-abs(foot-.047)*7.-abs(p.y-.09)*13.)*(albedo*1.09+.112);\r
    glare+=gold*.226*halo(vec3(bed.z-.026,.14,bed.y),X,Z,bed.w-.08,.052);\r
  }else{\r
    // Two recessed runs flank the aisle. Restrict spill to the open spine.\r
    float z=1.90+aisleLampPitch*clamp(floor((p.z-1.90)/aisleLampPitch+.5),0.,2.);\r
    float aisle=1.-smoothstep(1.35,3.48,abs(p.x-centre));\r
    // Cool, diffuse light through the roof. The well casts a narrow rim\r
    // high up and a soft pool that reaches the stools, fading at the aisle.\r
    vec2 delta=p.xz-skylight.xy;\r
    float drop=max(0.,extent.y-p.y);\r
    float spread=.105+.37*drop;\r
    float rim=rectSDF(delta-vec2(.19,.045)*drop,skylight.zw);\r
    float pool=1.-smoothstep(-.09,spread,rim);\r
    if(pool>0.){\r
      vec3 pane=vec3(skylight.x,extent.y+.036,skylight.y);\r
      vec3 daylight=vec3(.22,.54,1.)+ambientLightColor+2.5*nebulaFill(Y);\r
      col+=light(pane,Z*skylight.w,daylight*pool*(.58+.36*drop*drop),.64);\r
      col+=daylight*albedo*(.084*pool);\r
    }\r
    for(int side=-1;side<=1;side+=2){\r
      vec3 strip=vec3(centre+float(side)*.79,extent.y-.316,z);\r
      col+=light(strip-Y*.04,Z*.605,white*(.33*aisle*(1.-pool*.48)),.31);\r
      glare+=white*.134*halo(strip,-Y,Z,.605,.085);\r
    }\r
    col+=light(vec3(centre,1.412,.084),X*1.611,sky*.26,1.35)*smoothstep(centre-2.55,centre-.5,p.x);\r
    bool earthSide=p.x>earthWall-5.38;\r
    bool comms=earthSide&&p.z<4.05;\r
    bool baffle=comms||(earthSide&&p.z>7.46);\r
    vec3 key=vec3(centre+sign(p.x-centre)*.79,extent.y-.322,z);\r
    if(baffle){\r
      key=vec3(earthWall-3.18,extent.y-.398,comms?2.19:loungeZ);\r
      col+=light(key-Y*.02,Z*.92,vec3(1.,.71,.46)*.47,.87);\r
      // Keep the warm wash on the print without a visible halo on the lens.\r
      if(comms&&p.z>muralLight.z&&n.z<-.5&&p.y>.94&&p.y<muralLight.y){\r
        float edge=1.-smoothstep(1.48,1.94,abs(p.x-muralLight.x));\r
        float fade=smoothstep(.94,1.15,p.y)*smoothstep(0.,.05,muralLight.y-p.y);\r
        vec3 tint=vec3(1.,.84,.66)*edge*fade;\r
        col+=light(muralLight.xyz,X*1.49,tint*.096,.116);\r
        col+=light(muralLight.xyz-Y*.47-Z*.58,X*1.32,tint*.48,1.13);\r
      }\r
      // Warm reflected light around the lip of the suspended fin.\r
      if(f>10.5){\r
        float dx=abs(p.x-key.x);\r
        float falloff=(comms&&f<11.5) ? 2.48 : 3.1;\r
        float spread=exp(-falloff*dx-6.*max(abs(p.z-key.z)-.86,0.));\r
        glare+=albedo*(vec3(.14,.13,.12)+vec3(1.64,.92,.44)*spread);\r
      }\r
    }else if(earthSide||p.x<partitionEnd){\r
      if(earthSide)key=vec3(earthWall-2.99,extent.y-.322,5.53);\r
      else if(p.z<berthWalls.x)key=benchLight.xyz;\r
      else if(p.z<bathBack)key=vec3(2.48,extent.y-.322,bathLight.z-.13);\r
      else key=vec3(2.94,extent.y-.322,extent.z-1.14);\r
      col+=light(key-Y*.08,X*.715,white*(p.z<berthWalls.x?.99:.43),.39);\r
      glare+=white*.203*halo(key,-Y,X,.715,.128);\r
    }\r
    occ*=overheadShadow(key);\r
    if(p.x<partitionEnd){\r
      if(p.z<berthWalls.x){\r
        float chamber=1.-smoothstep(.22,.44,abs(p.x-fabLight.x));\r
        col+=light(fabLight.xyz-Y*.026,X*.24,white*.245*chamber,.077);\r
        col+=light(rackLight.xyz-Y*.064,X*.97,white*.52,.093);\r
        col+=light(driveLight.xyz,X*.226,sky*.117,.112);\r
        col+=light(vec3(.50,2.27,toolWallZ),Z*1.038,white*.688,.162);\r
        glare+=white*.255*halo(rackLight.xyz,-Y,X,1.01,.092);\r
      }else if(p.z<bathBack){\r
        col+=light(mirrorLight.xyz+Z*.226-Y*.049,X*.76,white*.701,.174);\r
        col+=light(vec3(.51,2.38,bathLight.z-.055),Z*.716,sky*.341,.287);\r
        glare+=white*.33*halo(mirrorLight.xyz,Z,X,.75,.142);\r
      }else{\r
        col+=light(vec3(3.77,1.83,extent.z-.28),X*1.74,sky*.26,.77);\r
        col+=light(vec3(.18,1.65,extent.z-1.14),Z*.57,sky*.19,.62);\r
        col+=light(posterLight.xyz-Y*.047+Z*.09,X*.423,gold*.464,.129);\r
        glare+=gold*.19*halo(posterLight.xyz,Z,X,.423,.114);\r
      }\r
    }\r
    if(p.z<4.05){\r
      col+=light(entryLight.xyz+Z*.038-Y*.058,X*(entryLight.w-.146),white*.206,.139);\r
      glare+=white*.308*halo(entryLight.xyz-Y*.009,Z,X,entryLight.w-.018,.123);\r
      if(earthSide){\r
        col+=light(commsLight.xyz,(X+Z)*.26,sky*.151,.127);\r
        col+=light(antennaLight.xyz,Z*.36,sky*.128,.127);\r
        col+=light(telemetryLight.xyz,Y*.29,sky*.115,.127);\r
        col+=light(clockGlow.xyz,X*.197,vec3(.127,.038,.016)*clockGlow.w,.14);\r
        col+=light(radioGlow.xyz,X*.088,vec3(.073,.029,.006)*radioGlow.w,.042);\r
        // Warm bounce below the corner hood, cooler light at the glass.\r
        vec3 wash=vec3(1.,.674,.391)*(.22*(1.-smoothstep(frontWash.y-.18,frontWash.y,p.y)));\r
        col+=light(frontWash.xyz,X*1.55,wash,.36);\r
        col+=light(sideWash.xyz,Z*1.18,wash,.36);\r
        col+=light(vec3(earthWall-.39,1.56,1.86),Z*1.39,sky*.22,.51);\r
        col+=light(vec3(earthWall-2.27,1.56,.26),X*1.79,sky*.14,.51);\r
      }\r
    }else if(p.x>partitionEnd+.35){\r
      if(p.z<8.18){\r
        col+=light(vec3(earthWall-2.15,1.736,4.797),X*1.49,gold*.53,.126);\r
        col+=light(vec3(earthWall-4.54,extent.y-1.209,barAxis),Z*.823,white*.66,.213);\r
        col+=light(vec3(earthWall-.657,1.997,5.776),Z*.64,sky*.407,.25);\r
        if(growGlow.w>0.&&p.x>growGlow.x-.85)col+=light(growGlow.xyz,Z*.254,vec3(.114,.087,.142),.085);\r
        glare+=gold*.349*halo(vec3(earthWall-2.144,1.74,4.61),Z,X,1.59,.142);\r
        glare+=white*.42*halo(vec3(earthWall-4.54,extent.y-1.193,barAxis),-Y,Z,.803,.13);\r
      }\r
      if(p.z>7.2){\r
        col+=light(vec3(earthWall-.639,1.123,loungeZ),Z*.761,sky*.258,.426);\r
        if(lanternGlow.w>0.)col+=light(lanternGlow.xyz,Y*.071,gold*.152,.089);\r
        if(coastGlow.w>0.)col+=light(coastGlow.xyz,X*.18,white*.107,.18);\r
        col+=light(arcadeScreen-Z*.105,X*.288,vec3(.29,.089,.104),.257);\r
        col+=light(vec3(sofaBounds.x+.086,1.723,sofaBounds.w+.042),X*1.45,gold*.462,.37);\r
        col+=gold*.148*exp(-abs(p.x-(sofaBounds.y-.097))*5.-abs(p.y-.14)*8.)*step(sofaBounds.z,p.z)*step(p.z,sofaBounds.w);\r
      }\r
    }\r
    if(abs(p.z-bathLight.z)<1.65)\r
      col+=light(bathLight,Z*.488,gold*.172,.213);\r
  }\r
  vec3 r=reflect(-v,n);\r
  float grazing=pow(1.-clamp(dot(n,v),0.,1.),3.);\r
  float reflected=pow(max(0.,r.y),6.)+.45*pow(max(0.,abs(r.x)),13.);\r
  col+=reflectance*(vec3(.054,.048,.037)*reflected+vec3(.096,.135,.159)*grazing);\r
  if(f>11.5){\r
    // The curved faceplate reflects the long doorway and a cool horizon.\r
    float horizon=exp(-abs(r.y+.19*r.z-.04)*6.);\r
    float rail=exp(-abs(r.y-.6)*53.)*smoothstep(.1,.6,-r.x);\r
    col+=vec3(.026,.103,.156)*horizon+vec3(.81,.61,.32)*rail;\r
    col+=vec3(.37,.56,.64)*grazing;\r
  }\r
  col+=sunlight(n,v,albedo,reflectance,gloss);\r
  col*=occ;\r
  // A light veil of reflected room colour pulls together silhouettes at depth.\r
  float farView=smoothstep(3.,13.,length(eye));\r
  col+=vec3(.012,.009,.006)*farView;\r
  if(f>3.5&&f<4.5)col=skin.rgb*1.86;\r
  if(f>5.5&&f<6.5)col=albedo*(1.04+.05*sin(p.y*1320.));\r
  col+=glare;\r
  // The cutaway needs even light for reading the plan. Exterior observers\r
  // still see the interior lit through the apertures.\r
  if(camera.y>7.)col+=albedo*.531;\r
  // Keep the exterior wall fill off the floor at the open doorway.\r
  if(p.x<.018||p.x>extent.x-.018||(p.z<.018&&!tread)||p.z>extent.z-.018)\r
    col+=albedo*(.48+nebulaFill(n));\r
  col=max(vec3(0.),col*vec3(1.016,.951,.892)+vec3(.0028,.0027,.0028));\r
  // Shoulder for the bright task lamps, with near-black steel still readable.\r
  col=(col*(1.+.25*col))/(1.+col);\r
  gl_FragColor=vec4(col,1.);\r
  #include <colorspace_fragment>\r
}\r
`,Qf=9590065,O_=14142131,jf=12090945,z_=new ri(.5,20,12);function Us(t,e,n,i,r,s,o){t.panel(e,n,i-.011,r+.012,s+.012,.054,ie,.026,v),t.panel(e,n,i,r,s,.033,o,.025),s>.3&&t.box(e+r*.397,n-s*.351,i+.003,.073,.015,.009,o===We?Xe:We),t.panel(e,n+s*.196,i+.006,Math.min(r*.55,.26),.055,.024,V,.014),t.box(e,n+s*.196+.014,i+.015,Math.min(r*.44,.22),.017,.021,C,v)}function b0(t,e,n,i,r=Xe){t.drum(e,n+.073,i,.045,.133,r,0,.052),t.drum(e,n+.14,i,.054,.01,C),t.drum(e,n+.146,i,.048,.003,V),t.shape(new vt(.038,.008,8,16),e+.05,n+.079,i,r,v)}function B_(t,e){const{kind:n,w:i,h:r,d:s}=e;switch(n){case"fabricator":t.at(0,0,0,Math.PI,()=>v_(t,s));break;case"bench":t.at(0,0,0,Math.PI,()=>x_(t,i,r,s));break;case"shopStool":t.at(0,0,0,.86,()=>h_(t,r));break;case"console":t.at(0,0,0,-Z,()=>c_(t,s,r,i));break;case"deskReturn":s_(t,i,r,s);break;case"chair":t.at(0,0,0,Z*1.5,()=>f_(t));break}}function H_(t,e){const{box:n,panel:i,print:r,soft:s,drum:o}=t,{w:a,h:l,d:c,kind:f}=e,d=(u=N)=>{n(0,l/2,0,a-.03,l,c-.032,u,v),n(0,.103,0,a,.167,c,H,Q),n(0,l-.012,0,a+.015,.065,c+.019,C,v)};switch(f){case"trunk":t.at(0,0,0,-Z,()=>{zv(t,c,l,a),t.at(0,l,0,0,()=>Yi(t,"trunk"))});break;case"shower":n4(t,a,c,l);break;case"sink":e4(t,a,c,l);break;case"toilet":t.at(0,0,0,Z,()=>jv(t));break;case"kitchen":{const u=a-.78;o4(t,a,l,c);for(const g of[-1,1])Us(t,(u-a)/2+g*u*.249,.507,c/2+.024,u*.487,.628,Rt);const h=l+wa.rise;t.at(.234,h,0,0,()=>{n(0,.0145,0,1.153,.029,.534,V,v);for(const g of[-1,1])o(g*.271,.0375,0,.189,.017,C);t.at(-.271,.046,.041,0,()=>{o(0,.103,0,.144,.206,We,v),o(0,.212,0,.164,.028,C),n(0,.245,0,.118,.04,.041,V);for(const g of[-1,1])n(g*.181,.14,0,.105,.034,.071,V)})}),i(0,1.422,-.319,a-.038,.85,.072,C,.04,v);for(let g=-1;g<=1;g++){const x=g*1.131;n(x,2.232,-.157,1.118,.973,.409,H),Us(t,x,2.291,.068,1.079,.68,g===-1?We:Rt),Lt(t,x,1.843,.067,.924,.129,4)}n(0,1.74,.037,a-.233,.028,.092,yt,xe);for(let g=0;g<4;g++){const x=g===0?-1.548:1.143+(g-1)*.163;o(x,h+.125,-.174,.063,.25,g===3?We:Xe),o(x,h+.266,-.174,.057,.032,N)}t.tube([[1.51,1.802,-.22],[1.55,1.571,-.179],[1.38,1.394,-.114],[1.147,1.747,-.134]],.01,H);break}case"washer":t.at(0,0,-c/2,Math.PI,()=>r4(t,a,l,c));break;case"coffee":{const{rise:u,thickness:h,overhang:g}=wa,x=l+u,p=x-h;n(0,p/2,0,a-.03,p,c-.032,N,v),n(0,.103,0,a,.167,c,H,Q),n(0,x-h/2,0,a+2*g,h,c+2*g,C,v),t.at(-.101,x-.0015,-.305,-Z,()=>a4(t)),b0(t,-.199,x-.0065,.413,We),t.at(0,x,0,0,()=>Yi(t,"coffee"));break}case"fridge":d(),t.at(-a/2,0,0,-Z,()=>{Us(t,0,.467,.027,c-.02,.604,N),i(0,1.397,.031,c-.022,1.18,.069,Rt,.078),i(.201,1.476,.049,.116,.648,.068,H,.036),n(-.103,1.51,.037,.294,.094,.015,H),r(-.103,1.51,.046,.182,.055,Bn("3 °C","#96efe5"),160,!0),n(.196,1.476,.076,.026,.426,.044,C),A_(t)});break;case"island":{const u=l+.006,h=a/2-.055,g=.646;n(h-g/2,.501,0,g,.943,c-.177,N,v),t.at(h,0,0,Z,()=>{for(const x of[-1,1])Us(t,x*.457,.553,.016,.886,.682,We);n(0,.189,.006,1.72,.027,.016,yt,xe)}),s(0,l-.05,0,a,.112,c,Qf,.041,pi),n(-a/2+.052,u+.002,0,.014,.004,c-.11,jf,v),b0(t,-.219,u-.0065,-.421,O_),t.at(-.042,u,.455,-Z+.17,()=>U_(t));break}case"stool":o(0,.084,0,a*.441,.098,H),o(0,.378,0,.043,.623,C),o(0,.62,0,.206,.054,N),o(0,.688,0,.208,.108,We,Vn),t.at(0,.248,0,0,()=>t.shape(new vt(.174,.014,8,24),0,0,0,C,v),Z);break;case"sofa":case"chaise":{const u=f==="sofa";s(0,.164,0,a-.057,.286,c-.069,H,.058),n(0,.177,0,a-.036,.028,c-.051,yt,xe),s(0,.266,0,a,.147,c,4402469,.046);const h=u?3:1;for(let g=0;g<h;g++){const x=c*((g+.5)/h-.5);if(s(u?.092:0,.408,x,u?a-.245:a-.021,.194,c/h-.04,6566699,.079,Vn),u){s(-.324,.652,x,.261,.689,c/h-.031,4729124,.089,Vn);for(let p=-2;p<=2;p++)s(-.211,.711,x+p*c/17,.106,.446,.157,6574922,.043,Oe,1);n(-.455,.297,x,.044,.122,c/h-.028,N,v)}}s(0,.588,c/2-.082,a,.523,.189,5712677,.058,Vn),u&&(s(0,.555,-c/2+.091,a,.467,.161,5712677,.061,Vn),t.at(-.32,1.012,.167,Z,()=>N4(t)),t.at(.03,.714,-c*.306,.061,()=>s(0,0,0,.211,.477,.616,10258784,.103,Oe),.22,0),t.at(-a/2,.6,0,-Z,()=>{i(0,0,.01,c-.24,.466,.055,4928813,.066,v);for(const g of[-1,0,1])Lt(t,g*.846,-.058,.022,.631,.129,4);n(0,.121,.013,c-.46,.035,.04,jf,v)}));break}case"table":s(0,.207,0,a-.261,.367,c-.427,N,.082,v),s(0,l-.037,0,a,.088,c,Qf,.032,pi),t.at(.047,l+.008,.456,-.107,()=>c4(t)),t.at(0,l+.008,0,0,()=>F4(t));break;case"screen":t.at(0,0,0,-Z,()=>{z4(t),Yi(t,"media")});break;case"arcade":t.at(0,0,0,Math.PI,()=>L4(t));break;case"credenza":d(),t.at(0,0,-c/2,Math.PI,()=>{for(const u of[-1,1])Us(t,u*a*.24,.444,0,a*.46,.449,6898745)}),t.at(-.207,l+.021,-.035,Math.PI+.35,()=>Ov(t)),b0(t,.194,l+.021,-.076,Rt),t.at(0,l+.021,0,0,()=>Yi(t,"cabinet"));break;case"plant":o(0,l*.157,0,a*.266,l*.291,10183745,0,a*.354),o(0,l*.311,0,a*.352,.043,H);for(let u=0;u<23;u++){const h=l*(.683-.064*(u%5)),g=Math.min(.079+u*.042,Math.asin(.41*a/h));t.at(0,l*.313,0,u*2.4,()=>{t.shape(z_,0,h*.475,0,[5861683,7503431,4677705][u%3],Q,.117,h,.037)},g)}break}}function G_(t){const{box:e,panel:n}=t,i=Tt.ceiling-.174,r=Tt.ceiling-1.19,s=Tt.width-4.54;for(const o of[-1,1]){const a=qi+o*.656;e(s,(i+r)/2,a,.028,i-r,.031,N,v),n(s,i,a+.064,.166,.079,.128,ie,.022,v)}e(s,r+.063,qi,.293,.123,1.841,H,v),e(s,r,qi,.179,.014,1.66,16768932,xe);for(const o of[-1,1])e(s,r+.059,qi+o*.841,.321,.134,.076,ge)}function V_(t){const e=r=>Fa.find(s=>s.kind===r),n=e("bed"),i=e("wardrobe");return new Hu(F_,t,{partitionEnd:{value:Pi},berthWalls:{value:new fe(Pt.front,Pt.back)},bathBack:{value:Xn},toolWallZ:{value:wu},aisleLampPitch:{value:jo},entryLight:{value:fv},sofaBounds:{value:new st(Sn.x,Sn.area.x1,Sn.z,Sn.area.z1)},bathLight:{value:new U(Kt.x,Kt.head-.1,Kt.z)},skylight:{value:new st(hr.x,hr.z,hr.width/2,hr.depth/2)},mirrorLight:{value:new st(0,0,0,0)},frontWash:{value:new st(0,0,0,0)},sideWash:{value:new st(0,0,0,0)},muralLight:{value:new st(0,0,0,0)},antennaLight:{value:new st(0,0,0,0)},commsLight:{value:new st(0,0,0,0)},telemetryLight:{value:new st(0,0,0,0)},benchLight:{value:new st(0,0,0,0)},rackLight:{value:new st(0,0,0,0)},driveLight:{value:new st(0,0,0,0)},posterLight:{value:new st(0,0,0,0)},clockGlow:{value:new st(0,0,0,0)},radioGlow:{value:new st(0,0,0,0)},coastGlow:{value:new st(0,0,0,0)},growGlow:{value:new st(0,0,0,0)},lanternGlow:{value:new st(0,0,0,0)},barAxis:{value:qi},arcadeScreen:{value:ju},fabLight:{value:new st(0,0,0,0)},grain:{value:Bu()},kilim:{value:R_()},bed:{value:new st(n.x,n.z+n.d/2,n.x+n.w,n.d/2)},locker:{value:new fe(i.x+i.w/2,i.z+i.d)}})}function W_(t,e,n){const i=V_(n);w_(i),i.reserve(ed,1.6,.88,384),_v(i,t,e),Nv(i,t,e);for(const r of Fa)i.at(r.x+r.w/2,0,r.z+r.d/2,0,()=>{B_(i,r),H_(i,r)});C_(i),P_(i),i.flush(t),i.at(Kt.x+zn/2,1.675,Pt.back+.48,Z,()=>$v(i)),i.at(ei.x,0,ei.back,Math.PI,()=>m_(i)),i.at(.261,0,wu,Z,()=>{u_(i),Yi(i,"toolRail")}),Yi(i,"walls"),G_(i),L_(i),C4(i),i.flush(e)}const cr=12959658,jt=13469748,jr=new ri(.5,32,20),X_=Bn("SUIT RACK");function Hs(t,e,n){const i=[],r=[],s=[];for(const[c,[f,d,u,h,g]]of e.entries())for(let x=0;x<24;x++){const p=x*Math.PI*2/24,m=c===0||c===e.length-1?0:.004*Math.sin(5*p+c*.7)+.002*Math.cos(9*p-c*.5);i.push(d+(h+m)*Math.sin(p),f+m*1.35,u+(g+m)*Math.cos(p)),r.push(x/24,c/(e.length-1));const _=c*24+x,y=c*24+(x+1)%24;c&&s.push(_-24,y-24,_,_,y-24,y)}const a=(e.length-1)*24;for(let c=1;c<23;c++)s.push(0,c+1,c,a,a+c,a+c+1);const l=new Wt;l.setAttribute("position",new ot(i,3)),l.setAttribute("uv",new ot(r,2)),l.setIndex(s),l.computeVertexNormals(),t.shape(l,0,0,0,n,Oe)}function k_(t){const{box:e,drum:n}=t;n(0,1.585,0,.185,.058,ie),n(0,1.62,0,.181,.023,C),n(0,1.64,0,.164,.02,We),t.shape(jr,0,1.826,-.017,Rt,bn,.443,.456,.46),t.shape(jr,0,1.831,.052,V,Q,.44,.349,.393),t.shape(jr,0,1.831,.066,jt,v,.425,.329,.389),t.shape(jr,0,1.831,.076,1385514,zu,.413,.313,.387);for(const i of[-1,1])t.at(.211*i,1.827,0,Z*i,()=>{t.at(0,0,0,0,()=>{n(0,0,0,.088,.046,ie),n(0,.026,0,.067,.016,C),n(0,.039,0,.044,.012,H)},Z),e(0,0,.049,.053,.012,.01,jt)}),e(i*.152,1.967,.09,.049,.057,.064,ie),e(i*.152,1.968,.124,.033,.021,.007,Xe);t.panel(0,1.67,.16,.135,.052,.085,N,.021,v);for(let i=-2;i<=2;i++)e(.021*i,1.671,.162,.009,.028,.008,V)}function q_(t,e){const{box:n,soft:i,panel:r,drum:s}=t;t.at(e*.134,0,0,e*.075,()=>{i(0,.127,.054,.215,.083,.363,V,.028,Q,1),i(0,.204,.052,.209,.167,.353,N,.068,Q),i(0,.19,.155,.213,.129,.173,ie,.049,Q,1),s(0,.264,0,.107,.115,ie,Q,.096),s(0,.287,0,.112,.028,C),Hs(t,[[.29,0,0,.092,.092],[.322,0,0,.112,.114],[.347,0,0,.102,.105],[.39,0,-.015,.116,.117],[.508,0,-.008,.107,.113],[.534,0,0,.089,.097]],cr),s(0,.55,0,.105,.131,N,Q);for(let o=0;o<4;o++)s(0,.512+o*.026,0,.113,.015,ie,Q);r(0,.558,.137,.173,.193,.081,H,.05,v),r(0,.561,.145,.144,.148,.021,C,.039),n(0,.609,.148,.078,.014,.01,jt),Hs(t,[[.602,0,0,.096,.094],[.636,0,0,.118,.125],[.667,0,0,.11,.118],[.718,-e*.002,-.003,.12,.132],[.866,-e*.011,0,.123,.143],[.895,-e*.013,0,.112,.134],[.939,-e*.015,0,.13,.145],[1.04,-e*.026,0,.112,.123]],cr),s(0,.688,0,.122,.041,ie,Q),t.at(e*.071,.795,.11,e*.55,()=>{i(0,0,0,.139,.19,.074,Xe,.02,Oe,1),r(0,.052,.048,.15,.091,.03,e===1?jt:N,.02),n(0,.01,.058,.033,.066,.017,H)})}),t.at(e*.296,1.46,0,0,()=>{t.shape(jr,0,0,0,cr,Oe,.257,.261,.295),s(0,-.042,0,.127,.07,e===1?jt:We,bn,.134),s(0,-.084,0,.123,.015,N),Hs(t,[[-.291,0,0,.082,.086],[-.26,0,0,.104,.109],[-.235,0,0,.097,.101],[-.159,0,0,.112,.115],[-.136,0,0,.107,.116],[-.072,0,0,.118,.124]],cr),s(0,-.314,0,.09,.111,V,Q);for(let o=0;o<4;o++)s(0,-.352+o*.029,0,.101,.015,N,Q);t.at(0,-.35,0,0,()=>{Hs(t,[[-.236,0,0,.072,.076],[-.207,0,0,.089,.09],[-.182,0,0,.081,.082],[-.102,0,0,.094,.097],[-.061,0,0,.088,.092],[0,0,0,.092,.091]],cr),s(0,-.226,0,.088,.049,ie),s(0,-.22,0,.09,.015,jt),r(0,-.104,.104,.113,.116,.052,N,.022,v),n(0,-.079,.106,.077,.012,.008,e===1?Ft:Xe),i(0,-.295,0,.13,.142,.145,N,.05,Q,1);for(let o=0;o<4;o++){const a=.096-.009*Math.abs(1-o);i((o-1.5)*.031,-.345-a/2,.015,.03,a,.071,H,.014,Q,1)}t.shape(jr,-e*.059,-.308,.068,ie,Q,.053,.112,.074)},-.243,-e*.15)},-.046,e*.168)}function Y_(t){const{box:e,panel:n,drum:i}=t;Hs(t,[[.921,0,0,.17,.106],[.982,0,0,.235,.144],[1.083,0,0,.228,.14],[1.137,0,0,.209,.131],[1.186,0,0,.222,.158],[1.214,0,0,.217,.148],[1.358,0,0,.244,.176],[1.495,0,0,.272,.16],[1.54,0,0,.23,.137],[1.58,0,0,.151,.116]],cr),t.soft(0,1.097,0,.474,.096,.308,ie,.041,Q,1),n(0,1.1,.169,.127,.078,.035,C,.014,v);for(const r of[-1,1])t.at(.173*r,1.352,.125,0,()=>{e(0,0,0,.062,.414,.053,H,Q),e(0,.129,.031,.048,.112,.011,jt),n(0,.093,.039,.075,.043,.017,C,.006,v)},-.085,-r*.19),t.at(.167*r,1.213,.158,0,()=>{i(0,0,0,.05,.078,V),i(0,.044,0,.042,.033,C),i(0,.067,0,.034,.018,r===1?jt:We)},Z),t.tube([[r*.167,1.213,.224],[r*.175,1.14,.255],[r*.234,1.076,.209],[r*.265,1.102,.048],[r*.251,1.161,-.147],[r*.159,1.26,-.215]],.022,r===1?9528627:H);n(0,1.362,.204,.295,.214,.094,N,.047,v),n(0,1.372,.222,.266,.158,.028,Rt,.035),t.print(0,1.399,.225,.204,.041,E4,160),e(0,1.342,.224,.191,.038,.014,V);for(let r=-2;r<=2;r++)e(r*.034,1.343,.234,.022,.013,.009,r===-2?Ft:C,r===-2?xe:v)}function Z_(t){const{panel:e,box:n}=t;Y_(t),k_(t),e(0,1.355,-.134,.488,.586,.193,ie,.054,v),e(0,1.532,-.198,.782,.119,.094,C,.02,v);for(const i of[-1,1])q_(t,i),e(i*.32,1.485,.129,.225,.21,.303,N,.056,v),e(i*.335,1.503,.148,.209,.155,.278,cr,.044),n(i*.33,1.536,.149,.134,.018,.009,jt),t.at(i*.134,0,0,i*.075,()=>{e(0,.432,.129,.176,.24,.071,ie,.034,v),e(0,.434,.145,.128,.202,.04,Xe,.027),n(0,.366,.146,.083,.022,.008,jt)}),t.at(i*.341,1.555,-.214,0,()=>{e(0,.05,.062,.074,.215,.14,jt,.019),t.shape(new vt(.045,.012,7,20),0,.163,0,C,v)})}function K_(t){const{box:e,panel:n,drum:i}=t;n(0,.086,.629,.319,.169,1.243,N,.039,v);for(const r of[-.514,.53]){e(0,.175,r,.268,.036,.171,C,v);for(const s of[-1,1])i(s*.083,.2,r,.023,.026,H)}n(0,1.353,-.146,.248,2.428,.324,jt,.044),n(0,1.34,-.134,.128,2.141,.063,ie,.021,v),i(0,1.226,-.119,.034,1.664,C),i(0,.601,-.119,.05,.602,H);for(const r of[.386,.894,1.929,2.299]){n(0,r,-.069,.276,.107,.413,N,.015,v),e(0,r,-.06,.183,.045,.019,C,v);for(const s of[-.105,.105])e(s,r,-.065,.023,.024,.016,V)}t.at(0,.403,.091,0,()=>{e(0,0,0,.108,.735,.105,jt),e(0,0,.057,.075,.433,.016,N,v)},-.775),t.at(0,2.553,-.022,0,()=>n(0,0,.083,.178,.761,.16,jt,.03),.868),n(0,2.787,.525,.268,.16,1.031,H,.038,v);for(let r=0;r<4;r++)e(0,.996+r*.097,-.126,.199,.025,.037,C,v)}function J_(t){const{box:e,panel:n,drum:i}=t;t.at(0,.349,.033,0,()=>Z_(t)),e(0,.053,-.032,1.376,.096,.942,V,Q);for(let s=-7;s<=7;s++)e(s*.085,.105,-.032,.048,.016,.919,N,v);for(const s of[-1,1])t.at(.79*s,0,0,0,()=>K_(t)),t.at(.63*s,2.559,-.272,0,()=>e(0,0,0,.135,.523,.143,N,v),0,s*.733),e(.624*s,.089,.461,.156,.044,.093,jt);n(0,2.857,.267,1.872,.241,.734,jt,.054),n(0,2.839,.287,1.377,.139,.036,H,.021,v),t.print(0,2.84,.291,.412,.067,X_,192),e(0,2.783,.422,1.49,.134,.159,ie,v),e(0,2.704,.42,1.194,.02,.081,16772294,xe);for(const s of[-1,1]){for(let o=0;o<3;o++)t.at(s*(.401+o*.087),2.84,.292,0,()=>{e(0,0,0,.046,.124,.012,jt)},0,-.356);t.at(.34*s,2.606,-.181,0,()=>{i(0,0,0,.109,.194,C,v),i(0,0,0,.114,.105,H)},0,Z),e(.34*s,2.724,-.183,.231,.097,.298,ie,v),e(.34*s,2.316,-.181,.058,.558,.026,H,Q),e(.34*s,2.319,-.166,.025,.513,.006,jt),n(.34*s,2.113,-.148,.092,.101,.072,C,.013,v),t.at(.34*s,2.067,-.181,0,()=>i(0,0,0,.023,.099,jt),Z)}t.tube([[-.779,2.425,-.193],[-.675,2.041,-.075],[-.628,1.198,.057],[-.664,.778,.228],[-.81,.842,.307],[-.892,1.377,.118],[-.846,2.396,-.161]],.028,V),n(.789,1.292,.067,.226,.474,.228,N,.034,v),n(.789,1.293,.079,.174,.409,.026,V,.019),e(.789,1.424,.083,.121,.028,.016,Ft,xe);for(const[s,o]of[[1.302,jt],[1.176,We]])t.at(.789,s,.094,0,()=>i(0,0,0,.046,.04,o),Z)}const eh=9906463,th=11811627,$_=(t,e,n)=>{t.scale(e/240,n/93),t.fillStyle="#d1bd92",t.fillRect(0,0,240,93),t.fillStyle="#252b30",t.fillRect(4,4,232,85),t.fillStyle="#e6d9b4",t.font="italic 900 46px Arial",t.fillText("KESTREL",11,52,216),t.fillStyle="#d55b36",t.fillRect(11,61,85,14),t.fillStyle="#e6d9b4",t.font="bold 15px Arial",t.fillText("TOOL WORKS",102,74);for(let i=0;i<26;i++)t.fillStyle=i%3?"#d1bd92":"#633734",t.fillRect(i*83%240,i*27%93,2+i%6,1.5)};function Q_(t){const{box:e,drum:n}=t;n(0,.162,0,.041,.025,C);for(const i of[-1,1])e(i*.031,.118,.012,.01,.083,.042,N,v);t.at(0,.079,.024,0,()=>{n(0,0,0,.06,.048,V,Q),n(0,0,0,.038,.052,C),n(0,0,0,.018,.079,H),n(0,0,0,.009,.086,Xe)},0,Z)}function j_(t){const e=[[.227,.92],[.327,.92],[.415,.921],[.445,.932],[.459,.918],[.46,.864],[.454,.788],[.46,.717]],n=new Jt(1,1,12,e.length-1),i=n.attributes.position;for(let r=0;r<i.count;r++){const[s,o]=e[Math.floor(r/13)],a=-i.getX(r)*.203,l=.007+.005*Math.sin(a*86+s*24)+.002*Math.cos(a*157);i.setXYZ(r,s+l,o+l+Math.abs(a)*.13,a+.026+.19*(s-.38))}n.computeVertexNormals(),t.shape(n,0,0,0,5793382,Oe)}function e5(t){const{box:e,drum:n}=t;e(-.209,.009,-.135,.315,.018,.054,H,Q);for(let i=0;i<8;i++){const r=-.34+.036*i,s=.011+85e-5*i,o=.029+.003*i;n(r,.018+o/2,-.135,s,o,C),n(r,.019+o,-.135,s*.66,.003,V)}t.at(.103,0,-.057,0,()=>{n(0,.006,0,.083,.012,H,Q),n(0,.021,0,.089,.024,C,v,.102),n(0,.033,0,.094,.002,N);for(const[i,r]of[[-.03,.02],[.015,-.04],[.044,.012],[-.035,-.032]])n(i,.039,r,.012,.011,Xe),n(i,.045,r,.006,.002,V)});for(const[i,r,s]of[[-.21,.025,.16],[-.161,.125,-.258]])t.at(i,.006,r,s,()=>{e(0,0,0,.23,.011,.023,C,v),e(0,.006,0,.146,.002,.009,N,v),t.shape(new vt(.019,.006,6,14).rotateX(Z),-.125,0,0,C,v),t.shape(new vt(.022,.007,6,12,Math.PI*1.46).rotateZ(.27*Math.PI).rotateX(Z),.125,0,0,C,v)})}function t5(t){const{box:e,panel:n}=t;for(const r of[-1,1])for(const s of[-1,1])t.at(r*.358,0,s*.158,r*.28+s*.48,()=>Q_(t));n(0,.192,.235,.895,.054,.47,H,.019,v),n(0,.54,.199,.866,.666,.422,eh,.023),n(0,.536,.205,.798,.641,.028,V,.011);for(const r of[-1,1])e(r*.42,.545,.218,.043,.668,.036,th),e(r*.42,.277,.237,.034,.011,.003,C,v);let i=.224;for(const[r,s]of[.187,.139,.108,.079,.074].entries()){const o=r===4?.084:0,a=.223+o;if(o){e(0,i+.008,.246,.754,.015,.108,N,v);for(const l of[-1,1])e(l*.369,i+.033,.246,.013,.063,.113,C,v);for(let l=-4;l<=4;l++)e(l*.071,i+.024,.248,.041,.014,.061,H,Q)}n(0,i+s/2,a,.778,s,.021,eh,.01),e(0,i+s-.025,a+.004,.712,.034,.007,H),e(0,i+s-.018,a+.012,.715,.012,.021,C,v),r<3&&e(-.312,i+.022,a+.002,.071,.012,.005,Xe),i+=s+.01}e(0,.882,0,.897,.046,.478,th),e(0,.911,0,.869,.012,.447,V,Q);for(const r of[-1,1])e(0,.914,r*.233,.899,.023,.013,C,v);t.tube([[-.422,.813,-.167],[-.508,.813,-.167],[-.518,.813,-.123],[-.518,.813,.123],[-.508,.813,.167],[-.422,.813,.167]],.014,C,v),t.at(-.518,.813,0,0,()=>t.drum(0,0,0,.019,.225,H,Q),Z),t.at(-.434,.628,-.027,-Z,()=>{t.print(0,0,0,.238,.092,$_,156);for(let r=0;r<3;r++)e(-.069+r*.046,-.092,0,.031,.055,.003,r===1?Xe:ie)},0,-.052),t.at(0,.917,0,0,()=>e5(t)),j_(t)}const fr=14931640,Al=11289644,vr=2708567,n5=new ri(1,16,12),i5=Bn("Ø 136 mm","#292c2b"),r5=(t,e,n)=>{t.fillStyle="#143842",t.fillRect(0,0,e,n),t.fillStyle="#fa6736",t.beginPath(),t.arc(e*.63,n*.46,e*.255,0,Math.PI*2),t.fill(),t.fillStyle="#efdcaf";for(let i=0;i<16;i++)t.fillRect(e*.09,n*(.52+i*.018),e*.82,n*.008);t.font="bold "+n*.147+"px sans-serif",t.fillText("SOL",.086*e,.203*n),t.font=n*.04+"px monospace",t.fillText("SOL  FM",.09*e,.926*n)},s5=(t,e,n)=>{t.fillStyle="#364c50",t.fillRect(0,0,e,n);for(const[i,r]of[[.025,"#b6a67f"],[.048,"#263f41"],[.079,"#a04631"],[.105,"#243133"]])t.lineWidth=e*.012,t.strokeStyle=r,t.strokeRect(e*i,e*i,e*(1-2*i),n-2*e*i);for(let i=0;i<37;i++)t.fillStyle=i%4?"#967250":"#c9aa80",t.fillRect(e*(.062+i*.024),e*.055,e*.009,e*.021),t.fillRect(e*(.062+i*.024),n-e*.076,e*.009,e*.021);for(let i=0;i<24;i++)t.fillStyle=i%3?"#2a3e42":"#516365",t.fillRect(e*.122,n*(.149+.03*i),e*.756,n*.013)};function o5(t){const{panel:e,soft:n,box:i}=t;e(0,.214,.441,2.106,.307,.934,H,.088,v),i(0,.116,.436,1.864,.032,.042,yt,xe),e(0,.296,.469,2.079,.104,.146,C,.038,v),e(0,.534,-.307,2.116,.749,.191,N,.114,v),t.at(0,0,-.49,Math.PI,()=>{e(0,.567,.061,2.037,.526,.088,Xe,.09,v),e(0,.553,.082,1.943,.411,.057,H,.079,v);for(const r of[-1,1]){e(r*.461,.566,.1,.846,.306,.067,N,.058);for(let s=0;s<4;s++)i(r*.474,.622-s*.038,.112,.598,.017,.023,V);i(r*.805,.57,.123,.049,.214,.042,ge)}});for(const r of[-1,1]){const s=.468*r;n(s,.433,.103,.923,.186,.709,Al,.068,Oe),n(s,.424,.103,.925,.022,.712,6302497,.01,Oe),t.at(s,.706,-.275,0,()=>{n(0,0,0,.916,.589,.21,We,.08,Oe);for(let o=-2;o<=2;o++)n(o*.174,.011,.077,.173,.456,.084,Al,.033,Oe),i(o*.174,-.197,.111,.121,.012,.008,12943448,Oe);n(0,.244,.042,.844,.119,.2,8991011,.047,Oe)},-.177),t.at(r*.989,0,.006,r*Z,()=>{e(0,.418,.082,.927,.482,.159,N,.117,v),e(0,.443,.115,.823,.371,.062,Xe,.093,v),n(0,.671,0,.825,.078,.17,3485228,.029),i(.24,.333,.124,.133,.046,.028,ge)})}t.at(.46,0,0,-.048,()=>{n(0,.539,.164,.57,.042,.609,vr,.02,Sa),n(0,.439,.463,.568,.223,.042,vr,.02,Sa);for(let r=0;r<3;r++)i(0,.365+.023*r,.487,.55,.009,.004,r===2?ge:Xe,Oe);for(let r=-8;r<=8;r++)i(r*.032,.311,.464,.009,.069,.009,Xe,Oe)}),t.at(-.649,.684,-.047,.158,()=>{n(0,0,0,.453,.417,.179,12029009,.078,Oe);for(let r=-1;r<=1;r++)i(r*.031,.003,.092,.014,.321,.004,7681572,Oe)},-.279,.163)}function a5(t){const{drum:e,box:n}=t;e(0,.042,0,.275,.073,H),e(0,.104,0,.189,.061,C),e(0,.235,0,.083,.271,N),e(0,.275,0,.089,.041,ge),e(0,.416,0,.409,.072,H),e(0,.438,0,.43,.041,Xe),e(0,.461,0,.409,.018,7420970),e(0,.471,0,.387,.009,9721912);for(let i=0;i<2;i++)t.at(.109+i*.028,.48+i*.022,.048,.31-i*.519,()=>{n(0,0,0,.173,.017,.244,i?Xe:We),i&&t.at(0,.009,0,0,()=>t.print(0,0,0,.176,.242,r5,192),-Z)});t.at(-.166,.475,-.084,.39,()=>{e(0,.004,0,.082,.008,V),e(0,.064,0,.048,.106,fr,v,.054),e(0,.118,0,.056,.007,vr),e(0,.122,0,.049,.003,3217416),e(0,.039,0,.051,.017,We),t.shape(new vt(.036,.007,8,18),-.05,.068,0,fr,v)}),t.at(-.13,.476,.154,-.33,()=>{e(0,.009,0,.056,.018,fr),e(0,.057,0,.061,.082,Al,v,.115),e(0,.098,0,.118,.009,fr),e(0,.103,0,.107,.003,8992280);for(let i=-2;i<=2;i++){const r=.017*i;t.tube([[-.08,.106,r],[-.047,.11,r+.011],[-.018,.107,r-.008],[.049,.107,r+.014]],.003,15574087),n(.046,.112,r,.011,.007,.009,7840596)}e(.027,.11,.037,.033,.009,fr),e(.025,.116,.042,.018,.005,ge);for(const i of[-1,1])t.at(-.02,.118,-.043+i*.009,-.24+i*.04,()=>{n(0,0,0,.277,.007,.007,13077076),n(-.112,0,0,.054,.008,.008,H)})}),t.at(.096,.478,-.231,0,()=>{e(0,.033,0,.057,.066,H),e(0,.125,0,.042,.128,16766358,xe),e(0,.192,0,.054,.027,N),e(0,.211,0,.021,.014,ge);for(const i of[-1,1])n(.046*i,.127,0,.007,.147,.007,C);t.tube([[-.054,.201,0],[-.048,.265,.016],[.048,.265,.016],[.054,.201,0]],.004,N)})}function l5(t){const{box:e,soft:n}=t;for(const i of[-1,1]){const r=.243*i;for(const s of[-1,1])t.tube([[r+s*.014,.024,.228*s],[r+s*.014,.437,-.201*s]],.014,C,v),e(r+s*.014,.024,.227*s,.051,.043,.077,V,Q);t.tube([[r,.263,-.03],[r,.439,-.202],[r,.87,-.291]],.014,N,v),t.at(r,.236,.009,0,()=>t.drum(0,0,0,.033,.076,ge),0,Z),e(r,.448,0,.055,.069,.46,vr,Oe),e(0,.418,.202*i,.505,.023,.024,N,v)}n(0,.444,.008,.478,.046,.463,vr,.021,Oe),t.at(0,.747,-.262,0,()=>{n(0,0,0,.542,.267,.062,vr,.026,Sa);for(const i of[-1,1])e(.224*i,0,.032,.024,.26,.009,1391939,Oe);e(.144,-.073,.034,.081,.032,.008,ge)},-.207)}function c5(t){const{box:e,panel:n,drum:i}=t;n(0,.194,.234,.727,.374,.462,N,.046,v),n(0,.176,.241,.635,.229,.028,H,.039),e(0,.174,.262,.235,.04,.039,C,v);for(const r of[-1,1])e(r*.287,.197,0,.047,.387,.491,V),e(r*.236,.356,.236,.068,.138,.041,C,v);e(0,.451,0,.673,.148,.414,We),e(0,.524,0,.655,.031,.396,H,Q),t.at(0,.521,-.179,0,()=>{n(0,.191,.024,.678,.38,.079,We,.041),n(0,.19,.046,.642,.34,.03,V,.033,Q);for(let r=-4;r<=4;r++)e(r*.061,.19,.048,.031,.305,.021,H,Q);n(-.111,.193,.063,.269,.147,.012,Xe,.013),t.print(-.111,.193,.065,.222,.058,Bn("OPTICS","#272c2c"),160),e(.187,.195,.059,.044,.313,.018,N,Oe)},-.224);for(let r=0;r<4;r++){const s=(r-1.5)*.147,o=.075+r*.022;i(s,.541,.018,.064,.011,V),r!==1&&(i(s,.54+o/2,.018,.049,o,C),i(s,.535+o*.78,.018,.056,o*.52,H),i(s,.54+o*.62,.018,.057,.012,[ge,0,Ft,We][r]),i(s,.544+o,.018,.038,.011,3233397),i(s,.551+o,.018,.024,.004,1054240))}}function f5(t){t.drum(0,.228,0,.175,.437,fr,v,.234),t.drum(0,.416,0,.239,.056,vr),t.drum(0,.457,0,.222,.016,3745569);for(let e=0;e<23;e++)t.at(0,.454,0,e*2.4,()=>{const n=.22+.208*(e%6)/5,i=.39+.56*(e%7)/6-n*.33,r=[],s=[],o=[];for(let c=0;c<=9;c++){const f=c/9,d=.061*Math.sin(Math.PI*f)**.65,u=i*(1.67*f-.79*f*f),h=n*(.134+.866*f**1.64);for(const x of[-1,0,1])r.push(d*x,u+Math.abs(x)*d*.36,h+x*d*.16),o.push(.5+.5*x,f);const g=c*3;if(c>0)for(const x of[g,g+1])s.push(x-3,x,x+1,x+1,x-2,x-3)}const a=new Wt;a.setAttribute("position",new ot(r,3)),a.setAttribute("uv",new ot(o,2)),a.setIndex(s),a.computeVertexNormals(),t.shape(a,0,0,0,[5275730,9218659,3564610][e%3],Oe),a.setIndex(s.reverse());const l=a.getAttribute("normal");for(let c=0;c<l.count;c++)l.setXYZ(c,-l.getX(c),-l.getY(c),-l.getZ(c));t.shape(a,0,0,0,4354377,Oe)})}function h5(t){const{box:e,drum:n,print:i}=t;for(let r=0;r<3;r++)t.at(0,0,0,r*Math.PI*2/3+.34,()=>{n(0,.035,.619,.057,.062,V),t.at(0,.58,.364,0,()=>{n(0,-.212,0,.022,.786,C),n(0,.211,0,.036,.718,H),n(0,-.132,0,.041,.076,N),e(.037,-.131,0,.059,.032,.026,ge),e(0,.256,.036,.019,.448,.007,Xe)},-.44),t.tube([[0,.372,.024],[0,.414,.439]],.012,C,v)});n(0,.378,0,.097,.027,H),n(0,.827,0,.031,.983,N),n(0,1.105,0,.143,.069,H),n(0,1.176,0,.119,.074,C),n(0,1.225,0,.121,.024,ge),n(0,1.272,0,.102,.074,V),t.at(0,1.293,0,2.22,()=>{for(const r of[-1,1])t.panel(.106*r,.115,.048,.042,.299,.096,N,.017,v),t.at(.128*r,.216,0,0,()=>{n(0,0,0,.061,.091,H),n(0,.041,0,.048,.023,C),n(0,.057,0,.033,.015,ge)},0,-r*Z);t.at(0,.216,0,0,()=>{t.at(0,0,0,0,()=>{const r=(s,o,a,l,c=a)=>t.shape(new yn(c,a,o-s,48),0,(s+o)/2,0,l,v);r(-.423,.659,.076,fr);for(const s of[-.204,.146])r(s-.022,s+.022,.086,H),r(s-.015,s+.015,.087,C),e(0,s,.085,.073,.049,.023,H);r(.51,.561,.079,N,.091),r(.561,.75,.091,H),t.shape(new yn(.092,.091,.064,48,1,!0),0,.782,0,N,v),r(.57,.582,.092,We),t.shape(new Da(.078,.092,48).rotateX(-Z),0,.814,0,N,v),t.shape(new yn(.078,.078,.063,48,1,!0).scale(-1,1,1),0,.782,0,V,Q),r(.748,.753,.077,1325653),r(.753,.754,.068,1658470),r(-.489,-.405,.054,C,.081),r(-.597,-.489,.044,N),r(-.694,-.59,.024,C);for(let s=0;s<9;s++)r(-.579+s*.008,-.575+s*.008,.046,H);r(-.743,-.683,.032,H),r(-.75,-.742,.028,1983569);for(const s of[-.293,-.109])e(0,s,-.098,.027,.026,.064,N);n(0,-.218,-.134,.021,.346,N),n(0,-.047,-.134,.026,.027,C),n(0,-.411,-.134,.016,.052,H),t.at(0,-.537,0,0,()=>{n(0,0,0,.011,.184,C);for(const s of[-1,1])n(0,s*.092,0,.032,.034,H)},0,Z)},Z),e(0,-.084,-.021,.062,.018,.456,N,v);for(const r of[-1,1])t.at(r*.074,0,.337,r*Z,()=>{i(0,0,.003,.183,.026,i5,192)});t.tube([[.053,0,-.457],[.137,-.152,-.39],[.104,-.303,-.173],[.099,-.192,-.047]],.006,V)},-.364)})}function u5(t){const{box:e,panel:n,print:i}=t;n(0,.142,.628,3.464,.284,1.242,N,.098,v),n(0,1.103,-.127,3.364,1.746,.447,H,.11,v);for(const r of[-1.588,.437,1.588]){n(r,1.061,.421,.157,1.925,1.005,N,.067,v),n(r,1.145,.452,.117,1.621,.055,ge,.036);for(const s of[.589,1.571])e(r,s,.469,.133,.068,.042,C)}n(-.548,1.034,.012,1.815,1.488,.126,V,.114);for(let r=0;r<4;r++){const s=-1.21+r*.426;t.drum(s,.956,.238,.18,1.252,r===3?We:8686986),t.drum(s,1.608,.238,.179,.105,N,v,.103);for(const o of[.574,1.307,1.433])t.drum(s,o,.238,.188,.066,o===1.307?ge:H);t.tube([[s,1.653,.238],[s,1.79,.236],[s,1.817,-.046],[s,1.813,-.429]],.045,C,v)}for(const r of[.519,1.243])e(-.563,r,.449,1.973,.066,.073,N,v);n(1.012,1.038,.454,.938,1.546,.643,Xe,.096,v),n(1.012,1.302,.488,.793,.491,.073,H,.049,v),i(1.012,1.32,.49,.652,.319,Kv,384,!0),Lt(t,1.012,.581,.481,.705,.393,8);for(let r=0;r<4;r++)e(.754+r*.153,.933,.487,.091,.031,.039,r===3?Ft:N,r===3?xe:v);n(.01,1.967,.565,3.402,.155,1.114,N,.044,v),e(.977,1.88,.467,.868,.036,.096,yt,xe),t.tube([[1.391,.918,.527],[1.35,.132,.71],[.772,.046,.886],[.228,.046,.842],[-.399,.354,.474]],.034,V)}function d5(t){const{box:e,panel:n,drum:i}=t;for(const r of[-1,1]){for(const s of[-.241,.241])t.at(r*.333,.111,s,0,()=>{i(0,0,0,.104,.082,V,Q),i(0,r*.043,0,.071,.012,C),i(0,r*.052,0,.034,.014,N)},0,-Z),e(r*.268,.172,s,.048,.155,.093,N,v);e(0,.214,r*.33,.788,.071,.052,H,Q),e(0,.224,r*.359,.454,.018,.009,ge)}e(0,.236,0,.776,.073,.644,N,v),n(0,.386,.324,.734,.236,.635,ge,.043,v),n(0,.386,.335,.606,.17,.022,H,.024),Lt(t,-.079,.386,.341,.398,.129,4);for(let r=0;r<4;r++)e(.182+.025*r,.386,.35,.014,.064,.01,r===3?N:Ft,r===3?v:xe);n(0,.72,.044,.695,.476,.328,ie,.056,v);for(const r of[-1,1])e(r*.34,.741,-.178,.044,.573,.12,C,v),e(r*.362,.752,-.178,.012,.236,.093,We);t.tube([[-.34,.938,-.182],[-.339,1.129,-.295],[-.284,1.184,-.332],[.284,1.184,-.332],[.339,1.129,-.295],[.34,.938,-.182]],.024,C,v),t.soft(0,1.211,-.349,.386,.059,.057,V,.019),t.at(-.076,.808,.044,0,()=>{t.at(0,0,0,0,()=>{i(0,.029,0,.294,.052,H),i(0,.113,0,.242,.146,We),i(0,.201,0,.14,.069,N),i(0,.239,0,.095,.016,C),i(0,.252,0,.046,.021,V)},Z);for(const r of[.151,.192,.233])t.shape(new vt(r,.021,8,36),0,0,.197,15036722,Q);t.shape(new vt(.277,.018,6,36),0,0,.218,C,v);for(let r=0;r<3;r++)t.at(0,0,0,0,()=>{n(0,.199,.245,.043,.157,.023,N,.011,v),e(0,.156,.247,.023,.021,.007,ge)},0,r*Math.PI*2/3)}),t.tube([[.084,1.008,.241],[.219,.989,.263],[.273,.847,.262],[.359,.839,.207],[.359,.948,.119],[.284,.989,.088]],.021,15036722),n(.285,.628,.159,.152,.183,.134,H,.022,v),i(.284,.79,.092,.059,.264,V,Q);for(const r of[.718,.893])i(.284,r,.092,.064,.029,C);i(.284,.94,.092,.033,.093,H)}function p5(t){function e(n,i,r,s){t.panel(0,i/2,r/2,n,i,r,H,.059,v);for(let o=0;o<4;o++)t.at(0,0,0,o*Z,()=>{const a=o%2?r:n,l=(o%2?n:r)/2;t.panel(0,i*.478,l+.018,a-.051,i*.717,.064,s,.05,v),t.panel(0,i*.591,l+.032,a*.471,.089,.031,N,.019),t.box(0,i*.585,l+.048,a*.291,.038,.028,V);for(const c of[-1,1])t.box(c*a*.351,i*.486,l+.019,.056,i*.937,.062,N,v),t.box(c*a*.351,i*.713,l+.068,.074,.114,.053,C,v)});t.box(0,i-.028,0,n+.035,.052,r+.031,s);for(let o=-1;o<=1;o++)t.box(0,i+.007,o*r*.236,n*.84,.022,r*.163,N,v)}e(1.569,.599,.958,Xe),t.at(.282,.619,-.011,0,()=>e(.781,.433,.654,ge)),t.at(-.47,.618,.098,0,()=>e(.507,.236,.433,We))}function m5(t,e,n){const i=[],[r,s,o]=n;t.drum(r,s/2,o,.032,s,N),t.drum(r,.541,o,.068,1.071,H);for(const c of[.24,1.02,s-.12])t.drum(r,c,o,.071,.053,ge);t.drum(r,s,o,.073,.104,N);function a(c,f,d,u){function h(g){const x=(p,m)=>p+(m-p)*g;return[x(c[0],f[0]),x(c[1],f[1])-4*u*g*(1-g),x(c[2],f[2])]}t.tube(Array.from({length:11},(g,x)=>h(x/10)),.0095,V);for(let g=0;g<d;g++){const[x,p,m]=h((g+.5)/d),_=g%3===0?.098:.064;t.drum(x,p-_/2,m,.013,_,H),t.drum(x,p-_,m,.029,.054,N),t.drum(x,p-_-.023,m,.026,.015,ge);const y=[x,p-_-.071,m];t.shape(n5,...y,16768412,xe,.045,.056,.045),i.push(y)}}t.box(-2.292,2.984,-.97,.054,.091,.122,C,v),a([-2.319,2.984,-.97],n,9,.465),a(n,[.17-Tt.width/2,3.16,-.16],7,.351);const l=new La(new Jt(.552,.552),new tn({transparent:!0,depthWrite:!1,blending:Js,vertexShader:`
      varying vec2 q;
      void main(){
        vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        center.xyz+=vec3(position.xy,.059);
        q=uv*2.-1.;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 q;
      void main(){
        float r=length(q);
        float g=exp(-r*5.5)+.41*exp(-r*r*13.);
        gl_FragColor=vec4(1.,.45,.11,g*(1.-smoothstep(.72,.99,r)));
      }`}),i.length);i.forEach((c,f)=>l.setMatrixAt(f,new bt().makeTranslation(...c))),e.add(l)}function g5(t){const{drum:e,box:n}=t;e(0,.031,0,Ai.radius,.062,V,Q),e(0,.088,0,.286,.064,ie,v,.272),e(0,.122,0,.245,.013,6674431,xe),e(0,.137,0,.237,.023,C,v,.218),e(0,.15,0,.193,.013,V),e(0,.158,0,.108,.008,9562879,xe);for(let i=0;i<12;i++)t.at(0,0,0,i*Math.PI/6,()=>{n(0,.106,.275,.054,.058,.029,H,v),n(0,.136,.274,.032,.003,.016,i%3?C:ge),n(0,.158,.156,.011,.006,.042,i%3?N:7986431,i%3?v:xe)})}function x5(t,e,n){const{seat:i,table:r,pot:s,folding:o,scope:a,optics:l,rack:c,power:f,cargo:d,pole:u}=e.terrace,h=m=>[m.x+m.w/2,m.z+m.d/2];function g(m,_,y){const[S,E]=h(m);t.at(S,0,E,_,()=>y(t))}t.at(4.096,.014,-1.572-$r,0,()=>t.print(0,0,0,2.798,2.12,s5,512),-Z),g(i,Z,o5),g(r,Z,a5),g(s,0,f5),g(o,-2.72,l5),g(a,0,h5),g(l,.103,c5),g(c,Z,u5),g(e.terrace.eva,Z,J_),g(e.terrace.toolCart,e.terrace.toolCart.yaw,t5),g(f,f.yaw,d5),g(d,d.yaw,p5),g(e.terrace.emitter,0,g5);const[x,p]=h(u);m5(t,n,[x,u.h,p])}function v5(t){const{box:e,panel:n}=t;n(0,0,.103,2.276,.492,.081,H,.085,v);for(let o=-2;o<=2;o++)e(0,o*.081,.11,2.145,.015,.028,H,v);for(const o of[-.981,.981]){e(o,0,.048,.064,.516,.124,Zi,v);for(const a of[-.194,.194])e(o,a,.127,.062,.026,.04,Gt,v)}const i=16741706,r=6022892,s=(o,a=i,l=.162)=>{t.tube(o.map(([c,f])=>[c+f*.22,f,l]),.014,a,xe)};s([[-.51,.09],[-.568,.158],[-.717,.15],[-.843,.032],[-.839,-.082],[-.689,-.122],[-.548,-.061],[-.498,.039],[-.545,.103],[-.633,.087]]),s([[-.532,-.106],[-.432,-.015],[-.421,.056],[-.46,.034],[-.346,.018],[-.367,-.092],[-.268,-.069]]),s([[-.248,-.05],[-.153,.13],[-.19,.176],[-.247,.093],[-.235,-.087],[-.139,-.093],[-.066,-.003],[-.1,.037],[-.192,-.007],[-.092,-.048],[.023,.013]]),s([[.06,.039],[.033,-.072],[.084,-.104],[.237,-.018]]),s([[.056,.115],[.059,.139]]),s([[.297,.169],[.23,-.067],[.293,-.099],[.449,-.03]]),s([[.162,.073],[.397,.084]]),s([[-.76,-.194],[-.122,-.156],[.49,-.132],[.704,-.044]],r,.189),s([[.678,.166],[.706,.078],[.804,.035],[.699,.012],[.668,-.083],[.64,.012],[.544,.035],[.644,.069],[.678,.166]],r)}const{width:wi,depth:oa,ceiling:mr}=Tt,Rl=13093313,Qi=4741221,ms=.215,gr=2.46;function es(t,e,n,i){switch(e){case"front":return t.at(n-wi/2,0,0,Math.PI,i);case"aft":return t.at(n-wi/2,0,oa,0,i);case"port":return t.at(-wi/2,0,n,-Z,i);case"starboard":return t.at(wi/2,0,n,Z,i)}}function ho(t,e,[n,i],[r,s],o){const a=new Di;a.moveTo(0,n),a.lineTo(-i,n),a.lineTo(-s,r),a.lineTo(0,r),a.closePath();const l=new gi(a,{depth:e,bevelEnabled:!1});t.shape(l.rotateY(Z),-e/2,0,0,ie,v);const c=Math.hypot(r-n,s-i);t.at(0,(n+r)/2,(i+s)/2,0,()=>o(c),Math.atan2(s-i,r-n))}function oc(t,e){t.box(0,.056,.214,e-.034,.104,.428,V),t.panel(0,.137,pn-.009,e,ms-.059,pn-.015,Qi,.038,v),t.box(0,.189,pn-.011,e-.087,.018,.022,N,v)}function qo(t){function e([n,i],[r,s],o){const a=new wn(1,1,1),l=a.attributes.position;for(let c=0;c<l.count;c++){const f=l.getX(c)+.5,d=l.getZ(c)+.5,u=l.getY(c)>0,h=u?s:i;l.setXYZ(c,f*h*(1-.38*d),u?r:n,d*h*(1-.38*f))}a.computeVertexNormals(),t.shape(a,0,0,0,o,v)}e([.019,.48],[ms,.48],Qi),e([ms,pn-.049],[gr,.1],C),e([gr,.19],[gr+.07,.19],H),e([gr+.07,.273],[mr-.102,.11],Qi)}function _5(t,e){t.at(e,0,0,0,()=>{oc(t,.364),ho(t,.364,[ms,pn-.049],[.885,.33],n=>{t.panel(0,0,.023,.339,n-.027,.031,C,.041,v),Lt(t,0,-.064,.034,.236,.193,4)})})}function M5(t,e,n){oc(t,e),ho(t,e,[ms,pn-.049],[gr,.1],i=>{const r=e/2-.039;t.panel(0,0,.032,e-.036,i-.044,.042,n?ge:Rl,.064,v);for(const s of[-1,1])t.box(s*r,0,.036,.019,i-.196,.012,C,v);if(n)t.print(0,.852,.035,.414,.109,b4,256),t.box(0,.736,.036,.38,.015,.007,H),Lt(t,0,-.427,.046,.356,.63,12);else if(e>.63){t.panel(0,.083,.041,e-.216,i-.54,.014,N,.085,v),t.panel(0,.083,.052,e-.249,i-.574,.017,Rl,.074);for(let s=0;s<2;s++)t.panel(0,-.544+s*.093,.058,e*.56,.053,.011,ie,.021);for(const s of[-1,1])t.box(s*(r-.177),.725,.061,.042,.098,.023,C,v)}else t.panel(0,.155,.039,e*.35,1.37,.013,Qi,.036,v),t.box(0,-.805,.039,e*.53,.048,.017,ge)}),t.box(0,gr+.035,.097,e,.07,.194,H,v),ho(t,e,[gr+.07,.273],[mr-.102,.11],i=>{t.panel(0,0,.028,e-.027,i-.029,.039,Qi,.041,v),e>.63&&t.box(0,-i/2+.103,.034,e-.197,.03,.016,C,v)})}function nh(t,e,n){oc(t,e),ho(t,e,[ms,pn-.053],[n-.137,.11],i=>{const r=Math.ceil(e/1.63),s=e/r;for(let o=0;o<r;o++){const a=(o+.5)*s-e/2;t.panel(a,0,.028,s-.022,i-.029,.036,Rl,.053),o===0&&n>1?Lt(t,a,-.037,.039,s*.59,.177,4):(t.panel(a,i/2-.105,.035,.224,.062,.012,ie,.019),t.box(a,i/2-.102,.044,.145,.017,.019,C,v))}})}function S5(t,e,n){const i=n+.079;t.box(0,i,.191,e,.158,.382,H,v),t.panel(0,i,.407,e-.038,.142,.054,Qi,.029,v),ho(t,e,[n+.158,.384],[mr-.102,.118],r=>{const s=Math.ceil(e/1.92),o=e/s;for(let a=0;a<s;a++)t.panel((a+.5)*o-e/2,0,.021,o-.018,r-.026,.034,Qi,.036,v)});for(const r of[-1,1])t.box(r*(e/2-.17),i-.035,.409,.133,.017,.008,Xe)}function y5(t){for(const{side:e,start:n,end:i,sill:r,head:s,join:o=0,skirt:a}of Uu){const l=o===-1?a.start:n,c=(l+i)/2,f=i-l;if(es(t,e,c,()=>{for(const d of[-1,1]){if(d===-o)continue;const u=d*(f/2+.051);t.panel(u,(r+s)/2,.156,.214,s-r+.295,.164,H,.041,v),t.box(u,(r+s)/2,.157,.063,s-r-.227,.043,C,v);for(const h of[r+.14,s-.14])t.box(u,h,.175,.14,.041,.05,ge)}t.box(0,r-.057,.075,f,.16,.16,N,v),t.box(0,r-.103,.161,f-.145,.027,.028,C,v)}),e==="front"){const d=a.end;es(t,e,(n+d)/2,()=>nh(t,d-n,r)),es(t,e,(n+.096+d)/2,()=>{t.box(0,s+.08,.128,d-n-.096,.16,.256,H,v),t.panel(0,3.079,.157,d-n-.104,.537,.161,Qi,.048,v)}),t.at(3.627,3.085,.157,Math.PI,()=>{t.lightAnchor("orbitLight",0,0,.31),v5(t)})}else{const{start:d,end:u}=a;es(t,e,(d+u)/2,()=>{nh(t,u-d,r),S5(t,u-d,s)})}}}function b5(t){y5(t);for(const{side:e,start:n,end:i,plate:r}of va)es(t,e,(n+i)/2,()=>M5(t,i-n,!!r));t.at(wi/2,0,0,Z,()=>qo(t)),t.at(-wi/2,0,0,Math.PI,()=>qo(t)),t.at(-wi/2,0,oa,-Z,()=>qo(t)),t.at(wi/2,0,oa,0,()=>qo(t));for(const e of["front","aft","port","starboard"]){const n=e==="front"||e==="aft"?wi:oa;es(t,e,n/2,()=>{t.box(0,mr+.085,.027,n+.41,.345,.36,H,v);const i=Math.ceil(n/2),r=n/i;for(let s=0;s<i;s++){const o=-n/2+r*(s+.5);t.panel(o,mr+.156,.279,r-.04,.276,.115,s%4?N:C,.058,v),t.box(o,mr+.235,.282,r-.24,.019,.018,C,v),s%3===0&&t.box(o,mr-.077,.138,.76,.035,.044,yt,xe)}})}}function E5(t){const{height:e,run:n,lookout:i}=ao,{ladder:r,pipes:s}=kn,{box:o,panel:a}=t,l=r.reach-.055;t.at(r.x,0,0,Math.PI,()=>{for(const c of[.46,3.07])a(0,c,.187,.834,.355,.207,H,.055,v);for(const c of[-1,1]){const f=c*(r.width/2-.071);for(const u of[.46,3.07,e-.084]){const h=u>e-.1?0:.187;a(f,u,h+.052,.162,.218,.064,N,.044,v),o(f,u,(l+h)/2,.078,.096,l-h,C,v),o(f,u,l,.128,.13,.109,H,v)}o(f,e/2+.125,l,.074,e-.25,.076,ge,v),o(f,.303,l,.089,.124,.088,H);const d=c*.499;t.tube([[f,e,l],[d,e+.4,l],[d,e+.82,.374],[d,e+.896,.15],[d,e+.85,-.199],[d,e+.485,-.244],[d,e,-.244]],.035,ge,v),o(d,e+.661,-.239,.079,.098,.079,Ft,xe),o(f,1.474,l+.042,.024,.198,.015,Ft,xe)}for(let c=0;c<14;c++){const f=e-.092-(13-c)*.307;o(0,f,l,.627,.052,.09,C,v),o(0,f+.023,l,.506,.023,.101,V,Q)}o(0,e-.05,.178,1.057,.095,.356,C,v),o(0,e-.018,.358,.969,.029,.012,ge)}),t.at(Tt.width/2,0,s.z,Z,()=>{for(let c=-1;c<=1;c++){const f=c*.221;t.tube([[f,.426,0],[f,.527,.248],[f,1.05,.31],[f,3.23,.31],[f,e-.382,.237],[f,e-.319,-.461],[f,e-.319,-2.12],[f,e-.648,-2.384]],.091,c?N:10041899,Q)}for(const c of[.781,2.012,3.306])o(0,c,.217,s.width,.103,.434,C,v),o(0,c,.436,.38,.038,.012,ge)}),t.at(0,e,0,0,()=>{for(const x of[n,i]){const p=x.x1-x.x0,m=x.z1-x.z0,_=x.x0+p/2,y=x.z0+m/2;o(_,-.121,y,p,.134,m,H,v);const S=Math.round(p/1.12),E=Math.round(m/1.23);for(let b=0;b<S;b++)for(let M=0;M<E;M++){const w=x.x0+p*(b+.5)/S,I=x.z0+m*(M+.5)/E;t.at(w,0,I,0,()=>{a(0,0,0,p/S-.012,m/E-.012,.059,(b+M)%4?5266791:6318448,.038,v);for(const R of[-1,1])o(R*(p/S*.5-.084),m/E*.5-.063,.002,.067,.022,.005,V)},-Z)}}for(const x of[.42,2.82,4.62,i.z0-.86,n.z1-.25])for(const p of[n.x0+.18,n.x1-.2])o(p,-.449,x,.123,.611,.182,N,v);o(n.x1-.2,-.449,7.24,.123,.611,.182,N,v);for(const x of[i.z0+.17,i.z1-.24])o(1.18,-.448,x,.123,.612,.182,N,v);for(const x of[r.x-.669,r.x+.626])o(x,.003,.617,.043,.006,1.1,ge);function c(x,p,m,_){const y=Math.hypot(m-x,_-p),S=Math.ceil(y/2);t.at((x+m)/2,0,(p+_)/2,Math.atan2(p-_,m-x),()=>{o(0,.048,0,y,.096,.092,N,v),o(0,1.005,0,y+.035,.052,.068,C,v);for(const E of[.366,.677])o(0,E,0,y,.013,.012,Xe,v);for(let E=0;E<=S;E++){const b=(E/S-.5)*y;o(b,.533,0,.042,.966,.047,N,v),o(b,.153,0,.09,.275,.101,H,v),o(b,.216,0,.094,.037,.105,yt,xe),o(b,.957,0,.062,.047,.064,ge)}})}const f=n.x0+.052,d=n.x1-.052,u=i.x0+.052,h=n.z1-.052,g=i.z0+.052;c(f,.05,r.x-.538,.05),c(r.x+.538,.05,d,.05),c(d,.05,d,h),c(d,h,u,h),c(u,h,u,g),c(u,g,f,g),c(f,g,f,.05)})}const ac=8948611,w5=13814705;function T5(t){const{box:e,panel:n}=t;t.at(0,0,0,Math.PI,()=>{for(const s of[-1,1]){const o=s*1.91;n(o,1.36,.244,.383,2.72,.312,H,.075,v),n(o,1.39,.318,.302,2.53,.12,ac,.082,v),_5(t,o),n(o,1.34,.368,.242,.856,.068,V,.039),n(o,1.334,.387,.142,.73,.034,ge,.029),e(o,1.525,.401,.087,.067,.021,H),e(o,1.535,.415,.061,.018,.013,Ft,xe),e(o,2.272-.207,.329,.083,.443,.022,V),e(o,2.272-.207,.348,.055,.414,.016,yt,xe),e(o-s*.172,2.272-.675,.252,.019,1.35,.016,yt,xe);const a=2.272+.166,l=2.93-.081,c=.36,f=1.18,d=f-c,u=l-a,h=Math.hypot(d,u);n(o,a,c+.021,.231,.214,.063,N,.029,v),e(o,2.93-.047,f,.244,.094,.246,N,v),t.at(o,(a+l)/2,(c+f)/2,0,()=>{e(0,0,0,.15,.134,h,H,v),e(0,0,0,.164,.063,h-.075,ge)},-Math.atan2(u,d))}ku(t,"outside"),t.at(0,2.93+.108,.77,0,()=>{n(0,0,0,4.54,1.54,.108,N,.305,v),n(0,0,.035,4.28,1.384,.035,Xe,.282,v)},-Z),n(0,2.93+.031,1.568,3.97,.201,.028,H,.058,v),n(0,2.93+.053,1.584,3.703,.066,.032,ge,.019),e(0,2.93-.03,1.19,3.055,.06,.157,H,v),e(0,2.93-.072,1.19,2.868,.024,.072,16767658,xe);for(const s of[-1,1]){for(let o=0;o<4;o++)e(s*(1.51+o*.09),2.93-.026,1.58,.047,.043,.024,C,v);t.tube([[s*2.65,Tt.ceiling+.025,.279],[s*2.17,Tt.ceiling+.067,.376],[s*1.937,2.93+.111,1.256]],.048,H)}})}function A5(t,e,n){const i=Math.round(e/.46),r=12830922;t.panel(0,0,.057,e+.067,n+.062,.067,V,.028,v);const s=new Jt(e,n,i*10,10),{position:o,uv:a}=s.attributes;for(let l=0;l<o.count;l++){const c=a.getX(l)*i,f=a.getY(l),d=Math.abs(Math.sin(c*Math.PI))*Math.sin(f*Math.PI),u=.011*Math.sin(51*c+17*f)*Math.cos(11*f-15*c);o.setZ(l,.06+Math.sqrt(d)*(.047+u))}s.computeVertexNormals(),t.shape(s,0,0,0,r,jx);for(let l=0;l<=i;l++){const c=e*(l/i-.5);t.box(c,0,.064,.023,n,.019,C,v);for(const f of[-1,1])t.box(c,f*(n/2-.022),.078,.042,.04,.023,Gt,v)}for(const l of[-1,1])t.box(0,l*n/2,.062,e,.025,.028,r,v)}function R5(t){const{box:e,panel:n,drum:i}=t,{fan:r}=kn;t.at(-13/2,0,0,-Z,()=>{t.at(r.z,1.737,0,0,()=>{const s=r.reach;n(0,0,.119,r.width,1.86,.132,H,.25,v),n(0,0,.152,1.808,1.797,.046,Zi,.278,v),t.at(0,0,0,0,()=>{i(0,.187,0,.826,.091,C),i(0,.235,0,.756,.018,V),i(0,.279,0,.203,.102,N),i(0,.338,0,.127,.025,ge)},Z);for(let o=0;o<10;o++)t.at(0,0,0,0,()=>{t.at(0,.172,.274,0,()=>{t.at(0,.257,0,.138,()=>n(0,0,.01,.194,.55,.025,10068900,.076,v))},0,.355)},0,o*Math.PI/5);for(const o of[.325,.525,.715,.793])t.shape(new vt(o,o>.77?.032:.011,6,48),0,0,s-.034,o>.77?C:H,v);for(let o=0;o<8;o++)t.at(0,0,0,0,()=>{e(0,.479,s-.018,.022,.652,.031,N,v),e(0,.793,s-.03,.097,.061,.051,o%2?Gt:C,v)},0,o*Math.PI/4)}),t.at(r.z,2.999,0,0,()=>A5(t,1.804,.486)),n(r.z,.48,.107,r.width,.44,.12,Xe,.067,v),Lt(t,r.z,.477,.118,1.424,.227,5)})}function C5(t){const{box:e,panel:n,drum:i}=t;t.at(-4.09,Tt.ceiling+.202,1.365,Math.PI,()=>{n(0,.391,.798,4.384,.846,1.83,H,.17,v),n(0,.379,.85,4.195,.484,.176,C,.105,v),Lt(t,0,.383,.873,3.9,.268,5);for(let r=-1;r<=1;r++)t.at(r*1.41,1.03,.34,0,()=>{n(0,0,.08,1.38,1.444,.321,N,.13,v),n(0,0,.111,1.216,1.296,.035,V,.102);for(let s=-4;s<=4;s++)t.at(0,.131*s,.159,0,()=>{e(0,0,0,1.124,.045,.224,C,v)},.39);for(const s of[-1,1])n(s*.649,0,.192,.108,1.383,.198,r===1?ge:Xe,.049,v),e(s*.649,.342,.198,.131,.187,.04,N);n(0,.674,.165,1.266,.094,.134,Xe,.033,v)},-.41);for(const r of[-1.94,1.94]){for(const s of[0,1]){const o=r+s*.187;t.tube([[o,.061,-5.52],[o,.369,-5.34],[o,.381,-1.57],[o,.83,-.928],[o,.922,-.29]],.078,s?C:We,v)}for(let s=1;s<=3;s++)e(r+.089,.386,-s*1.52,.46,.213,.079,N,v)}for(const r of[-2.18,-4.27]){i(0,.21,r,1.04,.433,N),i(0,.438,r,.968,.072,C),i(0,.488,r,.891,.057,V);for(let s=0;s<18;s++)t.at(0,.529,r,s*Math.PI/9,()=>e(0,0,.48,.047,.057,.79,N));i(0,.561,r,.246,.115,Xe)}})}function P5(t){const{box:e,drum:n}=t;t.at(2.66,Tt.ceiling+.206,2.34,2.83,()=>{n(0,.142,0,.855,.284,N),n(0,.33,0,.734,.12,ge),n(0,.65,0,.43,.692,H);for(const i of[-1,1])e(i*.372,.862,0,.174,.969,.418,ac,v);t.at(0,1.401,0,0,()=>{const i=[];for(let r=0;r<=16;r++){const s=r*.078;i.push(new fe(s,.275*s*s))}i.push(new fe(1.26,.501),new fe(1.214,.49));for(let r=15;r>=0;r--){const s=r*.078;i.push(new fe(s,.275*s*s+.067))}t.shape(new uo(i,48),0,0,0,w5,v),t.shape(new vt(1.244,.033,8,48).rotateX(Z),0,.45,0,N,v);for(let r=0;r<3;r++)t.at(0,0,0,r*Math.PI*2/3,()=>{t.tube([[0,.383,1.07],[0,.864,.606],[0,1.311,.073]],.022,H)});n(0,1.231,0,.105,.284,N),n(0,1.348,0,.121,.073,ge)},.934)});for(const[i,r,s]of[[-2.26,2.78,2.21],[-1.84,2.79,1.52],[3.84,4.23,1.25]])t.at(i,Tt.ceiling+.195,r,0,()=>{n(0,.211,0,.223,.41,H),n(0,s/2,0,.061,s,C,v,.023),n(0,.529,0,.078,.104,ge),n(0,s,0,.038,.036,yt,xe)})}function L5(t){const e=Tt.ceiling;b5(t),T5(t),R5(t),C5(t),P5(t);for(const[n,i,r,s]of[[.12,2.56,2.86,4.46],[Tt.width/2-2.88,7.24,4.23,4.75],[-2.86,Tt.depth-2.72,6.63,3.52]]){t.box(n,e+.36,i,r,.354,s,H,v),t.at(n,e+.62,i,0,()=>{for(let o=-1;o<=1;o++)t.panel(o*r/3,0,0,r/3-.048,s-.087,.122,o===1?N:ac,.146,v)},-Z);for(const o of[-1,1])t.box(n+o*(r/2-.248),e+.68,i,.087,.144,s-.528,N,v)}E5(t)}const I5=`// All distances are metres in the frame of the threshold. The outside
// has a cool, broad Earth source, warm local fixtures and no global bloom.
varying vec3 p,N,eye;
varying vec4 skin;
varying vec2 st;
uniform sampler2D print,grain;
uniform highp sampler3D density;
uniform vec3 extent,fieldOrigin;
uniform float deck,pad,seatingOffset;
uniform vec2 emitterXZ;
uniform vec3 evaLight,serviceZ;
uniform vec4 orbitLight;

float occ(vec3 offset,float level){
  return textureLod(density,(p+offset-fieldOrigin)/extent,level).r;
}
float noiseAt(vec2 q){return texture2D(grain,q).r-.5;}
float line(float d,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(d));}

vec3 base,n,v;
float shine,gloss;
const vec3 gold=vec3(1.,.473,.185);
const vec3 blue=vec3(.31,.63,1.);
const vec3 X=vec3(1.,0.,0.);
const vec3 Z=vec3(0.,0.,1.);

vec3 light(vec3 origin,vec3 span,vec3 power,float softness){
  vec3 u=origin-p;
  u-=span*clamp(dot(u,span)/max(dot(span,span),.0001),-1.,1.);
  float d=dot(u,u);
  vec3 L=u*inversesqrt(d+.0001);
  float face=max(dot(n,L),0.);
  float high=pow(max(0.,dot(n,normalize(v+L))),gloss);
  return (base*(.062+.938*face)+shine*high*min(1.,face*5.))*power/(softness+d);
}

// Machined seams, cut corners, sockets and directional scuffs in one surface.
// Distances use world units so tread size is independent of the sliders.
void plating(float grit,float wear,vec2 halfPixel){
  vec2 q=p.xz;
  float aa=min(.06,max(halfPixel.x,halfPixel.y));
  vec2 tile=mod(q+vec2(1.,0.),2.)-1.;
  vec2 edge=1.-abs(tile);
  float d=min(min(edge.x,edge.y),(edge.x+edge.y-.108)*.707);
  vec2 socket=edge-vec2(.14,.068);
  float bolt=length(socket);
  float id=noiseAt((floor((q+vec2(1.,0.))*.5)+.5)/256.);
  base*=1.+.153*id+.077*wear;
  base*=1.-.62*line(d,.009,aa);
  base+=.045*vec3(.89,.91,.95)*line(abs(d)-.017,.003,aa)*(.64+.56*grit);
  base*=1.-.79*line(bolt,.018,aa);
  base+=.093*line(bolt,.008,aa);
  float latch=line(edge.y-.052,.019,aa)*line(tile.x,.098,aa);
  base*=1.-.67*latch;
  float stripe=abs(q.x)-1.06;
  float aisle=(1.-smoothstep(0.,.11,q.y)) * smoothstep(-deck-.12,-deck+.24,q.y);
  base*=1.-.157*aisle*smoothstep(-.12,-.09,stripe);
  // Adjacent fuel and suit bays. Paint directly on the deck so the seams show through.
  vec2 bay=vec2(abs(q.x+5.67)-1.22,max(serviceZ.x-q.y,q.y-serviceZ.z));
  float divider=abs(q.y-serviceZ.y);
  float frame=max(line(max(bay.x,bay.y),.027,aa),line(max(bay.x,divider),.027,aa));
  float hatch=line(q.x+4.55,.097,aa)*step(.05,min(-bay.y,divider))*step(.05,sin(26.*(q.y+q.x*.69)));
  base=mix(base,vec3(.69,.327,.056),max(.79*frame,.58*hatch)*(.81+.32*wear));
  // Filter both edges of the 6 cm stripe together, even when it is subpixel.
  vec2 offset=vec2(q.x,q.y+deck-.12);
  vec2 halfSize=vec2(pad*.5-.16,.03);
  vec2 overlap=min(offset+halfPixel,halfSize)-max(offset-halfPixel,-halfSize);
  vec2 coverage=clamp(overlap/(2.*halfPixel),0.,1.);
  float threshold=coverage.x*coverage.y;
  base=mix(base,vec3(.87,.51,.035),threshold*(.94+.10*wear));
  shine=.085;
  gloss=29.;
  if(q.y<0.&&q.y> -deck){
    // Alternating pressed aluminium treads, polished at the door and tripod.
    vec2 a=vec2(q.x+q.y,q.y-q.x)*7.6;
    vec2 t=fract(a)-.5;
    if(mod(dot(floor(a),vec2(1.)),2.)>.5)t=t.yx;
    float ridge=length(vec2(max(0.,abs(t.x)-.232),t.y));
    float height=(1.-smoothstep(.022,.091,ridge))*(1.-smoothstep(.13,.52,aa*11.));
    float traffic=length(q*vec2(.78,.49));
    float scope=abs(length(q-vec2(5.52,2.52-deck))-.63);
    float buff=max(1.-smoothstep(.1,1.36,traffic),1.-smoothstep(.05,.55,scope));
    base+=vec3(.071,.08,.091)*height*(1.-.58*buff)+.021*buff;
    shine+=.091*buff+.047*height;
  }
}

void main(){
  vec2 deckHalfPixel=.6*fwidth(p.xz)+.0007;
  float finish=skin.a;
  bool ink=finish>4.5&&finish<6.5;
  vec4 art=texture2D(print,st);
  if(ink&&art.a<.21)discard;
  n=normalize(N);
  v=normalize(eye);
  base=ink?art.rgb:skin.rgb;
  vec2 uv=abs(n.y)>.55?p.xz:abs(n.x)>.55?p.zy:p.xy;
  float grit=noiseAt(uv*1.56), stain=noiseAt(uv*.037), wear=noiseAt(uv*.43);
  float high=pow(1.-clamp(dot(n,v),0.,1.),3.);
  float mark=grit*.16+wear*.118+stain*.174;
  shine=.13;
  gloss=41.;
  if(finish>12.5){
    // Crimped insulation, filtered as the folds shrink below a pixel.
    float crease=noiseAt(uv*vec2(.52,.21));
    n=normalize(n+vec3(.52*wear,.81*crease,.45*grit));
    shine=.78;gloss=39.;
  }else if(finish>11.5){
    shine=.57;gloss=84.;
  }else if(finish>.5&&finish<1.5){
    mark+=.216*noiseAt(uv*vec2(.048,1.983));
    shine=.32;
    gloss=65.;
  }else if(finish>1.5&&finish<2.5||finish>7.5){
    mark+=grit*.41+.093*sin(uv.x*1100.)*sin(uv.y*1400.)*(1.-smoothstep(.001,.004,length(fwidth(uv))));
    shine=.042;gloss=16.;
    base+=vec3(.061,.049,.036)*high;
  }else if(finish>2.5&&finish<3.5){
    shine=.048;gloss=24.;
  }
  if(abs(p.y)<.001&&n.y>.95)plating(grit,wear,deckHalfPixel);
  base*=1.+mark;
  float ao=exp(-1.16*occ(n*.116,.69)-1.32*occ(n*.231,1.61)-.93*occ(n*.455,2.62));
  // Soft shadows from the structure and furniture, sampled from the same
  // static volume as contact shading. The occupied deck is below y = 0.
  vec3 key=normalize(vec3(.84,.58,.311));
  float lit=max(0.,dot(n,key));
  float shadow=0.;
  if(lit>.0&&p.y<3.42){
    for(int i=0;i<6;i++){
      float t=float(i)/5.;
      shadow=max(shadow,(1.-.59*t)*occ(n*.065+key*(.118+2.36*t*t),.21+t*2.11));
    }
  }
  vec3 r=reflect(-v,n);
  vec3 col=base*(vec3(.087,.112,.162)+max(n.y,0.)*vec3(.085,.097,.113));
  col+=base*vec3(.35,.54,.89)*lit*(1.-.92*shadow);
  // Grazing reflections distinguish rolled steel, paint, rubber and fabric.
  float sky=smoothstep(-.28,.47,r.x);
  float rim=pow(max(0.,dot(r,key)),18.);
  col+=shine*blue*(.062*sky+.154*rim+.263*high)*(.48+.52*ao);
  col+=base*vec3(.51,.308,.153)*max(0.,dot(n,normalize(vec3(-1.,.32,-.61))))*(.24+.76*smoothstep(.5,3.8,p.y));
  // Keep the dark side of the station below the small pools of porch light.
  col*=.57;
  col+=base*ambientLightColor*(.34+.66*lit*(1.-.72*shadow));
  // Reflection follows the eye. Broad fill stays on the panels facing
  // the gas, even when the player turns away from the bright bank.
  col+=base*nebulaFill(n);
  if(shine>.07&&r.y>-.18){
    float blur=finish>11.5?3.6:mix(7.3,5.4,smoothstep(25.,65.,gloss));
    col+=nebulaReflection(r,blur)*shine*(.38+.54*high)*smoothstep(-.18,.12,r.y);
  }
  if(finish>12.5){
    float reflection=pow(max(0.,1.-abs(r.y-.19)),5.);
    col+=vec3(.72,.84,1.)*(.058+.57*reflection);
  }else if(finish>11.5){
    // Visor catches the blue horizon and the warm string lights above the rack.
    float horizon=exp(-abs(r.y+.19*r.z-.04)*6.);
    float rail=exp(-abs(r.y-.6)*53.)*smoothstep(.1,.6,-r.x);
    col+=vec3(.026,.103,.156)*horizon+vec3(.81,.61,.32)*rail+vec3(.37,.56,.64)*high;
  }
  col+=sunlight(n,v,base,shine,gloss);

  float porch=smoothstep(-7.9,-4.1,p.z)*(1.-smoothstep(.05,1.7,p.z));
  if(porch>0.){
    vec3 warm=gold*porch*.8;
    col+=light(vec3(0.,2.81,-1.19),X*1.42,warm*2.43,.24);
    col+=light(vec3(1.95*sign(p.x),1.96,-.51),vec3(0.,.426,0.),warm*.198,.142);
    if(p.x<0.){
      vec3 stringLight=warm*smoothstep(0.,2.36,-p.x);
      col+=light(vec3(-4.577,2.401,-1.973),vec3(-1.9,0.,-.87),stringLight*2.87,.52);
      col+=light(vec3(-6.583,2.48,-1.568),Z*1.17,stringLight*1.3,.37);
    }
    if(p.x>0.){
      col+=light(orbitLight.xyz,X*.865,vec3(1.,.116,.041)*.19,.088);
      col+=light(vec3(4.489,.624,-1.706-seatingOffset),vec3(0.),gold*.159,.034);
      col+=light(vec3(3.978,.155,-1.47-seatingOffset),Z*.902,gold*.131,.061);
      vec2 foot=abs(p.xz-vec2(3.934,-1.47-seatingOffset))-vec2(.029,.921);
      col+=gold*.214*exp(-12.*length(max(foot,vec2(0.)))-9.*abs(p.y-.107));
      if(p.y<.031)col*=1.-.77*exp(-6.6*max(0.,length(p.xz-vec2(4.72,-1.61-seatingOffset))-.258));
    }
  }
  // The gantry moves with the service bay, independently of the porch.
  vec3 hoist=p-evaLight;
  float under=(1.-smoothstep(-.1,.02,hoist.y))*(1.-smoothstep(.58,1.2,abs(hoist.z)));
  if(under>0.&&abs(hoist.x)<1.65)
    col+=light(evaLight,Z*.56,vec3(.55,.51,.44)*under*(1.-smoothstep(.81,1.65,abs(hoist.x))),.194);
  float fwd=p.z+deck;
  if(p.y<.2&&p.x<0.){
    float spill=length(p.xz-emitterXZ);
    col+=vec3(.009,.124,.24)*exp(-4.6*abs(spill-.27));
  }
  if(p.x< -1.)col+=light(vec3(-5.57,1.824,1.11-deck),Z*.486,vec3(.76,.87,1.)*1.52*smoothstep(1.,4.,-p.x),.155);
  if(fwd<.4){
    float beacon=abs(abs(p.x)-pad*.5+.174);
    float row=abs(fract((fwd+pad*.5)/(pad*.183)+.5)-.5);
    col+=gold*.163*exp(-beacon*5.-row*6.2-abs(p.y)*6.);
  }
  if(p.y<.27&&fwd>0.&&p.z< -2.){
    col+=gold*.084*exp(-7.*abs(abs(p.x)-1.46)-7.*abs(fract(p.z*.5)-.5)*2.-abs(p.y)*9.);
  }
  col*=ao;
  if(finish>3.5&&finish<4.5)col=skin.rgb*1.72;
  if(finish>5.5&&finish<6.5)col=art.rgb*.91;
  if(cameraPosition.y>7.)col+=base*.52;
  col=max(col,vec3(0.))+.0017;
  col=col*(1.+.26*col)/(1.+col);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}
`;function D5(t,e,n){const{box:i}=t,r=.8,s=Ht.degToRad(12),o=r/Math.cos(s),a=Math.ceil(e/2),l=e/a,c=e/2;if(t.at(0,0,-c,0,()=>{for(let h=0;h<=a;h++){const g=h*l-c;i(g,-.155,-.041,.136,.323,.115,N,v),t.at(g,-.024,-.058,0,()=>t.drum(0,0,0,.052,.172,C),0,Z);const x=.54,p=.235+x*Math.tan(s);t.at(g,-.278+p/2,-.045-x/2,0,()=>{i(0,0,0,.044,.044,Math.hypot(x,p),N,v)},Math.atan2(p,x))}t.at(0,0,0,0,()=>{i(0,0,-.026,e,.034,.052,N,v);for(let h=0;h<=a;h++){const g=h*l-c;if(i(g,0,-o/2,.059,.049,o,N,v),i(g,0,-o+.035,.111,.07,.106,C,v),i(g,0,-o+.145,.063,.054,.089,ge),h===a)continue;i(g+l/2,0,-o+.026,l-.046,.046,.052,H,v);for(const y of[g+.163,g+l-.163])i(y,0,-o+.026,.19,.052,.058,ge);const x=l-.048,p=o-.088,m=Math.round(x/.16),_=5;for(let y=1;y<m+_;y++){const S=x*Math.max(0,y-_)/m,E=x*Math.min(m,y)/m,b=p*Math.max(0,y-m)/_,M=p*Math.min(_,y)/_,w=Math.hypot(E-S,M-b),I=Math.atan2(M-b,E-S);for(const R of[-1,1])t.at(g+l/2+R*(S+E-x)/2,R*.004,-.044-(b+M)/2,-R*I,()=>{i(0,0,0,w,.009,.012,C,v)})}}},s)}),!n)return;const f=r/Math.SQRT2,d=r*Math.tan(s),u=Math.hypot(f,d);for(const h of[-1,1])t.at(h*c,0,-c,-h*Z/2,()=>{i(0,0,-u+.026,2*f,.046,.052,H,v),i(0,0,-u+.026,.286,.052,.058,ge);for(let g=1;g<6;g++){const x=g/6,p=(2*x-1)*f;i(0,.004,-u*x,2*x*f,.009,.012,C,v),t.at(p/2,-.004,-u/2,Math.atan2(u,p),()=>{i(0,0,0,Math.hypot(u,p),.009,.012,C,v)})}},Math.atan2(d,f))}const N5=(t,e,n)=>{t.scale(e/420,n/292),t.fillStyle="#dee3df",t.fill(new Path2D("M40 25H163L194 56V236L163 267H40L9 236V56Z M76 71L64 83V209L76 221H127L139 209V83L127 71Z"),"evenodd"),t.fill(new Path2D("M242 72L296 25H352V221H405V267H241V221H297V90L267 116H242Z"))};function U5(t,e){const{box:n,drum:i}=t,{deck:r,pad:s}=e,o=s/2;t.at(0,0,-r-o,0,()=>{t.at(0,.004,0,0,()=>{for(let a=0;a<4;a++){const l=new Da(s*.292,s*.313,32,1,a*Z+.15,Z-.3);t.shape(l,0,0,0,12831430,v)}t.print(0,0,.002,s*.31,s*.216,N5,512)},-Z);for(let a=0;a<4;a++)t.at(0,0,0,a*Z,()=>{a!==2&&D5(t,s,a===0);const l=o-.68;n(l-.88,.004,l,1.17,.007,.109,Xe),n(l,.004,l-.88,.109,.007,1.17,Xe),t.at(l-.149,.004,l-.149,-Math.PI/4,()=>n(0,0,0,.425,.007,.109,Xe));for(const c of[-1,1]){const{cargo:f,power:d}=e.terrace,u=a===2&&c===1?-(f.x+f.w+d.x)/2:c*s*.195;n(u,.003,-o+.704,.18,.006,.245,ge),i(u,.006,-o+1.24,.135,.024,V),i(u,.019,-o+1.24,.101,.012,C),i(u,.028,-o+1.24,.072,.009,H),n(u,.035,-o+1.24,.166,.018,.028,C,v)}for(let c=-2;c<=2;c++){if(a===2&&Math.abs(c)<2)continue;const f=c*s*.183;n(f,.024,-o+.174,.57,.055,.204,H,v),n(f,.057,-o+.174,.456,.037,.082,yt,xe)}n(0,-.216,-o,s-.14,.227,.112,H,v);for(let c=0;c<s/2;c++)n(-o+1+c*2,-.218,-o,.95,.128,.14,C,v)})})}function F5(t,e){const{deckHalf:n,outer:i,deck:r,pad:s,front:o,rail:a}=e,l=e.bridge-o,c=e.end-o,{box:f,panel:d}=t;function u(h,g,x,p){const m=Math.hypot(x-h,p-g);if(m<.1)return;const _=Math.ceil(m/2.28);t.at((h+x)/2,0,(g+p)/2,Math.atan2(g-p,x-h),()=>{f(0,.061,0,m,.14,.124,H,v),f(0,a-.034,0,m+.055,.064,.086,N,v),f(0,a-.002,0,m+.048,.012,.069,C,v);for(const y of[.28,.55])f(0,a*y,0,m,.013,.013,C,v);f(0,.005,.225,m,.007,.026,Xe);for(let y=0;y<=_;y++){const S=m*(y/_-.5);if(f(S,a*.5,0,.058,a,.075,N,v),d(S,.168,.091,.133,.314,.174,N,.039,v),f(S,a-.052,0,.142,.098,.109,H,Q),f(S,a-.123,.04,.066,.055,.015,ge),f(S,.137,.097,.071,.02,.015,yt,xe),f(S,-.198,.016,.226,.398,.206,N,v),y<_){const E=S+m/(2*_);f(E,.055,.066,.51,.08,.018,N),f(E,.069,.08,.32,.024,.018,10212838,xe),f(E,.006,.222,.186,.008,.103,ge)}}})}u(i,c,-i,c),u(-i,c,-i,l),u(-i,l,-n,l),u(-n,l,-n,-r),u(n,-r,n,l),u(n,l,i,l),u(i,l,i,c),u(-n,-r,-s/2,-r),u(s/2,-r,n,-r)}function O5(t,e){for(const{x0:n,x1:i,z0:r,z1:s}of e.floors){const o=(n+i)/2,a=(r+s)/2-e.front,l=i-n,c=s-r;t.box(o,-.343,a,l-.08,.303,c-.08,N,v),t.box(o,-.101,a,l,.202,c,r===0?5529965:5528414,v),t.box(o,-.516,a,l-.28,.087,c-.28,H,v)}for(const n of[-1,1]){const i=e.deck-.56,r=n*1.46;t.box(r,.002,-e.deck/2,.177,.004,i,V);for(let s=0;s<Math.floor(i/.093);s++)t.box(r,.006,-.34-s*.093,.166,.01,.053,C,v);t.box(r-n*.178,.004,-e.deck/2,.031,.006,i,Xe);for(let s=1;s<e.deck;s+=2)t.box(r,.018,-s,.178,.018,.237,N),t.box(r,.028,-s,.035,.006,.158,yt,xe);for(let s=0;s<4;s++)t.at(n*.38,.006,-.76-.231*s,-n*.69,()=>{t.box(0,0,0,.26,.005,.04,ge)})}t.at(0,.008,-2.12,0,()=>t.print(0,0,0,1.72,.134,Bn("LANDING PAD 01","#dbd2ae"),384),-Z),U5(t,e),F5(t,e)}function z5(t,e,n){const i=new On,r=new On,s=new On,{room:o,roof:a}={room:new On,roof:new On};i.add(o,a,r,s),o.position.set(-t.half,0,t.front),a.position.copy(o.position),W_(o,a,e),s.position.z=t.front;const l=Math.max(t.outer,t.pad/2)+1,{rack:c,eva:f}=t.terrace,d=new Hu(I5,e,{orbitLight:{value:new st(0,0,0,0)},grain:{value:Bu()},deck:{value:t.deck},pad:{value:t.pad},seatingOffset:{value:$r},emitterXZ:{value:new fe(t.projection.x,t.projection.z)},serviceZ:{value:new U(c.z-.04,f.z-.08,f.z+f.d+.16)},evaLight:{value:new U(f.x+f.w/2+.42,f.h-.294,f.z+f.d/2)}},{origin:[-l,-1,-t.front-1],size:[2*l,8,t.end+2],texels:10});O5(d,t),L5(d),x5(d,t,s),d.flush(s);const u=new Jx;u.soft(0,1.14,0,.43,.6,.29,ge);for(const h of[-1,1])u.soft(h*.115,.427,0,.19,.85,.195,C),u.soft(h*.268,1.13,0,.12,.55,.135,Xe);return u.orb(0,t.body-.175,0,.35,.35,.35,Xe),u.flush(r),r.position.set(0,0,t.front+Pu),{root:i,room:o,roof:a,human:r,exterior:s}}function B5(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Wt;l.morphTargetsRelative=a;let c=0;for(let f=0;f<t.length;++f){const d=t[f];let u=0,h=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==t[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,f),c+=g}}if(n){let f=0;const d=[];for(let u=0;u<t.length;++u){const h=t[u].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+f);f+=t[u].attributes.position.count}l.setIndex(d)}for(const f in s){const d=ih(s[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(const f in o){const d=o[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){const h=[];for(let x=0;x<o[f].length;++x)h.push(o[f][x][u]);const g=ih(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function ih(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const f=t[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*n}const o=new e(s),a=new ni(o,n,i);let l=0;for(let c=0;c<t.length;++c){const f=t[c];if(f.isInterleavedBufferAttribute){const d=l/n;for(let u=0,h=f.count;u<h;u++)for(let g=0;g<n;g++){const x=f.getComponent(u,g);a.setComponent(u+d,g,x)}}else o.set(f.array,l);l+=f.count*n}return r!==void 0&&(a.gpuType=r),a}const H5=[[-.72,.13,.23,.48],[-.48,.08,.24,.22],[-.26,.52,.345,.282],[.265,.443,.222,.193],[.518,.152,.232,.204],[.827,.282,.115,.13],[.76,-.115,.146,.178],[.533,-.268,.11,.099],[-.27,-.336,.185,.144],[-.541,-.381,.118,.137],[.159,.161,.089,.112],[.03,.774,.58,.055]];function vd(t,e){let n=2;for(const[i,r,s,o]of H5)n=Math.min(n,((t-i)/s)**2+((e-r)/o)**2);return n}function G5(){const e=new Uint8Array(4096),n=Ht.seededRandom;n(621);for(let r=0;r<e.length;r++){const s=2*(r%64+.5)/64-1,o=2*(Math.floor(r/64)+.5)/64-1,a=vd(s,o)+.6*(n()-.5)+.23*Math.sin(19*s+Math.sin(22*o)),l=Ht.smoothstep(a,.67,1.27);e[r]=85+108*l+40*n()}const i=new Ms(e,64,64,Er);return i.magFilter=en,i.minFilter=In,i.generateMipmaps=!0,i.needsUpdate=!0,i}function V5(){const t=[];function e(i,r,s=0,o=0,a=0){const l=i.index?i.toNonIndexed():i;l.deleteAttribute("uv");const c=new Float32Array(l.attributes.position.count).fill(r);l.setAttribute("signal",new ni(c,1)),t.push(l.translate(s,o,a))}function n(i,r,s,o,a){const l=r.clone().sub(i),c=new Li().setFromUnitVectors(new U(0,1,0),l.clone().normalize()),f=new yn(o,s,l.length(),8).applyQuaternion(c);e(f,a,(i.x+r.x)/2,(i.y+r.y)/2,(i.z+r.z)/2)}return{add:e,rod:n,finish:()=>B5(t)}}function W5(){const{add:t,rod:e,finish:n}=V5(),i=U,r=[-1.51,1.54];function s(l,c,f,d,u,h,g,x=0){t(new wn(d,u,h).rotateZ(x),g,l,c,f)}function o(l,c,f,d=.66){const u=[],h=[],x=(f.length-1)*4,p=_=>Math.sign(_)*Math.abs(_)**d;for(let _=0;_<24;_++){const y=2*Math.PI*_/24,S=f.map(([b,M,w,I])=>new i(b,(w+I-(I-w)*p(Math.cos(y)))/2,M*p(Math.sin(y)))),E=new kl(S).getPoints(x);for(const b of E)u.push(b.x,b.y,b.z);for(let b=0;b<x;b++){const M=_*(x+1)+b,w=(_+1)%24*(x+1)+b;h.push(M,M+1,w+1,M,w+1,w)}}for(let _=1;_<23;_++){const y=_*(x+1),S=y+x+1;h.push(0,y,S,x,S+x,y+x)}const m=new Wt;m.setAttribute("position",new ot(u,3)),m.setIndex(h),m.computeVertexNormals(),t(m,c,0,0,l)}o(0,.7,[[-2.39,.56,.32,.54],[-1.91,.62,.21,.63],[-1.26,.62,.105,.67],[-.46,.63,.09,.62],[.42,.6,.09,.54],[1.18,.417,.18,.435],[1.75,.296,.23,.339],[2.28,.357,.157,.242],[2.43,.269,.098,.152]]),o(0,.145,[[-1.49,.252,.551,.65],[-.91,.416,.529,.881],[-.45,.483,.514,1.006],[-.06,.476,.506,1.002],[.41,.452,.481,.806],[.91,.383,.447,.555],[1.08,.26,.421,.449]],.92),o(0,.83,[[-1.74,.164,.58,.713],[-.68,.287,.794,.993],[-.32,.356,.944,1.035],[-.064,.303,.975,1.016],[.072,.228,.949,.973]]),o(0,.66,[[-1.13,.077,.75,.902],[-.46,.132,.994,1.088],[-.202,.134,1.016,1.093]],.55),s(-.195,1.055,0,.018,.057,.215,.055),s(.024,.083,0,2.321,.038,1.885,.26),s(2.15,.081,0,.772,.035,1.964,.34,-.019),s(-1.987,.17,0,.976,.038,1.798,.29,-.185);for(let l=-4;l<=4;l++)s(-2.19,.174,l*.195,.54,.17,.014,.44,-.149);const a=new Di;a.moveTo(-2.25,.472),a.lineTo(-2.23,.925),a.lineTo(-.39,1.009),a.lineTo(-1.14,.524),t(new gi(a,{depth:.018,bevelEnabled:!1}),.65,0,0,-.009),s(-2.281,.955,0,.342,.041,1.922,.67,-.157),s(-2.478,1.012,0,.085,.019,1.893,.97,-.35);for(const l of[-1,1]){o(l*.672,.56,[[-1.24,.18,.115,.606],[-.9,.272,.111,.57],[-.518,.268,.132,.472],[.341,.227,.155,.4],[.808,.113,.151,.28]],.48),o(l*.893,.095,[[-.965,.013,.176,.433],[-.714,.065,.183,.456],[-.317,.049,.214,.377],[.17,.024,.235,.28]]),s(.035,.125,l*.929,2.13,.061,.061,1.07),e(new i(-.096,.968,l*.253),new i(.827,.5,l*.424),.022,.031,.87),e(new i(-.71,.851,l*.337),new i(-1.659,.619,l*.583),.053,.084,.77),e(new i(.462,.51,l*.519),new i(.361,.724,l*.797),.019,.014,.52),o(l*.804,.83,[[.267,.082,.69,.761],[.36,.121,.686,.78],[.508,.033,.712,.739]]),s(-2.316,.907,l*.967,.465,.258,.019,.51,-.13),e(new i(-1.954,.525,l*.387),new i(-2.223,.969,l*.387),.032,.022,.53);for(const c of r){const f=c<0,d=f?[[-2.393,.19,.328,.538],[-2.01,.196,.244,.686]]:[[.722,.106,.144,.317],[1.047,.183,.172,.628]],u=f?[[-1.022,.193,.193,.67],[-.694,.133,.286,.516]]:[[2.071,.183,.178,.56],[2.379,.146,.145,.347],[2.486,.092,.111,.16]],h=[];for(let p=-5;p<=5;p++){const m=p*Math.PI/10;h.push([c+.38*Math.sin(m),.207,.351+.374*Math.cos(m),.673+.114*Math.cos(m)])}o(l*.796,.82,[...d,...h,...u],.42);for(let p=0;p<5;p++)s(c-.215+p*.06,.773+p*.003,l*.823,.029,.016,.206,.082,.08);const g=.349,x=(p,m,_,y)=>t(new yn(p,p,m,48).rotateX(Math.PI/2),y,c,g,l*_);x(.34,.295,.805,.115),x(.235,.023,.96,.29),x(.196,.012,.974,.114),x(.067,.05,.984,.74),x(.039,.018,1.017,1.14);for(const[p,m,_,y]of[[.309,.039,.215,.944],[.233,.012,.86,.985],[.192,.005,.56,.981]])t(new vt(p,m,8,56),_,c,g,l*y);for(let p=0;p<10;p++){const m=p*Math.PI/5;s(c+.141*Math.cos(m),g+.141*Math.sin(m),l*.992,.186,.018,.016,.78,m+.185*l)}}s(2.221,.475,l*.804,.28,.026,.284,.07,-.574);for(let c=0;c<4;c++)s(2.224,.493,l*(.713+c*.059),.179,.017,.025,1.86,-.574);s(2.287,.163,l*.479,.202,.078,.348,.095),s(-2.395,.483,l*.734,.029,.036,.471,1.52),s(-2.405,.345,l*.73,.042,.157,.481,.126)}return n()}function _d(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function X5(){const e=new ri(1,288,176),n=e.attributes.position,i=new Float32Array(n.count),r=new U,s=_d(218),o=Array.from({length:64},()=>[]);function a(c,f){const d=Math.max(0,Math.floor((c.y+1-1.4*f)*32)),u=Math.min(63,Math.floor((c.y+1+1.4*f)*32));for(let h=d;h<=u;h++)o[h].push({center:c,r:f})}for(let c=0;c<658;c++){const f=s()*Math.PI*2,d=s()*2-1,u=Math.sqrt(1-d*d);a(new U(u*Math.cos(f),d,u*Math.sin(f)),.014+s()**5*.074)}const l=[[-.148,-.681,.032],[-.338,.167,.036]];for(const[c,f,d]of l)a(new U(c,f,Math.sqrt(1-c*c-f*f)),d);for(let c=0;c<n.count;c++){r.fromBufferAttribute(n,c);const{x:f,y:d,z:u}=r,h=E=>Math.sin(f*E+Math.sin(u*E*1.41))*Math.cos(d*E*1.73+u*E*.7),g=h(29)*.44+h(54)*.35+h(113)*.29,x=Math.sin(137*f+318*d-271*u)*Math.sin(219*f-43*d+171*u),m=(u>0?vd(f,d):2)+g*.47+h(13)*.32,_=(1-Ht.smoothstep(m,.81,1.24))*Ht.smoothstep(u,0,.25);let y=.84-_*.445+g*.19+x*.104,S=(g*.0036+x*.0016)*(1-.71*_)-_*.002;for(const{center:E,r:b}of o[Math.min(63,Math.floor((d+1)*32))]){const M=r.distanceToSquared(E)/(b*b);if(M>1.95)continue;const w=Math.sqrt(M),I=Math.exp(-39*(w-1)**2),R=Math.max(0,1-M);S+=b*(.052*I-.149*R),y+=(.164*I-.29*R)*(1-.82*_)}if(u>.24)for(const[E,b,M]of l){const w=Math.hypot(f-E,d-b),I=Math.atan2(d-b,f-E),R=Math.abs(Math.cos(I*12+2.4*Math.sin(I*5.1)))**16;y+=.51*Math.exp(-w*3.3)*(R+.32)+.4*Math.exp(-w*w/(M*M))}i[c]=Ht.clamp(y,.11,1.38),r.multiplyScalar(1.77*(1+S)),n.setXYZ(c,r.x,r.y,r.z)}return e.computeVertexNormals(),e.setAttribute("signal",new ni(i,1)),e.translate(0,1.77,0)}function k5(){const t=U,e=_d(713),n=[],i=[],r=[];function s(h,g){return n.push(h.x,h.y,h.z),i.push(g),i.length-1}function o(h){const g=Math.abs(h.y)>.92?new t(1,0,0):new t(0,1,0),x=new t().crossVectors(h,g).normalize();return[x,new t().crossVectors(h,x).normalize()]}function a(h,g,x,p){const m=i.length,[_,y]=o(h[1].clone().sub(h[0]).normalize()),S=x>12;for(let b=0;b<h.length;b++){const M=h[Math.min(b+1,h.length-1)].clone().sub(h[Math.max(0,b-1)]).normalize();_.crossVectors(y,M).normalize(),y.crossVectors(M,_).normalize();for(let w=0;w<x;w++){const I=w*2*Math.PI/x,R=S?Math.sin(13*I+.07*b)*.58+Math.sin(23*I-.04*b)*.42:0,L=g[b]*(1+R*.094+e()*.033),O=h[b].clone().addScaledVector(_,Math.cos(I)*L).addScaledVector(y,Math.sin(I)*L);if(s(O,p+R*.19+e()*.095),b){const G=m+(b-1)*x+w,D=m+(b-1)*x+(w+1)%x;r.push(G,D,D+x,G,D+x,G+x)}}}const E=m+(h.length-1)*x;for(let b=1;b<x-1;b++)r.push(m,m+b+1,m+b,E,E+b,E+b+1)}function l(h,g,x){const[p,m]=o(g);for(let _=0;_<10;_++){const y=_*2.4,S=.36+e()*.48,E=p.clone().multiplyScalar(Math.cos(y)).addScaledVector(m,Math.sin(y)),b=new t().crossVectors(g,E).normalize(),M=h.clone().addScaledVector(g,x*(.58+e()*.76)).addScaledVector(E,S*x);M.y+=x*(.15+e()*.26);const w=h.clone().lerp(M,.53),I=x*(.112+e()*.115),R=.33+e()*.47,L=s(h,R*.56);s(w.clone().addScaledVector(E,I),R),s(w.clone().addScaledVector(b,I),R+.06),s(w.clone().addScaledVector(E,-I),R),s(w.clone().addScaledVector(b,-I),R+.06),s(M,R+.32);for(let O=0;O<4;O++){const G=L+1+O,D=L+1+(O+1)%4;r.push(L,D,G,L+5,G,D)}}}const c=h=>new t(.029*Math.sin(2.62*h)+.023*h,h,.027*Math.sin(3.3*h)),f=[],d=[];for(let h=0;h<=55;h++){const g=h*.08;f.push(c(g)),d.push(.192*(1-(h/56)**2.5)+.132*Math.exp(-5*g))}a(f,d,64,.46);for(let h=0;h<11;h++){const g=h*2.4,x=new t(Math.cos(g),0,Math.sin(g)),p=(m,_)=>c(_).addScaledVector(x,m);a([p(.08,.56+e()*.36),p(.18,.24),p(.31,.099),p(.39+e()*.21,.024)],[.085,.104,.064,.017],8,.39)}for(let h=0;h<42;h++){const g=h/42,x=1.53+g*2.64+e()*.086,p=h*2.4+e()*.48,m=new t(Math.cos(p),0,Math.sin(p)),_=new t(-m.z,0,m.x),y=c(x),S=h<4||e()<.08,E=(S?.26:.55+e()*.49)*Math.sqrt(1-g**3),b=S?.07:.17+.22*g+e()*.22,M=y.clone().addScaledVector(m,.44*E);M.y+=e()*.15-.114;const w=y.clone().addScaledVector(m,E).addScaledVector(_,(e()-.5)*.218);w.y+=b;const I=M.clone().lerp(w,.45).addScaledVector(m,.068);if(a([y,M,I,w],[.064,.045,.026,.008],7,.42),!S){for(let R=0;R<8;R++){const L=.14+R*.11,O=L<.45?M.clone().lerp(I,L/.45):I.clone().lerp(w,(L-.45)/.55),G=m.clone().multiplyScalar(.36+e()*.42).addScaledVector(_,(R%2?1:-1)*(.62+e()*.46));G.y=.33+e()*.94,G.normalize();const D=O.clone().addScaledVector(G,.15+e()*.23),W=O.clone().lerp(D,.61);W.y-=.047,a([O,W,D],[.018,.013,.004],4,.51),l(W,G,.092+e()*.09),l(D,G,.115+e()*.142)}l(w,m,.22)}}l(c(4.27),new t(0,1,0),.24);const u=new Wt;return u.setAttribute("position",new ot(n,3)),u.setAttribute("signal",new ot(i,1)),u.setIndex(r),u.computeVertexNormals(),u.scale(1.15,1.15,1.15)}const Xr=[{name:"赛车",build:W5,yaw:-.94,speed:.078},{name:"月球",build:X5,yaw:-.38,speed:.034},{name:"巨杉",build:k5,yaw:.1,speed:.046}];function q5(){const t=new On,e={value:0},n={value:1},i={value:1},r={time:e,level:n,polish:i},s=new tn({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float signal;
      varying float power,h;
      varying vec3 viewN,toEye;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        viewN=normalMatrix*normal;
        toEye=-p.xyz;
        power=signal;
        h=position.y;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform float time,level,polish;
      varying float power,h;
      varying vec3 viewN,toEye;
      void main(){
        vec3 n=normalize(viewN);
        vec3 v=normalize(toEye),sun=normalize(vec3(-.71,.58,.48));
        float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
        float key=max(0.,dot(n,sun));
        float highlight=polish*pow(max(0.,dot(n,normalize(v+sun))),42.);
        float energy=power*(.26+.89*key)+.31*edge+.47*highlight;
        float scan=cos(h*398.-time*3.)*(1.-smoothstep(.005,.016,fwidth(h)));
        float sweep=1.-smoothstep(0.,.065,abs(fract(time*.098)*6.-h-.3));
        vec3 tint=mix(vec3(.026,.107,.207),vec3(.33,.81,1.),clamp(energy,0.,1.));
        tint+=vec3(.59,.36,.19)*(.58*edge+max(0.,energy-.71)+.3*sweep);
        float alpha=clamp(.64+.25*power+.22*edge+.056*scan,0.,.96);
        gl_FragColor=vec4(tint*(1.+scan*.072),alpha*level);
      }`}),o=new _s({transparent:!0,colorWrite:!1}),a=new On;t.add(a);const l=[];function c(x){const p=Xr[x].build(),m=new On,_=new Yt(p,o),y=new Yt(p,s);_.renderOrder=2,y.renderOrder=3,m.add(_,y),a.add(m),l[x]=m}const f=.163,d=new Yt(new yn(.89,.089,Ai.lift-f,64,1,!0),new tn({uniforms:r,transparent:!0,depthWrite:!1,blending:Js,side:Un,forceSinglePass:!0,vertexShader:`
      varying vec2 q;
      void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform float time,level;
      varying vec2 q;
      void main(){
        float column=pow(.5+.5*sin(q.x*125.6637+time*.56),12.);
        float a=(.036+.086*column)*(1.-q.y*.83)+.21*exp(-14.*q.y);
        gl_FragColor=vec4(.13,.58,1.,a*level*(1.-smoothstep(.5,1.,q.y)));
      }`}));d.position.y=(Ai.lift+f)/2,t.add(d);let u=0,h=!0;function g(x){l[x]||c(x),u=x,l.forEach((p,m)=>p.visible=m===u),i.value=x===0?1:0,a.rotation.y=Xr[u].yaw}return g(0),a.position.y=Ai.lift,{mount(x,p){t.position.set(p.x,0,p.z),x.add(t)},get enabled(){return h},toggle(){h=!h,t.visible=h},get nextLabel(){return Xr[(u+1)%Xr.length].name},cycle(){g((u+1)%Xr.length)},update(x,p){return!h||(n.value=Ht.smoothstep(p,.35,1.45)*(1-.82*Ht.smoothstep(p,4.55,8.8)),t.visible=n.value>.01,!x||!t.visible||p>=9)?!1:(e.value+=x,a.position.y=Ai.lift+.013*Math.sin(e.value*.82),a.rotation.y+=x*Xr[u].speed,!0)}}}const Y5=""+new URL("8k_earth_daymap-gpFvjAck.jpg",import.meta.url).href,Z5=""+new URL("8k_earth_nightmap-KScog_6Q.jpg",import.meta.url).href,K5=new Kl(-1,1,1,-1,0,1);class J5 extends Wt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}}const $5=new J5;class Q5{constructor(e){this._mesh=new Yt($5,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,K5)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const j5=`// Static emission and foreground extinction, painted on a stereographic
// chart. All distances are in chart coordinates, not screen pixels.
varying vec2 coords;
uniform vec2 span,goldBank,greenBank;
uniform sampler2D noiseTile;

float field(vec2 p){
  return textureLod(noiseTile,p,0.).r-.44;
}
float cloud(vec2 p){
  return exp(-dot(p,p));
}

void main(){
  vec2 uv=2.*coords-1.;
  float fade=1.-smoothstep(.55,1.,dot(uv,uv));
  if(fade<=0.){
    gl_FragColor=vec4(0.);
    return;
  }
  vec2 p=uv*span;
  // One broad current carries the banks. Smaller, crosswise folds break
  // up the lit surfaces without turning the whole sky into fine noise.
  vec2 flow=vec2(field(p*.31+.36),field(vec2(p.y,-p.x)*.39+.72));
  vec2 q=p+.245*flow;
  float bank=field(mat2(.48,.22,-.18,.64)*q+.41);
  float curls=field(mat2(1.49,-.66,.73,1.26)*q+.24);
  q+=vec2(.088*bank+.027*curls,-.105*bank+.049*curls);
  float knots=field(mat2(4.8,2.3,-1.4,5.1)*q+.73);
  float grain=field(mat2(11.,-6.,4.,14.)*q+.64);
  float relief=bank+.61*curls+.29*knots+.12*grain;
  float gas=smoothstep(-.34,.48,relief);

  // Deep emerald folds span the chart. Warm light follows a broken
  // ridge along the bank, with no point source at its centre.
  vec2 hot=q-goldBank;
  float arc=hot.y-.14*hot.x-.19*sin(2.8*hot.x)+.11*relief;
  float veil=cloud(vec2((q.x+.12)*.63,(arc-.12)*.99));
  float wall=arc-.24+.31*hot.x*hot.x+.077*curls+.036*knots;
  float edge=exp(-10.*abs(wall))+.47*exp(-60.*abs(wall-.025));
  float bankLight=cloud(vec2(hot.x*1.05,arc*1.52));
  float heat=cloud(vec2(hot.x*1.57,(wall+.115)*4.4))*(.40+.60*gas);
  vec3 light=vec3(.005,.057,.032)*veil*(.28+1.06*gas);
  light+=vec3(.038,.183,.059)*bankLight*(.22+.93*gas);
  light+=vec3(.30,.29,.061)*edge*bankLight*(.22+1.19*gas);
  light+=vec3(.54,.34,.047)*heat;
  light+=vec3(.52,.31,.126)*heat*edge;

  // Cooler, finer threads fan out on the far side of the intervening dust.
  vec2 tail=q-greenBank;
  float ribbon=tail.y+.36*tail.x-.105*sin(4.3*tail.x)+.12*relief;
  float fan=cloud(vec2(tail.x*.95,ribbon*1.59));
  float thread=field(vec2(q.x*1.54,4.35*ribbon)+.19);
  float rim=exp(-23.*abs(ribbon+.066*thread))+.43*exp(-45.*abs(ribbon-.076));
  light+=vec3(.004,.079,.051)*fan*(.36+gas);
  light+=vec3(.043,.188,.068)*fan*rim*(.32+1.09*gas);
  light+=vec3(.32,.34,.078)*fan*rim*smoothstep(.06,.52,relief+thread);
  light+=vec3(.055,.082,.015)*cloud((q-vec2(.29,.42))*vec2(.95,1.85))*(.12+gas);

  // Dark lanes cross in front of both colours. A few stars remain in
  // front of the lanes, while the rest fade into the obscured regions.
  float lane=field(mat2(.47,-.53,.14,.68)*q+vec2(.76,.31));
  float dust=smoothstep(.014,.43,lane+.35*curls+.17*knots+.07*grain);
  float gap=cloud(vec2((q.x-.42+.36*q.y+.17*relief)*3.,q.y*1.35));
  float opacity=(1.-(1.-.91*dust)*(1.-.76*gap))*(1.-.65*heat);
  light*=fade*(1.-opacity);

  // Square-root encoding keeps the faint gradients in
  // an ordinary 8-bit target with room for hot highlights.
  gl_FragColor=vec4(sqrt(.5*light),fade*(.84*opacity+.14*gas));
}
`,Md=new fe(2.32,1.74),Sd=new fe(-.53,-.1),yd=new fe(.96,-.02);function eM(t,e){const n=new ti(2048,1536,{depthBuffer:!1,generateMipmaps:!0,minFilter:In}),i=new tn({uniforms:{noiseTile:{value:e},span:{value:Md},goldBank:{value:Sd},greenBank:{value:yd}},vertexShader:`
      varying vec2 coords;
      void main(){
        coords=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:j5}),r=new Q5(i),s=t.getRenderTarget();return t.setRenderTarget(n),r.render(t),t.setRenderTarget(s),r.dispose(),i.dispose(),n.texture}function rh(t){const e=t.lengthSq()*.25;return new U(t.x,t.y,1-e).multiplyScalar(1/(1+e))}function tM(t,e){const n=Ht.degToRad(103),i=Ht.degToRad(42),r=new U(Math.cos(n)*Math.cos(i),Math.sin(n)*Math.cos(i),Math.sin(i)),s=new U(Math.sin(n),-Math.cos(n),0),o=new U().crossVectors(r,s),a=new Ke().set(s.x,o.x,r.x,s.y,o.y,r.y,s.z,o.z,r.z),l=rh(Sd),c=rh(yd),f=new Ke,d=new Ke,u={nebulaMap:{value:null},nebulaSpan:{value:Md},worldToNebula:{value:new Ke},nebulaPower:{value:0},nebulaUp:{value:new U},nebulaHorizon:{value:0},nebulaWarm:{value:new U},nebulaCool:{value:new U}};function h(x,p){x.copy(p).applyMatrix3(d);const m=x.dot(u.nebulaUp.value)+u.nebulaHorizon.value;x.multiplyScalar(u.nebulaPower.value*Ht.smoothstep(m,-.32,.37))}function g(x,p,m,_){if(u.nebulaPower.value=_,_===0){u.nebulaWarm.value.setScalar(0),u.nebulaCool.value.setScalar(0);return}u.nebulaMap.value??=eM(t,e);const y=Math.cos(p),S=Math.sin(p);f.set(y,-S,0,S,y,0,0,0,1),d.multiplyMatrices(f,x.fromLocal),u.nebulaUp.value.setFromMatrix3Column(d,2),u.nebulaHorizon.value=m,d.multiply(x.inertialToLocal).multiply(a),u.worldToNebula.value.copy(d).transpose(),h(u.nebulaWarm.value,l),h(u.nebulaCool.value,c)}return{uniforms:u,update:g}}const nM=`varying vec3 ray,worldRay;\r
uniform bool walk;\r
uniform sampler2D dayMap, nightMap, streets, weather;\r
uniform mat3 toLocal,localToEarth;\r
uniform float meridian, sunRadius, haze, clouds, windPhase, horizon, weatherTurns;\r
uniform vec3 sunLocal, sunTint;\r
uniform float sunVisible;\r
uniform vec3 moonLocal,moonNorth;\r
uniform float moonRadius;\r
uniform sampler2D moonMap;\r
uniform vec4 flash;\r
\r
// Keep the discontinuity on the far side, so neighbouring pixels always\r
// give sensible texture derivatives, even when flying over the date line.\r
float longitudeOf(vec3 earth) {\r
  float lon=atan(earth.y,earth.x);\r
  return lon+6.2831853*floor(.5+(meridian-lon)/6.2831853);\r
}\r
\r
vec2 mapUV(vec3 earth) {\r
  float lat=asin(clamp(earth.z,-1.,1.));\r
  return vec2(longitudeOf(earth)/6.2831853,lat/3.14159265)+.5;\r
}\r
\r
// A conformal cylindrical projection preserves cloud shapes across the\r
// equator. The two poles are outside the reachable footprint of this orbit.\r
vec2 weatherUV(vec3 earth) {\r
  return vec2(longitudeOf(earth),atanh(clamp(earth.z,-.99999,.99999)))*(weatherTurns/6.2831853);\r
}\r
\r
// The daytime atlas uses a consistent deep blue for water. Keep partial\r
// coverage at the coast and reject bright blue-white ice.\r
float waterMask(vec3 albedo) {\r
  float blue=albedo.b-max(albedo.r,albedo.g);\r
  return smoothstep(.022,.125,blue)*(1.-smoothstep(.18,.42,albedo.g));\r
}\r
\r
// Resolve town and regional light separately. Near the limb both kernels\r
// must cover at least a screen pixel, even when viewed at a grazing angle.\r
vec2 lightField(vec2 coord) {\r
  vec2 span=fwidth(coord)*vec2(textureSize(nightMap,0));\r
  float lod=log2(max(1.,max(span.x,span.y)));\r
  float town=textureLod(nightMap,coord,max(1.45,lod)).r;\r
  float region=textureLod(nightMap,coord,max(3.35,lod)).r;\r
  return max(vec2(town,region)-.004,0.);\r
}\r
\r
vec3 cityLights(vec2 coord) {\r
  float source=texture2D(nightMap,coord).r;\r
  vec2 field=lightField(coord);\r
  float metro=smoothstep(.075,.64,dot(field,vec2(.68,.32)));\r
  float core=metro*smoothstep(.38,.96,source);\r
\r
  // Keep the brightest districts legible through a softer, wider amber glow.\r
  // Filter the fictional streets a little sooner than the real city lights.\r
  vec2 grid=mat2(139.,38.,-34.,123.)*vec2(coord.x,1.-coord.y);\r
  vec2 detail=texture2D(streets,grid,.75).rg;\r
  vec3 amber=vec3(1.,.44,.135);\r
  vec3 warm=mix(vec3(1.,.60,.26),vec3(1.,.87,.68),core);\r
  float routes=detail.r*(.29+.76*metro);\r
  float lamps=(.095+1.85*detail.g)*source;\r
  vec3 glow=mix(amber,warm,.28)*(.115*field.x+.042*field.y);\r
  return glow+smoothstep(.014,.19,source)*(amber*routes+warm*lamps);\r
}\r
\r
// Light reaching the cloud comes from the city below it, not the more distant\r
// point where the camera ray hits the ground. Both footprints stay Earth-fixed.\r
vec3 uplight(vec3 top,float sunHeight,float body) {\r
  vec2 field=lightField(mapUV(top));\r
  // Thin clouds transmit the ground directly. As opacity builds, widen the\r
  // scattered footprint, then lose the warm light inside the thickest banks.\r
  float spread=smoothstep(.04,.58,body);\r
  float energy=mix(field.x,field.y,.13+.68*spread);\r
  float night=1.-smoothstep(-.075,.005,sunHeight);\r
  return vec3(1.34,.69,.27)*energy*night*exp(-4.6*body*body);\r
}\r
\r
// A sea pixel contains many unresolved waves. Only facets whose normal\r
// bisects the directions to the Sun and observer reflect sunlight at us.\r
vec3 oceanGlint(vec3 n,vec3 ray,vec2 uv,float solar,float water) {\r
  vec2 patchUV=mat2(31.,-9.,17.,48.)*uv;\r
  vec2 dx=dFdx(patchUV),dy=dFdy(patchUV);\r
  if(water<=0. || solar<=0.) return vec3(0.);\r
  vec3 bisector=sunLocal-ray;\r
  float len=length(bisector);\r
  float cosine=clamp(dot(n,bisector)/max(len,.00001),0.,1.);\r
  float slopeSq=1./max(cosine*cosine,.001)-1.;\r
  if(slopeSq>.4) return vec3(0.);\r
\r
  // Reuse the noise tile for broad patches of calm and rough water.\r
  // Keep them on the globe as the specular point travels across them.\r
  float wind=textureGrad(weather,patchUV,dx,dy).r;\r
  float variance=mix(.010,.042,smoothstep(.12,.78,wind));\r
  float fresnel=.02+.98*pow(clamp(1.-.5*len,0.,1.),5.);\r
  float peak=1.55*fresnel/(fresnel+variance);\r
  float elevation=min(solar,-dot(n,ray));\r
  vec3 tint=mix(vec3(1.,.38,.095),vec3(1.,.96,.88),smoothstep(.035,.34,elevation));\r
  return tint*(water*smoothstep(0.,.055,elevation)*peak*exp(-slopeSq/variance));\r
}\r
\r
// Preserve gradients across thick cloud tops. Only opacity should saturate.\r
float cloudHeight(vec2 uv,float bias) {\r
  // Integer shifts wrap seamlessly for every octave, including the shadow.\r
  vec2 p=uv-vec2(1.,3.)*windPhase;\r
  float front=texture2D(weather,p,bias).r;\r
  float detail=texture2D(weather,mat2(5.,-3.,3.,5.)*p,bias).r;\r
  float fine=texture2D(weather,mat2(14.,17.,-17.,14.)*p,bias).r;\r
  return front+.39*(detail-.45)+.19*(fine-.45);\r
}\r
\r
float density(float height) {\r
  return smoothstep(.38,.98,height+.24*(clouds-1.));\r
}\r
\r
vec3 cloudLayer(vec3 ground,vec3 glint,vec3 n,vec3 ray,float radius) {\r
  float facing=-ray.z;\r
  vec3 sun=sunLocal;\r
  float cloudRadius=radius*(1.+6./6371.);\r
  float shellDelta=cloudRadius*cloudRadius-radius*radius;\r
  // Trace from the station to the cloud shell, then from the ground to the\r
  // same shell along the sun direction. The two footprints separate at dusk.\r
  float mu=sqrt(max(0.,facing*facing+cloudRadius*cloudRadius-1.));\r
  vec3 top=(vec3(0.,0.,1.)+(facing-mu)*ray)/cloudRadius;\r
  float solar=dot(n,sun);\r
  float path=sqrt(radius*radius*solar*solar+shellDelta)-radius*solar;\r
  vec3 projected=(radius*n+path*sun)/cloudRadius;\r
  float shadow=density(cloudHeight(weatherUV(localToEarth*projected),1.1));\r
  float coverage=smoothstep(0.,.35,clouds);\r
  // A cloud between the water and Sun cuts the direct reflection even\r
  // when the observer sees the sea through a clear gap.\r
  ground*=1.-.66*coverage*shadow*smoothstep(.0,.06,solar);\r
  ground+=glint*(1.-coverage*shadow);\r
\r
  vec3 earth=localToEarth*top;\r
  vec2 p=weatherUV(earth);\r
  float height=cloudHeight(p,0.);\r
  float body=density(height);\r
  // Differentiate the same projection along the local sunlight tangent.\r
  vec3 tangent=localToEarth*(sun-top*dot(sun,top));\r
  vec2 towardSun=vec2(earth.x*tangent.y-earth.y*tangent.x,tangent.z)\r
    *(weatherTurns/6.2831853)/max(.0001,dot(earth.xy,earth.xy));\r
  float nearSun=cloudHeight(p+towardSun*(3./6371.),0.);\r
  float farSun=cloudHeight(p+towardSun*(14./6371.),1.);\r
  float relief=clamp(.56+2.25*(height-nearSun)+.67*(height-farSun)-.18*density(farSun),.05,1.);\r
  float light=dot(top,sun);\r
  float lit=smoothstep(-.065,.10,light);\r
  vec3 shade=mix(vec3(.012,.029,.068),vec3(.14,.28,.51),lit);\r
  vec3 direct=mix(vec3(1.,.50,.27),vec3(.95,.95,.94),smoothstep(-.025,.10,light));\r
  vec3 color=shade*(.64+.72*relief)+direct*relief*smoothstep(-.05,.045,light);\r
  color+=uplight(earth,light,body);\r
  if(flash.w>0.){\r
    // The bank diffuses a white core into a wider blue-violet glow. Both\r
    // disappear in clear gaps and on the sunlit side of the terminator.\r
    vec2 offset=p-flash.xy;\r
    offset.x-=weatherTurns*floor(offset.x/weatherTurns+.5);\r
    offset*=flash.z;\r
    offset+=.48*(height-vec2(nearSun,farSun));\r
    float d2=dot(offset,offset)*mix(1.65,.85,body);\r
    float night=1.-smoothstep(-.047,-.008,light);\r
    float scatter=smoothstep(.14,.62,body)*(.65+.65*relief);\r
    vec3 radiance=vec3(.25,.30,.70)*exp(-.60*d2)+vec3(.82,.89,1.)*exp(-5.*d2);\r
    color+=radiance*(flash.w*night*scatter);\r
  }\r
  float opacity=coverage*(1.-exp(-body*2.7/max(.50,mu)));\r
  return mix(ground,color,opacity);\r
}\r
\r
// At this field of view the whole Moon spans only a few pixels. Resolve the\r
// sphere's normal, day/night boundary and dark silhouette in angular space.\r
vec3 lunarDisc(vec3 ray,vec3 sky) {\r
  vec3 delta=ray-moonLocal;\r
  float angle=length(delta);\r
  float aa=max(.5*fwidth(angle),.00005);\r
  if(angle>=moonRadius+aa)return sky;\r
  float cover=1.-smoothstep(moonRadius-aa,moonRadius+aa,angle);\r
  vec3 right=normalize(cross(moonLocal,moonNorth));\r
  vec3 up=cross(right,moonLocal);\r
  vec2 p=vec2(dot(delta,right),dot(delta,up))/moonRadius;\r
  float depth=sqrt(max(0.,1.-dot(p,p)));\r
  vec3 n=normalize(right*p.x+up*p.y-moonLocal*depth);\r
  float incidence=dot(n,sunLocal);\r
  float softness=clamp(aa/moonRadius,.02,.35);\r
  float terminator=smoothstep(-softness,softness,incidence);\r
  float albedo=textureLod(moonMap,p*.5+.5,log2(64.*softness)).r;\r
  float light=terminator*max(incidence,0.)/max(.05,depth+max(incidence,0.));\r
  float earthlight=.018*(1.+dot(moonLocal,sunLocal));\r
  vec3 color=albedo*(vec3(2.6,2.45,2.18)*light+vec3(.53,.70,1.)*earthlight);\r
  return mix(sky,color,cover);\r
}\r
\r
vec3 planet(vec3 dir,vec3 sky) {\r
  vec3 localRay=toLocal*dir;\r
  float facing=-localRay.z;\r
  float limb=facing-horizon;\r
  float edge=max(fwidth(limb),.0001);\r
  // Angular disc in ray space. Composite the Earth in front, so a setting\r
  // sun is clipped along the same curve that hides the stars.\r
  float angle=length(localRay-sunLocal);\r
  float aa=max(.5*fwidth(angle),.00005);\r
  // The Moon, Sun and atmosphere composite over the luminous gas.\r
  float pixel=max(length(dFdx(localRay)),length(dFdy(localRay)));\r
  if(nebulaPower>0. && limb<edge){\r
    float glare=1.-sunVisible*(1.-smoothstep(.06,.55,angle));\r
    float level=log2(max(1.,pixel*float(textureSize(nebulaMap,0).x)/(2.*nebulaSpan.x)));\r
    sky+=glare*nebulaAt(normalize(worldRay),level).rgb;\r
  }\r
  float disc=1.-smoothstep(sunRadius-aa,sunRadius+aa,angle);\r
  float outside=max(0.,angle-sunRadius);\r
  float halo=(.34*exp(-outside*340.)+.028*exp(-outside*113.))*(1.-smoothstep(.018,.03,angle));\r
  // Clip the disc per ray. Only the surrounding glow follows the visible\r
  // fraction, so the first sliver is bright rather than fading in twice.\r
  sky+=mix(sunTint,vec3(1.),.23)*3.1*disc+sunTint*halo*sunVisible;\r
  sky=lunarDisc(localRay,sky);\r
  if(limb<-.15) return sky;\r
  float radius=sqrt(1.-horizon*horizon);\r
  float root=sqrt(max(0.,facing*facing-horizon*horizon));\r
  vec3 n=normalize(vec3(0.,0.,1.)+(facing-root)*localRay);\r
  vec2 uv=mapUV(localToEarth*n);\r
  float solar=dot(n,sunLocal);\r
  float day=smoothstep(-.048,.078,solar);\r
  float dusk=smoothstep(-.14,.14,solar);\r
  vec3 albedo=texture2D(dayMap,uv).rgb;\r
  float water=waterMask(albedo);\r
  vec3 lights=cityLights(uv)*(1.-water);\r
  vec3 glint=oceanGlint(n,localRay,uv,solar,water);\r
  vec3 surface=albedo*mix(vec3(.022,.05,.13),vec3(.71,.98,1.28),day);\r
  surface+=mix(vec3(.0006,.002,.006),vec3(.004,.036,.092),day);\r
  surface+=lights*(1.-smoothstep(-.055,.018,solar));\r
  if(clouds>0.) surface=cloudLayer(surface,glint,n,localRay,radius);\r
  else surface+=glint;\r
\r
  // A longer grazing path washes out terrain. The outer fringe fades into space.\r
  float mu=root/radius;\r
  vec3 air=mix(vec3(.006,.034,.12),vec3(.23,.55,.98),dusk);\r
  // Low sunlight catches the long path through the atmosphere before the\r
  // ground lights go out. Keep this colour local to the rising/setting sun.\r
  float grazing=exp(-angle*9.-abs(sunLocal.z+horizon)*19.);\r
  air=mix(air,vec3(1.,.32,.095),grazing*.84);\r
  float depth=haze*(.032+1.2*exp(-mu*6.));\r
  surface=mix(surface,air,1.-exp(-depth));\r
  vec3 col=mix(sky,surface,smoothstep(-edge,edge,limb));\r
  vec3 rim=vec3(.026,.24,.78)*exp(-abs(limb)*81.);\r
  rim+=vec3(.33,.54,.72)*exp(-abs(limb)*325.);\r
  float sunrise=exp(-angle*13.-abs(limb)*90.)*smoothstep(-.067,.01,sunLocal.z+horizon);\r
  rim=mix(rim,vec3(1.64,.55,.13),sunrise);\r
  float twilight=exp(-abs(solar)*16.-abs(limb)*42.)*smoothstep(-.15,-.04,limb);\r
  return col+haze*(rim*(.1+.9*dusk)+vec3(.19,.061,.026)*twilight);\r
}\r
\r
void main(){\r
  vec3 dir=normalize(ray);\r
  vec3 sky=vec3(.0018,.004,.011);\r
  vec3 col=walk ? planet(dir,vec3(.0007,.0015,.004)) : sky+vec3(.012,.025,.041)*smoothstep(.4,1.,-dir.y);\r
  gl_FragColor=vec4(col,1.);\r
  #include <colorspace_fragment>\r
}\r
`;function iM(){const e=new Uint8Array(1048576),n=new Float32Array(512*512);let i=3721;for(let o=0;o<n.length;o++)i=Math.imul(i,1664525)+1013904223>>>0,n[o]=i/2147483648-1;function r(o,a,l,c){const f=(o+2)*l,d=(a+2)*c,u=Math.floor(f),h=Math.floor(d),g=u%l,x=(u+1)%l,p=h%c*512,m=(h+1)%c*512,_=f-u,y=d-h,S=_*_*(3-2*_),E=y*y*(3-2*y),b=n[p+g]+S*(n[p+x]-n[p+g]),M=n[m+g]+S*(n[m+x]-n[m+g]);return b+E*(M-b)}for(let o=0;o<e.length;o++){const a=o%1024/1024,l=Math.floor(o/1024)/1024,c=r(a,l,4,3)*.086+r(a+l,l-a,6,7)*.03,f=r(a+l,l-a,15,13)*.009+r(a,l,37,49)*.004,d=a+c*.7-f,u=l+c+f,h=r(d,u,3,8)*.43+r(d-u,d+u,6,11)*.29,g=r(d,u,17,32)*.24+r(d-u,d+u,33,42)*.17,x=r(d,u,92,113)*.135+r(d+u,u-d,137,148)*.1,p=r(d,u,297,363)*.072+r(d,u,509,509)*.046;e[o]=Math.round(255*Ht.clamp(.44+h+g+x+p,0,1))}const s=new Ms(e,1024,1024,Er);return s.wrapS=s.wrapT=Mr,s.magFilter=en,s.minFilter=In,s.generateMipmaps=!0,s.needsUpdate=!0,s}const bd=10,E0=bd/(2*Math.PI);function rM(t,e){const{data:n,width:i}=t.image,r=new st(0,0,0,0),s=new fe,o=new U;let a=716,l=2,c=0,f=0,d=0,u=0,h=0,g=0,x=0;function p(){return a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296}function m(R,L){const O=Math.floor(R*i),G=Math.floor(L*i);return n[(G&i-1)*i+(O&i-1)]/255}function _(R,L){const O=R-e.windPhase.value,G=L-3*e.windPhase.value;return m(O,G)+.39*(m(5*O+3*G,5*G-3*O)-.45)+.19*(m(14*O-17*G,17*O+14*G)-.45)+.24*(e.clouds.value-1)}function y(){const R=e.sunLocal.value,L=(e.altitude.value-6)/6377;let O=0;for(let G=0;G<64;G++){const D=(p()-.5)*1.62*L,W=(.24+.36*p())*L;o.set(D,W,Math.sqrt(1-D*D-W*W));const J=o.dot(R);if(J>-.012)continue;o.applyMatrix3(e.localToEarth.value);const q=Math.atan2(o.y,o.x)*E0,ce=Math.atanh(o.z)*E0,K=_(q,ce);if(K<.64)continue;const te=K+Math.min(.16,-J*4)+.16*p();te>O&&(O=te,s.set(q,ce),g=6377*Math.hypot(o.x,o.y)/E0)}return O?(h=e.windPhase.value,x=1+Math.floor(3*p()),r.set(s.x,s.y,0,0),!0):!1}function S(){const R=Math.min(115,e.altitude.value*.19)/g;for(let L=0;L<18;L++){const O=p()*2*Math.PI,G=R*(.22+.78*p()),D=s.x+G*Math.cos(O),W=s.y+G*Math.sin(O);if(!(Math.hypot(D-r.x,W-r.y)<R*.22)&&!(_(D,W)<.62||_((s.x+D)/2,(s.y+W)/2)<.51))return r.set(D,W,0,0),x--,!0}return!1}function E(){const R=(13+44*p())*Math.min(1,e.altitude.value/520);r.z=g/R,f=.49+.64*p(),d=p()<.38?.35+.42*p():0,u=.12+.14*p(),c=0}function b(){const R=e.windPhase.value-h,L=R-Math.round(R);s.x+=L,s.y+=3*L,r.x+=L,r.y+=3*L,h=e.windPhase.value}function M(){x=0,l=7+8*p()}function w(){a=716,l=2,x=f=r.w=0}function I(R,L){const O=r.w>0;if(!L||!e.clouds.value)return w(),O;if((f||x)&&b(),!f){if(l-=R*(x?1:L),l>0)return!1;if(!(x?S():y()))return x?M():l=2,!1;E()}c+=Math.min(R,.05);const G=D=>D<=0?0:(1-Math.exp(-D*85))*Math.exp(-D*13);return r.w=f*1.57*(G(c)+d*G(c-u)),c>.44+(d?u:0)&&(f=r.w=0,x?l=.5+1.05*p():M()),!0}return{flash:r,advance:I,reset:w}}const sh=1536;function sM(t,e,n){const i=new tn({uniforms:{...t,toLocal:{value:e},weather:{value:n}},transparent:!0,depthWrite:!1,side:Un,forceSinglePass:!0,blending:vh,blendSrc:yh,blendDst:R0,blendSrcAlpha:_h,blendDstAlpha:R0,vertexShader:`
      uniform float altitude,auroraPhase,aurora;
      uniform vec3 sunLocal;
      uniform sampler2D weather;
      uniform mat3 toLocal,localToEarth;
      varying vec2 footprint;
      varying vec3 energy;

      // Neighbouring sectors have independent attack, drift and decay.
      // The envelope vanishes at its boundary and before the next cycle.
      float burst(float cell,float x){
        float id=mod(cell,32.);
        vec3 seed=fract((id+1.)*vec3(.618034,.414214,.754878));
        float clock=auroraPhase*(8.+floor(seed.x*10.))+seed.z;
        float age=fract(clock);
        float life=smoothstep(0.,.24,age)*(1.-smoothstep(.39,.94,age));
        float drift=(age-.44)*(seed.y-.5)*1.3;
        float d=(x-drift)/(.23+.26*seed.x);
        return life*exp(-d*d)*(1.-smoothstep(.76,1.,abs(x)));
      }

      void main(){
        const float count=${sh}.;
        float layer=mod(float(gl_InstanceID),4.);
        float u=floor(float(gl_InstanceID)/4.)/count;
        float a=6.2831853*(u-.5);
        float t=6.2831853*auroraPhase;
        float cell=floor(32.*u), x=fract(32.*u);
        float pulse=burst(cell,x)+burst(cell+1.,x-1.);
        // Reuse filtered noise, independent of wind. All coordinates wrap
        // continuously around the pole and across the animation loop.
        float bank=textureLod(weather,vec2(2.*u+.32,.47+auroraPhase),4.).r;
        float knot=textureLod(weather,vec2(7.*u-auroraPhase,.28+2.*auroraPhase),3.).r;
        float fine=textureLod(weather,vec2(19.*u+auroraPhase,.12-3.*auroraPhase),2.).r;
        float wave=9.*a+.65*sin(3.*a-t)-1.6;
        float fold=23.*a+1.1*sin(wave)+2.*t;
        float curl=54.*a+.8*sin(fold)-3.*t;
        float belt=67.8-1.65*cos(a+.4)+.64*sin(3.*a-1.);
        belt+=.72*sin(wave)+.25*sin(fold)+.075*sin(curl)+.33*(knot-.45);
        float patches=smoothstep(.22,.70,.58*bank+.42*knot);
        float activity=.14+.70*patches+.56*pulse;

        // Horizontal and radial standard deviations in km. A narrow green
        // core, its diffuse envelope, a local fork and a high rose-coloured cap.
        float height=106.+12.*knot;
        vec2 sigma=vec2(14.+8.*bank,13.+10.*fine);
        vec3 light=vec3(.16,1.,.51)*activity*(.45+.30*fine);
        if(layer==1.){
          height=142.+19.*bank+16.*pulse;
          belt+=.14;
          sigma=vec2(34.+15.*knot,39.+10.*bank);
          light=vec3(.22,.96,.84)*(.055+.23*activity);
        }else if(layer==2.){
          float split=smoothstep(.04,.85,pulse);
          belt+=split*(.88+.72*bank+.19*sin(curl));
          height+=9.+12.*fine;
          sigma=vec2(15.+6.*fine,17.+17.*knot);
          light=vec3(.23,1.,.67)*split*(.13+.34*knot);
        }else if(layer==3.){
          height=195.+35.*bank+21.*pulse;
          belt+=.38;
          sigma=vec2(43.,46.);
          light=vec3(.96,.30,.66)*(.045*patches+.14*pulse);
        }
        // At these altitudes both ovals are below the limb at the equator.
        // Draw only the nearer one, using the inverse of the terrain transform.
        float lat=radians(belt)*(localToEarth[2].z<0.?-1.:1.);
        float lon=a+.009*cos(fold)+.002*cos(curl);
        vec3 n=vec3(cos(lat)*cos(lon),cos(lat)*sin(lon),sin(lat))*localToEarth;
        float r=6371.+height, distanceToCenter=6371.+altitude;
        vec3 offset=n*r-vec3(0.,0.,distanceToCenter);
        float stationCos=6371./distanceToCenter, bandCos=6371./r;
        float limit=stationCos*bandCos-sqrt((1.-stationCos*stationCos)*(1.-bandCos*bandCos));
        float visible=smoothstep(limit,limit+.012,n.z);
        float solar=dot(n,sunLocal);
        float night=1.-smoothstep(-.07,.032,solar);
        if(visible*night*light.g<.001){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }

        // Project the ellipsoid onto the plane normal to the sightline.
        // Integrate through its depth and normalise by sample spacing so
        // denser sampling doesn't brighten the arc. Folds overlap naturally.
        vec3 ray=normalize(offset);
        vec3 across=normalize(cross(ray,n));
        vec3 radial=cross(across,ray);
        float cosine=dot(n,ray);
        float spread=sqrt(mix(sigma.y*sigma.y,sigma.x*sigma.x,cosine*cosine));
        float spacing=6.2831853*r*cos(lat)/count;
        float weight=.39894228*spacing*sigma.y/(sigma.x*spread);
        energy=light*(weight*visible*night*aurora);
        footprint=position.xy*3.;
        vec3 point=offset+across*(footprint.x*sigma.x)+radial*(footprint.y*spread);
        vec3 direction=point*(210./length(offset))*toLocal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(direction,1.);
      }`,fragmentShader:`
      varying vec2 footprint;
      varying vec3 energy;
      void main(){
        float density=max(0.,exp(-.5*dot(footprint,footprint))-.011109);
        // Screen-space optical depth. Screen blending multiplies transmission.
        gl_FragColor=vec4(1.-exp(-energy*density),1.);
      }`}),r=new La(new Jt(2,2),i,sh*4);return r.frustumCulled=!1,r.renderOrder=-4,r}function oM(){const i=new Uint8Array(2097152);let r=2307;function s(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function o(d,u,h,g){const x=2*((u&1023)*1024+(d&1023))+h;i[x]=Math.max(i[x],Math.round(255*g))}const a=Array.from({length:256},()=>[s(),s()]);function l(d,u){const[h,g]=a[u%16*16+d%16];return[(d+h)*64,(u+g)*64]}function c([d,u],[h,g]){const x=h-d,p=g-u,m=Math.hypot(x,p),_=(s()-.5)*.36,y=.35+.65*s(),S=Math.ceil(m*1.5);for(let E=0;E<=S;E++){const b=E/S,M=4*b*(1-b)*_,w=d+b*x-M*p,I=u+b*p+M*x;for(let R=Math.floor(I)-1;R<=Math.floor(I)+2;R++)for(let L=Math.floor(w)-1;L<=Math.floor(w)+2;L++){const O=1-((L-w)**2+(R-I)**2)*.25;O>0&&o(L,R,0,y*O*O)}if(s()<.13){const R=s()<.5?-1:1,L=3+s()*10;for(let O=1;O<L;O++)o(Math.round(w-R*O*p/m),Math.round(I+R*O*x/m),1,s()**2)}}}for(let d=0;d<16;d++)for(let u=0;u<16;u++){const h=l(u,d),[g,x]=h;s()<.86&&c(h,l(u+1,d)),s()<.86&&c(h,l(u,d+1)),s()<.35&&c(h,l(u+1,d+1));const p=7+s()*18;for(let m=0;m<p*p*2;m++){const _=s()*2*Math.PI,y=p*s();o(Math.round(g+y*Math.cos(_)),Math.round(x+y*Math.sin(_)),1,s()**2)}}const f=new Ms(i,1024,1024,$i);return f.wrapS=f.wrapT=Mr,f.magFilter=en,f.minFilter=In,f.generateMipmaps=!0,f.needsUpdate=!0,f}const Ca=6371,aM=398600.435507,oh=Ht.degToRad(54.5),Ed=15,lM=Ht.degToRad(Ed),ah={initial:600};function lh(t){return 2*Math.PI*Math.sqrt((Ca+t)**3/aM)}class cM{seconds=0;degrees=0;advance(e,n){this.seconds+=e,this.degrees=(this.degrees+360*e/lh(n))%360}seek(e,n){this.seconds+=(e-this.degrees)/360*lh(n),this.degrees=e}reset(){this.seconds=this.degrees=0}}function fM(t){const e=Ca/(Ca+t);return Math.sqrt(1-e*e)}function hM(){const t=new U(-.56,.83,0).normalize(),e=new U(0,0,1),n=new U().crossVectors(t,e),i=new Ke().set(e.x,e.y,e.z,n.x,n.y,n.z,t.x,t.y,t.z),r=i.clone().transpose(),s=new Ke,o=new Ke,a=new Ke,l=Math.sin(oh),c=Math.cos(oh);function f(d,u,h){const g=u+lM,x=Math.cos(g),p=Math.sin(g),m=Ht.degToRad(d),_=Math.cos(m),y=Math.sin(m);s.set(-p,x,0,-l*x,-l*p,c,c*x,c*p,l).premultiply(a.set(_,0,y,0,1,0,-y,0,_));const S=Math.cos(h),E=Math.sin(h);o.copy(s).transpose().premultiply(a.set(S,E,0,-E,S,0,0,0,1))}return{toLocal:i,fromLocal:r,inertialToLocal:s,localToEarth:o,update:f}}const gs=Math.PI/180,xt=t=>Math.sin(gs*t),Cn=t=>Math.cos(gs*t),ch=1495978707e-1,uM=1737.4;function Kr(t,e,n,i,r,s,o){const a=o*gs;let l=a+n*Math.sin(a);for(let h=0;h<3;h++)l-=(l-n*Math.sin(l)-a)/(1-n*Math.cos(l));const c=e*(Math.cos(l)-n),f=e*Math.sqrt(1-n*n)*Math.sin(l),d=c*Cn(s)-f*xt(s),u=c*xt(s)+f*Cn(s);return t.set(d*Cn(i)-u*Cn(r)*xt(i),d*xt(i)+u*Cn(r)*Cn(i),u*xt(r))}function Cl(t,e,n,i=0){const r=t.length(),s=Math.atan2(t.y,t.x)+e*gs,o=Math.asin(t.z/r)+n*gs,a=(r+i)*Math.cos(o);return t.set(a*Math.cos(s),a*Math.sin(s),(r+i)*Math.sin(o))}function dM(t,e){const n=125.1228-.0529538083*t,i=318.0634+.1643573223*t,r=115.3654+13.0649929509*t,s=356.047+.9856002585*t,o=r+i,a=o+n-(s+282.9404+470935e-10*t),l=2*a;Kr(e,60.2666,.0549,n,5.1454,i,r);const c=-1.274*xt(r-l)+.658*xt(l)-.186*xt(s)-.059*xt(2*r-l)-.057*xt(r-l+s)+.053*xt(r+l)+.046*xt(l-s)+.041*xt(r-s)-.035*xt(a)-.031*xt(r+s)-.015*xt(2*o-l)+.011*xt(r-2*l),f=-.173*xt(o-l)-.055*xt(r-o-l)-.046*xt(r+o-l)+.033*xt(o+l)+.017*xt(2*r+o);Cl(e,c,f,-.58*Cn(r-l)-.46*Cn(l)).multiplyScalar(6378.137)}const fh=t=>19.895+.0830853001*t,hh=t=>316.967+.0334442282*t,uh=[{name:"Mercury",position:(t,e)=>Kr(e,.387098,.205635+559e-12*t,48.3313+324587e-10*t,7.0047+5e-8*t,29.1241+101444e-10*t,168.6562+4.0923344368*t),magnitude:t=>-.36+.027*t+22e-14*t**6},{name:"Venus",position:(t,e)=>Kr(e,.72333,.006773-1302e-12*t,76.6799+24659e-9*t,3.3946+275e-10*t,54.891+138374e-10*t,48.0052+1.6021302244*t),magnitude:t=>-4.34+.013*t+42e-8*t**3},{name:"Mars",position:(t,e)=>Kr(e,1.523688,.093405+2516e-12*t,49.5574+211081e-10*t,1.8497-178e-10*t,286.5016+292961e-10*t,18.6021+.5240207766*t),magnitude:t=>-1.51+.016*t},{name:"Jupiter",position(t,e){const n=fh(t),i=hh(t);Kr(e,5.20256,.048498+4469e-12*t,100.4542+276854e-10*t,1.303-1557e-10*t,273.8777+164505e-10*t,n),Cl(e,-.332*xt(2*n-5*i-67.6)-.056*xt(2*n-2*i+21)+.042*xt(3*n-5*i+21)-.036*xt(n-2*i)+.022*Cn(n-i)+.023*xt(2*n-3*i+52)-.016*xt(n-5*i-69),0)},magnitude:t=>-9.25+.014*t},{name:"Saturn",position(t,e){const n=fh(t),i=hh(t);Kr(e,9.55475,.055546-9499e-12*t,113.6634+23898e-9*t,2.4886-1081e-10*t,339.3939+297661e-10*t,i),Cl(e,.812*xt(2*n-5*i-67.6)-.229*Cn(2*n-4*i-2)+.119*xt(n-2*i-3)+.046*xt(2*n-6*i-69)+.014*xt(n-3*i+32),-.02*Cn(2*n-4*i-2)+.018*xt(2*n-6*i-49))},magnitude:t=>-9+.044*t}];function pM(){const t=new U,e=new U,n=new U,i=uh.map(({name:a})=>({name:a,positionAU:new U,magnitude:0})),r=new U,s=new Ke;function o(a){const l=a+1.5,c=23.439-36e-8*a,f=Cn(c),d=xt(c);s.set(1,0,0,0,f,-d,0,d,f),n.set(0,-d,f);const u=357.529+.98560028*a,h=280.459+.98564736*a+1.915*xt(u)+.02*xt(2*u),g=1.00014-.01671*Cn(u)-14e-5*Cn(2*u);r.set(g*Cn(h),g*xt(h),0),t.copy(r).applyMatrix3(s),dM(l,e),e.applyMatrix3(s);for(let x=0;x<i.length;x++){const p=i[x],m=uh[x],_=p.positionAU;m.position(l,_);const y=_.length();_.add(r);const S=_.length(),E=Math.acos(Ht.clamp((y*y+S*S-g*g)/(2*y*S),-1,1));p.magnitude=m.magnitude(E/gs)+5*Math.log10(y*S),_.applyMatrix3(s)}}return{sunAU:t,moonKm:e,eclipticNorth:n,planets:i,update:o}}const mM=335,gM=294-4*Ed,xM=Date.UTC(2026,0,1),vM=(xM-Date.UTC(2e3,0,1,12))/864e5,_M=Math.PI/180,Pl=.00465;function dh(t){return _M*((280.460625+360.985647364*t)%360)}function MM(t,e){const n=Math.asin(Ht.clamp(t,-1,1))+Math.asin(e);return Ht.smoothstep(n,-Pl,Pl)}function SM(){const t=hM(),e=pM(),n={local:new U,visibility:0},i={local:new U,north:new U,radius:0},r=e.planets.map(({name:u})=>({name:u,local:new U,magnitude:0}));let s=NaN,o=NaN,a=NaN,l=NaN,c=0;function f(u,h,g){h.copy(u).applyMatrix3(t.inertialToLocal),h.z-=g;const x=h.length();return h.divideScalar(x),x}function d(u,h,g,x){const p=vM+g-1+x/1440,m=s!==p||o!==u.seconds;if(!m&&l===u.degrees&&h===a)return;const _=p+u.seconds/86400;m&&e.update(_),t.update(u.degrees,dh(p),dh(_)),s=p,o=u.seconds,l=u.degrees,a=h,c=fM(h);const y=Ca+h;f(e.sunAU,n.local,y/ch),n.visibility=MM(n.local.z,c);const S=f(e.moonKm,i.local,y);i.radius=Math.asin(uM/S),i.north.copy(e.eclipticNorth).applyMatrix3(t.inertialToLocal);for(let E=0;E<r.length;E++){const b=e.planets[E];f(b.positionAU,r[E].local,y/ch),r[E].magnitude=b.magnitude}}return{frame:t,sun:n,moon:i,planets:r,get horizon(){return c},update:d}}function yM(t,e){const n=new uu,i=new Promise(Pe=>{n.onLoad=Pe}),r=new Op(n),s=r.load(Z5,e),o=r.load(Y5,e),a=new Fx({canvas:t,antialias:!0,alpha:!1});a.setPixelRatio(Math.min(devicePixelRatio,1.75));const l=Math.min(4,a.capabilities.getMaxAnisotropy());for(const Pe of[s,o])Pe.colorSpace=mn,Pe.wrapS=Mr,Pe.anisotropy=l;a.shadowMap.enabled=!0,a.shadowMap.type=Gs,a.shadowMap.autoUpdate=!1;const c=new Jn(42,1,.05,450),f=new B1,d=new zp(15857919,11848415,1.62),u=new cf(16777215,0),h=new Gp(10210815,0),g=new cf(9621247,.78);g.position.set(8,1,2),u.target.position.set(0,0,27),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:.5,far:95}),u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=.023,u.shadow.bias=-15e-5,f.add(d,u,u.target,g,h);const x=new cM;x.seek(.94*360,ah.initial);const p=SM(),{frame:m}=p,_={value:18.5},y={value:ah.initial},S={value:0},E={day:{value:mM},minute:{value:gM},haze:{value:1},clouds:{value:1},aurora:{value:1},nebula:{value:0}},b={value:m.toLocal},M={value:m.localToEarth},w={value:m.inertialToLocal},I={value:p.sun.local},R={value:0},L={value:p.moon.local},O={value:0},G=p.planets.map(()=>new st),D={value:0},W=new ct(16749130),J=new ct(16774631),q=new U(0,0,1),ce=new U,K=new U,te=Ht.degToRad(.05)**2;function le(){p.update(x,y.value,E.day.value,E.minute.value);const Pe=m.localToEarth.elements;D.value=Math.atan2(Pe[7],Pe[6]),S.value=p.horizon,R.value=p.sun.visibility,O.value=p.moon.radius;for(let Je=0;Je<G.length;Je++){const{local:et,magnitude:mt}=p.planets[Je];G[Je].set(et.x,et.y,et.z,mt)}}function Fe(Pe){const{local:Je,visibility:et}=p.sun,mt=u.intensity===0&&et>0,z=Ht.smoothstep(Je.z+S.value,0,.16);u.color.lerpColors(W,J,z),u.intensity=et*(1.55+z),h.intensity=.46*Ht.smoothstep(Je.z,-S.value,.65*S.value),ce.copy(Je).applyMatrix3(m.fromLocal).applyAxisAngle(q,Pe),u.position.copy(u.target.position).addScaledVector(ce,48),(mt||et>0&&K.distanceToSquared(ce)>=te)&&(a.shadowMap.needsUpdate=!0),a.shadowMap.needsUpdate&&K.copy(ce)}const Ve={value:0},ee={value:0},Me=iM(),De=tM(a,Me),Ye=rM(Me,{clouds:E.clouds,localToEarth:M,sunLocal:I,altitude:y,windPhase:Ve}),we=sM({aurora:E.aurora,localToEarth:M,sunLocal:I,altitude:y,auroraPhase:ee},m.toLocal,Me),me=oM();me.anisotropy=l;const ke=new Yt(new ri(300,48,24),new tn({side:Ln,depthWrite:!1,uniforms:{walk:{value:!1},clouds:E.clouds,haze:E.haze,dayMap:{value:o},nightMap:{value:s},streets:{value:me},weather:{value:Me},weatherTurns:{value:bd},windPhase:Ve,flash:{value:Ye.flash},toLocal:b,localToEarth:M,...De.uniforms,meridian:D,horizon:S,sunLocal:I,sunRadius:{value:Pl},sunVisible:R,sunTint:{value:u.color},moonLocal:L,moonRadius:O,moonNorth:{value:p.moon.north},moonMap:{value:G5()}},vertexShader:`
      varying vec3 ray,worldRay;
      void main(){
        ray=position;
        worldRay=mat3(modelMatrix)*position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:_a+`
`+nM}));ke.renderOrder=-5;const ze=new Wt,je=[],tt=[],re={Mercury:[.95,.88,.78],Venus:[1,.98,.86],Mars:[1,.52,.32],Jupiter:[1,.89,.74],Saturn:[1,.83,.54]};for(const Pe of p.planets)je.push(...re[Pe.name]),tt.push(0,0);const de=Ht.seededRandom;de(715);for(const Pe of[!1,!0])for(let Je=0;Je<21500;Je++){const et=de()*2-1,mt=de()*2*Math.PI,z=Math.sqrt(1-et*et),Vt=z*Math.sin(mt),ft=z*Math.cos(mt);Vt*.56-et*.83>=.33===Pe&&(Je>13200&&Math.abs(.26*Vt+.91*et-.32*ft)>.21*de()||(je.push(Vt*230,et*230,ft*230),tt.push(.21+.79*Math.pow(de(),3.3),de())))}ze.setAttribute("position",new ot(je,3)),ze.setAttribute("flux",new ot(tt,2));const he=new J1(ze,new tn({defines:{PLANET_COUNT:G.length},transparent:!0,depthWrite:!1,blending:Js,uniforms:{...De.uniforms,ratio:{value:a.getPixelRatio()},toLocal:b,inertialToLocal:w,horizon:S,sunLocal:I,sunVisible:R,moonLocal:L,moonRadius:O,planets:{value:G}},vertexShader:_a+`
      attribute vec2 flux;
      varying vec3 radiance;
      uniform float ratio,horizon,sunVisible,moonRadius;
      uniform mat3 toLocal,inertialToLocal;
      uniform vec3 sunLocal,moonLocal;
      uniform vec4 planets[PLANET_COUNT];
      void main(){
        vec3 dir,tint;
        float intensity,size;
        bool moving=gl_VertexID<PLANET_COUNT;
        if(moving){
          vec4 body=planets[gl_VertexID];
          dir=body.xyz;
          tint=position;
          intensity=clamp(1.18*exp2(-.36*body.w),.1,3.6);
          size=2.5+1.4*sqrt(intensity);
        }else{
          dir=normalize(inertialToLocal*position);
          tint=mix(vec3(.65,.79,1.),vec3(1.,.87,.73),flux.y);
          intensity=flux.x;
          size=1.4+flux.x*1.5+pow(flux.x,24.)*4.;
        }
        float limb=1.-smoothstep(horizon-(moving ? .004 : .032),horizon,-dir.z);
        float uncovered=smoothstep(moonRadius,moonRadius+.0008,length(dir-moonLocal));
        float glare=smoothstep(.9986,.99996,dot(dir,sunLocal));
        float exposure=1.-sunVisible*(.52+.48*glare);
        vec3 starRay=dir*toLocal;
        if(!moving&&limb>0.)exposure*=1.-nebulaAt(mat3(modelMatrix)*starRay,1.).a;
        radiance=tint*(intensity*limb*uncovered*exposure);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(starRay*230.,1.);
        gl_PointSize=ratio*size;
      }`,fragmentShader:`
      varying vec3 radiance;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float d=dot(q,q);
        gl_FragColor=vec4(radiance*(exp(-18.*d)+.19*exp(-8.*d)),1.);
      }`})),Le=new On;Le.add(ke,he,we),f.add(Le);const _e=new Yt(new Jt(160,160),new tn({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 p;
      void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;
      void main(){
        vec2 v=p*.5;
        vec2 g=abs(fract(v-.5)-.5)/max(fwidth(v),vec2(.0001));
        float line=1.-min(min(g.x,g.y),1.);
        gl_FragColor=vec4(.28,.5,.7,.23*line*(1.-smoothstep(13.,43.,length(p))));
      }`}));_e.rotation.x=-Math.PI/2,f.add(_e);function nt(Pe){const Je=Ht.degToRad(_.value);Le.position.copy(c.position),Le.rotation.z=Pe?Je:0,De.update(m,Je,S.value,Pe?E.nebula.value*(1-.72*R.value):0),Fe(Je),he.visible=Pe,we.visible=Pe&&E.aurora.value>0,_e.visible=!Pe,ke.material.uniforms.walk.value=Pe,a.render(f,c)}return{renderer:a,scene:f,camera:c,grid:_e,render:nt,syncSky:le,clock:x,earth:E,earthReady:i,roll:_,altitude:y,windPhase:Ve,lightning:Ye,auroraPhase:ee,nebulaLight:De.uniforms}}const Ll=160,xs=(t,e)=>Math.max(Math.abs(t),Math.abs(e));function bM(t,e){const{movementX:n,movementY:i}=t,r=xs(n,i);if(r<=Ll)return!1;if(!e)return!0;const s=t.timeStamp-e.timeStamp;if(r<=16*Math.min(s,24))return!1;const o=e.movementX,a=e.movementY;return!(s<50&&n*o+i*a>0&&r<=5*xs(o,a))}function EM(t,e,n){const i=new URLSearchParams(location.search).get("look")==="1"?wM():null;let r=null,s=0,o=0,a=null;function l(){r=null,a=null}function c(h,g,x=!1){i?.sample(h,g,x),!x&&(h||g)&&n(h,g)}function f(h){const g=bM(h,a);a=h,c(h.movementX,h.movementY,g)}function d(h){if(xs(h.movementX,h.movementY)>Ll){const g=h.getCoalescedEvents?.();if(g&&g.length>1&&g.some(x=>x.movementX||x.movementY)){for(const x of g)f(x);return}}f(h)}t.addEventListener("pointerdown",h=>{t.focus({preventScroll:!0}),!(!e()||document.pointerLockElement||r!==null)&&(r=h.pointerId,s=h.clientX,o=h.clientY,t.setPointerCapture(h.pointerId))}),t.addEventListener("pointermove",h=>{if(!e()||document.hidden)return;if(document.pointerLockElement===t){h.pointerType==="mouse"&&d(h);return}if(r!==h.pointerId)return;if(!h.buttons||!t.hasPointerCapture(h.pointerId))return l();const g=h.clientX-s,x=h.clientY-o;s=h.clientX,o=h.clientY;const p=h.pointerType==="mouse"&&!h.movementX&&!h.movementY&&xs(g,x)>Ll;c(g,x,p)});function u(h){h.pointerId===r&&l()}return t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u),t.addEventListener("lostpointercapture",u),document.addEventListener("pointerlockchange",()=>{l(),i?.lock(document.pointerLockElement===t)}),t.ondblclick=()=>{e()&&!document.pointerLockElement&&t.requestPointerLock&&Promise.resolve(t.requestPointerLock()).catch(()=>{})},{reset:l,recordFrame:i?.frame}}function wM(){let t=0,e=0,n=0,i=0,r="";return{lock(s){console.debug("[PE look]",performance.now(),s?"lock":"unlock")},sample(s,o,a){r=document.pointerLockElement?"lock":"drag",n=Math.max(n,xs(s,o)),a?i++:(t+=s,e+=o)},frame(s,o){n&&(i||o>.05||n>80||xs(t,e)>80)&&console.debug("[PE look]",{now:s,mode:r,frameMs:Math.round(o*1e3),dx:t,dy:e,peak:n,skipped:i}),t=e=n=i=0}}}const ln=t=>document.getElementById(t);function TM(){const t=ln("scene");let e=!0;const n=()=>{e=!0},i=yM(t,n),{renderer:r,camera:s,scene:o,render:a,syncSky:l,clock:c,earth:f,altitude:d,windPhase:u,lightning:h,auroraPhase:g,nebulaLight:x}=i,p=matchMedia("(prefers-reduced-motion: reduce)").matches?0:1,m={orbitSpeed:{value:p},cloudSpeed:{value:p},flashRate:{value:p}},_={..._l},y=Xx(_),S=z5(y,x);D4(S.room,!!p);const E=W4(S.room,S.roof),b=q5();b.mount(S.exterior,y.projection),o.add(S.root);const M={sky:i,canvas:t,settings:_,speeds:m,station:y,model:S,player:new Yx(y),hologram:b,walking:!1,start:Ye,enter:R,leave:L,cancelInput:Ve,repaint:n,moved:O,onMove(){},onResize(){},onInspect(){},onProgress(me){}},w=new Set,I=new fe;function R(me){Ve(),M.walking=!0,M.player.visit(me),M.model.roof.visible=M.model.exterior.visible=!0,M.model.human.visible=!1,s.near=.055,s.fov=_.fov,s.updateProjectionMatrix(),r.shadowMap.needsUpdate=!0,ln("walk-ui").hidden=!1,D.hidden=J.hidden=!0,t.focus({preventScroll:!0}),n()}function L(){Ve(),M.walking=!1,ln("walk-ui").hidden=!0,document.pointerLockElement&&document.exitPointerLock(),b.update(0,8)}function O(){n()}const G=document.documentElement.lang==="en",D=ln("nearby-action"),W=ln("action-label"),J=ln("projection-toggle"),q=ln("projection-label");function ce(me){if(!(!M.walking||M.player.climbing)){if(me==="KeyE"&&M.player.nearLadder)M.player.climb(),O(),D.hidden=!0;else if(M.player.nearProjector){if(me==="KeyF")b.toggle();else if(b.enabled)b.cycle();else return;e=!0}else return;t.focus({preventScroll:!0})}}D.onclick=()=>ce("KeyE"),J.onclick=()=>ce("KeyF");const K=EM(t,()=>M.walking,(me,ke)=>{M.player.yaw-=me*.004,M.player.pitch=Ht.clamp(M.player.pitch-ke*.004,-1.49,1.49),O()}),te=ln("joystick");function le(me){if(!te.hasPointerCapture(me.pointerId))return;const ke=te.getBoundingClientRect();I.set(me.clientX-ke.left-ke.width/2,me.clientY-ke.top-ke.height/2).divideScalar(32).clampLength(0,1),te.querySelector("i").style.transform=`translate(${I.x*28}px,${I.y*28}px)`}te.onpointerdown=me=>{te.setPointerCapture(me.pointerId),le(me)},te.onpointermove=le,te.onlostpointercapture=Fe;function Fe(){I.set(0,0),te.querySelector("i").style.transform=""}function Ve(){w.clear(),K.reset(),Fe()}window.addEventListener("blur",Ve),window.addEventListener("keydown",me=>{if(!(!M.walking||me.ctrlKey||me.metaKey)&&!(me.target instanceof Element&&me.target.closest("dialog,input"))){if(me.code==="KeyE"||me.code==="KeyF"){me.repeat||ce(me.code);return}w.add(me.code)}}),window.addEventListener("keyup",me=>w.delete(me.code));function ee(me){const{player:ke}=M,ze=ke.advanceClimb(me);ze&&(e=!0);const je=he=>Number(w.has(he)),tt=new fe(je("KeyD")-je("KeyA")+I.x,je("KeyS")-je("KeyW")+I.y);if(!ze&&tt.lengthSq()){const{x:he,y:Le}=tt.clampLength(0,1).multiplyScalar(me*(je("ShiftLeft")||je("ShiftRight")?4.4:2.3)),_e=Math.cos(ke.yaw),nt=Math.sin(ke.yaw);ke.move(he*_e+Le*nt,Le*_e-he*nt),O()}if(!e)return;const re=!ke.climbing&&ke.nearProjector;if(J.hidden=!re,re){const he=G?b.enabled?"Turn off":"Turn on":b.enabled?"关闭投影":"开启投影";q.textContent!==he&&(q.textContent=he)}if(D.hidden=ke.climbing||!(ke.nearLadder||re&&b.enabled),!D.hidden){const he=G?re?"Switch projection":ke.onRoof?"Descend":"Climb":re?"切换投影 · "+b.nextLabel:ke.onRoof?"下到露台":"登上屋顶";W.textContent!==he&&(W.textContent=he)}const de=ze?.y??(ke.onRoof?ao.height:0);s.position.set(ze?.x??ke.x,_.eye+de,ze?.z??ke.z),s.rotation.set(ke.pitch,ke.yaw,0,"YXZ")}function Me(){r.setSize(innerWidth,innerHeight),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),e=!0}window.addEventListener("resize",Me),Me();let De;function Ye(){De=performance.now(),requestAnimationFrame(we)}document.addEventListener("visibilitychange",()=>{De=performance.now(),Ve()});function we(me){const ke=Math.max(0,(me-De)/1e3);De=me,K.recordFrame?.(me,ke),M.walking&&ee(Math.min(ke,.1));const ze=M.walking&&!document.hidden;if(ze){const je=Math.hypot(s.position.x-M.station.projection.x,s.position.z-M.station.front-M.station.projection.z,s.position.y-_l.eye);b.update(p*Math.min(ke,.1),je)&&(e=!0);const tt=m.orbitSpeed.value,re=f.clouds.value>0?m.cloudSpeed.value:0;tt&&c.advance(ke*tt,d.value),re&&(u.value=(u.value+ke*re/9600)%1),(tt||re)&&(g.value=(g.value+ke/360)%1,e=!0)}e&&l(),ze&&h.advance(ke,m.flashRate.value)&&(e=!0),e&&(E(f.minute.value*60+c.seconds),a(M.walking),e=!1),requestAnimationFrame(we)}return M}function AM(){const t=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i)?.[1];if(!t)return;const e=location.pathname.split("/")[1],n=e&&e!=="index.html"?e:location.hostname;return`https://github.com/${t}/${n}`}const w0=ln("repo"),ph=AM();ph?w0.href=ph:(w0.setAttribute("aria-disabled","true"),w0.title="Repository link available on GitHub Pages");await new Promise(t=>requestAnimationFrame(()=>window.setTimeout(t,0)));const bs=TM(),T0=ln("controls"),mh=ln("toggle-controls");mh.onclick=()=>{T0.hidden=!T0.hidden,mh.setAttribute("aria-expanded",String(!T0.hidden))};const gh=ln("look-status");ln("mouse-look").hidden=typeof bs.canvas.requestPointerLock!="function";let xh=0;function wd(t){clearTimeout(xh),gh.textContent=t,xh=window.setTimeout(()=>{gh.textContent=""},3500)}document.addEventListener("pointerlockerror",()=>{wd("Mouse lock unavailable · Drag to look")});const A0=ln("fullscreen");document.fullscreenEnabled&&(A0.hidden=!1,A0.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{wd("Fullscreen unavailable")}},document.addEventListener("fullscreenchange",()=>{A0.textContent=document.fullscreenElement?"Exit fullscreen":"Fullscreen"}));const rs=ln("about");ln("license").textContent=Ld;ln("credits").onclick=()=>{bs.cancelInput(),document.pointerLockElement&&document.exitPointerLock(),rs.showModal()};rs.onclick=t=>{t.target===rs&&rs.close()};rs.onclose=()=>{bs.cancelInput(),rs.scrollTop=0};const RM=Math.max(0,1e3-performance.now()),CM=new Promise(t=>window.setTimeout(t,RM));await Promise.race([bs.sky.earthReady,CM]);bs.enter("deck");bs.start();requestAnimationFrame(()=>{const t=ln("loading");t.onanimationend=()=>t.remove(),t.classList.add("leaving")});
