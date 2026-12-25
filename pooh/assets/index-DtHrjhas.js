var du=Object.defineProperty;var fu=(s,e,t)=>e in s?du(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var I=(s,e,t)=>fu(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wa="174",pu=0,bl=1,mu=2,hh=1,uh=2,Cn=3,Un=0,Ht=1,qt=2,Kn=0,Vi=1,pi=2,Tl=3,wl=4,gu=5,di=100,vu=101,_u=102,yu=103,xu=104,Mu=200,Su=201,bu=202,Tu=203,jo=204,Ko=205,wu=206,Eu=207,Au=208,Pu=209,Ru=210,Cu=211,Lu=212,Iu=213,Du=214,Zo=0,$o=1,Jo=2,Yi=3,Qo=4,ea=5,ta=6,na=7,dh=0,Nu=1,Uu=2,Zn=0,Fu=1,Ou=2,Bu=3,fh=4,ku=5,zu=6,Gu=7,El="attached",Hu="detached",ph=300,ji=301,Ki=302,ia=303,sa=304,Yr=306,yt=1e3,nn=1001,kr=1002,Vt=1003,mh=1004,bs=1005,Zt=1006,Ir=1007,In=1008,Fn=1009,gh=1010,vh=1011,Ds=1012,Xa=1013,mi=1014,dn=1015,Gs=1016,qa=1017,Ya=1018,Zi=1020,_h=35902,yh=1021,xh=1022,sn=1023,Mh=1024,Sh=1025,Wi=1026,$i=1027,ja=1028,Ka=1029,bh=1030,Za=1031,$a=1033,Dr=33776,Nr=33777,Ur=33778,Fr=33779,ra=35840,oa=35841,aa=35842,la=35843,ca=36196,ha=37492,ua=37496,da=37808,fa=37809,pa=37810,ma=37811,ga=37812,va=37813,_a=37814,ya=37815,xa=37816,Ma=37817,Sa=37818,ba=37819,Ta=37820,wa=37821,Or=36492,Ea=36494,Aa=36495,Th=36283,Pa=36284,Ra=36285,Ca=36286,Ns=2300,Us=2301,oo=2302,Al=2400,Pl=2401,Rl=2402,Vu=2500,Wu=0,wh=1,La=2,Xu=3200,qu=3201,Eh=0,Yu=1,Yn="",ot="srgb",Wt="srgb-linear",zr="linear",mt="srgb",yi=7680,Cl=519,ju=512,Ku=513,Zu=514,Ah=515,$u=516,Ju=517,Qu=518,ed=519,Ia=35044,Ll="300 es",Dn=2e3,Gr=2001;class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Il=1234567;const ws=Math.PI/180,Ji=180/Math.PI;function rn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Je(s,e,t){return Math.max(e,Math.min(t,s))}function Ja(s,e){return(s%e+e)%e}function td(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function nd(s,e,t){return s!==e?(t-s)/(e-s):0}function Es(s,e,t){return(1-t)*s+t*e}function id(s,e,t,n){return Es(s,e,1-Math.exp(-t*n))}function sd(s,e=1){return e-Math.abs(Ja(s,e*2)-e)}function rd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function od(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ad(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ld(s,e){return s+Math.random()*(e-s)}function cd(s){return s*(.5-Math.random())}function hd(s){s!==void 0&&(Il=s);let e=Il+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ud(s){return s*ws}function dd(s){return s*Ji}function fd(s){return(s&s-1)===0&&s!==0}function pd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function md(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gd(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function un(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ue={DEG2RAD:ws,RAD2DEG:Ji,generateUUID:rn,clamp:Je,euclideanModulo:Ja,mapLinear:td,inverseLerp:nd,lerp:Es,damp:id,pingpong:sd,smoothstep:rd,smootherstep:od,randInt:ad,randFloat:ld,randFloatSpread:cd,seededRandom:hd,degToRad:ud,radToDeg:dd,isPowerOfTwo:fd,ceilPowerOfTwo:pd,floorPowerOfTwo:md,setQuaternionFromProperEuler:gd,normalize:ft,denormalize:un};class oe{constructor(e=0,t=0){oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,t,n,i,r,o,a,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],x=i[1],y=i[4],_=i[7],P=i[2],w=i[5],R=i[8];return r[0]=o*v+a*x+l*P,r[3]=o*g+a*y+l*w,r[6]=o*p+a*_+l*R,r[1]=c*v+h*x+u*P,r[4]=c*g+h*y+u*w,r[7]=c*p+h*_+u*R,r[2]=d*v+f*x+m*P,r[5]=d*g+f*y+m*w,r[8]=d*p+f*_+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ao.makeScale(e,t)),this}rotate(e){return this.premultiply(ao.makeRotation(-e)),this}translate(e,t){return this.premultiply(ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new je;function Ph(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Fs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vd(){const s=Fs("canvas");return s.style.display="block",s}const Dl={};function hi(s){s in Dl||(Dl[s]=!0,console.warn(s))}function _d(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function yd(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xd(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Nl=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){const s={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?zr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wt]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),s}const it=Md();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let xi;class Sd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xi===void 0&&(xi=Fs("canvas")),xi.width=e.width,xi.height=e.height;const n=xi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bd=0;class Qa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(lo(i[o].image)):r.push(lo(i[o]))}else r=lo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function lo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Td=0;class Rt extends is{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=nn,i=nn,r=Zt,o=In,a=sn,l=Fn,c=Rt.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=rn(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yt:e.x=e.x-Math.floor(e.x);break;case nn:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yt:e.y=e.y-Math.floor(e.y);break;case nn:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=ph;Rt.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,i=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,P=(p+1)/2,w=(h+d)/4,R=(u+v)/4,L=(m+g)/4;return y>_&&y>P?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=R/n):_>P?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=L/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=R/r,i=L/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wd extends is{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Rt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends wd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Rh extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),w=Math.atan2(P,p*x);g=Math.sin(g*w)/P,a=Math.sin(a*w)/P}const _=a*x;if(l=l*g+d*_,c=c*g+f*_,h=h*g+m*_,u=u*g+v*_,g===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new C,Fl=new Jn;class mn{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),js.subVectors(this.max,hs),Mi.subVectors(e.a,hs),Si.subVectors(e.b,hs),bi.subVectors(e.c,hs),Bn.subVectors(Si,Mi),kn.subVectors(bi,Si),ni.subVectors(Mi,bi);let t=[0,-Bn.z,Bn.y,0,-kn.z,kn.y,0,-ni.z,ni.y,Bn.z,0,-Bn.x,kn.z,0,-kn.x,ni.z,0,-ni.x,-Bn.y,Bn.x,0,-kn.y,kn.x,0,-ni.y,ni.x,0];return!ho(t,Mi,Si,bi,js)||(t=[1,0,0,0,1,0,0,0,1],!ho(t,Mi,Si,bi,js))?!1:(Ks.crossVectors(Bn,kn),t=[Ks.x,Ks.y,Ks.z],ho(t,Mi,Si,bi,js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bn=[new C,new C,new C,new C,new C,new C,new C,new C],ln=new C,Ys=new mn,Mi=new C,Si=new C,bi=new C,Bn=new C,kn=new C,ni=new C,hs=new C,js=new C,Ks=new C,ii=new C;function ho(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ii.fromArray(s,r);const a=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),l=e.dot(ii),c=t.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ad=new mn,us=new C,uo=new C;class yn{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ad.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);const t=us.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(us,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(uo)),this.expandByPoint(us.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new C,fo=new C,Zs=new C,zn=new C,po=new C,$s=new C,mo=new C;class Hs{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fo.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(fo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Zs),a=zn.dot(this.direction),l=-zn.dot(Zs),c=zn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fo).addScaledVector(Zs,d),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);const n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,i,r){po.subVectors(t,e),$s.subVectors(n,e),mo.crossVectors(po,$s);let o=this.direction.dot(mo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zn.subVectors(this.origin,e);const l=a*this.direction.dot($s.crossVectors(zn,$s));if(l<0)return null;const c=a*this.direction.dot(po.cross(zn));if(c<0||l+c>o)return null;const h=-a*zn.dot(mo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,m,v,g){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,v,g)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),o=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){const d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Rd)}lookAt(e,t,n){const i=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Gn.crossVectors(n,jt),Gn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Gn.crossVectors(n,jt)),Gn.normalize(),Js.crossVectors(jt,Gn),i[0]=Gn.x,i[4]=Js.x,i[8]=jt.x,i[1]=Gn.y,i[5]=Js.y,i[9]=jt.y,i[2]=Gn.z,i[6]=Js.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],y=n[7],_=n[11],P=n[15],w=i[0],R=i[4],L=i[8],b=i[12],M=i[1],D=i[5],z=i[9],N=i[13],B=i[2],Q=i[6],W=i[10],K=i[14],H=i[3],re=i[7],de=i[11],fe=i[15];return r[0]=o*w+a*M+l*B+c*H,r[4]=o*R+a*D+l*Q+c*re,r[8]=o*L+a*z+l*W+c*de,r[12]=o*b+a*N+l*K+c*fe,r[1]=h*w+u*M+d*B+f*H,r[5]=h*R+u*D+d*Q+f*re,r[9]=h*L+u*z+d*W+f*de,r[13]=h*b+u*N+d*K+f*fe,r[2]=m*w+v*M+g*B+p*H,r[6]=m*R+v*D+g*Q+p*re,r[10]=m*L+v*z+g*W+p*de,r[14]=m*b+v*N+g*K+p*fe,r[3]=x*w+y*M+_*B+P*H,r[7]=x*R+y*D+_*Q+P*re,r[11]=x*L+y*z+_*W+P*de,r[15]=x*b+y*N+_*K+P*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+g*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=u*g*c-v*d*c+v*l*f-a*g*f-u*l*p+a*d*p,y=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,_=h*v*c-m*u*c+m*a*f-o*v*f-h*a*p+o*u*p,P=m*u*l-h*v*l-m*a*d+o*v*d+h*a*g-o*u*g,w=t*x+n*y+i*_+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=x*R,e[1]=(v*d*r-u*g*r-v*i*f+n*g*f+u*i*p-n*d*p)*R,e[2]=(a*g*r-v*l*r+v*i*c-n*g*c-a*i*p+n*l*p)*R,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*R,e[4]=y*R,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*R,e[6]=(m*l*r-o*g*r-m*i*c+t*g*c+o*i*p-t*l*p)*R,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*R,e[8]=_*R,e[9]=(m*u*r-h*v*r-m*n*f+t*v*f+h*n*p-t*u*p)*R,e[10]=(o*v*r-m*a*r+m*n*c-t*v*c-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*R,e[12]=P*R,e[13]=(h*v*i-m*u*i+m*n*d-t*v*d-h*n*g+t*u*g)*R,e[14]=(m*a*i-o*v*i-m*n*l+t*v*l+o*n*g-t*a*g)*R,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,v=o*h,g=o*u,p=a*u,x=l*c,y=l*h,_=l*u,P=n.x,w=n.y,R=n.z;return i[0]=(1-(v+p))*P,i[1]=(f+_)*P,i[2]=(m-y)*P,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+p))*w,i[6]=(g+x)*w,i[7]=0,i[8]=(m+y)*R,i[9]=(g-x)*R,i[10]=(1-(d+v))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ti.set(i[0],i[1],i[2]).length();const o=Ti.set(i[4],i[5],i[6]).length(),a=Ti.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],cn.copy(this);const c=1/r,h=1/o,u=1/a;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Dn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,m;if(a===Dn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Gr)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Dn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h;let m,v;if(a===Dn)m=(o+r)*u,v=-2*u;else if(a===Gr)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ti=new C,cn=new Xe,Pd=new C(0,0,0),Rd=new C(1,1,1),Gn=new C,Js=new C,jt=new C,Ol=new Xe,Bl=new Jn;class _n{constructor(e=0,t=0,n=0,i=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ol.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ol,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class el{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cd=0;const kl=new C,wi=new Jn,wn=new Xe,Qs=new C,ds=new C,Ld=new C,Id=new Jn,zl=new C(1,0,0),Gl=new C(0,1,0),Hl=new C(0,0,1),Vl={type:"added"},Dd={type:"removed"},Ei={type:"childadded",child:null},go={type:"childremoved",child:null};class vt extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new C,t=new _n,n=new Jn,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new je}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(zl,e)}rotateY(e){return this.rotateOnAxis(Gl,e)}rotateZ(e){return this.rotateOnAxis(Hl,e)}translateOnAxis(e,t){return kl.copy(e).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zl,e)}translateY(e){return this.translateOnAxis(Gl,e)}translateZ(e){return this.translateOnAxis(Hl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qs.copy(e):Qs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(ds,Qs,this.up):wn.lookAt(Qs,ds,this.up),this.quaternion.setFromRotationMatrix(wn),i&&(wn.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(wn),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}vt.DEFAULT_UP=new C(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new C,En=new C,vo=new C,An=new C,Ai=new C,Pi=new C,Wl=new C,_o=new C,yo=new C,xo=new C,Mo=new ct,So=new ct,bo=new ct;class tn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){hn.subVectors(i,t),En.subVectors(n,t),vo.subVectors(e,t);const o=hn.dot(hn),a=hn.dot(En),l=hn.dot(vo),c=En.dot(En),h=En.dot(vo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Mo.setScalar(0),So.setScalar(0),bo.setScalar(0),Mo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Mo,r.x),o.addScaledVector(So,r.y),o.addScaledVector(bo,r.z),o}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),En.subVectors(e,t),hn.cross(En).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),hn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return tn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ai.subVectors(i,n),Pi.subVectors(r,n),_o.subVectors(e,n);const l=Ai.dot(_o),c=Pi.dot(_o);if(l<=0&&c<=0)return t.copy(n);yo.subVectors(e,i);const h=Ai.dot(yo),u=Pi.dot(yo);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ai,o);xo.subVectors(e,r);const f=Ai.dot(xo),m=Pi.dot(xo);if(m>=0&&f<=m)return t.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Pi,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Wl.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Wl,a);const p=1/(g+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Ai,o).addScaledVector(Pi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},er={h:0,s:0,l:0};function To(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ee{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=Ja(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=To(o,r,e+1/3),this.g=To(o,r,e),this.b=To(o,r,e-1/3)}return it.toWorkingColorSpace(this,i),this}setStyle(e,t=ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){const n=Ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return it.fromWorkingColorSpace(Ot.copy(this),e),Math.round(Je(Ot.r*255,0,255))*65536+Math.round(Je(Ot.g*255,0,255))*256+Math.round(Je(Ot.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Ot.copy(this),t);const n=Ot.r,i=Ot.g,r=Ot.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=ot){it.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,i=Ot.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(er);const n=Es(Hn.h,er.h,t),i=Es(Hn.s,er.s,t),r=Es(Hn.l,er.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Ee;Ee.NAMES=Ch;let Nd=0;class pn extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=rn(),this.name="",this.type="Material",this.blending=Vi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Ko,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fn extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new C,tr=new oe;let Ud=0;class Dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=un(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=un(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=un(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ia&&(e.usage=this.usage),e}}class Lh extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ih extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Fd=0;const Qt=new Xe,wo=new vt,Ri=new C,Kt=new mn,fs=new mn,It=new C;class Tt extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?Ih:Lh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return wo.lookAt(e),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(Kt.min,fs.min),Kt.expandByPoint(It),It.addVectors(Kt.max,fs.max),Kt.expandByPoint(It)):(Kt.expandByPoint(fs.min),Kt.expandByPoint(fs.max))}Kt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)It.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(It));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)It.fromBufferAttribute(a,c),l&&(Ri.fromBufferAttribute(e,c),It.add(Ri)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new C,l[L]=new C;const c=new C,h=new C,u=new C,d=new oe,f=new oe,m=new oe,v=new C,g=new C;function p(L,b,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[L].add(v),a[b].add(v),a[M].add(v),l[L].add(g),l[b].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,b=x.length;L<b;++L){const M=x[L],D=M.start,z=M.count;for(let N=D,B=D+z;N<B;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new C,_=new C,P=new C,w=new C;function R(L){P.fromBufferAttribute(i,L),w.copy(P);const b=a[L];y.copy(b),y.sub(P.multiplyScalar(P.dot(b))).normalize(),_.crossVectors(w,b);const D=_.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,b=x.length;L<b;++L){const M=x[L],D=M.start,z=M.count;for(let N=D,B=D+z;N<B;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Dt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xl=new Xe,si=new Hs,nr=new yn,ql=new C,ir=new C,sr=new C,rr=new C,Eo=new C,or=new C,Yl=new C,ar=new C;class V extends vt{constructor(e=new Tt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Eo.fromBufferAttribute(u,e),o?or.addScaledVector(Eo,h):or.addScaledVector(Eo.sub(t),h))}t.add(or)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),si.copy(e.ray).recast(e.near),!(nr.containsPoint(si.origin)===!1&&(si.intersectSphere(nr,ql)===null||si.origin.distanceToSquared(ql)>(e.far-e.near)**2))&&(Xl.copy(r).invert(),si.copy(e.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,P=y;_<P;_+=3){const w=a.getX(_),R=a.getX(_+1),L=a.getX(_+2);i=lr(this,p,e,n,c,h,u,w,R,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=lr(this,o,e,n,c,h,u,x,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,P=y;_<P;_+=3){const w=_,R=_+1,L=_+2;i=lr(this,p,e,n,c,h,u,w,R,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=g,y=g+1,_=g+2;i=lr(this,o,e,n,c,h,u,x,y,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Od(s,e,t,n,i,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Un,a),l===null)return null;ar.copy(a),ar.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ar);return c<t.near||c>t.far?null:{distance:c,point:ar.clone(),object:s}}function lr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ir),s.getVertexPosition(l,sr),s.getVertexPosition(c,rr);const h=Od(s,e,t,n,ir,sr,rr,Yl);if(h){const u=new C;tn.getBarycoord(Yl,ir,sr,rr,u),i&&(h.uv=tn.getInterpolatedAttribute(i,a,l,c,u,new oe)),r&&(h.uv1=tn.getInterpolatedAttribute(r,a,l,c,u,new oe)),o&&(h.normal=tn.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new C,materialIndex:0};tn.getNormal(ir,sr,rr,d.normal),h.face=d,h.barycoord=u}return h}class Qe extends Tt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(u,2));function m(v,g,p,x,y,_,P,w,R,L,b){const M=_/R,D=P/L,z=_/2,N=P/2,B=w/2,Q=R+1,W=L+1;let K=0,H=0;const re=new C;for(let de=0;de<W;de++){const fe=de*D-N;for(let Ie=0;Ie<Q;Ie++){const ke=Ie*M-z;re[v]=ke*x,re[g]=fe*y,re[p]=B,c.push(re.x,re.y,re.z),re[v]=0,re[g]=0,re[p]=w>0?1:-1,h.push(re.x,re.y,re.z),u.push(Ie/R),u.push(1-de/L),K+=1}}for(let de=0;de<L;de++)for(let fe=0;fe<R;fe++){const Ie=d+fe+Q*de,ke=d+fe+Q*(de+1),Z=d+(fe+1)+Q*(de+1),ce=d+(fe+1)+Q*de;l.push(Ie,ke,ce),l.push(ke,Z,ce),H+=6}a.addGroup(f,H,b),f+=H,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qi(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zt(s){const e={};for(let t=0;t<s.length;t++){const n=Qi(s[t]);for(const i in n)e[i]=n[i]}return e}function Bd(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Dh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const kd={clone:Qi,merge:zt};var zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=Gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=Bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Nh extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new C,jl=new oe,Kl=new oe;class Gt extends Nh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ji*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,jl,Kl),t.subVectors(Kl,jl)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ws*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ci=-90,Li=1;class Hd extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Gt(Ci,Li,e,t);i.layers=this.layers,this.add(i);const r=new Gt(Ci,Li,e,t);r.layers=this.layers,this.add(r);const o=new Gt(Ci,Li,e,t);o.layers=this.layers,this.add(o);const a=new Gt(Ci,Li,e,t);a.layers=this.layers,this.add(a);const l=new Gt(Ci,Li,e,t);l.layers=this.layers,this.add(l);const c=new Gt(Ci,Li,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Uh extends Rt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ji,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vd extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Uh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qe(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Kn});r.uniforms.tEquirect.value=t;const o=new V(i,r),a=t.minFilter;return t.minFilter===In&&(t.minFilter=Zt),new Hd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Fe extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wd={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Hr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new Hr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xd extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ia,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kt=new C;class Os{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Os(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jr extends pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ii;const ps=new C,Di=new C,Ni=new C,Ui=new oe,ms=new oe,Oh=new Xe,cr=new C,gs=new C,hr=new C,Zl=new oe,Po=new oe,$l=new oe;class tl extends vt{constructor(e=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Ii===void 0){Ii=new Tt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fh(t,5);Ii.setIndex([0,1,2,0,2,3]),Ii.setAttribute("position",new Os(n,3,0,!1)),Ii.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Ii,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Di.setFromMatrixScale(this.matrixWorld),Oh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Di.multiplyScalar(-Ni.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;ur(cr.set(-.5,-.5,0),Ni,o,Di,i,r),ur(gs.set(.5,-.5,0),Ni,o,Di,i,r),ur(hr.set(.5,.5,0),Ni,o,Di,i,r),Zl.set(0,0),Po.set(1,0),$l.set(1,1);let a=e.ray.intersectTriangle(cr,gs,hr,!1,ps);if(a===null&&(ur(gs.set(-.5,.5,0),Ni,o,Di,i,r),Po.set(0,1),a=e.ray.intersectTriangle(cr,hr,gs,!1,ps),a===null))return;const l=e.ray.origin.distanceTo(ps);l<e.near||l>e.far||t.push({distance:l,point:ps.clone(),uv:tn.getInterpolation(ps,cr,gs,hr,Zl,Po,$l,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ur(s,e,t,n,i,r){Ui.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ms.x=r*Ui.x-i*Ui.y,ms.y=i*Ui.x+r*Ui.y):ms.copy(Ui),s.copy(e),s.x+=ms.x,s.y+=ms.y,s.applyMatrix4(Oh)}const Jl=new C,Ql=new ct,ec=new ct,qd=new C,tc=new Xe,dr=new C,Ro=new yn,nc=new Xe,Co=new Hs;class Yd extends V{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=El,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dr),this.boundingBox.expandByPoint(dr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dr),this.boundingSphere.expandByPoint(dr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1&&(nc.copy(i).invert(),Co.copy(e.ray).applyMatrix4(nc),!(this.boundingBox!==null&&Co.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Co)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===El?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Ql.fromBufferAttribute(i.attributes.skinIndex,e),ec.fromBufferAttribute(i.attributes.skinWeight,e),Jl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=ec.getComponent(r);if(o!==0){const a=Ql.getComponent(r);tc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(qd.copy(Jl).applyMatrix4(tc),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Bh extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class kh extends Rt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Vt,h=Vt,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ic=new Xe,jd=new Xe;class nl{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:jd;ic.multiplyMatrices(a,t[r]),ic.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new nl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new kh(t,e,e,sn,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Bh),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Da extends Dt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fi=new Xe,sc=new Xe,fr=[],rc=new mn,Kd=new Xe,vs=new V,_s=new yn;class Zd extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Da(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),rc.copy(e.boundingBox).applyMatrix4(Fi),this.boundingBox.union(rc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),_s.copy(e.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(_s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),e.ray.intersectsSphere(_s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fi),sc.multiplyMatrices(n,Fi),vs.matrixWorld=sc,vs.raycast(e,fr);for(let o=0,a=fr.length;o<a;o++){const l=fr[o];l.instanceId=r,l.object=this,t.push(l)}fr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kh(new Float32Array(i*this.count),i,this.count,ja,dn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Lo=new C,$d=new C,Jd=new je;class Xn{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Lo.subVectors(n,t).cross($d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Lo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Jd.getNormalMatrix(e),i=this.coplanarPoint(Lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new yn,pr=new C;class il{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],x=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,g-f,_-p).normalize(),n[1].setComponents(l+r,d+c,g+f,_+p).normalize(),n[2].setComponents(l+o,d+h,g+m,_+x).normalize(),n[3].setComponents(l-o,d-h,g-m,_-x).normalize(),n[4].setComponents(l-a,d-u,g-v,_-y).normalize(),t===Dn)n[5].setComponents(l+a,d+u,g+v,_+y).normalize();else if(t===Gr)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(pr.x=i.normal.x>0?e.max.x:e.min.x,pr.y=i.normal.y>0?e.max.y:e.min.y,pr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zh extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Vr=new C,Wr=new C,oc=new Xe,ys=new Hs,mr=new yn,Io=new C,ac=new C;class sl extends vt{constructor(e=new Tt,t=new zh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Vr.fromBufferAttribute(t,i-1),Wr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Vr.distanceTo(Wr);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(i),mr.radius+=r,e.ray.intersectsSphere(mr)===!1)return;oc.copy(i).invert(),ys.copy(e.ray).applyMatrix4(oc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){const p=h.getX(v),x=h.getX(v+1),y=gr(this,e,ys,l,p,x,v);y&&t.push(y)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=gr(this,e,ys,l,v,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){const p=gr(this,e,ys,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=gr(this,e,ys,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function gr(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Vr.fromBufferAttribute(a,i),Wr.fromBufferAttribute(a,r),t.distanceSqToSegment(Vr,Wr,Io,ac)>n)return;Io.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Io);if(!(c<e.near||c>e.far))return{distance:c,point:ac.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const lc=new C,cc=new C;class Qd extends sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)lc.fromBufferAttribute(t,i),cc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+lc.distanceTo(cc);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ef extends sl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Vs extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hc=new Xe,Na=new Hs,vr=new yn,_r=new C;class Kr extends vt{constructor(e=new Tt,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(i),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;hc.copy(i).invert(),Na.copy(e.ray).applyMatrix4(hc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){const g=c.getX(m);_r.fromBufferAttribute(u,g),uc(_r,g,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)_r.fromBufferAttribute(u,m),uc(_r,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function uc(s,e,t,n,i,r,o){const a=Na.distanceSqToPoint(s);if(a<t){const l=new C;Na.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Pt extends Rt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gh extends Rt{constructor(e,t,n,i,r,o,a,l,c,h=Wi){if(h!==Wi&&h!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wi&&(n=mi),n===void 0&&h===$i&&(n=Zi),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new oe:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new C,i=[],r=[],o=[],a=new C,l=new Xe;for(let f=0;f<=e;f++){const m=f/e;i[f]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Je(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Je(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class rl extends xn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class tf extends rl{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const yr=new C,Do=new ol,No=new ol,Uo=new ol;class Ua extends xn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(yr.subVectors(i[0],i[1]).add(i[0]),c=yr);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(yr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Do.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),No.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),Uo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Do.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),No.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Uo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Do.calc(l),No.calc(l),Uo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function dc(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function nf(s,e){const t=1-s;return t*t*e}function sf(s,e){return 2*(1-s)*s*e}function rf(s,e){return s*s*e}function As(s,e,t,n){return nf(s,e)+sf(s,t)+rf(s,n)}function of(s,e){const t=1-s;return t*t*t*e}function af(s,e){const t=1-s;return 3*t*t*s*e}function lf(s,e){return 3*(1-s)*s*s*e}function cf(s,e){return s*s*s*e}function Ps(s,e,t,n,i){return of(s,e)+af(s,t)+lf(s,n)+cf(s,i)}class Hh extends xn{constructor(e=new oe,t=new oe,n=new oe,i=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new oe){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(e,i.x,r.x,o.x,a.x),Ps(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hf extends xn{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ps(e,i.x,r.x,o.x,a.x),Ps(e,i.y,r.y,o.y,a.y),Ps(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vh extends xn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uf extends xn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wh extends xn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(As(e,i.x,r.x,o.x),As(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xh extends xn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(As(e,i.x,r.x,o.x),As(e,i.y,r.y,o.y),As(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class al extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(dc(a,l.x,c.x,h.x,u.x),dc(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new oe().fromArray(i))}return this}}var Xr=Object.freeze({__proto__:null,ArcCurve:tf,CatmullRomCurve3:Ua,CubicBezierCurve:Hh,CubicBezierCurve3:hf,EllipseCurve:rl,LineCurve:Vh,LineCurve3:uf,QuadraticBezierCurve:Wh,QuadraticBezierCurve3:Xh,SplineCurve:al});class df extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Xr[i.type]().fromJSON(i))}return this}}class Fa extends df{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Vh(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Wh(this.currentPoint.clone(),new oe(e,t),new oe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Hh(this.currentPoint.clone(),new oe(e,t),new oe(n,i),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new al(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new rl(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Zr extends Tt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Je(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new C,d=new oe,f=new C,m=new C,v=new C;let g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let x=0;x<=t;x++){const y=n+x*h*i,_=Math.sin(y),P=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*P,o.push(u.x,u.y,u.z),d.x=x/t,d.y=w/(e.length-1),a.push(d.x,d.y);const R=l[3*w+0]*_,L=l[3*w+1],b=l[3*w+0]*P;c.push(R,L,b)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){const _=y+x*e.length,P=_,w=_+e.length,R=_+e.length+1,L=_+1;r.push(P,w,L),r.push(R,L,w)}this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.points,e.segments,e.phiStart,e.phiLength)}}class Rs extends Zr{constructor(e=1,t=1,n=4,i=8){const r=new Fa;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Rs(e.radius,e.length,e.capSegments,e.radialSegments)}}class $r extends Tt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new C,h=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rt extends Tt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const v=[],g=n/2;let p=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function x(){const _=new C,P=new C;let w=0;const R=(t-e)/n;for(let L=0;L<=r;L++){const b=[],M=L/r,D=M*(t-e)+e;for(let z=0;z<=i;z++){const N=z/i,B=N*l+a,Q=Math.sin(B),W=Math.cos(B);P.x=D*Q,P.y=-M*n+g,P.z=D*W,u.push(P.x,P.y,P.z),_.set(Q,R,W).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-M),b.push(m++)}v.push(b)}for(let L=0;L<i;L++)for(let b=0;b<r;b++){const M=v[b][L],D=v[b+1][L],z=v[b+1][L+1],N=v[b][L+1];(e>0||b!==0)&&(h.push(M,D,N),w+=3),(t>0||b!==r-1)&&(h.push(D,z,N),w+=3)}c.addGroup(p,w,0),p+=w}function y(_){const P=m,w=new oe,R=new C;let L=0;const b=_===!0?e:t,M=_===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;const D=m;for(let z=0;z<=i;z++){const B=z/i*l+a,Q=Math.cos(B),W=Math.sin(B);R.x=b*W,R.y=g*M,R.z=b*Q,u.push(R.x,R.y,R.z),d.push(0,M,0),w.x=Q*.5+.5,w.y=W*.5*M+.5,f.push(w.x,w.y),m++}for(let z=0;z<i;z++){const N=P+z,B=D+z;_===!0?h.push(B,B+1,N):h.push(B+1,B,N),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qn extends rt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new qn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jr extends Tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new C,_=new C,P=new C;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],_),f(t[w+2],P),l(y,_,P,x)}function l(x,y,_,P){const w=P+1,R=[];for(let L=0;L<=w;L++){R[L]=[];const b=x.clone().lerp(_,L/w),M=y.clone().lerp(_,L/w),D=w-L;for(let z=0;z<=D;z++)z===0&&L===w?R[L][z]=b:R[L][z]=b.clone().lerp(M,z/D)}for(let L=0;L<w;L++)for(let b=0;b<2*(w-L)-1;b++){const M=Math.floor(b/2);b%2===0?(d(R[L][M+1]),d(R[L+1][M]),d(R[L][M])):(d(R[L][M+1]),d(R[L+1][M+1]),d(R[L+1][M]))}}function c(x){const y=new C;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const x=new C;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const _=g(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;o.push(_,1-P)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){const y=o[x+0],_=o[x+2],P=o[x+4],w=Math.max(y,_,P),R=Math.min(y,_,P);w>.9&&R<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){const x=new C,y=new C,_=new C,P=new C,w=new oe,R=new oe,L=new oe;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),w.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),P.copy(x).add(y).add(_).divideScalar(3);const D=g(P);v(w,M+0,x,D),v(R,M+2,y,D),v(L,M+4,_,D)}}function v(x,y,_,P){P<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=P/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.vertices,e.indices,e.radius,e.details)}}class ll extends Jr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ll(e.radius,e.detail)}}class cl extends Fa{constructor(e){super(e),this.uuid=rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Fa().fromJSON(i))}return this}}class ff{static triangulate(e,t,n=2){const i=t&&t.length,r=i?t[0]*n:e.length;let o=qh(e,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,d,f,m;if(i&&(o=_f(e,t,o,n)),e.length>80*n){l=h=e[0],c=u=e[1];for(let v=n;v<r;v+=n)d=e[v],f=e[v+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);m=Math.max(h-l,u-c),m=m!==0?32767/m:0}return Bs(o,a,n,l,c,m,0),a}}function qh(s,e,t,n,i){let r,o;if(i===Rf(s,e,t,n)>0)for(r=e;r<t;r+=n)o=fc(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=fc(r,s[r],s[r+1],o);return o&&Qr(o,o.next)&&(zs(o),o=o.next),o}function vi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Qr(t,t.next)||Mt(t.prev,t,t.next)===0)){if(zs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bs(s,e,t,n,i,r,o){if(!s)return;!o&&r&&bf(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?mf(s,n,i,r):pf(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),zs(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=gf(vi(s),e,t),Bs(s,e,t,n,i,r,2)):o===2&&vf(s,e,t,n,i,r):Bs(vi(s),e,t,n,i,r,1);break}}}function pf(s){const e=s.prev,t=s,n=s.next;if(Mt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&zi(i,a,r,l,o,c,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mf(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Mt(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=Oa(f,m,e,t,n),x=Oa(v,g,e,t,n);let y=s.prevZ,_=s.nextZ;for(;y&&y.z>=p&&_&&_.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&zi(a,h,l,u,c,d,y.x,y.y)&&Mt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&zi(a,h,l,u,c,d,_.x,_.y)&&Mt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&zi(a,h,l,u,c,d,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&zi(a,h,l,u,c,d,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gf(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Qr(i,r)&&Yh(i,n,n.next,r)&&ks(i,r)&&ks(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),zs(n),zs(n.next),n=s=r),n=n.next}while(n!==s);return vi(n)}function vf(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ef(o,a)){let l=jh(o,a);o=vi(o,o.next),l=vi(l,l.next),Bs(o,e,t,n,i,r,0),Bs(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function _f(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=qh(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(wf(c));for(i.sort(yf),r=0;r<i.length;r++)t=xf(i[r],t);return t}function yf(s,e){return s.x-e.x}function xf(s,e){const t=Mf(s,e);if(!t)return e;const n=jh(t,s);return vi(n,n.next),vi(t,t.next)}function Mf(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&zi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ks(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Sf(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function Sf(s,e){return Mt(s.prev,s,e.prev)<0&&Mt(e.next,s,s.next)<0}function bf(s,e,t,n){let i=s;do i.z===0&&(i.z=Oa(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Tf(i)}function Tf(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function Oa(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function wf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function zi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ef(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Af(s,e)&&(ks(s,e)&&ks(e,s)&&Pf(s,e)&&(Mt(s.prev,s,e.prev)||Mt(s,e.prev,e))||Qr(s,e)&&Mt(s.prev,s,s.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Qr(s,e){return s.x===e.x&&s.y===e.y}function Yh(s,e,t,n){const i=Mr(Mt(s,e,t)),r=Mr(Mt(s,e,n)),o=Mr(Mt(t,n,s)),a=Mr(Mt(t,n,e));return!!(i!==r&&o!==a||i===0&&xr(s,t,e)||r===0&&xr(s,n,e)||o===0&&xr(t,s,n)||a===0&&xr(t,e,n))}function xr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Mr(s){return s>0?1:s<0?-1:0}function Af(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Yh(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ks(s,e){return Mt(s.prev,s,s.next)<0?Mt(s,e,s.next)>=0&&Mt(s,s.prev,e)>=0:Mt(s,e,s.prev)<0||Mt(s,s.next,e)<0}function Pf(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function jh(s,e){const t=new Ba(s.i,s.x,s.y),n=new Ba(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fc(s,e,t,n){const i=new Ba(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ba(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Rf(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Cs{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Cs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];pc(e),mc(n,e);let o=e.length;t.forEach(pc);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,mc(n,t[l]);const a=ff.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function pc(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function mc(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class eo extends Tt{constructor(e=new cl([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Cf;let y,_=!1,P,w,R,L;p&&(y=p.getSpacedPoints(h),_=!0,d=!1,P=p.computeFrenetFrames(h,!1),w=new C,R=new C,L=new C),d||(g=0,f=0,m=0,v=0);const b=a.extractPoints(c);let M=b.shape;const D=b.holes;if(!Cs.isClockWise(M)){M=M.reverse();for(let ie=0,G=D.length;ie<G;ie++){const A=D[ie];Cs.isClockWise(A)&&(D[ie]=A.reverse())}}const N=Cs.triangulateShape(M,D),B=M;for(let ie=0,G=D.length;ie<G;ie++){const A=D[ie];M=M.concat(A)}function Q(ie,G,A){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(G,A)}const W=M.length,K=N.length;function H(ie,G,A){let ue,te,me;const Y=ie.x-G.x,ve=ie.y-G.y,se=A.x-ie.x,E=A.y-ie.y,S=Y*Y+ve*ve,k=Y*E-ve*se;if(Math.abs(k)>Number.EPSILON){const j=Math.sqrt(S),ee=Math.sqrt(se*se+E*E),$=G.x-ve/j,xe=G.y+Y/j,ge=A.x-E/ee,Me=A.y+se/ee,Ke=((ge-$)*E-(Me-xe)*se)/(Y*E-ve*se);ue=$+Y*Ke-ie.x,te=xe+ve*Ke-ie.y;const ae=ue*ue+te*te;if(ae<=2)return new oe(ue,te);me=Math.sqrt(ae/2)}else{let j=!1;Y>Number.EPSILON?se>Number.EPSILON&&(j=!0):Y<-Number.EPSILON?se<-Number.EPSILON&&(j=!0):Math.sign(ve)===Math.sign(E)&&(j=!0),j?(ue=-ve,te=Y,me=Math.sqrt(S)):(ue=Y,te=ve,me=Math.sqrt(S/2))}return new oe(ue/me,te/me)}const re=[];for(let ie=0,G=B.length,A=G-1,ue=ie+1;ie<G;ie++,A++,ue++)A===G&&(A=0),ue===G&&(ue=0),re[ie]=H(B[ie],B[A],B[ue]);const de=[];let fe,Ie=re.concat();for(let ie=0,G=D.length;ie<G;ie++){const A=D[ie];fe=[];for(let ue=0,te=A.length,me=te-1,Y=ue+1;ue<te;ue++,me++,Y++)me===te&&(me=0),Y===te&&(Y=0),fe[ue]=H(A[ue],A[me],A[Y]);de.push(fe),Ie=Ie.concat(fe)}for(let ie=0;ie<g;ie++){const G=ie/g,A=f*Math.cos(G*Math.PI/2),ue=m*Math.sin(G*Math.PI/2)+v;for(let te=0,me=B.length;te<me;te++){const Y=Q(B[te],re[te],ue);le(Y.x,Y.y,-A)}for(let te=0,me=D.length;te<me;te++){const Y=D[te];fe=de[te];for(let ve=0,se=Y.length;ve<se;ve++){const E=Q(Y[ve],fe[ve],ue);le(E.x,E.y,-A)}}}const ke=m+v;for(let ie=0;ie<W;ie++){const G=d?Q(M[ie],Ie[ie],ke):M[ie];_?(R.copy(P.normals[0]).multiplyScalar(G.x),w.copy(P.binormals[0]).multiplyScalar(G.y),L.copy(y[0]).add(R).add(w),le(L.x,L.y,L.z)):le(G.x,G.y,0)}for(let ie=1;ie<=h;ie++)for(let G=0;G<W;G++){const A=d?Q(M[G],Ie[G],ke):M[G];_?(R.copy(P.normals[ie]).multiplyScalar(A.x),w.copy(P.binormals[ie]).multiplyScalar(A.y),L.copy(y[ie]).add(R).add(w),le(L.x,L.y,L.z)):le(A.x,A.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){const G=ie/g,A=f*Math.cos(G*Math.PI/2),ue=m*Math.sin(G*Math.PI/2)+v;for(let te=0,me=B.length;te<me;te++){const Y=Q(B[te],re[te],ue);le(Y.x,Y.y,u+A)}for(let te=0,me=D.length;te<me;te++){const Y=D[te];fe=de[te];for(let ve=0,se=Y.length;ve<se;ve++){const E=Q(Y[ve],fe[ve],ue);_?le(E.x,E.y+y[h-1].y,y[h-1].x+A):le(E.x,E.y,u+A)}}}Z(),ce();function Z(){const ie=i.length/3;if(d){let G=0,A=W*G;for(let ue=0;ue<K;ue++){const te=N[ue];De(te[2]+A,te[1]+A,te[0]+A)}G=h+g*2,A=W*G;for(let ue=0;ue<K;ue++){const te=N[ue];De(te[0]+A,te[1]+A,te[2]+A)}}else{for(let G=0;G<K;G++){const A=N[G];De(A[2],A[1],A[0])}for(let G=0;G<K;G++){const A=N[G];De(A[0]+W*h,A[1]+W*h,A[2]+W*h)}}n.addGroup(ie,i.length/3-ie,0)}function ce(){const ie=i.length/3;let G=0;ye(B,G),G+=B.length;for(let A=0,ue=D.length;A<ue;A++){const te=D[A];ye(te,G),G+=te.length}n.addGroup(ie,i.length/3-ie,1)}function ye(ie,G){let A=ie.length;for(;--A>=0;){const ue=A;let te=A-1;te<0&&(te=ie.length-1);for(let me=0,Y=h+g*2;me<Y;me++){const ve=W*me,se=W*(me+1),E=G+ue+ve,S=G+te+ve,k=G+te+se,j=G+ue+se;qe(E,S,k,j)}}}function le(ie,G,A){l.push(ie),l.push(G),l.push(A)}function De(ie,G,A){Pe(ie),Pe(G),Pe(A);const ue=i.length/3,te=x.generateTopUV(n,i,ue-3,ue-2,ue-1);Ge(te[0]),Ge(te[1]),Ge(te[2])}function qe(ie,G,A,ue){Pe(ie),Pe(G),Pe(ue),Pe(G),Pe(A),Pe(ue);const te=i.length/3,me=x.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);Ge(me[0]),Ge(me[1]),Ge(me[3]),Ge(me[1]),Ge(me[2]),Ge(me[3])}function Pe(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function Ge(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Lf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Xr[i.type]().fromJSON(i)),new eo(n,e.options)}}const Cf={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new oe(r,o),new oe(a,l),new oe(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-u),new oe(d,1-m),new oe(v,1-p)]:[new oe(a,1-l),new oe(h,1-u),new oe(f,1-m),new oe(g,1-p)]}};function Lf(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class hl extends Jr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new hl(e.radius,e.detail)}}class Qn extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const x=p*d-o;for(let y=0;y<c;y++){const _=y*u-r;m.push(_,-x,0),v.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const y=x+c*p,_=x+c*(p+1),P=x+1+c*(p+1),w=x+1+c*p;f.push(y,_,w),f.push(_,P,w)}this.setIndex(f),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class nt extends Tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new C,d=new C,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){const w=P/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(w+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const y=h[p][x+1],_=h[p][x],P=h[p+1][x],w=h[p+1][x+1];(p!==0||o>0)&&f.push(y,_,w),(p!==n-1||l<Math.PI)&&f.push(_,P,w)}this.setIndex(f),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class At extends Tt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const v=m/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const v=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,x=(i+1)*f+m;o.push(v,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class qr extends Tt{constructor(e=new Xh(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new oe;let h=new C;const u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(f,2));function v(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),x(),p()}function g(y){h=e.getPointAt(y/t,h);const _=o.normals[y],P=o.binormals[y];for(let w=0;w<=i;w++){const R=w/i*Math.PI*2,L=Math.sin(R),b=-Math.cos(R);l.x=b*_.x+L*P.x,l.y=b*_.y+L*P.y,l.z=b*_.z+L*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){const P=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),R=(i+1)*y+_,L=(i+1)*(y-1)+_;m.push(P,w,L),m.push(w,R,L)}}function x(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new qr(new Xr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class pe extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xt extends pe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class If extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Df extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Sr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Nf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Uf(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function gc(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Kh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Ws{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ff extends Ws{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pl:r=e,a=2*t-n;break;case Rl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pl:o=e,l=2*n-t;break;case Rl:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*v+.5*m,_=f*g-f*v;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+x*o[c+P]+y*o[l+P]+_*o[u+P];return r}}class Of extends Ws{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class Bf extends Ws{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ff(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Nf(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oo,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Us;class ss extends Mn{constructor(e,t,n){super(e,t,n)}}ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ns;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Zh extends Mn{}Zh.prototype.ValueTypeName="color";class es extends Mn{}es.prototype.ValueTypeName="number";class kf extends Ws{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Jn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class ts extends Mn{InterpolantFactoryMethodLinear(e){return new kf(this.times,this.values,this.getValueSize(),e)}}ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;class rs extends Mn{constructor(e,t,n){super(e,t,n)}}rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ns;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;class ns extends Mn{}ns.prototype.ValueTypeName="vector";class zf{constructor(e="",t=-1,n=[],i=Vu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=rn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Hf(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Mn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=Uf(l);l=gc(l,1,h),c=gc(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new es(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,m,v){if(f.length!==0){const g=[],p=[];Kh(f,g,p,m),g.length!==0&&v.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(const v in f){const g=[],p=[];for(let x=0;x!==d[m].morphTargets.length;++x){const y=d[m];g.push(y.time),p.push(y.morphTarget===v?1:0)}i.push(new es(".morphTargetInfluence["+v+"]",g,p))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(ns,f+".position",d,"pos",i),n(ts,f+".quaternion",d,"rot",i),n(ns,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Gf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return Zh;case"quaternion":return ts;case"bool":case"boolean":return ss;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Hf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Gf(s.type);if(s.times===void 0){const t=[],n=[];Kh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const jn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Vf{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const Wf=new Vf;class os{constructor(e){this.manager=e!==void 0?e:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}os.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pn={};class Xf extends Error{constructor(e,t){super(e),this.response=t}}class $h extends os{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=jn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Pn[e]!==void 0){Pn[e].push({onLoad:t,onProgress:n,onError:i});return}Pn[e]=[],Pn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Pn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let v=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{v+=_.byteLength;const P=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let w=0,R=h.length;w<R;w++){const L=h[w];L.onProgress&&L.onProgress(P)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Xf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{jn.add(e,c);const h=Pn[e];delete Pn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Pn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Pn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class qf extends os{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=jn.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Fs("img");function l(){h(),jn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Yf extends os{constructor(e){super(e)}load(e,t,n,i){const r=new Rt,o=new qf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class to extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class jf extends to{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Fo=new Xe,vc=new C,_c=new C;class ul{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(vc),_c.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_c),t.updateMatrixWorld(),Fo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kf extends ul{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ji*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Zf extends to{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const yc=new Xe,xs=new C,Oo=new C;class $f extends ul{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xs.setFromMatrixPosition(e.matrixWorld),n.position.copy(xs),Oo.copy(n.position),Oo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Oo),n.updateMatrixWorld(),i.makeTranslation(-xs.x,-xs.y,-xs.z),yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc)}}class no extends to{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $f}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class dl extends Nh{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Jf extends ul{constructor(){super(new dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ka extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Jf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ls{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Qf extends os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=jn.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return jn.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),jn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});jn.add(e,l),r.manager.itemStart(e)}}class ep extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class tp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=xc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function xc(){return performance.now()}const fl="\\[\\]\\.:\\/",np=new RegExp("["+fl+"]","g"),pl="[^"+fl+"]",ip="[^"+fl.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",pl),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),lp=new RegExp("^"+sp+rp+op+ap+"$"),cp=["material","materials","bones","map"];class hp{constructor(e,t,n){const i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,n):new pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(np,"")}static parseTrackName(e){const t=lp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=hp;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Mc=new Xe;class up{constructor(e,t,n=0,i=1/0){this.ray=new Hs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new el,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mc),this}intersectObject(e,t=!0,n=[]){return za(e,this,n,t),n.sort(Sc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)za(e[i],this,n,t);return n.sort(Sc),n}}function Sc(s,e){return s.distance-e.distance}function za(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)za(r[o],e,t,!0)}}function bc(s,e,t,n){const i=dp(n);switch(t){case yh:return s*e;case Mh:return s*e;case Sh:return s*e*2;case ja:return s*e/i.components*i.byteLength;case Ka:return s*e/i.components*i.byteLength;case bh:return s*e*2/i.components*i.byteLength;case Za:return s*e*2/i.components*i.byteLength;case xh:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case $a:return s*e*4/i.components*i.byteLength;case Dr:case Nr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oa:case la:return Math.max(s,16)*Math.max(e,8)/4;case ra:case aa:return Math.max(s,8)*Math.max(e,8)/2;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ma:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ga:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case va:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _a:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ya:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case xa:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ba:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case wa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Or:case Ea:case Aa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Th:case Pa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ra:case Ca:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dp(s){switch(s){case Fn:case gh:return{byteLength:1,components:1};case Ds:case vh:case Gs:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case mi:case Xa:case dn:return{byteLength:4,components:1};case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function fp(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,fm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jm=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,z0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:vp,alphatest_fragment:_p,alphatest_pars_fragment:yp,aomap_fragment:xp,aomap_pars_fragment:Mp,batching_pars_vertex:Sp,batching_vertex:bp,begin_vertex:Tp,beginnormal_vertex:wp,bsdfs:Ep,iridescence_fragment:Ap,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Ip,color_fragment:Dp,color_pars_fragment:Np,color_pars_vertex:Up,color_vertex:Fp,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:kp,displacementmap_pars_vertex:zp,displacementmap_vertex:Gp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Vp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:om,envmap_vertex:Zp,fog_vertex:$p,fog_pars_vertex:Jp,fog_fragment:Qp,fog_pars_fragment:em,gradientmap_pars_fragment:tm,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:am,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:dm,lights_fragment_begin:fm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:ym,map_fragment:xm,map_pars_fragment:Mm,map_particle_fragment:Sm,map_particle_pars_fragment:bm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Em,morphcolor_vertex:Am,morphnormal_vertex:Pm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Lm,normal_fragment_maps:Im,normal_pars_fragment:Dm,normal_pars_vertex:Nm,normal_vertex:Um,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:km,iridescence_pars_fragment:zm,opaque_fragment:Gm,packing:Hm,premultiplied_alpha_fragment:Vm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Zm,shadowmap_vertex:$m,shadowmask_pars_fragment:Jm,skinbase_vertex:Qm,skinning_pars_vertex:e0,skinning_vertex:t0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:v0,cube_frag:_0,depth_vert:y0,depth_frag:x0,distanceRGBA_vert:M0,distanceRGBA_frag:S0,equirect_vert:b0,equirect_frag:T0,linedashed_vert:w0,linedashed_frag:E0,meshbasic_vert:A0,meshbasic_frag:P0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:L0,meshmatcap_frag:I0,meshnormal_vert:D0,meshnormal_frag:N0,meshphong_vert:U0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:k0,meshtoon_frag:z0,points_vert:G0,points_frag:H0,shadow_vert:V0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},_e={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},vn={basic:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ee(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:zt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:zt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ee(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:zt([_e.points,_e.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:zt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:zt([_e.common,_e.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:zt([_e.sprite,_e.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:zt([_e.common,_e.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:zt([_e.lights,_e.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};vn.physical={uniforms:zt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const br={r:0,b:0,g:0},oi=new _n,Y0=new Xe;function j0(s,e,t,n,i,r,o){const a=new Ee(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function v(y){let _=!1;const P=m(y);P===null?p(a,l):P&&P.isColor&&(p(P,1),_=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,_){const P=m(_);P&&(P.isCubeTexture||P.mapping===Yr)?(h===void 0&&(h=new V(new Qe(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Qi(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),oi.copy(_.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(oi)),h.material.toneMapped=it.getTransfer(P.colorSpace)!==mt,(u!==P||d!==P.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new V(new Qn(2,2),new On({name:"BackgroundMaterial",uniforms:Qi(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=it.getTransfer(P.colorSpace)!==mt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=P,d=P.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(br,Dh(s)),n.buffers.color.setClear(br.r,br.g,br.b,_,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:g,dispose:x}}function K0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(M,D,z,N,B){let Q=!1;const W=u(N,z,D);r!==W&&(r=W,c(r.object)),Q=f(M,N,z,B),Q&&m(M,N,z,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,_(M,D,z,N),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,D,z){const N=z.wireframe===!0;let B=n[M.id];B===void 0&&(B={},n[M.id]=B);let Q=B[D.id];Q===void 0&&(Q={},B[D.id]=Q);let W=Q[N];return W===void 0&&(W=d(l()),Q[N]=W),W}function d(M){const D=[],z=[],N=[];for(let B=0;B<t;B++)D[B]=0,z[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,D,z,N){const B=r.attributes,Q=D.attributes;let W=0;const K=z.getAttributes();for(const H in K)if(K[H].location>=0){const de=B[H];let fe=Q[H];if(fe===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),de===void 0||de.attribute!==fe||fe&&de.data!==fe.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function m(M,D,z,N){const B={},Q=D.attributes;let W=0;const K=z.getAttributes();for(const H in K)if(K[H].location>=0){let de=Q[H];de===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));const fe={};fe.attribute=de,de&&de.data&&(fe.data=de.data),B[H]=fe,W++}r.attributes=B,r.attributesNum=W,r.index=N}function v(){const M=r.newAttributes;for(let D=0,z=M.length;D<z;D++)M[D]=0}function g(M){p(M,0)}function p(M,D){const z=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;z[M]=1,N[M]===0&&(s.enableVertexAttribArray(M),N[M]=1),B[M]!==D&&(s.vertexAttribDivisor(M,D),B[M]=D)}function x(){const M=r.newAttributes,D=r.enabledAttributes;for(let z=0,N=D.length;z<N;z++)D[z]!==M[z]&&(s.disableVertexAttribArray(z),D[z]=0)}function y(M,D,z,N,B,Q,W){W===!0?s.vertexAttribIPointer(M,D,z,B,Q):s.vertexAttribPointer(M,D,z,N,B,Q)}function _(M,D,z,N){v();const B=N.attributes,Q=z.getAttributes(),W=D.defaultAttributeValues;for(const K in Q){const H=Q[K];if(H.location>=0){let re=B[K];if(re===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){const de=re.normalized,fe=re.itemSize,Ie=e.get(re);if(Ie===void 0)continue;const ke=Ie.buffer,Z=Ie.type,ce=Ie.bytesPerElement,ye=Z===s.INT||Z===s.UNSIGNED_INT||re.gpuType===Xa;if(re.isInterleavedBufferAttribute){const le=re.data,De=le.stride,qe=re.offset;if(le.isInstancedInterleavedBuffer){for(let Pe=0;Pe<H.locationSize;Pe++)p(H.location+Pe,le.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Pe=0;Pe<H.locationSize;Pe++)g(H.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let Pe=0;Pe<H.locationSize;Pe++)y(H.location+Pe,fe/H.locationSize,Z,de,De*ce,(qe+fe/H.locationSize*Pe)*ce,ye)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)p(H.location+le,re.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<H.locationSize;le++)g(H.location+le);s.bindBuffer(s.ARRAY_BUFFER,ke);for(let le=0;le<H.locationSize;le++)y(H.location+le,fe/H.locationSize,Z,de,fe*ce,fe/H.locationSize*le*ce,ye)}}else if(W!==void 0){const de=W[K];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(H.location,de);break;case 3:s.vertexAttrib3fv(H.location,de);break;case 4:s.vertexAttrib4fv(H.location,de);break;default:s.vertexAttrib1fv(H.location,de)}}}}x()}function P(){L();for(const M in n){const D=n[M];for(const z in D){const N=D[z];for(const B in N)h(N[B].object),delete N[B];delete D[z]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const z in D){const N=D[z];for(const B in N)h(N[B].object),delete N[B];delete D[z]}delete n[M.id]}function R(M){for(const D in n){const z=n[D];if(z[M.id]===void 0)continue;const N=z[M.id];for(const B in N)h(N[B].object),delete N[B];delete z[M.id]}}function L(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Z0(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==sn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===Gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Fn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==dn&&!L)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:P,maxSamples:w}}function J0(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Xn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const x=r?0:n,y=x*4;let _=p.clippingState||null;l.value=_,_=h(m,d,y,f);for(let P=0;P!==y;++P)_[P]=t[P];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Q0(s){let e=new WeakMap;function t(o,a){return a===ia?o.mapping=ji:a===sa&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ia||a===sa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Vd(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Gi=4,Tc=[.125,.215,.35,.446,.526,.582],fi=20,Bo=new dl,wc=new Ee;let ko=null,zo=0,Go=0,Ho=!1;const ui=(1+Math.sqrt(5))/2,Oi=1/ui,Ec=[new C(-ui,Oi,0),new C(ui,Oi,0),new C(-Oi,0,ui),new C(Oi,0,ui),new C(0,ui,-Oi),new C(0,ui,Oi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],eg=new C;class Ac{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=eg}=r;ko=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ko,zo,Go),this._renderer.xr.enabled=Ho,e.scissorTest=!1,Tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ko=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Gs,format:sn,colorSpace:Wt,depthBuffer:!1},i=Pc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(r)),this._blurMaterial=ng(r,e,t)}return i}_compileMaterial(e){const t=new V(this._lodPlanes[0],e);this._renderer.compile(t,Bo)}_sceneToCubeUV(e,t,n,i,r){const l=new Gt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(wc),u.toneMapping=Zn,u.autoClear=!1;const m=new fn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),v=new V(new Qe,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(wc),g=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const _=this._cubeSize;Tr(i,y*_,x>2?_:0,_,_),u.setRenderTarget(i),g&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ji||e.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new V(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Tr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Bo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ec[(i-r-1)%Ec.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new V(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fi-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):fi;g>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fi}`);const p=[];let x=0;for(let R=0;R<fi;++R){const L=R/v,b=Math.exp(-L*L/2);p.push(b),R===0?x+=b:R<g&&(x+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const _=this._sizeLods[i],P=3*_*(i>y-Gi?i-y+Gi:0),w=4*(this._cubeSize-_);Tr(t,P,w,3*_,2*_),l.setRenderTarget(t),l.render(u,Bo)}}function tg(s){const e=[],t=[],n=[];let i=s;const r=s-Gi+1+Tc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Gi?l=Tc[o-s+Gi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let w=0;w<f;w++){const R=w%3*2/3-1,L=w>2?0:-1,b=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];x.set(b,v*m*w),y.set(d,g*m*w);const M=[w,w,w,w,w,w];_.set(M,p*m*w)}const P=new Tt;P.setAttribute("position",new Dt(x,v)),P.setAttribute("uv",new Dt(y,g)),P.setAttribute("faceIndex",new Dt(_,p)),e.push(P),i>Gi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pc(s,e,t){const n=new gi(s,e,t);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ng(s,e,t){const n=new Float32Array(fi),i=new C(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Rc(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Cc(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function ig(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ia||l===sa,h=l===ji||l===Ki;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ac(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ac(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function sg(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&hi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function rg(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){const P=x[y+0],w=x[y+1],R=x[y+2];d.push(P,w,w,R,R,P)}}else if(m!==void 0){const x=m.array;v=m.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const P=y+0,w=y+1,R=y+2;d.push(P,w,w,R,R,P)}}else return;const g=new(Ph(d)?Ih:Lh)(d,1);g.version=v;const p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function og(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,v){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*v[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ag(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function lg(s,e,t){const n=new WeakMap,i=new ct;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,P=1;_>e.maxTextureSize&&(P=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const w=new Float32Array(_*P*4*u),R=new Rh(w,_,P,u);R.type=dn,R.needsUpdate=!0;const L=y*4;for(let M=0;M<u;M++){const D=g[M],z=p[M],N=x[M],B=_*P*4*M;for(let Q=0;Q<D.count;Q++){const W=Q*L;f===!0&&(i.fromBufferAttribute(D,Q),w[B+W+0]=i.x,w[B+W+1]=i.y,w[B+W+2]=i.z,w[B+W+3]=0),m===!0&&(i.fromBufferAttribute(z,Q),w[B+W+4]=i.x,w[B+W+5]=i.y,w[B+W+6]=i.z,w[B+W+7]=0),v===!0&&(i.fromBufferAttribute(N,Q),w[B+W+8]=i.x,w[B+W+9]=i.y,w[B+W+10]=i.z,w[B+W+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new oe(_,P)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function cg(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Qh=new Rt,Lc=new Gh(1,1),eu=new Rh,tu=new Ed,nu=new Uh,Ic=[],Dc=[],Nc=new Float32Array(16),Uc=new Float32Array(9),Fc=new Float32Array(4);function as(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ic[i];if(r===void 0&&(r=new Float32Array(i),Ic[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Lt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function io(s,e){let t=Dc[e];t===void 0&&(t=new Int32Array(e),Dc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function hg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ug(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Lt(t,e)}}function dg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Lt(t,e)}}function fg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Lt(t,e)}}function pg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Fc.set(n),s.uniformMatrix2fv(this.addr,!1,Fc),Lt(t,n)}}function mg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Uc.set(n),s.uniformMatrix3fv(this.addr,!1,Uc),Lt(t,n)}}function gg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Nc.set(n),s.uniformMatrix4fv(this.addr,!1,Nc),Lt(t,n)}}function vg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function _g(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Lt(t,e)}}function yg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Lt(t,e)}}function xg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Lt(t,e)}}function Mg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Sg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Lt(t,e)}}function bg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Lt(t,e)}}function Tg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Lt(t,e)}}function wg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lc.compareFunction=Ah,r=Lc):r=Qh,t.setTexture2D(e||r,i)}function Eg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tu,i)}function Ag(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nu,i)}function Pg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||eu,i)}function Rg(s){switch(s){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return xg;case 5125:return Mg;case 36294:return Sg;case 36295:return bg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Pg}}function Cg(s,e){s.uniform1fv(this.addr,e)}function Lg(s,e){const t=as(e,this.size,2);s.uniform2fv(this.addr,t)}function Ig(s,e){const t=as(e,this.size,3);s.uniform3fv(this.addr,t)}function Dg(s,e){const t=as(e,this.size,4);s.uniform4fv(this.addr,t)}function Ng(s,e){const t=as(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ug(s,e){const t=as(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Fg(s,e){const t=as(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Og(s,e){s.uniform1iv(this.addr,e)}function Bg(s,e){s.uniform2iv(this.addr,e)}function kg(s,e){s.uniform3iv(this.addr,e)}function zg(s,e){s.uniform4iv(this.addr,e)}function Gg(s,e){s.uniform1uiv(this.addr,e)}function Hg(s,e){s.uniform2uiv(this.addr,e)}function Vg(s,e){s.uniform3uiv(this.addr,e)}function Wg(s,e){s.uniform4uiv(this.addr,e)}function Xg(s,e,t){const n=this.cache,i=e.length,r=io(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Qh,r[o])}function qg(s,e,t){const n=this.cache,i=e.length,r=io(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||tu,r[o])}function Yg(s,e,t){const n=this.cache,i=e.length,r=io(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||nu,r[o])}function jg(s,e,t){const n=this.cache,i=e.length,r=io(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||eu,r[o])}function Kg(s){switch(s){case 5126:return Cg;case 35664:return Lg;case 35665:return Ig;case 35666:return Dg;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return zg;case 5125:return Gg;case 36294:return Hg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return jg}}class Zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rg(t.type)}}class $g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kg(t.type)}}class Jg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function Oc(s,e){s.seq.push(e),s.map[e.id]=e}function Qg(s,e,t){const n=s.name,i=n.length;for(Vo.lastIndex=0;;){const r=Vo.exec(n),o=Vo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Oc(t,c===void 0?new Zg(a,s,e):new $g(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Jg(a),Oc(t,u)),t=u}}}class Br{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Qg(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Bc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const ev=37297;let tv=0;function nv(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const kc=new je;function iv(s){it._getMatrix(kc,it.workingColorSpace,s);const e=`mat3( ${kc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(s)){case zr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function zc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+nv(s.getShaderSource(e),o)}else return i}function sv(s,e){const t=iv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rv(s,e){let t;switch(e){case Fu:t="Linear";break;case Ou:t="Reinhard";break;case Bu:t="Cineon";break;case fh:t="ACESFilmic";break;case zu:t="AgX";break;case Gu:t="Neutral";break;case ku:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wr=new C;function ov(){it.getLuminanceCoefficients(wr);const s=wr.x.toFixed(4),e=wr.y.toFixed(4),t=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function lv(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cv(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ts(s){return s!==""}function Gc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(s){return s.replace(hv,dv)}const uv=new Map;function dv(s,e){let t=$e[e];if(t===void 0){const n=uv.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ga(t)}const fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(s){return s.replace(fv,pv)}function pv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wc(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function mv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function gv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ji:case Ki:e="ENVMAP_TYPE_CUBE";break;case Yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function _v(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Nu:e="ENVMAP_BLENDING_MIX";break;case Uu:e="ENVMAP_BLENDING_ADD";break}return e}function yv(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xv(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=mv(t),c=gv(t),h=vv(t),u=_v(t),d=yv(t),f=av(t),m=lv(r),v=i.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ts).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(g=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Zn?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,sv("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),o=Ga(o),o=Gc(o,t),o=Hc(o,t),a=Ga(a),a=Gc(a,t),a=Hc(a,t),o=Vc(o),a=Vc(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+g+o,_=x+p+a,P=Bc(i,i.VERTEX_SHADER,y),w=Bc(i,i.FRAGMENT_SHADER,_);i.attachShader(v,P),i.attachShader(v,w),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function R(D){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(P).trim(),B=i.getShaderInfoLog(w).trim();let Q=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,P,w);else{const K=zc(i,P,"vertex"),H=zc(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+K+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||B==="")&&(W=!1);W&&(D.diagnostics={runnable:Q,programLog:z,vertexShader:{log:N,prefix:g},fragmentShader:{log:B,prefix:p}})}i.deleteShader(P),i.deleteShader(w),L=new Br(i,v),b=cv(i,v)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,ev)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=w,this}let Mv=0;class Sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new bv(e),t.set(e,n)),n}}class bv{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}}function Tv(s,e,t,n,i,r,o){const a=new el,l=new Sv,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,D,z,N){const B=z.fog,Q=N.geometry,W=b.isMeshStandardMaterial?z.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),H=K&&K.mapping===Yr?K.image.height:null,re=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const de=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,fe=de!==void 0?de.length:0;let Ie=0;Q.morphAttributes.position!==void 0&&(Ie=1),Q.morphAttributes.normal!==void 0&&(Ie=2),Q.morphAttributes.color!==void 0&&(Ie=3);let ke,Z,ce,ye;if(re){const dt=vn[re];ke=dt.vertexShader,Z=dt.fragmentShader}else ke=b.vertexShader,Z=b.fragmentShader,l.update(b),ce=l.getVertexShaderID(b),ye=l.getFragmentShaderID(b);const le=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),qe=N.isInstancedMesh===!0,Pe=N.isBatchedMesh===!0,Ge=!!b.map,ie=!!b.matcap,G=!!K,A=!!b.aoMap,ue=!!b.lightMap,te=!!b.bumpMap,me=!!b.normalMap,Y=!!b.displacementMap,ve=!!b.emissiveMap,se=!!b.metalnessMap,E=!!b.roughnessMap,S=b.anisotropy>0,k=b.clearcoat>0,j=b.dispersion>0,ee=b.iridescence>0,$=b.sheen>0,xe=b.transmission>0,ge=S&&!!b.anisotropyMap,Me=k&&!!b.clearcoatMap,Ke=k&&!!b.clearcoatNormalMap,ae=k&&!!b.clearcoatRoughnessMap,Ae=ee&&!!b.iridescenceMap,ze=ee&&!!b.iridescenceThicknessMap,He=$&&!!b.sheenColorMap,Re=$&&!!b.sheenRoughnessMap,tt=!!b.specularMap,Ze=!!b.specularColorMap,gt=!!b.specularIntensityMap,U=xe&&!!b.transmissionMap,Se=xe&&!!b.thicknessMap,J=!!b.gradientMap,ne=!!b.alphaMap,we=b.alphaTest>0,Te=!!b.alphaHash,Ye=!!b.extensions;let St=Zn;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(St=s.toneMapping);const Ut={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:ke,fragmentShader:Z,defines:b.defines,customVertexShaderID:ce,customFragmentShaderID:ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&N._colorsTexture!==null,instancing:qe,instancingColor:qe&&N.instanceColor!==null,instancingMorph:qe&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Wt,alphaToCoverage:!!b.alphaToCoverage,map:Ge,matcap:ie,envMap:G,envMapMode:G&&K.mapping,envMapCubeUVHeight:H,aoMap:A,lightMap:ue,bumpMap:te,normalMap:me,displacementMap:d&&Y,emissiveMap:ve,normalMapObjectSpace:me&&b.normalMapType===Yu,normalMapTangentSpace:me&&b.normalMapType===Eh,metalnessMap:se,roughnessMap:E,anisotropy:S,anisotropyMap:ge,clearcoat:k,clearcoatMap:Me,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ae,dispersion:j,iridescence:ee,iridescenceMap:Ae,iridescenceThicknessMap:ze,sheen:$,sheenColorMap:He,sheenRoughnessMap:Re,specularMap:tt,specularColorMap:Ze,specularIntensityMap:gt,transmission:xe,transmissionMap:U,thicknessMap:Se,gradientMap:J,opaque:b.transparent===!1&&b.blending===Vi&&b.alphaToCoverage===!1,alphaMap:ne,alphaTest:we,alphaHash:Te,combine:b.combine,mapUv:Ge&&v(b.map.channel),aoMapUv:A&&v(b.aoMap.channel),lightMapUv:ue&&v(b.lightMap.channel),bumpMapUv:te&&v(b.bumpMap.channel),normalMapUv:me&&v(b.normalMap.channel),displacementMapUv:Y&&v(b.displacementMap.channel),emissiveMapUv:ve&&v(b.emissiveMap.channel),metalnessMapUv:se&&v(b.metalnessMap.channel),roughnessMapUv:E&&v(b.roughnessMap.channel),anisotropyMapUv:ge&&v(b.anisotropyMap.channel),clearcoatMapUv:Me&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:He&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(b.sheenRoughnessMap.channel),specularMapUv:tt&&v(b.specularMap.channel),specularColorMapUv:Ze&&v(b.specularColorMap.channel),specularIntensityMapUv:gt&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:Se&&v(b.thicknessMap.channel),alphaMapUv:ne&&v(b.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(me||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Q.attributes.uv&&(Ge||ne),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:N.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:St,decodeVideoTexture:Ge&&b.map.isVideoTexture===!0&&it.getTransfer(b.map.colorSpace)===mt,decodeVideoTextureEmissive:ve&&b.emissiveMap.isVideoTexture===!0&&it.getTransfer(b.emissiveMap.colorSpace)===mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===qt,flipSided:b.side===Ht,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ye&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&b.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(x(M,b),y(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const M=m[b.type];let D;if(M){const z=vn[M];D=kd.clone(z.uniforms)}else D=b.uniforms;return D}function P(b,M){let D;for(let z=0,N=h.length;z<N;z++){const B=h[z];if(B.cacheKey===M){D=B,++D.usedTimes;break}}return D===void 0&&(D=new xv(s,M,b,r),h.push(D)),D}function w(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:L}}function wv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ev(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Xc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function qc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,v,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,d,f,m,v,g){const p=o(u,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,m,v,g){const p=o(u,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ev),n.length>1&&n.sort(d||Xc),i.length>1&&i.sort(d||Xc)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Av(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new qc,s.set(n,[o])):i>=r.length?(o=new qc,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Pv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ee};break;case"SpotLight":t={position:new C,direction:new C,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function Rv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Cv=0;function Lv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Iv(s){const e=new Pv,t=Rv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,r=new Xe,o=new Xe;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,x=0,y=0,_=0,P=0,w=0,R=0;c.sort(Lv);for(let b=0,M=c.length;b<M;b++){const D=c[b],z=D.color,N=D.intensity,B=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*N,u+=z.g*N,d+=z.b*N;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],N);R++}else if(D.isDirectionalLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,H=t.get(D);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=Q,n.directionalShadowMatrix[f]=D.shadow.matrix,x++}n.directional[f]=W,f++}else if(D.isSpotLight){const W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(N),W.distance=B,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[v]=W;const K=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,K.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[v]=K.matrix,D.castShadow){const H=t.get(D);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=Q,_++}v++}else if(D.isRectAreaLight){const W=e.get(D);W.color.copy(z).multiplyScalar(N),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=W,g++}else if(D.isPointLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const K=D.shadow,H=t.get(D);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=W,m++}else if(D.isHemisphereLight){const W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(N),W.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==x||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==P||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,L.directionalLength=f,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=x,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=P,L.numLightProbes=R,n.version=Cv++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Yc(s){const e=new Iv(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Dv(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Yc(s),e.set(i,[a])):r>=o.length?(a=new Yc(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`;function Fv(s,e,t){let n=new il;const i=new oe,r=new oe,o=new ct,a=new If({depthPacking:qu}),l=new Df,c={},h=t.maxTextureSize,u={[Un]:Ht,[Ht]:Un,[qt]:qt},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Nv,fragmentShader:Uv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Tt;m.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new V(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let p=this.type;this.render=function(w,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Kn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const N=p!==Cn&&this.type===Cn,B=p===Cn&&this.type!==Cn;for(let Q=0,W=w.length;Q<W;Q++){const K=w[Q],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const re=H.getFrameExtents();if(i.multiply(re),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/re.x),i.x=r.x*re.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/re.y),i.y=r.y*re.y,H.mapSize.y=r.y)),H.map===null||N===!0||B===!0){const fe=this.type!==Cn?{minFilter:Vt,magFilter:Vt}:{};H.map!==null&&H.map.dispose(),H.map=new gi(i.x,i.y,fe),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const de=H.getViewportCount();for(let fe=0;fe<de;fe++){const Ie=H.getViewport(fe);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),z.viewport(o),H.updateMatrices(K,fe),n=H.getFrustum(),_(R,L,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Cn&&x(H,L),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,M,D)};function x(w,R){const L=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gi(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(R,null,L,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(R,null,L,f,v,null)}function y(w,R,L,b){let M=null;const D=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)M=D;else if(M=L.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const z=M.uuid,N=R.uuid;let B=c[z];B===void 0&&(B={},c[z]=B);let Q=B[N];Q===void 0&&(Q=M.clone(),B[N]=Q,R.addEventListener("dispose",P)),M=Q}if(M.visible=R.visible,M.wireframe=R.wireframe,b===Cn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=s.properties.get(M);z.light=L}return M}function _(w,R,L,b,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Cn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const N=e.update(w),B=w.material;if(Array.isArray(B)){const Q=N.groups;for(let W=0,K=Q.length;W<K;W++){const H=Q[W],re=B[H.materialIndex];if(re&&re.visible){const de=y(w,re,b,M);w.onBeforeShadow(s,w,R,L,N,de,H),s.renderBufferDirect(L,null,N,de,w,H),w.onAfterShadow(s,w,R,L,N,de,H)}}}else if(B.visible){const Q=y(w,B,b,M);w.onBeforeShadow(s,w,R,L,N,Q,null),s.renderBufferDirect(L,null,N,Q,w,null),w.onAfterShadow(s,w,R,L,N,Q,null)}}const z=w.children;for(let N=0,B=z.length;N<B;N++)_(z[N],R,L,b,M)}function P(w){w.target.removeEventListener("dispose",P);for(const L in c){const b=c[L],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Ov={[Zo]:$o,[Jo]:ta,[Qo]:na,[Yi]:ea,[$o]:Zo,[ta]:Jo,[na]:Qo,[ea]:Yi};function Bv(s,e){function t(){let U=!1;const Se=new ct;let J=null;const ne=new ct(0,0,0,0);return{setMask:function(we){J!==we&&!U&&(s.colorMask(we,we,we,we),J=we)},setLocked:function(we){U=we},setClear:function(we,Te,Ye,St,Ut){Ut===!0&&(we*=St,Te*=St,Ye*=St),Se.set(we,Te,Ye,St),ne.equals(Se)===!1&&(s.clearColor(we,Te,Ye,St),ne.copy(Se))},reset:function(){U=!1,J=null,ne.set(-1,0,0,0)}}}function n(){let U=!1,Se=!1,J=null,ne=null,we=null;return{setReversed:function(Te){if(Se!==Te){const Ye=e.get("EXT_clip_control");Se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const St=we;we=null,this.setClear(St)}Se=Te},getReversed:function(){return Se},setTest:function(Te){Te?le(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(Te){J!==Te&&!U&&(s.depthMask(Te),J=Te)},setFunc:function(Te){if(Se&&(Te=Ov[Te]),ne!==Te){switch(Te){case Zo:s.depthFunc(s.NEVER);break;case $o:s.depthFunc(s.ALWAYS);break;case Jo:s.depthFunc(s.LESS);break;case Yi:s.depthFunc(s.LEQUAL);break;case Qo:s.depthFunc(s.EQUAL);break;case ea:s.depthFunc(s.GEQUAL);break;case ta:s.depthFunc(s.GREATER);break;case na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ne=Te}},setLocked:function(Te){U=Te},setClear:function(Te){we!==Te&&(Se&&(Te=1-Te),s.clearDepth(Te),we=Te)},reset:function(){U=!1,J=null,ne=null,we=null,Se=!1}}}function i(){let U=!1,Se=null,J=null,ne=null,we=null,Te=null,Ye=null,St=null,Ut=null;return{setTest:function(dt){U||(dt?le(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(dt){Se!==dt&&!U&&(s.stencilMask(dt),Se=dt)},setFunc:function(dt,on,Sn){(J!==dt||ne!==on||we!==Sn)&&(s.stencilFunc(dt,on,Sn),J=dt,ne=on,we=Sn)},setOp:function(dt,on,Sn){(Te!==dt||Ye!==on||St!==Sn)&&(s.stencilOp(dt,on,Sn),Te=dt,Ye=on,St=Sn)},setLocked:function(dt){U=dt},setClear:function(dt){Ut!==dt&&(s.clearStencil(dt),Ut=dt)},reset:function(){U=!1,Se=null,J=null,ne=null,we=null,Te=null,Ye=null,St=null,Ut=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,P=null,w=null,R=new Ee(0,0,0),L=0,b=!1,M=null,D=null,z=null,N=null,B=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,K=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=K>=2);let re=null,de={};const fe=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),ke=new ct().fromArray(fe),Z=new ct().fromArray(Ie);function ce(U,Se,J,ne){const we=new Uint8Array(4),Te=s.createTexture();s.bindTexture(U,Te),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ye=0;Ye<J;Ye++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(Se,0,s.RGBA,1,1,ne,0,s.RGBA,s.UNSIGNED_BYTE,we):s.texImage2D(Se+Ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,we);return Te}const ye={};ye[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),ye[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ye[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(Yi),te(!1),me(bl),le(s.CULL_FACE),A(Kn);function le(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function De(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function qe(U,Se){return u[U]!==Se?(s.bindFramebuffer(U,Se),u[U]=Se,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Se),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Se),!0):!1}function Pe(U,Se){let J=f,ne=!1;if(U){J=d.get(Se),J===void 0&&(J=[],d.set(Se,J));const we=U.textures;if(J.length!==we.length||J[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,Ye=we.length;Te<Ye;Te++)J[Te]=s.COLOR_ATTACHMENT0+Te;J.length=we.length,ne=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,ne=!0);ne&&s.drawBuffers(J)}function Ge(U){return m!==U?(s.useProgram(U),m=U,!0):!1}const ie={[di]:s.FUNC_ADD,[vu]:s.FUNC_SUBTRACT,[_u]:s.FUNC_REVERSE_SUBTRACT};ie[yu]=s.MIN,ie[xu]=s.MAX;const G={[Mu]:s.ZERO,[Su]:s.ONE,[bu]:s.SRC_COLOR,[jo]:s.SRC_ALPHA,[Ru]:s.SRC_ALPHA_SATURATE,[Au]:s.DST_COLOR,[wu]:s.DST_ALPHA,[Tu]:s.ONE_MINUS_SRC_COLOR,[Ko]:s.ONE_MINUS_SRC_ALPHA,[Pu]:s.ONE_MINUS_DST_COLOR,[Eu]:s.ONE_MINUS_DST_ALPHA,[Cu]:s.CONSTANT_COLOR,[Lu]:s.ONE_MINUS_CONSTANT_COLOR,[Iu]:s.CONSTANT_ALPHA,[Du]:s.ONE_MINUS_CONSTANT_ALPHA};function A(U,Se,J,ne,we,Te,Ye,St,Ut,dt){if(U===Kn){v===!0&&(De(s.BLEND),v=!1);return}if(v===!1&&(le(s.BLEND),v=!0),U!==gu){if(U!==g||dt!==b){if((p!==di||_!==di)&&(s.blendEquation(s.FUNC_ADD),p=di,_=di),dt)switch(U){case Vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pi:s.blendFunc(s.ONE,s.ONE);break;case Tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,P=null,w=null,R.set(0,0,0),L=0,g=U,b=dt}return}we=we||Se,Te=Te||J,Ye=Ye||ne,(Se!==p||we!==_)&&(s.blendEquationSeparate(ie[Se],ie[we]),p=Se,_=we),(J!==x||ne!==y||Te!==P||Ye!==w)&&(s.blendFuncSeparate(G[J],G[ne],G[Te],G[Ye]),x=J,y=ne,P=Te,w=Ye),(St.equals(R)===!1||Ut!==L)&&(s.blendColor(St.r,St.g,St.b,Ut),R.copy(St),L=Ut),g=U,b=!1}function ue(U,Se){U.side===qt?De(s.CULL_FACE):le(s.CULL_FACE);let J=U.side===Ht;Se&&(J=!J),te(J),U.blending===Vi&&U.transparent===!1?A(Kn):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const ne=U.stencilWrite;a.setTest(ne),ne&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function me(U){U!==pu?(le(s.CULL_FACE),U!==D&&(U===bl?s.cullFace(s.BACK):U===mu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),D=U}function Y(U){U!==z&&(W&&s.lineWidth(U),z=U)}function ve(U,Se,J){U?(le(s.POLYGON_OFFSET_FILL),(N!==Se||B!==J)&&(s.polygonOffset(Se,J),N=Se,B=J)):De(s.POLYGON_OFFSET_FILL)}function se(U){U?le(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function E(U){U===void 0&&(U=s.TEXTURE0+Q-1),re!==U&&(s.activeTexture(U),re=U)}function S(U,Se,J){J===void 0&&(re===null?J=s.TEXTURE0+Q-1:J=re);let ne=de[J];ne===void 0&&(ne={type:void 0,texture:void 0},de[J]=ne),(ne.type!==U||ne.texture!==Se)&&(re!==J&&(s.activeTexture(J),re=J),s.bindTexture(U,Se||ye[U]),ne.type=U,ne.texture=Se)}function k(){const U=de[re];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function He(U){ke.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),ke.copy(U))}function Re(U){Z.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function tt(U,Se){let J=c.get(Se);J===void 0&&(J=new WeakMap,c.set(Se,J));let ne=J.get(U);ne===void 0&&(ne=s.getUniformBlockIndex(Se,U.name),J.set(U,ne))}function Ze(U,Se){const ne=c.get(Se).get(U);l.get(Se)!==ne&&(s.uniformBlockBinding(Se,ne,U.__bindingPointIndex),l.set(Se,ne))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},re=null,de={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,x=null,y=null,_=null,P=null,w=null,R=new Ee(0,0,0),L=0,b=!1,M=null,D=null,z=null,N=null,B=null,ke.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:De,bindFramebuffer:qe,drawBuffers:Pe,useProgram:Ge,setBlending:A,setMaterial:ue,setFlipSided:te,setCullFace:me,setLineWidth:Y,setPolygonOffset:ve,setScissorTest:se,activeTexture:E,bindTexture:S,unbindTexture:k,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:Ae,texImage3D:ze,updateUBOMapping:tt,uniformBlockBinding:Ze,texStorage2D:Ke,texStorage3D:ae,texSubImage2D:$,texSubImage3D:xe,compressedTexSubImage2D:ge,compressedTexSubImage3D:Me,scissor:He,viewport:Re,reset:gt}}function kv(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,S){return f?new OffscreenCanvas(E,S):Fs("canvas")}function v(E,S,k){let j=1;const ee=se(E);if((ee.width>k||ee.height>k)&&(j=k/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const $=Math.floor(j*ee.width),xe=Math.floor(j*ee.height);u===void 0&&(u=m($,xe));const ge=S?m($,xe):u;return ge.width=$,ge.height=xe,ge.getContext("2d").drawImage(E,0,0,$,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+xe+")."),ge}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(E,S,k,j,ee=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=S;if(S===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8)),S===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),S===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8)),S===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),S===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),S===s.RGBA){const xe=ee?zr:it.getTransfer(j);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=xe===mt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(E,S){let k;return E?S===null||S===mi||S===Zi?k=s.DEPTH24_STENCIL8:S===dn?k=s.DEPTH32F_STENCIL8:S===Ds&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===mi||S===Zi?k=s.DEPTH_COMPONENT24:S===dn?k=s.DEPTH_COMPONENT32F:S===Ds&&(k=s.DEPTH_COMPONENT16),k}function P(E,S){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Vt&&E.minFilter!==Zt?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function w(E){const S=E.target;S.removeEventListener("dispose",w),L(S),S.isVideoTexture&&h.delete(S)}function R(E){const S=E.target;S.removeEventListener("dispose",R),M(S)}function L(E){const S=n.get(E);if(S.__webglInit===void 0)return;const k=E.source,j=d.get(k);if(j){const ee=j[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(E),Object.keys(j).length===0&&d.delete(k)}n.remove(E)}function b(E){const S=n.get(E);s.deleteTexture(S.__webglTexture);const k=E.source,j=d.get(k);delete j[S.__cacheKey],o.memory.textures--}function M(E){const S=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ee=0;ee<S.__webglFramebuffer[j].length;ee++)s.deleteFramebuffer(S.__webglFramebuffer[j][ee]);else s.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)s.deleteFramebuffer(S.__webglFramebuffer[j]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=E.textures;for(let j=0,ee=k.length;j<ee;j++){const $=n.get(k[j]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(k[j])}n.remove(E)}let D=0;function z(){D=0}function N(){const E=D;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),D+=1,E}function B(E){const S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function Q(E,S){const k=n.get(E);if(E.isVideoTexture&&Y(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){const j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,E,S);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+S)}function W(E,S){const k=n.get(E);if(E.version>0&&k.__version!==E.version){Z(k,E,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+S)}function K(E,S){const k=n.get(E);if(E.version>0&&k.__version!==E.version){Z(k,E,S);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+S)}function H(E,S){const k=n.get(E);if(E.version>0&&k.__version!==E.version){ce(k,E,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+S)}const re={[yt]:s.REPEAT,[nn]:s.CLAMP_TO_EDGE,[kr]:s.MIRRORED_REPEAT},de={[Vt]:s.NEAREST,[mh]:s.NEAREST_MIPMAP_NEAREST,[bs]:s.NEAREST_MIPMAP_LINEAR,[Zt]:s.LINEAR,[Ir]:s.LINEAR_MIPMAP_NEAREST,[In]:s.LINEAR_MIPMAP_LINEAR},fe={[ju]:s.NEVER,[ed]:s.ALWAYS,[Ku]:s.LESS,[Ah]:s.LEQUAL,[Zu]:s.EQUAL,[Qu]:s.GEQUAL,[$u]:s.GREATER,[Ju]:s.NOTEQUAL};function Ie(E,S){if(S.type===dn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Zt||S.magFilter===Ir||S.magFilter===bs||S.magFilter===In||S.minFilter===Zt||S.minFilter===Ir||S.minFilter===bs||S.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,re[S.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,re[S.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,re[S.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,de[S.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,de[S.minFilter]),S.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,fe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Vt||S.minFilter!==bs&&S.minFilter!==In||S.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ke(E,S){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",w));const j=S.source;let ee=d.get(j);ee===void 0&&(ee={},d.set(j,ee));const $=B(S);if($!==E.__cacheKey){ee[$]===void 0&&(ee[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[$].usedTimes++;const xe=ee[E.__cacheKey];xe!==void 0&&(ee[E.__cacheKey].usedTimes--,xe.usedTimes===0&&b(S)),E.__cacheKey=$,E.__webglTexture=ee[$].texture}return k}function Z(E,S,k){let j=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=s.TEXTURE_3D);const ee=ke(E,S),$=S.source;t.bindTexture(j,E.__webglTexture,s.TEXTURE0+k);const xe=n.get($);if($.version!==xe.__version||ee===!0){t.activeTexture(s.TEXTURE0+k);const ge=it.getPrimaries(it.workingColorSpace),Me=S.colorSpace===Yn?null:it.getPrimaries(S.colorSpace),Ke=S.colorSpace===Yn||ge===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ae=v(S.image,!1,i.maxTextureSize);ae=ve(S,ae);const Ae=r.convert(S.format,S.colorSpace),ze=r.convert(S.type);let He=y(S.internalFormat,Ae,ze,S.colorSpace,S.isVideoTexture);Ie(j,S);let Re;const tt=S.mipmaps,Ze=S.isVideoTexture!==!0,gt=xe.__version===void 0||ee===!0,U=$.dataReady,Se=P(S,ae);if(S.isDepthTexture)He=_(S.format===$i,S.type),gt&&(Ze?t.texStorage2D(s.TEXTURE_2D,1,He,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,He,ae.width,ae.height,0,Ae,ze,null));else if(S.isDataTexture)if(tt.length>0){Ze&&gt&&t.texStorage2D(s.TEXTURE_2D,Se,He,tt[0].width,tt[0].height);for(let J=0,ne=tt.length;J<ne;J++)Re=tt[J],Ze?U&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Re.width,Re.height,Ae,ze,Re.data):t.texImage2D(s.TEXTURE_2D,J,He,Re.width,Re.height,0,Ae,ze,Re.data);S.generateMipmaps=!1}else Ze?(gt&&t.texStorage2D(s.TEXTURE_2D,Se,He,ae.width,ae.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,Ae,ze,ae.data)):t.texImage2D(s.TEXTURE_2D,0,He,ae.width,ae.height,0,Ae,ze,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ze&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,He,tt[0].width,tt[0].height,ae.depth);for(let J=0,ne=tt.length;J<ne;J++)if(Re=tt[J],S.format!==sn)if(Ae!==null)if(Ze){if(U)if(S.layerUpdates.size>0){const we=bc(Re.width,Re.height,S.format,S.type);for(const Te of S.layerUpdates){const Ye=Re.data.subarray(Te*we/Re.data.BYTES_PER_ELEMENT,(Te+1)*we/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,Te,Re.width,Re.height,1,Ae,Ye)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Re.width,Re.height,ae.depth,Ae,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,He,Re.width,Re.height,ae.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Re.width,Re.height,ae.depth,Ae,ze,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,J,He,Re.width,Re.height,ae.depth,0,Ae,ze,Re.data)}else{Ze&&gt&&t.texStorage2D(s.TEXTURE_2D,Se,He,tt[0].width,tt[0].height);for(let J=0,ne=tt.length;J<ne;J++)Re=tt[J],S.format!==sn?Ae!==null?Ze?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,J,He,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?U&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Re.width,Re.height,Ae,ze,Re.data):t.texImage2D(s.TEXTURE_2D,J,He,Re.width,Re.height,0,Ae,ze,Re.data)}else if(S.isDataArrayTexture)if(Ze){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,He,ae.width,ae.height,ae.depth),U)if(S.layerUpdates.size>0){const J=bc(ae.width,ae.height,S.format,S.type);for(const ne of S.layerUpdates){const we=ae.data.subarray(ne*J/ae.data.BYTES_PER_ELEMENT,(ne+1)*J/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,Ae,ze,we)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ae,ze,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,ae.width,ae.height,ae.depth,0,Ae,ze,ae.data);else if(S.isData3DTexture)Ze?(gt&&t.texStorage3D(s.TEXTURE_3D,Se,He,ae.width,ae.height,ae.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ae,ze,ae.data)):t.texImage3D(s.TEXTURE_3D,0,He,ae.width,ae.height,ae.depth,0,Ae,ze,ae.data);else if(S.isFramebufferTexture){if(gt)if(Ze)t.texStorage2D(s.TEXTURE_2D,Se,He,ae.width,ae.height);else{let J=ae.width,ne=ae.height;for(let we=0;we<Se;we++)t.texImage2D(s.TEXTURE_2D,we,He,J,ne,0,Ae,ze,null),J>>=1,ne>>=1}}else if(tt.length>0){if(Ze&&gt){const J=se(tt[0]);t.texStorage2D(s.TEXTURE_2D,Se,He,J.width,J.height)}for(let J=0,ne=tt.length;J<ne;J++)Re=tt[J],Ze?U&&t.texSubImage2D(s.TEXTURE_2D,J,0,0,Ae,ze,Re):t.texImage2D(s.TEXTURE_2D,J,He,Ae,ze,Re);S.generateMipmaps=!1}else if(Ze){if(gt){const J=se(ae);t.texStorage2D(s.TEXTURE_2D,Se,He,J.width,J.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,ze,ae)}else t.texImage2D(s.TEXTURE_2D,0,He,Ae,ze,ae);g(S)&&p(j),xe.__version=$.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ce(E,S,k){if(S.image.length!==6)return;const j=ke(E,S),ee=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+k);const $=n.get(ee);if(ee.version!==$.__version||j===!0){t.activeTexture(s.TEXTURE0+k);const xe=it.getPrimaries(it.workingColorSpace),ge=S.colorSpace===Yn?null:it.getPrimaries(S.colorSpace),Me=S.colorSpace===Yn||xe===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ke=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,Ae=[];for(let ne=0;ne<6;ne++)!Ke&&!ae?Ae[ne]=v(S.image[ne],!0,i.maxCubemapSize):Ae[ne]=ae?S.image[ne].image:S.image[ne],Ae[ne]=ve(S,Ae[ne]);const ze=Ae[0],He=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),tt=y(S.internalFormat,He,Re,S.colorSpace),Ze=S.isVideoTexture!==!0,gt=$.__version===void 0||j===!0,U=ee.dataReady;let Se=P(S,ze);Ie(s.TEXTURE_CUBE_MAP,S);let J;if(Ke){Ze&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,tt,ze.width,ze.height);for(let ne=0;ne<6;ne++){J=Ae[ne].mipmaps;for(let we=0;we<J.length;we++){const Te=J[we];S.format!==sn?He!==null?Ze?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,Te.width,Te.height,He,Te.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,tt,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,Te.width,Te.height,He,Re,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,tt,Te.width,Te.height,0,He,Re,Te.data)}}}else{if(J=S.mipmaps,Ze&&gt){J.length>0&&Se++;const ne=se(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,tt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ae[ne].width,Ae[ne].height,He,Re,Ae[ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,tt,Ae[ne].width,Ae[ne].height,0,He,Re,Ae[ne].data);for(let we=0;we<J.length;we++){const Ye=J[we].image[ne].image;Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,Ye.width,Ye.height,He,Re,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,tt,Ye.width,Ye.height,0,He,Re,Ye.data)}}else{Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,He,Re,Ae[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,tt,He,Re,Ae[ne]);for(let we=0;we<J.length;we++){const Te=J[we];Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,He,Re,Te.image[ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,tt,He,Re,Te.image[ne])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),$.__version=ee.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ye(E,S,k,j,ee,$){const xe=r.convert(k.format,k.colorSpace),ge=r.convert(k.type),Me=y(k.internalFormat,xe,ge,k.colorSpace),Ke=n.get(S),ae=n.get(k);if(ae.__renderTarget=S,!Ke.__hasExternalTextures){const Ae=Math.max(1,S.width>>$),ze=Math.max(1,S.height>>$);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,Me,Ae,ze,S.depth,0,xe,ge,null):t.texImage2D(ee,$,Me,Ae,ze,0,xe,ge,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),me(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,ee,ae.__webglTexture,0,te(S)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,ee,ae.__webglTexture,$),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(E,S,k){if(s.bindRenderbuffer(s.RENDERBUFFER,E),S.depthBuffer){const j=S.depthTexture,ee=j&&j.isDepthTexture?j.type:null,$=_(S.stencilBuffer,ee),xe=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=te(S);me(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge,$,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge,$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,E)}else{const j=S.textures;for(let ee=0;ee<j.length;ee++){const $=j[ee],xe=r.convert($.format,$.colorSpace),ge=r.convert($.type),Me=y($.internalFormat,xe,ge,$.colorSpace),Ke=te(S);k&&me(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,Me,S.width,S.height):me(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke,Me,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Me,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(E,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Q(S.depthTexture,0);const ee=j.__webglTexture,$=te(S);if(S.depthTexture.format===Wi)me(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(S.depthTexture.format===$i)me(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function qe(E){const S=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=j}if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");De(S.__webglFramebuffer,E)}else if(k){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=s.createRenderbuffer(),le(S.__webglDepthbuffer[j],E,!1);else{const ee=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,$)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),le(S.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(E,S,k){const j=n.get(E);S!==void 0&&ye(j.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&qe(E)}function Ge(E){const S=E.texture,k=n.get(E),j=n.get(S);E.addEventListener("dispose",R);const ee=E.textures,$=E.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=S.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ge]=[];for(let Me=0;Me<S.mipmaps.length;Me++)k.__webglFramebuffer[ge][Me]=s.createFramebuffer()}else k.__webglFramebuffer[ge]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ge=0;ge<S.mipmaps.length;ge++)k.__webglFramebuffer[ge]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ge=0,Me=ee.length;ge<Me;ge++){const Ke=n.get(ee[ge]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&me(E)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ge=0;ge<ee.length;ge++){const Me=ee[ge];k.__webglColorRenderbuffer[ge]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[ge]);const Ke=r.convert(Me.format,Me.colorSpace),ae=r.convert(Me.type),Ae=y(Me.internalFormat,Ke,ae,Me.colorSpace,E.isXRRenderTarget===!0),ze=te(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,Ae,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,k.__webglColorRenderbuffer[ge])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),le(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,S);for(let ge=0;ge<6;ge++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)ye(k.__webglFramebuffer[ge][Me],E,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Me);else ye(k.__webglFramebuffer[ge],E,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ge=0,Me=ee.length;ge<Me;ge++){const Ke=ee[ge],ae=n.get(Ke);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),Ie(s.TEXTURE_2D,Ke),ye(k.__webglFramebuffer,E,Ke,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,0),g(Ke)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ge=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ge,j.__webglTexture),Ie(ge,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)ye(k.__webglFramebuffer[Me],E,S,s.COLOR_ATTACHMENT0,ge,Me);else ye(k.__webglFramebuffer,E,S,s.COLOR_ATTACHMENT0,ge,0);g(S)&&p(ge),t.unbindTexture()}E.depthBuffer&&qe(E)}function ie(E){const S=E.textures;for(let k=0,j=S.length;k<j;k++){const ee=S[k];if(g(ee)){const $=x(E),xe=n.get(ee).__webglTexture;t.bindTexture($,xe),p($),t.unbindTexture()}}}const G=[],A=[];function ue(E){if(E.samples>0){if(me(E)===!1){const S=E.textures,k=E.width,j=E.height;let ee=s.COLOR_BUFFER_BIT;const $=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(E),ge=S.length>1;if(ge)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),ge){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const Ke=n.get(S[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,k,j,0,0,k,j,ee,s.NEAREST),l===!0&&(G.length=0,A.length=0,G.push(s.COLOR_ATTACHMENT0+Me),E.depthBuffer&&E.resolveDepthBuffer===!1&&(G.push($),A.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,xe.__webglColorRenderbuffer[Me]);const Ke=n.get(S[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,Ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const S=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function te(E){return Math.min(i.maxSamples,E.samples)}function me(E){const S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Y(E){const S=o.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function ve(E,S){const k=E.colorSpace,j=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Wt&&k!==Yn&&(it.getTransfer(k)===mt?(j!==sn||ee!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function se(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Pe,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=me}function zv(s,e){function t(n,i=Yn){let r;const o=it.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===qa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return s.BYTE;if(n===vh)return s.SHORT;if(n===Ds)return s.UNSIGNED_SHORT;if(n===Xa)return s.INT;if(n===mi)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===Gs)return s.HALF_FLOAT;if(n===yh)return s.ALPHA;if(n===xh)return s.RGB;if(n===sn)return s.RGBA;if(n===Mh)return s.LUMINANCE;if(n===Sh)return s.LUMINANCE_ALPHA;if(n===Wi)return s.DEPTH_COMPONENT;if(n===$i)return s.DEPTH_STENCIL;if(n===ja)return s.RED;if(n===Ka)return s.RED_INTEGER;if(n===bh)return s.RG;if(n===Za)return s.RG_INTEGER;if(n===$a)return s.RGBA_INTEGER;if(n===Dr||n===Nr||n===Ur||n===Fr)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===oa||n===aa||n===la)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===ha||n===ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===ha)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===_a||n===ya||n===xa||n===Ma||n===Sa||n===ba||n===Ta||n===wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===da)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ba)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ta)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Or||n===Ea||n===Aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Or)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Th||n===Pa||n===Ra||n===Ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Or)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`;class Vv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Rt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new On({vertexShader:Gv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wv extends is{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const v=new Vv,g=t.getContextAttributes();let p=null,x=null;const y=[],_=[],P=new oe;let w=null;const R=new Gt;R.viewport=new ct;const L=new Gt;L.viewport=new ct;const b=[R,L],M=new ep;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=y[Z];return ce===void 0&&(ce=new Ao,y[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=y[Z];return ce===void 0&&(ce=new Ao,y[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=y[Z];return ce===void 0&&(ce=new Ao,y[Z]=ce),ce.getHandSpace()};function N(Z){const ce=_.indexOf(Z.inputSource);if(ce===-1)return;const ye=y[ce];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,c||o),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<y.length;Z++){const ce=_[Z];ce!==null&&(_[Z]=null,y[Z].disconnect(ce))}D=null,z=null,v.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,x=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",B),i.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,le=null,De=null;g.depth&&(De=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=g.stencil?$i:Wi,le=g.stencil?Zi:mi);const qe={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new gi(d.textureWidth,d.textureHeight,{format:sn,type:Fn,depthTexture:new Gh(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new gi(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(Z){for(let ce=0;ce<Z.removed.length;ce++){const ye=Z.removed[ce],le=_.indexOf(ye);le>=0&&(_[le]=null,y[le].disconnect(ye))}for(let ce=0;ce<Z.added.length;ce++){const ye=Z.added[ce];let le=_.indexOf(ye);if(le===-1){for(let qe=0;qe<y.length;qe++)if(qe>=_.length){_.push(ye),le=qe;break}else if(_[qe]===null){_[qe]=ye,le=qe;break}if(le===-1)break}const De=y[le];De&&De.connect(ye)}}const W=new C,K=new C;function H(Z,ce,ye){W.setFromMatrixPosition(ce.matrixWorld),K.setFromMatrixPosition(ye.matrixWorld);const le=W.distanceTo(K),De=ce.projectionMatrix.elements,qe=ye.projectionMatrix.elements,Pe=De[14]/(De[10]-1),Ge=De[14]/(De[10]+1),ie=(De[9]+1)/De[5],G=(De[9]-1)/De[5],A=(De[8]-1)/De[0],ue=(qe[8]+1)/qe[0],te=Pe*A,me=Pe*ue,Y=le/(-A+ue),ve=Y*-A;if(ce.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ve),Z.translateZ(Y),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),De[10]===-1)Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const se=Pe+Y,E=Ge+Y,S=te-ve,k=me+(le-ve),j=ie*Ge/E*se,ee=G*Ge/E*se;Z.projectionMatrix.makePerspective(S,k,j,ee,se,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function re(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ce=Z.near,ye=Z.far;v.texture!==null&&(v.depthNear>0&&(ce=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),M.near=L.near=R.near=ce,M.far=L.far=R.far=ye,(D!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,z=M.far),R.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,M.layers.mask=R.layers.mask|L.layers.mask;const le=Z.parent,De=M.cameras;re(M,le);for(let qe=0;qe<De.length;qe++)re(De[qe],le);De.length===2?H(M,R,L):M.projectionMatrix.copy(R.projectionMatrix),de(Z,M,le)};function de(Z,ce,ye){ye===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ji*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let fe=null;function Ie(Z,ce){if(h=ce.getViewerPose(c||o),m=ce,h!==null){const ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let le=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,le=!0);for(let Pe=0;Pe<ye.length;Pe++){const Ge=ye[Pe];let ie=null;if(f!==null)ie=f.getViewport(Ge);else{const A=u.getViewSubImage(d,Ge);ie=A.viewport,Pe===0&&(e.setRenderTargetTextures(x,A.colorTexture,d.ignoreDepthValues?void 0:A.depthStencilTexture),e.setRenderTarget(x))}let G=b[Pe];G===void 0&&(G=new Gt,G.layers.enable(Pe),G.viewport=new ct,b[Pe]=G),G.matrix.fromArray(Ge.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Ge.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ie.x,ie.y,ie.width,ie.height),Pe===0&&(M.matrix.copy(G.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),le===!0&&M.cameras.push(G)}const De=i.enabledFeatures;if(De&&De.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Pe=u.getDepthInformation(ye[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,i.renderState)}}for(let ye=0;ye<y.length;ye++){const le=_[ye],De=y[ye];le!==null&&De!==void 0&&De.update(le,ce,c||o)}fe&&fe(Z,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}const ke=new Jh;ke.setAnimationLoop(Ie),this.setAnimationLoop=function(Z){fe=Z},this.dispose=function(){}}}const ai=new _n,Xv=new Xe;function qv(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Dh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ht&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ht&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,ai.copy(_),ai.x*=-1,ai.y*=-1,ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),g.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(ai)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yv(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=i[x.id];_===void 0&&(m(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",g));const P=y.program;n.updateUBOMapping(x,P);const w=e.render.frame;r[x.id]!==w&&(d(x),r[x.id]=w)}function h(x){const y=u();x.__bindingPointIndex=y;const _=s.createBuffer(),P=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],_=x.uniforms,P=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,R=_.length;w<R;w++){const L=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,M=L.length;b<M;b++){const D=L[b];if(f(D,w,b,P)===!0){const z=D.__offset,N=Array.isArray(D.value)?D.value:[D.value];let B=0;for(let Q=0;Q<N.length;Q++){const W=N[Q],K=v(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,z+B,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,y,_,P){const w=x.value,R=y+"_"+_;if(P[R]===void 0)return typeof w=="number"||typeof w=="boolean"?P[R]=w:P[R]=w.clone(),!0;{const L=P[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return P[R]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function m(x){const y=x.uniforms;let _=0;const P=16;for(let R=0,L=y.length;R<L;R++){const b=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,D=b.length;M<D;M++){const z=b[M],N=Array.isArray(z.value)?z.value:[z.value];for(let B=0,Q=N.length;B<Q;B++){const W=N[B],K=v(W),H=_%P,re=H%K.boundary,de=H+re;_+=re,de!==0&&P-de<K.storage&&(_+=P-de),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=K.storage}}}const w=_%P;return w>0&&(_+=P-w),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class jv{constructor(e={}){const{canvas:t=vd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ot,this.toneMapping=Zn,this.toneMappingExposure=1;const _=this;let P=!1,w=0,R=0,L=null,b=-1,M=null;const D=new ct,z=new ct;let N=null;const B=new Ee(0);let Q=0,W=t.width,K=t.height,H=1,re=null,de=null;const fe=new ct(0,0,W,K),Ie=new ct(0,0,W,K);let ke=!1;const Z=new il;let ce=!1,ye=!1;this.transmissionResolutionScale=1;const le=new Xe,De=new Xe,qe=new C,Pe=new ct,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function G(){return L===null?H:1}let A=n;function ue(T,F){return t.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wa}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Te,!1),A===null){const F="webgl2";if(A=ue(F,T),A===null)throw ue(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let te,me,Y,ve,se,E,S,k,j,ee,$,xe,ge,Me,Ke,ae,Ae,ze,He,Re,tt,Ze,gt,U;function Se(){te=new sg(A),te.init(),Ze=new zv(A,te),me=new $0(A,te,e,Ze),Y=new Bv(A,te),me.reverseDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),ve=new ag(A),se=new wv,E=new kv(A,te,Y,se,me,Ze,ve),S=new Q0(_),k=new ig(_),j=new fp(A),gt=new K0(A,j),ee=new rg(A,j,ve,gt),$=new cg(A,ee,j,ve),He=new lg(A,me,E),ae=new J0(se),xe=new Tv(_,S,k,te,me,gt,ae),ge=new qv(_,se),Me=new Av,Ke=new Dv(te),ze=new j0(_,S,k,Y,$,f,l),Ae=new Fv(_,$,me),U=new Yv(A,ve,me,Y),Re=new Z0(A,te,ve),tt=new og(A,te,ve),ve.programs=xe.programs,_.capabilities=me,_.extensions=te,_.properties=se,_.renderLists=Me,_.shadowMap=Ae,_.state=Y,_.info=ve}Se();const J=new Wv(_,A);this.xr=J,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const T=te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(W,K,!1))},this.getSize=function(T){return T.set(W,K)},this.setSize=function(T,F,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,K=F,t.width=Math.floor(T*H),t.height=Math.floor(F*H),X===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(W*H,K*H).floor()},this.setDrawingBufferSize=function(T,F,X){W=T,K=F,H=X,t.width=Math.floor(T*X),t.height=Math.floor(F*X),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(fe)},this.setViewport=function(T,F,X,q){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,F,X,q),Y.viewport(D.copy(fe).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Ie)},this.setScissor=function(T,F,X,q){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,F,X,q),Y.scissor(z.copy(Ie).multiplyScalar(H).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(T){Y.setScissorTest(ke=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){de=T},this.getClearColor=function(T){return T.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,X=!0){let q=0;if(T){let O=!1;if(L!==null){const he=L.texture.format;O=he===$a||he===Za||he===Ka}if(O){const he=L.texture.type,be=he===Fn||he===mi||he===Ds||he===Zi||he===qa||he===Ya,Ce=ze.getClearColor(),Le=ze.getClearAlpha(),Ve=Ce.r,We=Ce.g,Oe=Ce.b;be?(m[0]=Ve,m[1]=We,m[2]=Oe,m[3]=Le,A.clearBufferuiv(A.COLOR,0,m)):(v[0]=Ve,v[1]=We,v[2]=Oe,v[3]=Le,A.clearBufferiv(A.COLOR,0,v))}else q|=A.COLOR_BUFFER_BIT}F&&(q|=A.DEPTH_BUFFER_BIT),X&&(q|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ze.dispose(),Me.dispose(),Ke.dispose(),se.dispose(),S.dispose(),k.dispose(),$.dispose(),gt.dispose(),U.dispose(),xe.dispose(),J.dispose(),J.removeEventListener("sessionstart",gl),J.removeEventListener("sessionend",vl),ei.stop()};function ne(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=ve.autoReset,F=Ae.enabled,X=Ae.autoUpdate,q=Ae.needsUpdate,O=Ae.type;Se(),ve.autoReset=T,Ae.enabled=F,Ae.autoUpdate=X,Ae.needsUpdate=q,Ae.type=O}function Te(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ye(T){const F=T.target;F.removeEventListener("dispose",Ye),St(F)}function St(T){Ut(T),se.remove(T)}function Ut(T){const F=se.get(T).programs;F!==void 0&&(F.forEach(function(X){xe.releaseProgram(X)}),T.isShaderMaterial&&xe.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,q,O,he){F===null&&(F=Ge);const be=O.isMesh&&O.matrixWorld.determinant()<0,Ce=ou(T,F,X,q,O);Y.setMaterial(q,be);let Le=X.index,Ve=1;if(q.wireframe===!0){if(Le=ee.getWireframeAttribute(X),Le===void 0)return;Ve=2}const We=X.drawRange,Oe=X.attributes.position;let st=We.start*Ve,ht=(We.start+We.count)*Ve;he!==null&&(st=Math.max(st,he.start*Ve),ht=Math.min(ht,(he.start+he.count)*Ve)),Le!==null?(st=Math.max(st,0),ht=Math.min(ht,Le.count)):Oe!=null&&(st=Math.max(st,0),ht=Math.min(ht,Oe.count));const wt=ht-st;if(wt<0||wt===1/0)return;gt.setup(O,q,Ce,X,Le);let bt,at=Re;if(Le!==null&&(bt=j.get(Le),at=tt,at.setIndex(bt)),O.isMesh)q.wireframe===!0?(Y.setLineWidth(q.wireframeLinewidth*G()),at.setMode(A.LINES)):at.setMode(A.TRIANGLES);else if(O.isLine){let Be=q.linewidth;Be===void 0&&(Be=1),Y.setLineWidth(Be*G()),O.isLineSegments?at.setMode(A.LINES):O.isLineLoop?at.setMode(A.LINE_LOOP):at.setMode(A.LINE_STRIP)}else O.isPoints?at.setMode(A.POINTS):O.isSprite&&at.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)hi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))at.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Be=O._multiDrawStarts,Nt=O._multiDrawCounts,ut=O._multiDrawCount,an=Le?j.get(Le).bytesPerElement:1,_i=se.get(q).currentProgram.getUniforms();for(let Yt=0;Yt<ut;Yt++)_i.setValue(A,"_gl_DrawID",Yt),at.render(Be[Yt]/an,Nt[Yt])}else if(O.isInstancedMesh)at.renderInstances(st,wt,O.count);else if(X.isInstancedBufferGeometry){const Be=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Nt=Math.min(X.instanceCount,Be);at.renderInstances(st,wt,Nt)}else at.render(st,wt)};function dt(T,F,X){T.transparent===!0&&T.side===qt&&T.forceSinglePass===!1?(T.side=Ht,T.needsUpdate=!0,qs(T,F,X),T.side=Un,T.needsUpdate=!0,qs(T,F,X),T.side=qt):qs(T,F,X)}this.compile=function(T,F,X=null){X===null&&(X=T),p=Ke.get(X),p.init(F),y.push(p),X.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==X&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const q=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const he=O.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){const Ce=he[be];dt(Ce,X,O),q.add(Ce)}else dt(he,X,O),q.add(he)}),p=y.pop(),q},this.compileAsync=function(T,F,X=null){const q=this.compile(T,F,X);return new Promise(O=>{function he(){if(q.forEach(function(be){se.get(be).currentProgram.isReady()&&q.delete(be)}),q.size===0){O(T);return}setTimeout(he,10)}te.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let on=null;function Sn(T){on&&on(T)}function gl(){ei.stop()}function vl(){ei.start()}const ei=new Jh;ei.setAnimationLoop(Sn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(T){on=T,J.setAnimationLoop(T),T===null?ei.stop():ei.start()},J.addEventListener("sessionstart",gl),J.addEventListener("sessionend",vl),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(F),F=J.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,L),p=Ke.get(T,y.length),p.init(F),y.push(p),De.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(De),ye=this.localClippingEnabled,ce=ae.init(this.clippingPlanes,ye),g=Me.get(T,x.length),g.init(),x.push(g),J.enabled===!0&&J.isPresenting===!0){const he=_.xr.getDepthSensingMesh();he!==null&&so(he,F,-1/0,_.sortObjects)}so(T,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(re,de),ie=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ie&&ze.addToRenderList(g,T),this.info.render.frame++,ce===!0&&ae.beginShadows();const X=p.state.shadowsArray;Ae.render(X,T,F),ce===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const he=F.cameras;if(O.length>0)for(let be=0,Ce=he.length;be<Ce;be++){const Le=he[be];yl(q,O,T,Le)}ie&&ze.render(T);for(let be=0,Ce=he.length;be<Ce;be++){const Le=he[be];_l(g,T,Le,Le.viewport)}}else O.length>0&&yl(q,O,T,F),ie&&ze.render(T),_l(g,T,F);L!==null&&R===0&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(_,T,F),gt.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],ce===!0&&ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function so(T,F,X,q){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){q&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(De);const be=$.update(T),Ce=T.material;Ce.visible&&g.push(T,be,Ce,X,Pe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){const be=$.update(T),Ce=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Pe.copy(be.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(De)),Array.isArray(Ce)){const Le=be.groups;for(let Ve=0,We=Le.length;Ve<We;Ve++){const Oe=Le[Ve],st=Ce[Oe.materialIndex];st&&st.visible&&g.push(T,be,st,X,Pe.z,Oe)}}else Ce.visible&&g.push(T,be,Ce,X,Pe.z,null)}}const he=T.children;for(let be=0,Ce=he.length;be<Ce;be++)so(he[be],F,X,q)}function _l(T,F,X,q){const O=T.opaque,he=T.transmissive,be=T.transparent;p.setupLightsView(X),ce===!0&&ae.setGlobalState(_.clippingPlanes,X),q&&Y.viewport(D.copy(q)),O.length>0&&Xs(O,F,X),he.length>0&&Xs(he,F,X),be.length>0&&Xs(be,F,X),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function yl(T,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new gi(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Gs:Fn,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const he=p.state.transmissionRenderTarget[q.id],be=q.viewport||D;he.setSize(be.z*_.transmissionResolutionScale,be.w*_.transmissionResolutionScale);const Ce=_.getRenderTarget();_.setRenderTarget(he),_.getClearColor(B),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),ie&&ze.render(X);const Le=_.toneMapping;_.toneMapping=Zn;const Ve=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ce===!0&&ae.setGlobalState(_.clippingPlanes,q),Xs(T,X,q),E.updateMultisampleRenderTarget(he),E.updateRenderTargetMipmap(he),te.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Oe=0,st=F.length;Oe<st;Oe++){const ht=F[Oe],wt=ht.object,bt=ht.geometry,at=ht.material,Be=ht.group;if(at.side===qt&&wt.layers.test(q.layers)){const Nt=at.side;at.side=Ht,at.needsUpdate=!0,xl(wt,X,q,bt,at,Be),at.side=Nt,at.needsUpdate=!0,We=!0}}We===!0&&(E.updateMultisampleRenderTarget(he),E.updateRenderTargetMipmap(he))}_.setRenderTarget(Ce),_.setClearColor(B,Q),Ve!==void 0&&(q.viewport=Ve),_.toneMapping=Le}function Xs(T,F,X){const q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,he=T.length;O<he;O++){const be=T[O],Ce=be.object,Le=be.geometry,Ve=q===null?be.material:q,We=be.group;Ce.layers.test(X.layers)&&xl(Ce,F,X,Le,Ve,We)}}function xl(T,F,X,q,O,he){T.onBeforeRender(_,F,X,q,O,he),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(_,F,X,q,T,he),O.transparent===!0&&O.side===qt&&O.forceSinglePass===!1?(O.side=Ht,O.needsUpdate=!0,_.renderBufferDirect(X,F,q,O,T,he),O.side=Un,O.needsUpdate=!0,_.renderBufferDirect(X,F,q,O,T,he),O.side=qt):_.renderBufferDirect(X,F,q,O,T,he),T.onAfterRender(_,F,X,q,O,he)}function qs(T,F,X){F.isScene!==!0&&(F=Ge);const q=se.get(T),O=p.state.lights,he=p.state.shadowsArray,be=O.state.version,Ce=xe.getParameters(T,O.state,he,F,X),Le=xe.getProgramCacheKey(Ce);let Ve=q.programs;q.environment=T.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(T.isMeshStandardMaterial?k:S).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",Ye),Ve=new Map,q.programs=Ve);let We=Ve.get(Le);if(We!==void 0){if(q.currentProgram===We&&q.lightsStateVersion===be)return Sl(T,Ce),We}else Ce.uniforms=xe.getUniforms(T),T.onBeforeCompile(Ce,_),We=xe.acquireProgram(Ce,Le),Ve.set(Le,We),q.uniforms=Ce.uniforms;const Oe=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=ae.uniform),Sl(T,Ce),q.needsLights=lu(T),q.lightsStateVersion=be,q.needsLights&&(Oe.ambientLightColor.value=O.state.ambient,Oe.lightProbe.value=O.state.probe,Oe.directionalLights.value=O.state.directional,Oe.directionalLightShadows.value=O.state.directionalShadow,Oe.spotLights.value=O.state.spot,Oe.spotLightShadows.value=O.state.spotShadow,Oe.rectAreaLights.value=O.state.rectArea,Oe.ltc_1.value=O.state.rectAreaLTC1,Oe.ltc_2.value=O.state.rectAreaLTC2,Oe.pointLights.value=O.state.point,Oe.pointLightShadows.value=O.state.pointShadow,Oe.hemisphereLights.value=O.state.hemi,Oe.directionalShadowMap.value=O.state.directionalShadowMap,Oe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Oe.spotShadowMap.value=O.state.spotShadowMap,Oe.spotLightMatrix.value=O.state.spotLightMatrix,Oe.spotLightMap.value=O.state.spotLightMap,Oe.pointShadowMap.value=O.state.pointShadowMap,Oe.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=We,q.uniformsList=null,We}function Ml(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Br.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Sl(T,F){const X=se.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function ou(T,F,X,q,O){F.isScene!==!0&&(F=Ge),E.resetTextureUnits();const he=F.fog,be=q.isMeshStandardMaterial?F.environment:null,Ce=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Wt,Le=(q.isMeshStandardMaterial?k:S).get(q.envMap||be),Ve=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,We=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Oe=!!X.morphAttributes.position,st=!!X.morphAttributes.normal,ht=!!X.morphAttributes.color;let wt=Zn;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(wt=_.toneMapping);const bt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,at=bt!==void 0?bt.length:0,Be=se.get(q),Nt=p.state.lights;if(ce===!0&&(ye===!0||T!==M)){const Bt=T===M&&q.id===b;ae.setState(q,T,Bt)}let ut=!1;q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Nt.state.version||Be.outputColorSpace!==Ce||O.isBatchedMesh&&Be.batching===!1||!O.isBatchedMesh&&Be.batching===!0||O.isBatchedMesh&&Be.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Be.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Be.instancing===!1||!O.isInstancedMesh&&Be.instancing===!0||O.isSkinnedMesh&&Be.skinning===!1||!O.isSkinnedMesh&&Be.skinning===!0||O.isInstancedMesh&&Be.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Be.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Be.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Be.instancingMorph===!1&&O.morphTexture!==null||Be.envMap!==Le||q.fog===!0&&Be.fog!==he||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ae.numPlanes||Be.numIntersection!==ae.numIntersection)||Be.vertexAlphas!==Ve||Be.vertexTangents!==We||Be.morphTargets!==Oe||Be.morphNormals!==st||Be.morphColors!==ht||Be.toneMapping!==wt||Be.morphTargetsCount!==at)&&(ut=!0):(ut=!0,Be.__version=q.version);let an=Be.currentProgram;ut===!0&&(an=qs(q,F,O));let _i=!1,Yt=!1,cs=!1;const _t=an.getUniforms(),$t=Be.uniforms;if(Y.useProgram(an.program)&&(_i=!0,Yt=!0,cs=!0),q.id!==b&&(b=q.id,Yt=!0),_i||M!==T){Y.buffers.depth.getReversed()?(le.copy(T.projectionMatrix),yd(le),xd(le),_t.setValue(A,"projectionMatrix",le)):_t.setValue(A,"projectionMatrix",T.projectionMatrix),_t.setValue(A,"viewMatrix",T.matrixWorldInverse);const Xt=_t.map.cameraPosition;Xt!==void 0&&Xt.setValue(A,qe.setFromMatrixPosition(T.matrixWorld)),me.logarithmicDepthBuffer&&_t.setValue(A,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_t.setValue(A,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Yt=!0,cs=!0)}if(O.isSkinnedMesh){_t.setOptional(A,O,"bindMatrix"),_t.setOptional(A,O,"bindMatrixInverse");const Bt=O.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(A,"boneTexture",Bt.boneTexture,E))}O.isBatchedMesh&&(_t.setOptional(A,O,"batchingTexture"),_t.setValue(A,"batchingTexture",O._matricesTexture,E),_t.setOptional(A,O,"batchingIdTexture"),_t.setValue(A,"batchingIdTexture",O._indirectTexture,E),_t.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&_t.setValue(A,"batchingColorTexture",O._colorsTexture,E));const Jt=X.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&He.update(O,X,an),(Yt||Be.receiveShadow!==O.receiveShadow)&&(Be.receiveShadow=O.receiveShadow,_t.setValue(A,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&($t.envMap.value=Le,$t.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&($t.envMapIntensity.value=F.environmentIntensity),Yt&&(_t.setValue(A,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&au($t,cs),he&&q.fog===!0&&ge.refreshFogUniforms($t,he),ge.refreshMaterialUniforms($t,q,H,K,p.state.transmissionRenderTarget[T.id]),Br.upload(A,Ml(Be),$t,E)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Br.upload(A,Ml(Be),$t,E),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_t.setValue(A,"center",O.center),_t.setValue(A,"modelViewMatrix",O.modelViewMatrix),_t.setValue(A,"normalMatrix",O.normalMatrix),_t.setValue(A,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Bt=q.uniformsGroups;for(let Xt=0,ro=Bt.length;Xt<ro;Xt++){const ti=Bt[Xt];U.update(ti,an),U.bind(ti,an)}}return an}function au(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function lu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,F,X){se.get(T.texture).__webglTexture=F,se.get(T.depthTexture).__webglTexture=X;const q=se.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const X=se.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const cu=A.createFramebuffer();this.setRenderTarget=function(T,F=0,X=0){L=T,w=F,R=X;let q=!0,O=null,he=!1,be=!1;if(T){const Le=se.get(T);if(Le.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(A.FRAMEBUFFER,null),q=!1;else if(Le.__webglFramebuffer===void 0)E.setupRenderTarget(T);else if(Le.__hasExternalTextures)E.rebindTextures(T,se.get(T.texture).__webglTexture,se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Oe=T.depthTexture;if(Le.__boundDepthTexture!==Oe){if(Oe!==null&&se.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(T)}}const Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(be=!0);const We=se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[F])?O=We[F][X]:O=We[F],he=!0):T.samples>0&&E.useMultisampledRTT(T)===!1?O=se.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?O=We[X]:O=We,D.copy(T.viewport),z.copy(T.scissor),N=T.scissorTest}else D.copy(fe).multiplyScalar(H).floor(),z.copy(Ie).multiplyScalar(H).floor(),N=ke;if(X!==0&&(O=cu),Y.bindFramebuffer(A.FRAMEBUFFER,O)&&q&&Y.drawBuffers(T,O),Y.viewport(D),Y.scissor(z),Y.setScissorTest(N),he){const Le=se.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,Le.__webglTexture,X)}else if(be){const Le=se.get(T.texture),Ve=F;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Le.__webglTexture,X,Ve)}else if(T!==null&&X!==0){const Le=se.get(T.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Le.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(T,F,X,q,O,he,be){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce){Y.bindFramebuffer(A.FRAMEBUFFER,Ce);try{const Le=T.texture,Ve=Le.format,We=Le.type;if(!me.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-q&&X>=0&&X<=T.height-O&&A.readPixels(F,X,q,O,Ze.convert(Ve),Ze.convert(We),he)}finally{const Le=L!==null?se.get(L).__webglFramebuffer:null;Y.bindFramebuffer(A.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,q,O,he,be){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce){const Le=T.texture,Ve=Le.format,We=Le.type;if(!me.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-q&&X>=0&&X<=T.height-O){Y.bindFramebuffer(A.FRAMEBUFFER,Ce);const Oe=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Oe),A.bufferData(A.PIXEL_PACK_BUFFER,he.byteLength,A.STREAM_READ),A.readPixels(F,X,q,O,Ze.convert(Ve),Ze.convert(We),0);const st=L!==null?se.get(L).__webglFramebuffer:null;Y.bindFramebuffer(A.FRAMEBUFFER,st);const ht=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await _d(A,ht,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Oe),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,he),A.deleteBuffer(Oe),A.deleteSync(ht),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,X=0){T.isTexture!==!0&&(hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const q=Math.pow(2,-X),O=Math.floor(T.image.width*q),he=Math.floor(T.image.height*q),be=F!==null?F.x:0,Ce=F!==null?F.y:0;E.setTexture2D(T,0),A.copyTexSubImage2D(A.TEXTURE_2D,X,0,0,be,Ce,O,he),Y.unbindTexture()};const hu=A.createFramebuffer(),uu=A.createFramebuffer();this.copyTextureToTexture=function(T,F,X=null,q=null,O=0,he=null){T.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],F=arguments[2],he=arguments[3]||0,X=null),he===null&&(O!==0?(hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=O,O=0):he=0);let be,Ce,Le,Ve,We,Oe,st,ht,wt;const bt=T.isCompressedTexture?T.mipmaps[he]:T.image;if(X!==null)be=X.max.x-X.min.x,Ce=X.max.y-X.min.y,Le=X.isBox3?X.max.z-X.min.z:1,Ve=X.min.x,We=X.min.y,Oe=X.isBox3?X.min.z:0;else{const Jt=Math.pow(2,-O);be=Math.floor(bt.width*Jt),Ce=Math.floor(bt.height*Jt),T.isDataArrayTexture?Le=bt.depth:T.isData3DTexture?Le=Math.floor(bt.depth*Jt):Le=1,Ve=0,We=0,Oe=0}q!==null?(st=q.x,ht=q.y,wt=q.z):(st=0,ht=0,wt=0);const at=Ze.convert(F.format),Be=Ze.convert(F.type);let Nt;F.isData3DTexture?(E.setTexture3D(F,0),Nt=A.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),Nt=A.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),Nt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);const ut=A.getParameter(A.UNPACK_ROW_LENGTH),an=A.getParameter(A.UNPACK_IMAGE_HEIGHT),_i=A.getParameter(A.UNPACK_SKIP_PIXELS),Yt=A.getParameter(A.UNPACK_SKIP_ROWS),cs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,bt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,bt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ve),A.pixelStorei(A.UNPACK_SKIP_ROWS,We),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Oe);const _t=T.isDataArrayTexture||T.isData3DTexture,$t=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const Jt=se.get(T),Bt=se.get(F),Xt=se.get(Jt.__renderTarget),ro=se.get(Bt.__renderTarget);Y.bindFramebuffer(A.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Y.bindFramebuffer(A.DRAW_FRAMEBUFFER,ro.__webglFramebuffer);for(let ti=0;ti<Le;ti++)_t&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,se.get(T).__webglTexture,O,Oe+ti),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,se.get(F).__webglTexture,he,wt+ti)),A.blitFramebuffer(Ve,We,be,Ce,st,ht,be,Ce,A.DEPTH_BUFFER_BIT,A.NEAREST);Y.bindFramebuffer(A.READ_FRAMEBUFFER,null),Y.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||se.has(T)){const Jt=se.get(T),Bt=se.get(F);Y.bindFramebuffer(A.READ_FRAMEBUFFER,hu),Y.bindFramebuffer(A.DRAW_FRAMEBUFFER,uu);for(let Xt=0;Xt<Le;Xt++)_t?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Jt.__webglTexture,O,Oe+Xt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Jt.__webglTexture,O),$t?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Bt.__webglTexture,he,wt+Xt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Bt.__webglTexture,he),O!==0?A.blitFramebuffer(Ve,We,be,Ce,st,ht,be,Ce,A.COLOR_BUFFER_BIT,A.NEAREST):$t?A.copyTexSubImage3D(Nt,he,st,ht,wt+Xt,Ve,We,be,Ce):A.copyTexSubImage2D(Nt,he,st,ht,Ve,We,be,Ce);Y.bindFramebuffer(A.READ_FRAMEBUFFER,null),Y.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else $t?T.isDataTexture||T.isData3DTexture?A.texSubImage3D(Nt,he,st,ht,wt,be,Ce,Le,at,Be,bt.data):F.isCompressedArrayTexture?A.compressedTexSubImage3D(Nt,he,st,ht,wt,be,Ce,Le,at,bt.data):A.texSubImage3D(Nt,he,st,ht,wt,be,Ce,Le,at,Be,bt):T.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,he,st,ht,be,Ce,at,Be,bt.data):T.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,he,st,ht,bt.width,bt.height,at,bt.data):A.texSubImage2D(A.TEXTURE_2D,he,st,ht,be,Ce,at,Be,bt);A.pixelStorei(A.UNPACK_ROW_LENGTH,ut),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,an),A.pixelStorei(A.UNPACK_SKIP_PIXELS,_i),A.pixelStorei(A.UNPACK_SKIP_ROWS,Yt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,cs),he===0&&F.generateMipmaps&&A.generateMipmap(Nt),Y.unbindTexture()},this.copyTextureToTexture3D=function(T,F,X=null,q=null,O=0){return T.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,T=arguments[2],F=arguments[3],O=arguments[4]||0),hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,X,q,O)},this.initRenderTarget=function(T){se.get(T).__webglFramebuffer===void 0&&E.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),Y.unbindTexture()},this.resetState=function(){w=0,R=0,L=null,Y.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function Is(s){let e=s%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Er(s,e,t,n){const i=s.width,r=s.height,a=s.getContext("2d").getImageData(0,0,i,r).data,l=document.createElement("canvas");l.width=i,l.height=r;const c=l.getContext("2d"),h=c.createImageData(i,r),u=h.data,d=(m,v)=>{const g=(m%i+i)%i,p=(v%r+r)%r;return a[(p*i+g)*4]/255};for(let m=0;m<r;m++)for(let v=0;v<i;v++){const g=d(v-1,m-1),p=d(v,m-1),x=d(v+1,m-1),y=d(v-1,m),_=d(v+1,m),P=d(v-1,m+1),w=d(v,m+1),R=d(v+1,m+1),L=(x+2*_+R-(g+2*y+P))*e,b=(P+2*w+R-(g+2*p+x))*e,M=1,D=1/Math.hypot(L,b,M),z=(m*i+v)*4;u[z]=Math.round((-L*D*.5+.5)*255),u[z+1]=Math.round((-b*D*.5+.5)*255),u[z+2]=Math.round((M*D*.5+.5)*255),u[z+3]=255}c.putImageData(h,0,0);const f=new Pt(l);return f.wrapS=yt,f.wrapT=yt,f.repeat.set(t,n),f}let Ar=null;function jc(s,e,t,n){const r=document.createElement("canvas");r.width=512,r.height=512;const o=r.getContext("2d");o.fillStyle=s,o.fillRect(0,0,512,512);const a=Is(n);for(let c=0;c<480;c++){const h=a()*512,u=a()*512,d=8+a()*20;o.fillStyle=a()>.5?e:t,o.globalAlpha=.08+a()*.08;for(const f of[-512,0,512])for(const m of[-512,0,512])h+f+d<0||h+f-d>512||u+m+d<0||u+m-d>512||(o.beginPath(),o.arc(h+f,u+m,d,0,Math.PI*2),o.fill())}o.lineCap="round";for(let c=0;c<9500;c++){const h=a()*512,u=a()*512,d=a()*Math.PI*2,f=3+a()*7,m=(a()-.5)*6;o.lineWidth=1.2+a()*1.4,o.strokeStyle=a()>.45?e:t,o.globalAlpha=.24+a()*.24,o.beginPath(),o.moveTo(h,u),o.quadraticCurveTo(h+Math.cos(d)*f*.5-Math.sin(d)*m,u+Math.sin(d)*f*.5+Math.cos(d)*m,h+Math.cos(d)*f,u+Math.sin(d)*f),o.stroke()}o.globalAlpha=1;const l=new Pt(r);return l.colorSpace=ot,l.wrapS=yt,l.wrapT=yt,l.repeat.set(3.2,3.2),l.anisotropy=4,l}function Kc(s,e,t,n){const r=document.createElement("canvas");r.width=256,r.height=256;const o=r.getContext("2d");o.fillStyle=s,o.fillRect(0,0,256,256);const a=Is(n);for(let c=0;c<4200;c++){const h=a()*256,u=a()*256,d=a()*Math.PI*2,f=2.5+a()*5;o.strokeStyle=a()>.5?e:t,o.globalAlpha=.22,o.lineWidth=1.3,o.beginPath(),o.moveTo(h,u),o.lineTo(h+Math.cos(d)*f,u+Math.sin(d)*f),o.stroke()}o.globalAlpha=1;const l=new Pt(r);return l.colorSpace=ot,l.wrapS=yt,l.wrapT=yt,l.repeat.set(2,2),l}function Hi(){if(Ar)return Ar;const s=512,e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d");t.fillStyle="#7c7c7c",t.fillRect(0,0,s,s);const n=Is(4207);for(let G=0;G<7500;G++){const A=n()*s,ue=n()*s,te=1.6+n()*4.2,me=Math.floor(65+n()*175);t.fillStyle=`rgba(${me},${me},${me},0.46)`,t.beginPath(),t.arc(A,ue,te,0,Math.PI*2),t.fill()}t.lineWidth=1.4;for(let G=0;G<6e3;G++){const A=n()*s,ue=n()*s,te=n()*Math.PI*2,me=4+n()*7,Y=n()>.4?240:35;t.strokeStyle=`rgba(${Y},${Y},${Y},0.36)`,t.beginPath(),t.moveTo(A,ue),t.quadraticCurveTo(A+Math.cos(te+.65)*me*.6,ue+Math.sin(te+.65)*me*.6,A+Math.cos(te)*me,ue+Math.sin(te)*me),t.stroke()}const i=Er(e,2.35,3.2,3.2),r=new Pt(e);r.wrapS=yt,r.wrapT=yt,r.repeat.set(3.2,3.2);const o=document.createElement("canvas");o.width=128,o.height=128;const a=o.getContext("2d");a.fillStyle="#808080",a.fillRect(0,0,128,128);for(let G=0;G<128;G+=3)for(let A=0;A<128;A+=3){const ue=((A+G)%6===0?175:95)+Math.floor((n()-.5)*35);a.fillStyle=`rgb(${ue},${ue},${ue})`,a.fillRect(A,G,2,2)}const l=Er(o,1.15,2.5,2.5),c=jc("#d8a052","#f1c77e","#b57b33",9012),h=jc("#b59c77","#cbb692","#8f7756",9013),u=1024,d=512,f=document.createElement("canvas");f.width=u,f.height=d;const m=f.getContext("2d"),v=m.createLinearGradient(0,0,0,d);v.addColorStop(0,"#8d3c4e"),v.addColorStop(1,"#752d3e"),m.fillStyle=v,m.fillRect(0,0,u,d),m.fillStyle="#af3244",m.beginPath(),m.moveTo(u*.23,0),m.lineTo(u*.44,0),m.quadraticCurveTo(u*.41,d*.55,u*.34,d),m.lineTo(u*.22,d),m.closePath(),m.fill(),m.fillStyle="#3d111c",m.beginPath(),m.moveTo(u*.36,d*.48),m.quadraticCurveTo(u*.43,d*.65,u*.465,d),m.lineTo(u*.33,d),m.quadraticCurveTo(u*.31,d*.72,u*.36,d*.48),m.closePath(),m.fill();const g=m.createLinearGradient(0,0,0,d);g.addColorStop(0,"#a6394d"),g.addColorStop(.6,"#962f44"),g.addColorStop(1,"#7e2438"),m.fillStyle=g,m.beginPath(),m.moveTo(u*.39,0),m.lineTo(u*.61,0),m.quadraticCurveTo(u*.63,d*.55,u*.585,d),m.lineTo(u*.455,d),m.quadraticCurveTo(u*.39,d*.55,u*.39,0),m.closePath(),m.fill(),m.fillStyle="#681d30",m.beginPath(),m.moveTo(u*.6,d*.38),m.lineTo(u*.69,d*.52),m.lineTo(u*.66,d),m.lineTo(u*.58,d),m.closePath(),m.fill(),m.strokeStyle="rgba(42, 10, 18, 0.38)",m.lineWidth=4,m.setLineDash([7,5]),m.beginPath(),m.moveTo(u*.39,0),m.quadraticCurveTo(u*.39,d*.55,u*.455,d),m.moveTo(u*.61,0),m.quadraticCurveTo(u*.63,d*.55,u*.585,d),m.stroke(),m.setLineDash([]);const p=Is(1337);for(let G=0;G<12e3;G++){const A=p()*u,ue=p()*d,te=p()*Math.PI*2,me=3+p()*6,Y=p()>.48;m.strokeStyle=Y?"rgba(230, 145, 160, 0.14)":"rgba(38, 6, 14, 0.2)",m.lineWidth=1.4,m.beginPath(),m.moveTo(A,ue),m.lineTo(A+Math.cos(te)*me,ue+Math.sin(te)*me),m.stroke()}m.strokeStyle="rgba(235, 165, 175, 0.28)",m.lineWidth=3,m.setLineDash([8,6]),m.beginPath(),m.moveTo(0,d-18),m.lineTo(u,d-18),m.moveTo(0,18),m.lineTo(u,18),m.stroke(),m.setLineDash([]);const x=u*.502;m.save(),m.translate(x,d*.52),m.scale(.56,1),m.textAlign="center",m.textBaseline="middle";const y=(G,A,ue,te)=>{m.font=te,m.lineJoin="round",m.lineWidth=8,m.strokeStyle="rgba(58, 12, 22, 0.62)",m.strokeText(G,A+2,ue+3),m.fillStyle="#e7bd4c",m.fillText(G,A,ue),m.lineWidth=2.2,m.strokeStyle="#fae496",m.strokeText(G,A,ue-1)};y("Winnie",0,-d*.16,'700 68px "Caveat", cursive, serif'),y("the",6,0,'700 36px "Caveat", cursive, serif'),y("Pooh",-2,d*.18,'700 74px "Caveat", cursive, serif'),m.restore();const _=new Pt(f);_.colorSpace=ot,_.anisotropy=4;const P=Er(e,2.2,4.2,2.2),w=Kc("#ad3042","#d25b6a","#6d1624",2211),R=Kc("#863547","#b16072","#521926",2212),L=document.createElement("canvas");L.width=256,L.height=256;const b=L.getContext("2d");b.fillStyle="#3f5a2b",b.fillRect(0,0,256,256);for(let G=0;G<1200;G++){const A=p()*256,ue=p()*256;b.fillStyle=p()>.5?"rgba(104,138,72,0.25)":"rgba(26,42,16,0.28)",b.fillRect(A,ue,3,3)}b.strokeStyle="#afc88a",b.lineWidth=5,b.setLineDash([12,8]),b.beginPath(),b.moveTo(128,18),b.lineTo(128,238),b.stroke(),b.lineWidth=3.2;for(let G=68;G<=194;G+=38)b.beginPath(),b.moveTo(128,G),b.lineTo(72,G-26),b.moveTo(128,G),b.lineTo(184,G-26),b.stroke();b.setLineDash([]);const M=new Pt(L);M.colorSpace=ot;const D=Er(L,1.3,1,1),z=document.createElement("canvas");z.width=128,z.height=128;const N=z.getContext("2d");N.fillStyle="#eef1e6",N.fillRect(0,0,128,128);const B=16;for(let G=0;G<128;G+=B)for(let A=0;A<128;A+=B){const ue=(A/B+G/B)%2===0;N.fillStyle=ue?"#3e5d43":"#d5dfd0",N.fillRect(A,G,B,B)}N.fillStyle="#ffffff";for(let G=0;G<6;G++){const A=G/6*Math.PI*2;N.beginPath(),N.arc(64+Math.cos(A)*14,64+Math.sin(A)*14,8,0,Math.PI*2),N.fill()}N.fillStyle="#e8c456",N.beginPath(),N.arc(64,64,7,0,Math.PI*2),N.fill();const Q=new Pt(z);Q.colorSpace=ot;const W=document.createElement("canvas");W.width=512,W.height=512;const K=W.getContext("2d");K.fillStyle="#f3ece1",K.fillRect(0,0,512,512);const H=Is(8812);for(let G=0;G<30;G++){const A=H()*512,ue=H()*512,te=H()*Math.PI*2,me=.65+H()*.9;K.save(),K.translate(A,ue),K.rotate(te),K.scale(me,me),K.strokeStyle="rgba(104, 102, 95, 0.25)",K.fillStyle="rgba(126, 124, 116, 0.15)",K.lineWidth=2,K.beginPath(),K.moveTo(0,-45),K.lineTo(0,45),K.stroke();for(let Y=-34;Y<=30;Y+=12)K.beginPath(),K.ellipse(14,Y,15,4,-.35,0,Math.PI*2),K.fill(),K.beginPath(),K.ellipse(-14,Y+4,15,4,.35,0,Math.PI*2),K.fill();K.restore()}const re=new Pt(W);re.colorSpace=ot,re.wrapS=yt,re.wrapT=yt,re.repeat.set(2.2,2.2);const de=document.createElement("canvas");de.width=256,de.height=256;const fe=de.getContext("2d");fe.fillStyle="#cfa26d",fe.fillRect(0,0,256,256);for(let G=0;G<1200;G++)fe.fillStyle=H()>.5?"rgba(255,240,210,0.08)":"rgba(110,72,35,0.09)",fe.fillRect(H()*256,H()*256,8+H()*16,1.5);const Ie=new Pt(de);Ie.colorSpace=ot;const ke=document.createElement("canvas");ke.width=256,ke.height=256;const Z=ke.getContext("2d");Z.fillStyle="#f6d56f",Z.fillRect(0,0,256,256);for(let G=0;G<240;G++){const A=H()*256,ue=H()*256,te=2+H()*7;Z.fillStyle=H()>.4?"rgba(212, 158, 42, 0.42)":"rgba(255, 244, 195, 0.45)",Z.beginPath(),Z.arc(A,ue,te,0,Math.PI*2),Z.fill()}const ce=new Pt(ke);ce.colorSpace=ot;const ye=document.createElement("canvas");ye.width=512,ye.height=512;const le=ye.getContext("2d"),De=le.createLinearGradient(0,0,512,512);De.addColorStop(0,"#d8b489"),De.addColorStop(.5,"#c99f71"),De.addColorStop(1,"#bd9061"),le.fillStyle=De,le.fillRect(0,0,512,512);for(let G=0;G<65;G++){const A=G/65*512;le.strokeStyle=G%3===0?"rgba(112, 70, 34, 0.16)":"rgba(248, 224, 188, 0.12)",le.lineWidth=1.2+H()*2.4,le.beginPath(),le.moveTo(0,A);for(let ue=0;ue<=512;ue+=32)le.lineTo(ue,A+Math.sin(ue*.015+G*.45)*6);le.stroke()}const qe=new Pt(ye);qe.colorSpace=ot,qe.wrapS=yt,qe.wrapT=yt,qe.repeat.set(2,2);const Pe=document.createElement("canvas");Pe.width=256,Pe.height=256;const Ge=Pe.getContext("2d");Ge.fillStyle="#e7d5c3",Ge.fillRect(0,0,256,256),Ge.fillStyle="rgba(148, 52, 72, 0.24)",Ge.fillRect(0,42,256,22),Ge.fillRect(0,174,256,22),Ge.strokeStyle="rgba(122, 86, 62, 0.24)",Ge.lineWidth=2;for(let G=6;G<256;G+=14)for(let A=6;A<256;A+=14)Ge.beginPath(),Ge.moveTo(A-4,G-4),Ge.lineTo(A,G+4),Ge.lineTo(A+4,G-4),Ge.stroke();const ie=new Pt(Pe);return ie.colorSpace=ot,ie.wrapS=yt,ie.wrapT=yt,ie.repeat.set(2.5,2.5),Ar={furColorFresh:c,furColorWorn:h,furNormal:i,furRoughness:r,noseNormal:l,shirtMap:_,shirtNormal:P,shirtSleeveRightMap:w,shirtSleeveLeftMap:R,leafMap:M,leafNormal:D,tagMap:Q,bedsheetMap:re,cardboardMap:Ie,spongeMap:ce,oakWoodMap:qe,knitBlanketMap:ie},Ar}const Zc=new Ee("#d2c5b2"),$c=new Ee("#fff9ee"),Jc=new Ee("#ded0ba"),Qc=new Ee("#ffe8bc"),Bi=new Ee("#c8b7bc"),ki=new Ee("#ffffff");class Pr{constructor(e={}){I(this,"root",new Fe);I(this,"bodyPivot",new Fe);I(this,"headPivot",new Fe);I(this,"furMat");I(this,"shirtMat");I(this,"rightSleeveMat");I(this,"leftSleeveMat");I(this,"bellyMesh");I(this,"bellyCrease");I(this,"chestGroup");I(this,"leftHipBridge");I(this,"rightHipBridge");I(this,"leftLegPivot",new Fe);I(this,"rightLegPivot",new Fe);I(this,"leftArmPivot",new Fe);I(this,"rightArmPivot",new Fe);I(this,"muzzleGroup",new Fe);I(this,"noseMesh");I(this,"rightEyeGroup",new Fe);I(this,"leftEyeGroup",new Fe);I(this,"happyEyeR");I(this,"happyEyeL");I(this,"blushMat");I(this,"rightBrow");I(this,"leftBrow");I(this,"smileMesh");I(this,"stitchMeshes",[]);I(this,"goldStitchGroup",new Fe);I(this,"bathFoamPuffs",[]);I(this,"state");I(this,"phaseOffset");I(this,"hugHoldLevel",0);I(this,"hugBoost",0);I(this,"flopImpulse",0);I(this,"boxTuck",0);I(this,"happySquintTimer",0);I(this,"happySquintAmt",0);I(this,"blinkTimer",2.6);I(this,"blinkProgress",0);I(this,"bathFoamLevel",0);const t=e.variant??"original";this.phaseOffset=t==="original"?0:Math.random()*Math.PI*2,this.state=t==="backup"?{cleanliness:1,rightLegStuffing:1,leftLegStuffing:1,bellyStuffing:1,noseFix:1,eyeFix:1,stitchProgress:0,happiness:.85}:{cleanliness:0,rightLegStuffing:0,leftLegStuffing:0,bellyStuffing:0,noseFix:0,eyeFix:0,stitchProgress:0,happiness:.2};const n=Hi();this.furMat=new xt({map:n.furColorFresh,color:t==="backup"?$c.clone():Zc.clone(),normalMap:n.furNormal,normalScale:new oe(1.1,1.1),roughnessMap:n.furRoughness,roughness:.94,metalness:0,sheen:.82,sheenRoughness:.72,sheenColor:t==="backup"?Qc.clone():Jc.clone()}),this.shirtMat=new xt({map:n.shirtMap,color:t==="backup"?ki.clone():Bi.clone(),normalMap:n.shirtNormal,normalScale:new oe(1.05,1.05),roughness:.92,metalness:0,sheen:.75,sheenRoughness:.78,sheenColor:new Ee("#c87687")}),this.rightSleeveMat=new xt({map:n.shirtSleeveRightMap,color:t==="backup"?ki.clone():Bi.clone(),normalMap:n.shirtNormal,normalScale:new oe(1,1),roughness:.92,sheen:.75,sheenRoughness:.78,sheenColor:new Ee("#df7c89")}),this.leftSleeveMat=new xt({map:n.shirtSleeveLeftMap,color:t==="backup"?ki.clone():Bi.clone(),normalMap:n.shirtNormal,normalScale:new oe(1,1),roughness:.92,sheen:.75,sheenRoughness:.78,sheenColor:new Ee("#be7786")});const i=new xt({color:"#7d8186",normalMap:n.noseNormal,normalScale:new oe(.85,.85),roughness:.9,sheen:.45,sheenColor:new Ee("#b6bbc2")}),r=new pe({color:"#231b17",roughness:.68,metalness:.02}),o=new fn({color:"#d8cfc4",transparent:!0,opacity:.42}),a=new pe({color:"#73706b",roughness:.92}),l=new pe({color:"#635d59",roughness:.96});this.root.add(this.bodyPivot);const c=new nt(.57,36,28),h=c.attributes.position;for(let Y=0;Y<h.count;Y++){let ve=h.getX(Y),se=h.getY(Y),E=h.getZ(Y);se<-.24&&(se=-.24+(se+.24)*.5),E>0&&se<.22&&(E*=1.15);const S=Math.exp(-ve*ve*45)*(E<0?.025:.008);E-=Math.sign(E)*S,h.setXYZ(Y,ve,se,E)}c.computeVertexNormals(),this.bellyMesh=new V(c,this.furMat),this.bellyMesh.position.set(0,.45,0),this.bellyMesh.castShadow=!0,this.bellyMesh.receiveShadow=!0,this.bodyPivot.add(this.bellyMesh);const u=new pe({color:"#80694a",roughness:1,transparent:!0,opacity:.26});this.bellyCrease=new V(new At(.32,.025,8,22,Math.PI*.72),u),this.bellyCrease.position.set(0,.49,.42),this.bellyCrease.rotation.set(.35,0,Math.PI*1.14),this.bodyPivot.add(this.bellyCrease),this.chestGroup=new Fe,this.chestGroup.position.set(0,.89,.02),this.bodyPivot.add(this.chestGroup);const d=new V(new nt(.45,24,20),this.furMat);d.scale.set(1,.96,.94),this.chestGroup.add(d);const f=new rt(.41,.56,.53,48,16,!1),m=f.attributes.position;for(let Y=0;Y<m.count;Y++){let ve=m.getX(Y),se=m.getY(Y),E=m.getZ(Y);const S=(se+.265)/.53,k=Math.atan2(ve,E),j=1+Math.sin(S*Math.PI)*.12+Math.sin(k*5+se*4)*.014;ve*=j*1.03,E*=j*.97,m.setXYZ(Y,ve,se,E)}f.computeVertexNormals();const v=new V(f,this.shirtMat);v.rotation.y=Math.PI,v.position.y=.02,v.castShadow=!0,v.receiveShadow=!0,this.chestGroup.add(v);const g=new V(new At(.35,.068,12,32),this.shirtMat);g.rotation.x=Math.PI*.5,g.position.y=.25,this.chestGroup.add(g);const p=new cl;p.moveTo(0,.145),p.quadraticCurveTo(.115,.075,.085,-.05),p.quadraticCurveTo(.032,-.135,0,-.155),p.quadraticCurveTo(-.032,-.135,-.085,-.05),p.quadraticCurveTo(-.115,.075,0,.145);const x=new eo(p,{depth:.024,bevelEnabled:!0,bevelThickness:.011,bevelSize:.011,bevelSegments:2});x.center();const y=x.attributes.uv;for(let Y=0;Y<y.count;Y++)y.setXY(Y,y.getX(Y)*3.1+.5,y.getY(Y)*3.1+.5);const _=new xt({map:n.leafMap,normalMap:n.leafNormal,normalScale:new oe(.8,.8),roughness:.92,sheen:.65,sheenColor:new Ee("#7ca358")}),P=new V(x,_);P.position.set(.33,-.13,.44),P.rotation.set(.16,.6,.36),P.scale.setScalar(.95),P.castShadow=!0,this.chestGroup.add(P);const w=new Qe(.135,.115,.016),R=new pe({map:n.tagMap,roughness:.86}),L=new V(w,R);L.position.set(.51,-.22,.22),L.rotation.set(.1,.45,-.22),this.chestGroup.add(L);const b=Y=>{const ve=new Fe;ve.position.set(Y*.42,.12,.05);const se=Y===-1?this.rightSleeveMat:this.leftSleeveMat,E=new nt(.215,24,18);E.scale(1.18,.94,.98);const S=new V(E,se);S.position.set(Y*.07,-.02,.03),S.rotation.z=Y*.45,S.castShadow=!0,ve.add(S);const k=new Rs(.145,.25,14,22),j=k.attributes.position,ee=k.attributes.uv;for(let xe=0;xe<j.count;xe++){const ge=j.getX(xe),Me=j.getY(xe),Ke=j.getZ(xe),ae=Me<-.05?1.12:.96,Ae=ge*ae,ze=Ke*ae;j.setXYZ(xe,Ae,Me,ze);const He=Math.atan2(Ae,ze)/(Math.PI*2)+.5,Re=(Me+.27)/.54;ee.setXY(xe,He*.65,Re*.55)}k.computeVertexNormals();const $=new V(k,this.furMat);return $.position.set(Y*.24,-.17,.12),$.rotation.set(.36,0,Y*.62),$.castShadow=!0,ve.add($),ve};this.rightArmPivot=b(-1),this.leftArmPivot=b(1),this.chestGroup.add(this.rightArmPivot,this.leftArmPivot);const M=Y=>{const ve=new Fe;ve.position.set(Y*.29,.26,.21);const se=new V(new nt(.24,20,16),this.furMat);se.position.set(0,.02,.06),se.castShadow=!0,ve.add(se);const E=new Rs(.195,.42,16,26),S=E.attributes.position,k=E.attributes.uv;for(let ee=0;ee<S.count;ee++){let $=S.getX(ee),xe=S.getY(ee),ge=S.getZ(ee);if(xe<-.08){const ae=Math.min(1,(-.08-xe)/.34);$*=1+ae*.22,ge*=1+ae*.24,ge+=Math.sin(ae*Math.PI)*.065}else if(xe>.12){const ae=Math.min(1,(xe-.12)/.28);$*=1-ae*.14,ge*=1-ae*.14}S.setXYZ(ee,$,xe,ge);const Me=Math.atan2($,ge)/(Math.PI*2)+.5,Ke=(xe+.42)/.84;k.setXY(ee,Me*.72,Ke*.72)}E.computeVertexNormals();const j=new V(E,this.furMat);return j.rotation.x=-Math.PI*.48,j.position.set(Y*.03,-.03,.36),j.castShadow=!0,j.receiveShadow=!0,ve.add(j),{pivot:ve,hipBridge:se}},D=M(-1),z=M(1);this.rightLegPivot=D.pivot,this.rightHipBridge=D.hipBridge,this.leftLegPivot=z.pivot,this.leftHipBridge=z.hipBridge,this.bodyPivot.add(this.rightLegPivot,this.leftLegPivot),this.headPivot.position.set(0,1.56,.04),this.bodyPivot.add(this.headPivot);const N=new nt(.54,42,34),B=N.attributes.position;for(let Y=0;Y<B.count;Y++){let ve=B.getX(Y),se=B.getY(Y),E=B.getZ(Y);const S=se<.05?1+(.05-se)*.28:1-(se-.05)*.15;if(ve*=S,se*=1.11,E>0){const k=Math.exp(-Math.pow((se+.12)*3.4,2))*Math.exp(-Math.pow((Math.abs(ve)-.28)*4,2));E+=k*.075;const j=Math.exp(-ve*ve*10)*Math.exp(-Math.pow((se+.05)*4.5,2));E+=j*.085}E<0&&(E+=Math.exp(-ve*ve*50)*.018),B.setXYZ(Y,ve,se,E)}N.computeVertexNormals();const Q=new V(N,this.furMat);Q.castShadow=!0,Q.receiveShadow=!0,this.headPivot.add(Q);const W=new nt(.135,18,16);W.scale(.85,1.05,.56);const K=new V(W,this.furMat);K.position.set(.39,.47,-.02),K.rotation.set(.15,-.28,-.28),K.castShadow=!0;const H=new V(W,this.furMat);H.position.set(-.39,.47,-.02),H.rotation.set(.15,.28,.28),H.castShadow=!0,this.headPivot.add(K,H),this.muzzleGroup.position.set(0,-.09,.46),this.headPivot.add(this.muzzleGroup);const re=new nt(.255,28,22);re.scale(1.16,.9,.94);const de=new V(re,this.furMat);de.castShadow=!0,this.muzzleGroup.add(de);const fe=new nt(.125,24,18);fe.scale(1.24,.88,.72),this.noseMesh=new V(fe,i),this.noseMesh.position.set(0,.13,.16),this.muzzleGroup.add(this.noseMesh);const Ie=new nt(.175,20,14,0,Math.PI*2,Math.PI*.53,Math.PI*.3);this.smileMesh=new V(Ie,l),this.smileMesh.position.set(0,-.1,.03),this.smileMesh.scale.set(1.02,.86,.84),this.muzzleGroup.add(this.smileMesh);const ke=(Y,ve)=>{Y.position.set(ve,.135,.525);const se=new V(new nt(.052,16,14),r);se.scale.set(1,1.08,.65),Y.add(se);const E=new V(new nt(.014,8,8),o);E.position.set(.014,.016,.03),Y.add(E),this.headPivot.add(Y)};ke(this.rightEyeGroup,-.215),ke(this.leftEyeGroup,.215);const Z=new At(.056,.014,8,16,Math.PI);this.happyEyeR=new V(Z,r),this.happyEyeR.position.set(-.215,.135,.53),this.happyEyeR.visible=!1,this.happyEyeL=new V(Z,r),this.happyEyeL.position.set(.215,.135,.53),this.happyEyeL.visible=!1,this.headPivot.add(this.happyEyeR,this.happyEyeL);const ce=document.createElement("canvas");ce.width=128,ce.height=128;const ye=ce.getContext("2d"),le=ye.createRadialGradient(64,64,6,64,64,58);le.addColorStop(0,"rgba(235, 118, 108, 0.95)"),le.addColorStop(.55,"rgba(235, 132, 120, 0.45)"),le.addColorStop(1,"rgba(235, 132, 120, 0)"),ye.fillStyle=le,ye.fillRect(0,0,128,128);const De=new Pt(ce);De.colorSpace=ot,this.blushMat=new fn({map:De,transparent:!0,opacity:.12,depthWrite:!1});const qe=new Qn(.24,.16),Pe=new V(qe,this.blushMat);Pe.position.set(-.34,-.02,.49),Pe.rotation.y=-.42;const Ge=new V(qe,this.blushMat);Ge.position.set(.34,-.02,.49),Ge.rotation.y=.42,this.headPivot.add(Pe,Ge);const ie=new xt({color:"#fcfdff",roughness:.35,metalness:0,clearcoat:.8,transparent:!0,opacity:.92}),G=new nt(.11,14,12),A=[[this.headPivot,-.14,.46,.26,.05,1.15],[this.headPivot,.08,.52,.22,.12,1.3],[this.headPivot,.24,.42,.28,.2,.95],[this.headPivot,-.32,.22,.38,.28,.85],[this.headPivot,.3,.14,.4,.35,.82],[this.chestGroup,-.22,.18,.44,.16,1],[this.chestGroup,.18,.2,.46,.24,1.05],[this.chestGroup,0,.02,.54,.38,1.1],[this.bellyMesh,-.24,.06,.52,.18,1.1],[this.bellyMesh,.22,-.02,.53,.3,1],[this.bellyMesh,.02,-.08,.57,.44,1.2],[this.rightArmPivot,-.22,-.08,.24,.42,.88],[this.leftArmPivot,.22,-.08,.24,.5,.88]];for(const[Y,ve,se,E,S,k]of A){const j=new V(G,ie);j.position.set(ve,se,E);const ee=new V(G,ie);ee.scale.setScalar(.68),ee.position.set(.065,.035,.02);const $=new V(G,ie);$.scale.setScalar(.55),$.position.set(-.06,.045,.015),j.add(ee,$),j.scale.setScalar(.001),j.visible=!1,Y.add(j),this.bathFoamPuffs.push({mesh:j,threshold:S,baseScale:k})}const ue=new At(.09,.015,8,16,Math.PI*.58);this.rightBrow=new V(ue,a),this.rightBrow.position.set(-.22,.295,.49),this.rightBrow.rotation.set(-.22,-.24,.56),this.leftBrow=new V(ue,a),this.leftBrow.position.set(.22,.295,.49),this.leftBrow.rotation.set(-.22,.24,.66),this.headPivot.add(this.rightBrow,this.leftBrow);const te=new pe({color:"#f5cf58",emissive:"#d6971b",emissiveIntensity:.45,roughness:.35}),me=[[-.24,1.62,.49],[-.18,1.56,.54],[-.11,1.51,.58],[-.04,1.48,.61]];for(const[Y,ve,se]of me){const E=new V(new Rs(.011,.042,4,8),te);E.position.set(Y,ve,se),E.rotation.z=.65,E.visible=!1,this.stitchMeshes.push(E),this.goldStitchGroup.add(E)}this.bodyPivot.add(this.goldStitchGroup),e.scale&&this.root.scale.setScalar(e.scale),this.applyState(0)}setHugHoldLevel(e){this.hugHoldLevel=Ue.clamp(e,0,1)}setBathFoam(e){this.bathFoamLevel=Ue.clamp(e,0,1)}triggerHappySquint(e=1.6){this.happySquintTimer=Math.max(this.happySquintTimer,e)}setBoxTuck(e){this.boxTuck=Ue.clamp(e,0,1)}getMouthWorldPos(){const e=new C;return this.smileMesh.getWorldPosition(e),e.z+=.12,e}triggerHug(){this.hugBoost=1}triggerFlop(){this.flopImpulse=1}getZoneWorldPos(e){const t=new C;return e==="rightLeg"?(this.rightHipBridge.getWorldPosition(t),t.z+=.22):e==="leftLeg"?(this.leftHipBridge.getWorldPosition(t),t.z+=.22):(this.bellyMesh.getWorldPosition(t),t.z+=.48),t}getNoseWorldPos(){const e=new C;return this.noseMesh.getWorldPosition(e),e}getRightEyeWorldPos(){const e=new C;return this.rightEyeGroup.getWorldPosition(e),e}applyState(e,t=.016){const{cleanliness:n,rightLegStuffing:i,leftLegStuffing:r,bellyStuffing:o,noseFix:a,eyeFix:l,stitchProgress:c,happiness:h}=this.state,u=e+this.phaseOffset;this.hugBoost=Math.max(0,this.hugBoost-t*.95),this.flopImpulse=Math.max(0,this.flopImpulse-t*1.4),this.happySquintTimer=Math.max(0,this.happySquintTimer-t),this.blinkTimer-=t,this.blinkTimer<=0&&(this.blinkProgress+=t*4.6,this.blinkProgress>=1&&(this.blinkProgress=0,this.blinkTimer=3.6+Math.abs(Math.sin(u*7.3+this.phaseOffset))*2.8));const d=this.blinkProgress>0?1-Math.sin(this.blinkProgress*Math.PI)*.88:1,f=this.hugHoldLevel>.25||this.happySquintTimer>0?1:0;this.happySquintAmt=Ue.lerp(this.happySquintAmt,f,t*6.5);const m=this.happySquintAmt>.45;this.happyEyeR.visible=m,this.happyEyeL.visible=m,this.rightEyeGroup.visible=!m,this.leftEyeGroup.visible=!m;const v=.06+h*.16+Math.max(this.hugHoldLevel,this.happySquintAmt)*.26;this.blushMat.opacity=Ue.lerp(this.blushMat.opacity,v,t*4.5);for(let fe=0;fe<this.bathFoamPuffs.length;fe++){const Ie=this.bathFoamPuffs[fe];let ke=0;if(this.bathFoamLevel>.02&&this.bathFoamLevel<.995){const Z=Ue.clamp((this.bathFoamLevel-Ie.threshold)/.22,0,1),ce=this.bathFoamLevel>.76?1-Ue.clamp((this.bathFoamLevel-.76)/.22,0,1):1;ke=Z*ce}if(Ie.mesh.visible=ke>.02,Ie.mesh.visible){const Z=1+Math.sin(u*2.8+fe*1.1)*.08;Ie.mesh.scale.setScalar(Ie.baseScale*ke*Z)}}this.furMat.color.copy(Zc).lerp($c,n),this.furMat.sheenColor.copy(Jc).lerp(Qc,n),this.furMat.sheen=Ue.lerp(.45,.94,n),this.furMat.roughness=Ue.lerp(.98,.87,n);const g=Ue.lerp(1.35,.92,n);this.furMat.normalScale.set(g,g),this.shirtMat.color.copy(Bi).lerp(ki,n),this.rightSleeveMat.color.copy(Bi).lerp(ki,n),this.leftSleeveMat.color.copy(Bi).lerp(ki,n);const p=(i+r+o)/3,x=Math.sin(u*1.32)*.014;this.bellyMesh.scale.set(Ue.lerp(.91,1.07,o)+x,Ue.lerp(.84,1.04,o)-x*.5,Ue.lerp(.76,1.07,o)+x);const y=this.bellyCrease.material;y.opacity=Math.max(0,(1-o)*.34),this.bellyCrease.visible=o<.95;const _=Ue.lerp(.11,-.02,p),P=Math.sin(u*(1.4+h*.9))*(.008+h*.014);this.bodyPivot.position.y=P+(this.hugBoost+this.hugHoldLevel*.6)*.055,this.bodyPivot.rotation.x=_,this.chestGroup.position.y=Ue.lerp(.82,.91,o),this.headPivot.position.y=Ue.lerp(1.48,1.59,o);const w=this.boxTuck;this.rightLegPivot.position.set(-.29+w*.06,.26+w*.04,.21-w*.22),this.leftLegPivot.position.set(.29-w*.06,.26+w*.04,.21-w*.22);const R=Ue.lerp(.42,1.08,i);this.rightHipBridge.scale.set(R,R*.9,R);const L=(Ue.lerp(.11,.015,i)+this.flopImpulse*(1-i)*.22)*(1-w*.7),b=Math.sin(u*3.3)*L;this.rightLegPivot.rotation.x=Ue.lerp(.15,-.04,i)-w*.55+b*.5,this.rightLegPivot.rotation.z=Ue.lerp(.36,.06,i)*(1-w*.85)+b*.55,this.rightLegPivot.rotation.y=Ue.lerp(-.36,-.09,i)+w*.32;const M=Ue.lerp(.42,1.08,r);this.leftHipBridge.scale.set(M,M*.9,M);const D=(Ue.lerp(.11,.015,r)+this.flopImpulse*(1-r)*.22)*(1-w*.7),z=Math.sin(u*3.3+1.1)*D;this.leftLegPivot.rotation.x=Ue.lerp(.13,-.04,r)-w*.55-z*.5,this.leftLegPivot.rotation.z=Ue.lerp(-.34,-.06,r)*(1-w*.85)-z*.55,this.leftLegPivot.rotation.y=Ue.lerp(.34,.09,r)-w*.32;const N=1-l,B=1-a;this.rightEyeGroup.position.set(-.215,.14-N*.036,.528),this.rightEyeGroup.scale.set(1,(1-N*.38)*d,1),this.rightEyeGroup.rotation.z=N*.3,this.rightBrow.position.set(-.22,.295-N*.036,.49),this.rightBrow.rotation.z=.56+N*.26,this.leftEyeGroup.position.set(.215,.14,.528),this.leftEyeGroup.scale.set(1,d,1),this.happyEyeR.position.set(-.215,.132-N*.02,.53),this.happyEyeL.position.set(.215,.132,.53),this.muzzleGroup.position.set(-B*.045,-.09-B*.015,.46),this.muzzleGroup.rotation.z=B*.14,this.noseMesh.position.set(-B*.055,.13-B*.018,.16),this.noseMesh.rotation.z=B*.32,this.noseMesh.scale.set(1+B*.1,1-B*.24,1-B*.18);const Q=(l+a)*.5;this.smileMesh.scale.set(.94+Q*.14+h*.08,.74+Q*.2+h*.1,.84);const W=Math.round(c*this.stitchMeshes.length);this.stitchMeshes.forEach((fe,Ie)=>{fe.visible=Ie<W});const K=Math.min(1,this.hugBoost+this.hugHoldLevel),H=Math.sin(u*.88)*.048+N*.07;this.headPivot.rotation.z=H,this.headPivot.rotation.y=Math.sin(u*.55)*.068,this.headPivot.rotation.x=Ue.lerp(.065,-.025,h)-K*.12;const re=K*.78+h*.18,de=Math.sin(u*1.45)*.038;this.rightArmPivot.rotation.z=-re+de,this.rightArmPivot.rotation.x=-K*.6,this.leftArmPivot.rotation.z=re-de,this.leftArmPivot.rotation.x=-K*.6}}function eh(s,e){if(e===Wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===La||e===wh){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===La)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Kv extends os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new e_(t)}),this.register(function(t){return new t_(t)}),this.register(function(t){return new h_(t)}),this.register(function(t){return new u_(t)}),this.register(function(t){return new d_(t)}),this.register(function(t){return new i_(t)}),this.register(function(t){return new s_(t)}),this.register(function(t){return new r_(t)}),this.register(function(t){return new o_(t)}),this.register(function(t){return new Qv(t)}),this.register(function(t){return new a_(t)}),this.register(function(t){return new n_(t)}),this.register(function(t){return new c_(t)}),this.register(function(t){return new l_(t)}),this.register(function(t){return new $v(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new p_(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Ls.extractUrlBase(e);o=Ls.resolveURL(c,this.path)}else o=Ls.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new $h(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===iu){try{o[et.KHR_BINARY_GLTF]=new m_(e)}catch(u){i&&i(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new P_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new Jv;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new g_(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new v_;break;case et.KHR_MESH_QUANTIZATION:o[u]=new __;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Zv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class $v{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Wt);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ka(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new no(h),c.distance=u;break;case"spot":c=new Zf(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ln(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Jv{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){const i=[];e.color=new Ee(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ot))}return Promise.all(i)}}class Qv{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class e_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(a,a)}return Promise.all(r)}}class t_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class n_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class i_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ot)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class s_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class r_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(a[0],a[1],a[2],Wt),Promise.all(r)}}class o_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class a_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(a[0],a[1],a[2],Wt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ot)),Promise.all(r)}}class l_{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class c_{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class h_{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class u_{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class d_{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class f_{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class p_{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==en.TRIANGLES&&c.mode!==en.TRIANGLE_STRIP&&c.mode!==en.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const m of u){const v=new Xe,g=new C,p=new Jn,x=new C(1,1,1),y=new Zd(m.geometry,m.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&x.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,v.compose(g,p,x));for(const _ in l)if(_==="_COLOR_0"){const P=l[_];y.instanceColor=new Da(P.array,P.itemSize,P.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);vt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const iu="glTF",Ms=12,th={JSON:1313821514,BIN:5130562};class m_{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ms),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==iu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ms,r=new DataView(e,Ms);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===th.JSON){const c=new Uint8Array(e,Ms+o,a);this.content=n.decode(c)}else if(l===th.BIN){const c=Ms+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class g_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Ha[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Ha[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=qi[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const v=f.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}u(f)},a,c,Wt,d)})})}}class v_{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class __{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class su extends Ws{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,v=m-c,g=-2*f+3*d,p=f-d,x=1-g,y=p-d+u;for(let _=0;_!==a;_++){const P=o[v+_+a],w=o[v+_+l]*h,R=o[m+_+a],L=o[m+_]*h;r[_]=x*P+y*w+g*R+p*L}return r}}const y_=new Jn;class x_ extends su{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return y_.fromArray(r).normalize().toArray(r),r}}const en={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},qi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nh={9728:Vt,9729:Zt,9984:mh,9985:Ir,9986:bs,9987:In},ih={33071:nn,33648:kr,10497:yt},Wo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ha={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},M_={CUBICSPLINE:void 0,LINEAR:Us,STEP:Ns},Xo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function S_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new pe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Un})),s.DefaultMaterial}function li(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ln(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function b_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function T_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function w_(s){let e;const t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qo(t.attributes):e=s.indices+":"+qo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+qo(s.targets[n]);return e}function qo(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Va(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function E_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const A_=new Xe;class P_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Zv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Yf(this.options.manager):this.textureLoader=new Qf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $h(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return li(r,a,i),Ln(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Ls.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Wo[i.type],a=qi[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Dt(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Wo[i.type],c=qi[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,g;if(f&&f!==u){const p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=t.cache.get(x);y||(v=new c(a,p*f,i.count*f/h),y=new Fh(v,f/h),t.cache.add(x,y)),g=new Os(y,l,d%f/h,m)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),g=new Dt(v,l,m);if(i.sparse!==void 0){const p=Wo.SCALAR,x=qi[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,P=new x(o[1],y,i.sparse.count*p),w=new c(o[2],_,i.sparse.count*l);a!==null&&(g=new Dt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,L=P.length;R<L;R++){const b=P[R];if(g.setX(b,w[R*l]),l>=2&&g.setY(b,w[R*l+1]),l>=3&&g.setZ(b,w[R*l+2]),l>=4&&g.setW(b,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=nh[d.magFilter]||Zt,h.minFilter=nh[d.minFilter]||In,h.wrapS=ih[d.wrapS]||yt,h.wrapT=ih[d.wrapT]||yt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==Zt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(v){const g=new Rt(v);g.needsUpdate=!0,d(g)}),t.load(Ls.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ln(u,o),u.userData.mimeType=o.mimeType||E_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Vs,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new zh,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return pe}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const u=i[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Wt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,ot)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=qt);const h=r.alphaMode||Xo.OPAQUE;if(h===Xo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Xo.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==fn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==fn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==fn){const u=r.emissiveFactor;a.emissive=new Ee().setRGB(u[0],u[1],u[2],Wt)}return r.emissiveTexture!==void 0&&o!==fn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ot)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Ln(u,r),t.associations.set(u,{materials:e}),r.extensions&&li(i,u,r),u})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return sh(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=w_(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=sh(new Tt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?S_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const v=h[f],g=o[f];let p;const x=c[f];if(g.mode===en.TRIANGLES||g.mode===en.TRIANGLE_STRIP||g.mode===en.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Yd(v,x):new V(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===en.TRIANGLE_STRIP?p.geometry=eh(p.geometry,wh):g.mode===en.TRIANGLE_FAN&&(p.geometry=eh(p.geometry,La));else if(g.mode===en.LINES)p=new Qd(v,x);else if(g.mode===en.LINE_STRIP)p=new sl(v,x);else if(g.mode===en.LINE_LOOP)p=new ef(v,x);else if(g.mode===en.POINTS)p=new Kr(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&T_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ln(p,r),g.extensions&&li(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&li(i,u[0],r),u[0];const d=new Fe;r.extensions&&li(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(Ue.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new dl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ln(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Xe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new nl(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],v=f.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let x=0,y=d.length;x<y;x++){const _=d[x],P=f[x],w=m[x],R=v[x],L=g[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const b=n._createAnimationTracks(_,P,w,R,L);if(b)for(let M=0;M<b.length;M++)p.push(b[M])}return new zf(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,A_)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Bh:c.length>1?h=new Fe:c.length===1?h=c[0]:h=new vt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ln(h,r),r.extensions&&li(n,h,r),r.matrix!==void 0){const u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Fe;n.name&&(r.name=i.createUniqueName(n.name)),Ln(r,n),n.extensions&&li(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof pn||d instanceof Rt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];Wn[r.path]===Wn.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Wn[r.path]){case Wn.weights:c=es;break;case Wn.rotation:c=ts;break;case Wn.position:case Wn.scale:c=ns;break;default:switch(n.itemSize){case 1:c=es;break;case 2:case 3:default:c=ns;break}break}const h=i.interpolation!==void 0?M_[i.interpolation]:Us,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const m=new c(l[d]+"."+Wn[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Va(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ts?x_:su;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function R_(s,e,t){const n=e.attributes,i=new mn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const h=Va(qi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new C,l=new C;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const v=Va(qi[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new yn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function sh(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=Ha[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return it.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Ln(s,e),R_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?b_(s,e.targets,t):s})}const Rn=2.3,ci=3.15,C_=-Math.PI*.94,Rr=150;function Yo(s){return Math.min(1,Math.max(0,s))}function L_(s){return s*s*(3-2*s)}function ls(s){let e=s%2147483647;return e<=0&&(e+=2147483646),()=>(e=e*16807%2147483647,(e-1)/2147483646)}function $n(s){const e=new Pt(s);return e.colorSpace=ot,e.anisotropy=8,e.needsUpdate=!0,e}function I_(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,1024,1024);n.addColorStop(0,"#8d5a31"),n.addColorStop(.35,"#714423"),n.addColorStop(.68,"#85552c"),n.addColorStop(1,"#523017"),t.fillStyle=n,t.fillRect(0,0,1024,1024);const i=ls(7719),r=372,o=690;for(let f=0;f<178;f++){const m=10+f*7+(i()-.5)*6;t.beginPath();for(let v=0;v<=Math.PI*2+.001;v+=.07){const g=Math.sin(v*3+f*.7)*7+Math.sin(v*7+f*.29)*3,p=m+g,x=r+Math.cos(v)*p*1.18,y=o+Math.sin(v)*p*.72;v===0?t.moveTo(x,y):t.lineTo(x,y)}t.closePath(),t.lineWidth=.6+i()*1.5,t.strokeStyle=f%6===0?"rgba(55, 30, 13, 0.24)":"rgba(173, 119, 69, 0.13)",t.stroke()}for(let f=0;f<1400;f++){const m=i()*1024,v=i()*1024,g=10+i()*80,p=(i()-.5)*20;t.beginPath(),t.moveTo(m,v),t.quadraticCurveTo(m+g*.5,v+p,m+g,v+p*.3),t.strokeStyle=i()>.5?"rgba(56, 30, 13, 0.13)":"rgba(188, 133, 80, 0.13)",t.lineWidth=.7+i()*1.4,t.stroke()}for(const f of[{x:250,y:300,s:1},{x:710,y:810,s:.7}]){for(let m=8;m>=1;m--)t.beginPath(),t.ellipse(f.x,f.y,m*8*f.s,m*4.8*f.s,.35,0,Math.PI*2),t.strokeStyle=`rgba(48, 25, 11, ${.08+m*.012})`,t.lineWidth=1.4,t.stroke();t.beginPath(),t.ellipse(f.x,f.y,10*f.s,5.4*f.s,.35,0,Math.PI*2),t.fillStyle="rgba(44, 22, 10, 0.42)",t.fill()}const a=t.createLinearGradient(0,0,1024,1024);a.addColorStop(0,"rgba(255, 235, 198, 0.26)"),a.addColorStop(.35,"rgba(255, 235, 198, 0.04)"),a.addColorStop(.7,"rgba(255, 240, 210, 0.14)"),a.addColorStop(1,"rgba(255, 235, 198, 0)"),t.fillStyle=a,t.fillRect(0,0,1024,1024);const l=t.createRadialGradient(1024/2,1024/2,1024*.28,1024/2,1024/2,1024*.72);l.addColorStop(0,"rgba(40, 20, 8, 0)"),l.addColorStop(1,"rgba(40, 20, 8, 0.34)"),t.fillStyle=l,t.fillRect(0,0,1024,1024);const c=$n(e);c.wrapS=nn,c.wrapT=nn;const h=document.createElement("canvas");h.width=256,h.height=256;const u=h.getContext("2d");u.fillStyle="#6c411f",u.fillRect(0,0,256,256);for(let f=0;f<260;f++){const m=i()*256;u.beginPath(),u.moveTo(m,0),u.bezierCurveTo(m+10,70,m-12,180,m+4,256),u.strokeStyle=i()>.45?"rgba(35, 18, 8, 0.28)":"rgba(176, 121, 68, 0.2)",u.lineWidth=1+i()*3,u.stroke()}const d=$n(h);return d.wrapS=yt,d.wrapT=nn,d.repeat.set(9,1),{top:c,side:d}}function D_(s,e,t,n){const r=document.createElement("canvas");r.width=256,r.height=256;const o=r.getContext("2d");o.fillStyle=s,o.fillRect(0,0,256,256);const a=ls(n);o.globalAlpha=.16;for(let c=0;c<256;c+=3)o.strokeStyle=c%6===0?e:t,o.lineWidth=1.15,o.beginPath(),o.moveTo(0,c+.5),o.lineTo(256,c+.5),o.stroke();for(let c=0;c<256;c+=3)o.strokeStyle=c%6===0?t:e,o.lineWidth=.8,o.beginPath(),o.moveTo(c+.5,0),o.lineTo(c+.5,256),o.stroke();o.globalAlpha=1;for(let c=0;c<7e3;c++)o.fillStyle=a()>.5?e:t,o.globalAlpha=.08+a()*.12,o.fillRect(a()*256,a()*256,1+a()*1.6,1+a()*1.6);o.globalAlpha=1;const l=$n(r);return l.wrapS=yt,l.wrapT=yt,l.repeat.set(2,3),l}function N_(){const t=document.createElement("canvas");t.width=512,t.height=700;const n=t.getContext("2d"),i=n.createLinearGradient(0,0,512,700);i.addColorStop(0,"#7b3529"),i.addColorStop(.42,"#5e241d"),i.addColorStop(.72,"#6f2c22"),i.addColorStop(1,"#3f120e"),n.fillStyle=i,n.fillRect(0,0,512,700);const r=ls(4512);n.globalAlpha=.1;for(let g=0;g<700;g+=3)n.strokeStyle=g%6===0?"#c98a6e":"#2a0a08",n.lineWidth=1,n.beginPath(),n.moveTo(0,g+.5),n.lineTo(512,g+.5),n.stroke();for(let g=0;g<512;g+=3)n.strokeStyle=g%6===0?"#3a100c":"#b9785e",n.lineWidth=.7,n.beginPath(),n.moveTo(g+.5,0),n.lineTo(g+.5,700),n.stroke();n.globalAlpha=1;for(let g=0;g<11e3;g++)n.fillStyle=r()>.5?"#d49a7e":"#2c0b08",n.globalAlpha=.04+r()*.1,n.fillRect(r()*512,r()*700,1+r()*2,1+r()*2);n.globalAlpha=1;const o=n.createRadialGradient(512*.48,700*.42,80,512*.5,700*.5,430);o.addColorStop(0,"rgba(28, 7, 5, 0)"),o.addColorStop(.72,"rgba(28, 7, 5, 0.08)"),o.addColorStop(1,"rgba(24, 5, 4, 0.46)"),n.fillStyle=o,n.fillRect(0,0,512,700);const a=(g,p,x,y)=>{const _=n.createLinearGradient(g,p,x,y);return _.addColorStop(0,"#8a5c1d"),_.addColorStop(.2,"#efd891"),_.addColorStop(.46,"#c69a3d"),_.addColorStop(.68,"#f9ecb9"),_.addColorStop(.86,"#b8862e"),_.addColorStop(1,"#7d4f17"),_},l=(g,p,x,y,_)=>{n.beginPath(),n.moveTo(g+_,p),n.lineTo(g+x-_,p),n.quadraticCurveTo(g+x,p,g+x,p+_),n.lineTo(g+x,p+y-_),n.quadraticCurveTo(g+x,p+y,g+x-_,p+y),n.lineTo(g+_,p+y),n.quadraticCurveTo(g,p+y,g,p+y-_),n.lineTo(g,p+_),n.quadraticCurveTo(g,p,g+_,p),n.closePath()};n.strokeStyle=a(20,20,492,680),n.lineWidth=5,n.strokeRect(25,25,462,650),n.lineWidth=1.7,n.strokeRect(40,40,432,620);const c=(g,p,x,y)=>{n.save(),n.translate(g,p),n.scale(x,y),n.strokeStyle=a(0,0,64,64),n.lineWidth=2.3,n.lineCap="round",n.beginPath(),n.moveTo(3,58),n.bezierCurveTo(3,22,22,3,58,3),n.moveTo(15,60),n.bezierCurveTo(15,34,34,15,60,15),n.moveTo(16,16),n.bezierCurveTo(16,34,34,52,52,52),n.stroke(),n.beginPath(),n.arc(16,16,3,0,Math.PI*2),n.fillStyle=a(10,10,30,30),n.fill(),n.beginPath(),n.arc(38,6.5,1.5,0,Math.PI*2),n.arc(6.5,38,1.5,0,Math.PI*2),n.fill(),n.restore()};c(46,46,1,1),c(466,46,-1,1),c(46,654,1,-1),c(466,654,-1,-1),l(62,222,388,214,22),n.fillStyle="rgba(43, 11, 8, 0.36)",n.fill(),n.strokeStyle=a(60,220,450,440),n.lineWidth=3,n.stroke(),l(75,235,362,188,15),n.strokeStyle="rgba(232, 201, 126, 0.52)",n.lineWidth=1.1,n.stroke();const h=(g,p,x)=>{n.beginPath(),n.moveTo(g,p-x),n.lineTo(g+x,p),n.lineTo(g,p+x),n.lineTo(g-x,p),n.closePath(),n.fillStyle=a(g-x,p-x,g+x,p+x),n.fill()};h(256,222,6),h(256,436,6);const u="WINNIE-THE-POOH";let d=46;for(n.font=`700 ${d}px Georgia, "Times New Roman", serif`;n.measureText(u).width>320&&d>24;)d-=2,n.font=`700 ${d}px Georgia, "Times New Roman", serif`;n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(22, 5, 3, 0.64)",n.fillText(u,258,306);const f=n.createLinearGradient(0,272,0,338);f.addColorStop(0,"#fdf2c6"),f.addColorStop(.35,"#dcb45c"),f.addColorStop(.6,"#f8e7a3"),f.addColorStop(1,"#a17323"),n.fillStyle=f,n.fillText(u,256,302),n.strokeStyle="rgba(255, 247, 209, 0.55)",n.lineWidth=.9,n.strokeText(u,256,301),n.font='italic 600 23px Georgia, "Times New Roman", serif',n.fillStyle="rgba(24, 7, 4, 0.55)",n.fillText("Un cuento especial para Bea",257,370),n.fillStyle="#eed79a",n.fillText("Un cuento especial para Bea",256,368),n.strokeStyle="rgba(231, 199, 123, 0.74)",n.lineWidth=1.2,n.beginPath(),n.moveTo(160,340),n.lineTo(226,340),n.moveTo(286,340),n.lineTo(352,340),n.stroke(),h(256,340,4),((g,p,x)=>{n.save(),n.translate(g,p),n.scale(x,x),n.fillStyle="rgba(244, 222, 155, 0.78)",n.beginPath(),n.ellipse(-6,-10,10,5.5,-.65,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(6,-10,10,5.5,.65,0,Math.PI*2),n.fill(),n.fillStyle=a(g-14,p-8,g+14,p+8),n.beginPath(),n.ellipse(0,0,13,7.5,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(57, 31, 11, 0.7)",n.lineWidth=1.7;for(const y of[-4,1,6])n.beginPath(),n.moveTo(y-2,-7),n.quadraticCurveTo(y+1,0,y-1,7),n.stroke();n.strokeStyle="rgba(214, 176, 91, 0.9)",n.lineWidth=1.2,n.beginPath(),n.moveTo(-10,-4),n.quadraticCurveTo(-18,-10,-14,-15),n.moveTo(10,-4),n.quadraticCurveTo(18,-10,14,-15),n.stroke(),n.restore()})(256,160,1.15),n.strokeStyle="rgba(228, 196, 119, 0.55)",n.lineWidth=1,n.beginPath(),n.moveTo(150,160),n.quadraticCurveTo(196,148,216,160),n.moveTo(296,160),n.quadraticCurveTo(316,148,362,160),n.stroke(),h(138,160,3),h(374,160,3),n.strokeStyle=a(120,560,392,620),n.lineWidth=1.3,n.beginPath(),n.moveTo(128,588),n.quadraticCurveTo(196,574,220,588),n.moveTo(292,588),n.quadraticCurveTo(316,574,384,588),n.stroke(),n.fillStyle="rgba(219, 177, 88, 0.92)",n.beginPath(),n.ellipse(256,594,24,18,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(243, 219, 158, 0.95)",n.beginPath(),n.ellipse(256,576,27,7,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(90, 56, 18, 0.6)",n.lineWidth=1.6,n.beginPath(),n.ellipse(256,594,24,18,0,0,Math.PI*2),n.stroke(),n.font="700 9px Georgia, serif",n.fillStyle="rgba(84, 51, 17, 0.75)",n.textAlign="center",n.fillText("HUNNY",256,598),h(256,548,5),h(120,588,3),h(392,588,3);const v=n.createLinearGradient(0,0,60,0);return v.addColorStop(0,"rgba(255, 220, 180, 0.18)"),v.addColorStop(1,"rgba(255, 220, 180, 0)"),n.fillStyle=v,n.fillRect(0,0,60,700),$n(t)}function U_(){const t=document.createElement("canvas");t.width=128,t.height=256;const n=t.getContext("2d");n.fillStyle="#efe2c7",n.fillRect(0,0,128,256);const i=ls(6061);for(let r=0;r<256;r+=2)n.strokeStyle=r%6===0?"rgba(150, 120, 78, 0.24)":"rgba(186, 157, 112, 0.2)",n.lineWidth=.7,n.beginPath(),n.moveTo(0,r+.5),n.lineTo(128,r+.5),n.stroke();for(let r=0;r<300;r++)n.fillStyle=i()>.5?"rgba(120, 92, 52, 0.12)":"rgba(255, 250, 233, 0.22)",n.fillRect(i()*128,i()*256,1+i()*3,1);return $n(t)}function F_(){const t=document.createElement("canvas");t.width=1024,t.height=640;const n=t.getContext("2d"),i=ls(1987);n.fillStyle="#f3e8d0",n.fillRect(0,0,1024,640);for(let p=0;p<230;p++){const x=i()*1024,y=i()*640,_=18+i()*130,P=i(),w=P<.55?"236, 226, 203":P<.82?"221, 201, 164":"247, 239, 220",R=n.createRadialGradient(x,y,0,x,y,_);R.addColorStop(0,`rgba(${w}, ${.035+i()*.06})`),R.addColorStop(1,`rgba(${w}, 0)`),n.fillStyle=R,n.beginPath(),n.ellipse(x,y,_,_*.66,i()*Math.PI,0,Math.PI*2),n.fill()}const r=(p,x,y,_,P)=>{n.save(),n.translate(p,x),n.scale(1,_/y);const w=n.createRadialGradient(0,0,0,0,0,y);w.addColorStop(0,P),w.addColorStop(1,"rgba(120, 150, 90, 0)"),n.fillStyle=w,n.beginPath(),n.arc(0,0,y,0,Math.PI*2),n.fill(),n.restore()};r(170,430,230,160,"rgba(126, 160, 88, 0.44)"),r(360,300,200,140,"rgba(112, 147, 80, 0.38)"),r(700,470,250,180,"rgba(124, 158, 87, 0.4)"),r(860,240,190,130,"rgba(141, 168, 95, 0.34)"),r(620,120,180,110,"rgba(131, 163, 92, 0.32)"),r(510,555,170,110,"rgba(105, 139, 78, 0.3)"),r(70,540,210,120,"rgba(101, 136, 74, 0.34)"),r(930,520,170,120,"rgba(110, 144, 80, 0.34)"),r(90,190,140,100,"rgba(132, 160, 92, 0.25)");const o=()=>{n.beginPath(),n.moveTo(632,-20),n.bezierCurveTo(548,92,690,178,616,292),n.bezierCurveTo(560,378,436,402,468,500),n.bezierCurveTo(486,566,386,610,356,662)};n.lineCap="round",n.lineJoin="round",o(),n.strokeStyle="rgba(78, 125, 156, 0.42)",n.lineWidth=50,n.stroke(),o(),n.strokeStyle="rgba(101, 151, 181, 0.58)",n.lineWidth=32,n.stroke(),o(),n.strokeStyle="rgba(173, 211, 225, 0.62)",n.lineWidth=9,n.stroke(),n.strokeStyle="rgba(92, 139, 168, 0.36)",n.lineWidth=1.6;for(let p=0;p<34;p++){const x=i(),y=610-x*190+(i()-.5)*50,_=120+x*360+(i()-.5)*40;n.beginPath(),n.arc(y,_,5+i()*7,.2,Math.PI-.2),n.stroke()}const a=(p,x,y)=>{n.save(),n.translate(p,x),n.scale(y,y),n.strokeStyle="rgba(93, 67, 37, 0.62)",n.lineWidth=2.7,n.lineCap="round",n.beginPath(),n.moveTo(0,20),n.quadraticCurveTo(2,8,0,-3),n.stroke();const _=["rgba(81, 117, 54, 0.58)","rgba(106, 140, 68, 0.55)","rgba(62, 95, 46, 0.48)"];for(let P=0;P<3;P++)n.fillStyle=_[P],n.beginPath(),n.arc((P-1)*7,-9-P*5,17-P*2,0,Math.PI*2),n.fill();n.restore()},l=[[72,138,1.05],[130,198,.85],[92,268,.92],[168,290,.98],[104,370,.9],[180,520,.98],[254,462,.76],[318,548,.92],[374,470,.7],[440,360,.82],[488,578,.7],[548,250,.85],[590,168,.72],[658,246,.92],[720,176,.76],[782,324,.95],[842,408,.82],[896,470,.9],[928,352,.72],[944,585,.8],[612,566,.76],[706,590,.82],[800,540,.7],[556,120,.68],[330,132,.82],[420,96,.65],[224,100,.72],[962,170,.66],[50,480,.8],[500,330,.55],[732,428,.6],[864,560,.66]];for(const[p,x,y]of l)a(p,x,y);for(let p=0;p<95;p++){const x=34+i()*956,y=110+i()*480,_=1.2+i()*2.2,P=i()>.62?"rgba(181, 92, 70, 0.75)":i()>.3?"rgba(216, 166, 68, 0.78)":"rgba(132, 104, 154, 0.55)";n.fillStyle=P,n.beginPath();for(let w=0;w<5;w++){const R=w/5*Math.PI*2;n.arc(x+Math.cos(R)*_,y+Math.sin(R)*_,_*.8,0,Math.PI*2)}n.fill(),n.fillStyle="rgba(245, 218, 139, 0.9)",n.beginPath(),n.arc(x,y,_*.6,0,Math.PI*2),n.fill()}((p,x)=>{n.save(),n.translate(p,x),n.fillStyle="rgba(112, 78, 42, 0.82)",n.beginPath(),n.moveTo(-14,105),n.quadraticCurveTo(-8,40,-8,-4),n.lineTo(9,-4),n.quadraticCurveTo(10,42,16,105),n.closePath(),n.fill(),n.strokeStyle="rgba(77, 50, 25, 0.55)",n.lineWidth=2,n.beginPath(),n.moveTo(-14,105),n.quadraticCurveTo(-30,112,-38,120),n.moveTo(16,105),n.quadraticCurveTo(32,110,38,118),n.stroke();for(const[_,P,w,R]of[[-3,22,-34,4],[3,40,34,18],[-2,62,-30,52]])n.beginPath(),n.moveTo(_,P),n.quadraticCurveTo((_+w)/2,P-10,w,R),n.stroke();const y=[[-34,-44,36,"rgba(103, 136, 71, 0.42)"],[28,-50,40,"rgba(87, 121, 62, 0.4)"],[-8,-72,44,"rgba(120, 151, 84, 0.4)"],[-52,-18,30,"rgba(94, 127, 67, 0.4)"],[48,-14,32,"rgba(110, 142, 76, 0.38)"],[6,-20,46,"rgba(78, 110, 59, 0.28)"]];for(const[_,P,w,R]of y)n.fillStyle=R,n.beginPath(),n.arc(_,P,w,0,Math.PI*2),n.fill();n.fillStyle="rgba(232, 210, 172, 0.92)",n.fillRect(-33,-66,66,50),n.strokeStyle="rgba(103, 72, 38, 0.72)",n.lineWidth=2,n.strokeRect(-33,-66,66,50),n.fillStyle="rgba(142, 78, 47, 0.9)",n.beginPath(),n.moveTo(-42,-66),n.lineTo(0,-96),n.lineTo(42,-66),n.closePath(),n.fill(),n.strokeStyle="rgba(89, 48, 27, 0.7)",n.stroke(),n.fillStyle="rgba(104, 67, 34, 0.88)",n.beginPath(),n.moveTo(-9,-16),n.lineTo(-9,-40),n.quadraticCurveTo(0,-49,9,-40),n.lineTo(9,-16),n.closePath(),n.fill(),n.fillStyle="rgba(244, 222, 158, 0.9)",n.beginPath(),n.arc(20,-44,7,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(106, 70, 36, 0.8)",n.lineWidth=1.6,n.stroke(),n.beginPath(),n.moveTo(20,-51),n.lineTo(20,-37),n.moveTo(13,-44),n.lineTo(27,-44),n.stroke(),n.fillStyle="rgba(123, 80, 41, 0.9)",n.fillRect(24,-86,9,22);for(const[_,P,w]of[[-58,-34,22],[58,-36,20],[14,-88,18]])n.fillStyle="rgba(112, 145, 78, 0.3)",n.beginPath(),n.arc(_,P,w,0,Math.PI*2),n.fill();n.restore()})(226,244),n.save(),n.translate(962,596),n.fillStyle="rgba(218, 190, 144, 0.9)",n.beginPath(),n.ellipse(0,10,18,15,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(178, 132, 74, 0.9)",n.beginPath(),n.ellipse(0,-4,20,5.5,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(103, 72, 38, 0.75)",n.lineWidth=1.6,n.beginPath(),n.ellipse(0,10,18,15,0,0,Math.PI*2),n.stroke(),n.font="700 8px Georgia, serif",n.fillStyle="rgba(91, 58, 27, 0.8)",n.textAlign="center",n.textBaseline="middle",n.fillText("HUNNY",0,10),n.restore(),n.save(),n.translate(452,438),n.rotate(-.52);for(let p=-5;p<=5;p++)n.fillStyle=p%2===0?"rgba(158, 108, 60, 0.95)":"rgba(137, 91, 48, 0.95)",n.fillRect(p*9-4,-26,8,52),n.strokeStyle="rgba(92, 57, 28, 0.6)",n.lineWidth=1,n.strokeRect(p*9-4,-26,8,52);n.strokeStyle="rgba(105, 65, 32, 0.92)",n.lineWidth=3.4,n.beginPath(),n.moveTo(-52,-30),n.lineTo(52,-30),n.moveTo(-52,30),n.lineTo(52,30),n.stroke(),n.lineWidth=2.2;for(let p=-48;p<=48;p+=16)n.beginPath(),n.moveTo(p,-32),n.lineTo(p,32),n.stroke();n.restore(),n.save(),n.translate(890,96),n.strokeStyle="rgba(94, 69, 40, 0.58)",n.lineWidth=2,n.beginPath(),n.arc(0,0,47,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(0,0,38,0,Math.PI*2),n.stroke();const h=(p,x,y,_)=>{n.beginPath();for(let P=0;P<8;P++){const w=y+P/8*Math.PI*2,R=P%2===0?p:x,L=Math.cos(w)*R,b=Math.sin(w)*R;P===0?n.moveTo(L,b):n.lineTo(L,b)}n.closePath(),n.fillStyle=_,n.fill(),n.strokeStyle="rgba(88, 61, 34, 0.55)",n.lineWidth=1.1,n.stroke()};h(34,9,0,"rgba(151, 78, 54, 0.52)"),h(27,7,Math.PI/8,"rgba(105, 82, 50, 0.5)"),n.fillStyle="#f1e2c1",n.beginPath(),n.arc(0,0,7,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(88, 61, 34, 0.6)",n.stroke(),n.fillStyle="rgba(76, 53, 32, 0.82)",n.font='700 18px Georgia, "Times New Roman", serif',n.textAlign="center",n.textBaseline="middle",n.fillText("N",0,-59),n.fillText("S",0,59),n.fillText("E",59,0),n.fillText("O",-59,0),n.restore();const u=(p,x,y,_,P,w)=>{n.save(),n.translate(x,y),n.rotate(P),n.font=`italic 700 ${_}px ${w}`,n.textAlign="center",n.textBaseline="middle",n.lineWidth=7,n.lineJoin="round",n.strokeStyle="rgba(247, 238, 216, 0.8)",n.strokeText(p,0,0),n.fillStyle="rgba(64, 43, 26, 0.96)",n.fillText(p,0,0),n.restore()},d='Georgia, "Times New Roman", serif';u("El Bosque de los Cien Acres",255,62,31,-.02,d),u("Casa de Pooh",246,332,27,-.04,d),u("Puente de los Palitos",348,520,24,-.07,d),u("Bosque de los 100 Acres",778,566,25,.02,d),u("Salamanca → Barcelona",760,205,22,-.06,d);const f=(p,x,y)=>{n.save(),n.translate(p,x),n.scale(y,y),n.fillStyle="rgba(247, 231, 183, 0.7)",n.beginPath(),n.ellipse(-3,-5,5,3,-.6,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(3,-5,5,3,.6,0,Math.PI*2),n.fill(),n.fillStyle="rgba(188, 143, 56, 0.9)",n.beginPath(),n.ellipse(0,0,6,3.4,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(83, 54, 24, 0.6)",n.lineWidth=1,n.beginPath(),n.moveTo(-2,-3),n.lineTo(-2,3),n.moveTo(2,-3),n.lineTo(2,3),n.stroke(),n.restore()};f(300,206,1),f(330,188,.8),f(282,182,.7),n.save(),n.strokeStyle="rgba(169, 63, 47, 0.9)",n.lineWidth=5,n.lineCap="round",n.setLineDash([9,10]),n.beginPath(),n.moveTo(142,592),n.bezierCurveTo(250,528,300,566,390,532),n.bezierCurveTo(560,468,616,414,700,356),n.bezierCurveTo(756,318,788,298,838,272),n.stroke(),n.setLineDash([]),n.restore(),((p,x,y,_)=>{n.beginPath();for(let P=0;P<10;P++){const w=-Math.PI/2+P/10*Math.PI*2,R=P%2===0?y:_,L=p+Math.cos(w)*R,b=x+Math.sin(w)*R;P===0?n.moveTo(L,b):n.lineTo(L,b)}n.closePath(),n.fillStyle="rgba(220, 166, 63, 0.95)",n.fill(),n.strokeStyle="rgba(146, 83, 38, 0.9)",n.lineWidth=2,n.stroke()})(860,258,18,7.5);const v=n.createLinearGradient(492,0,532,0);v.addColorStop(0,"rgba(117, 88, 54, 0)"),v.addColorStop(.5,"rgba(117, 88, 54, 0.16)"),v.addColorStop(1,"rgba(117, 88, 54, 0)"),n.fillStyle=v,n.fillRect(492,0,40,640);for(let p=0;p<5200;p++)n.fillStyle=i()>.5?"rgba(92, 71, 42, 0.035)":"rgba(255, 251, 238, 0.05)",n.fillRect(i()*1024,i()*640,1+i()*1.6,1);for(let p=0;p<46;p++)n.fillStyle=`rgba(124, 91, 51, ${.03+i()*.05})`,n.beginPath(),n.arc(i()*1024,i()*640,1+i()*3.4,0,Math.PI*2),n.fill();const g=n.createRadialGradient(1024/2,640/2,640*.25,1024/2,640/2,640*.86);return g.addColorStop(0,"rgba(120, 88, 50, 0)"),g.addColorStop(1,"rgba(106, 74, 38, 0.28)"),n.fillStyle=g,n.fillRect(0,0,1024,640),$n(t)}function rh(s,e,t,n){const i=n?64:256,r=document.createElement("canvas");r.width=i,r.height=i;const o=r.getContext("2d");o.clearRect(0,0,i,i);const a=i/2,l=i/2,c=o.createRadialGradient(a,l,0,a,l,i/2);if(c.addColorStop(0,s),c.addColorStop(.35,e),c.addColorStop(1,t),o.fillStyle=c,o.fillRect(0,0,i,i),n){const h=i*.46,u=i*.085;o.fillStyle="rgba(255, 255, 245, 0.95)",o.beginPath(),o.moveTo(a,l-h),o.quadraticCurveTo(a+u,l-u,a+h,l),o.quadraticCurveTo(a+u,l+u,a,l+h),o.quadraticCurveTo(a-u,l+u,a-h,l),o.quadraticCurveTo(a-u,l-u,a,l-h),o.closePath(),o.fill()}return $n(r)}function O_(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createRadialGradient(256/2,256/2,8,256/2,256/2,256/2);return n.addColorStop(0,"rgba(18, 10, 4, 0.7)"),n.addColorStop(.5,"rgba(18, 10, 4, 0.35)"),n.addColorStop(1,"rgba(18, 10, 4, 0)"),t.fillStyle=n,t.fillRect(0,0,256,256),$n(e)}function oh(s,e){const t=new Qn(s,e,36,32),n=t.attributes.position;for(let i=0;i<n.count;i++){const r=n.getX(i),o=n.getY(i),a=r/s+.5,l=o/e+.5,c=.052*Math.sin(Math.PI*a)*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,l))),.72);n.setZ(i,c)}return n.needsUpdate=!0,t.computeVertexNormals(),t}function ah(s,e,t){const n=s.attributes.uv;for(let i=0;i<n.count;i++)n.setX(i,e+n.getX(i)*t);n.needsUpdate=!0}class B_{constructor(){I(this,"group",new Fe);I(this,"frontCoverPivot",new Fe);I(this,"bookTilt",new Fe);I(this,"proceduralBook",new Fe);I(this,"externalGroup",new Fe);I(this,"pageSpread",new Fe);I(this,"claspPivot",new Fe);I(this,"leftPage");I(this,"pageMaterial");I(this,"glowSprite");I(this,"glowMaterial");I(this,"glowLight");I(this,"sparklePoints");I(this,"sparkleGeometry");I(this,"sparkleMaterial");I(this,"sparkleBase");I(this,"sparklePhase");I(this,"targetOpen",0);I(this,"currentOpen",0);I(this,"externalRequested",!1);this.group.name="StorybookIntro",this.buildDesk(),this.buildBook(),this.buildSparkles(),this.applyOpenTransforms()}setOpenProgress(e){this.targetOpen=Yo(e)}getOpenProgress(){return this.currentOpen}tryLoadExternalGlb(e="./models/pooh-book.glb"){this.externalRequested||(this.externalRequested=!0,typeof fetch=="function"&&fetch(e,{method:"HEAD"}).then(t=>{if(!t.ok)return;new Kv().load(e,i=>{const r=i.scene;r.traverse(u=>{const d=u;d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)});const a=new mn().setFromObject(r).getSize(new C),l=Math.min(2.35/Math.max(a.x,1e-4),2.85/Math.max(a.y,1e-4));r.scale.setScalar(Math.min(l,3.5));const c=new mn().setFromObject(r),h=c.getCenter(new C);r.position.x-=h.x,r.position.z-=h.z,r.position.y-=c.min.y,this.externalGroup.add(r),this.proceduralBook.visible=!1},void 0,()=>{this.proceduralBook.visible=!0})}).catch(()=>{}))}update(e,t){const n=Math.min(.1,Math.max(0,t)),i=1-Math.exp(-2.15*n);this.currentOpen+=(this.targetOpen-this.currentOpen)*i,Math.abs(this.targetOpen-this.currentOpen)<4e-4&&(this.currentOpen=this.targetOpen),this.currentOpen=Yo(this.currentOpen),this.applyOpenTransforms();const r=this.sparkleGeometry.getAttribute("position"),o=this.sparkleBase.length/3;for(let l=0;l<o;l++){const c=l*3,h=this.sparklePhase[l],u=(this.sparkleBase[c+1]+e*.075)%3;r.setX(l,this.sparkleBase[c]+Math.sin(e*.55+h)*.09),r.setY(l,.32+u),r.setZ(l,this.sparkleBase[c+2]+Math.cos(e*.43+h)*.07)}r.needsUpdate=!0;const a=.62+.3*Math.sin(e*1.7);this.sparkleMaterial.opacity=this.currentOpen*a}buildDesk(){const e=I_(),t=new xt({map:e.top,color:"#ffffff",roughness:.42,metalness:.04,clearcoat:.6,clearcoatRoughness:.32}),n=new pe({map:e.side,color:"#b98c5e",roughness:.62,metalness:.03}),i=new pe({color:"#3b2412",roughness:.9}),r=new V(new rt(3.55,3.72,.3,96,1),[n,t,i]);r.position.y=-.15,r.receiveShadow=!0,this.group.add(r);const o=new V(new Qn(4.8,3.2),new fn({map:O_(),transparent:!0,opacity:.6,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(-.72,.014,.22),this.group.add(o);const a=new V(new Qe(2.9,.05,.14),new pe({color:"#b58a3a",metalness:.85,roughness:.3}));a.position.set(0,.04,.4),a.castShadow=!0,this.group.add(a)}buildBook(){const e=D_("#4b1b16","#8c4b3b","#2a0c09",3007),t=new pe({map:e,color:"#c79a88",roughness:.78,metalness:.03}),n=new pe({color:"#37110e",roughness:.82,metalness:.02}),i=new pe({color:"#d3a33c",metalness:.92,roughness:.26,emissive:"#3a2500",emissiveIntensity:.16}),r=new pe({color:"#3a1e14",roughness:.76,metalness:.02}),o=new xt({map:N_(),color:"#ffffff",roughness:.58,metalness:.04,clearcoat:.32,clearcoatRoughness:.52});this.bookTilt.position.set(0,.018,.06),this.bookTilt.rotation.x=-.055,this.group.add(this.bookTilt),this.bookTilt.add(this.proceduralBook),this.bookTilt.add(this.externalGroup),this.externalGroup.position.set(0,.02,.12);const a=new V(new Qe(Rn,ci,.09),t);a.position.set(0,ci/2,-.025),a.castShadow=!0,a.receiveShadow=!0,this.proceduralBook.add(a);const l=new pe({map:U_(),color:"#fff8e8",roughness:.94,metalness:0}),c=new V(new Qe(2.24,3.08,.16),l);c.position.set(0,ci/2,.075),c.castShadow=!0,c.receiveShadow=!0,this.proceduralBook.add(c);const h=new V(new rt(.1,.1,3.16,16,1),t);h.position.set(-Rn/2,ci/2,.12),h.scale.z=1.55,h.castShadow=!0,this.proceduralBook.add(h);for(const _ of[.33,2.82]){const P=new V(new rt(.113,.113,.05,16,1),i);P.position.set(-Rn/2,_,.12),P.scale.z=1.55,this.proceduralBook.add(P)}const u=F_();this.pageMaterial=new pe({map:u,color:"#fffaf0",roughness:.93,metalness:0,side:qt,emissive:new Ee("#7a521e"),emissiveIntensity:.02});const d=oh(2.28,3.1);ah(d,.5,.5);const f=new V(d,this.pageMaterial);f.position.set(0,ci/2,.168),f.receiveShadow=!0,this.pageSpread.add(f);const m=oh(2.28,3.1);ah(m,0,.5),this.leftPage=new V(m,this.pageMaterial),this.leftPage.position.set(Rn/2,0,-.052),this.leftPage.rotation.y=Math.PI,this.leftPage.receiveShadow=!0,this.leftPage.visible=!1,this.frontCoverPivot.add(this.leftPage),this.proceduralBook.add(this.pageSpread),this.frontCoverPivot.name="frontCoverPivot",this.frontCoverPivot.position.set(-Rn/2,ci/2,.275);const v=new V(new Qe(Rn,ci,.075),[t,t,t,t,o,n]);v.position.set(Rn/2,0,0),v.castShadow=!0,v.receiveShadow=!0,this.frontCoverPivot.add(v),this.proceduralBook.add(this.frontCoverPivot);const g=new V(new Qe(.16,.66,.44),r);g.position.set(Rn/2+.04,1.38,.075),g.castShadow=!0,this.proceduralBook.add(g),this.claspPivot.position.set(Rn/2+.08,1.38,.315);const p=new V(new Qe(.19,.31,.055),i);p.position.set(.015,0,0),p.castShadow=!0,this.claspPivot.add(p);const x=new V(new At(.082,.017,10,24),i);x.position.set(.015,0,.042),x.castShadow=!0,this.claspPivot.add(x);const y=new nt(.026,10,8);for(const _ of[-.22,.22]){const P=new V(y,i);P.position.set(.015,_,.04),this.claspPivot.add(P)}this.proceduralBook.add(this.claspPivot),this.glowMaterial=new jr({map:rh("rgba(255, 229, 164, 0.95)","rgba(255, 202, 106, 0.34)","rgba(255, 190, 90, 0)",!1),color:"#ffd887",transparent:!0,opacity:0,depthWrite:!1,blending:pi}),this.glowSprite=new tl(this.glowMaterial),this.glowSprite.position.set(-1.15,1.78,1.15),this.glowSprite.scale.set(4.5,2.7,1),this.glowSprite.visible=!1,this.bookTilt.add(this.glowSprite),this.glowLight=new no("#ffcf7a",0,5.2,2),this.glowLight.position.set(-1,2.3,1.5),this.bookTilt.add(this.glowLight)}buildSparkles(){const e=new Float32Array(Rr*3);this.sparkleBase=new Float32Array(Rr*3),this.sparklePhase=new Float32Array(Rr);const t=ls(8123);for(let n=0;n<Rr;n++){const i=n*3;this.sparkleBase[i]=-3.05+t()*4.05,this.sparkleBase[i+1]=t()*3,this.sparkleBase[i+2]=.36+t()*.62,e[i]=this.sparkleBase[i],e[i+1]=.32+this.sparkleBase[i+1],e[i+2]=this.sparkleBase[i+2],this.sparklePhase[n]=t()*Math.PI*2}this.sparkleGeometry=new Tt,this.sparkleGeometry.setAttribute("position",new Dt(e,3)),this.sparkleMaterial=new Vs({map:rh("rgba(255, 255, 240, 1)","rgba(255, 223, 146, 0.5)","rgba(255, 210, 120, 0)",!0),color:"#ffe3a1",size:.085,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:pi}),this.sparklePoints=new Kr(this.sparkleGeometry,this.sparkleMaterial),this.sparklePoints.frustumCulled=!1,this.sparklePoints.visible=!1,this.bookTilt.add(this.sparklePoints)}applyOpenTransforms(){const e=Yo(this.currentOpen),t=L_(e);this.frontCoverPivot.rotation.y=C_*t,this.claspPivot.rotation.z=.5*t,this.claspPivot.rotation.x=-.2*t,this.claspPivot.position.z=.315+.085*t,this.leftPage.visible=e>.008,this.pageMaterial.emissiveIntensity=.02+.2*t,this.glowSprite.visible=t>.004,this.glowMaterial.opacity=.13*t,this.glowLight.intensity=.72*t,this.sparklePoints.visible=t>.004}}class k_{constructor(){I(this,"group",new Fe);I(this,"potGroup",new Fe);I(this,"dipperGroup",new Fe);I(this,"honeyCoatMesh");I(this,"potBaseY",.04);I(this,"dipperRestOffset",new C(0,.58,.02));I(this,"restRotX",-.06);I(this,"restRotY",.22);I(this,"restRotZ",.16);I(this,"honeyPoolMat");I(this,"honeyCoatMat");I(this,"dripGeometry",new nt(.03,12,10));I(this,"dripMaterial");I(this,"drips",[]);I(this,"hasHoney",!1);I(this,"dipperTarget",null);I(this,"tmpVec",new C);I(this,"tmpVec2",new C);I(this,"potWorldPos",new C);this.group.name="HoneyPotTool",this.potGroup.name="HunnyPot",this.dipperGroup.name="HoneyDipper",this.potGroup.position.set(-1.02,this.potBaseY,.78),this.potGroup.rotation.y=.28;const e=this.createPotTexture(),t=new pe({map:e,roughness:.34,metalness:.06,side:qt}),n=[[.18,0],[.3,.012],[.365,.08],[.392,.19],[.383,.31],[.345,.41],[.3,.49],[.272,.545],[.288,.565]],i=new al(n.map(([y,_])=>new oe(y,_))).getPoints(44),r=new V(new Zr(i,64,Math.PI,Math.PI*2),t);r.castShadow=!0,r.receiveShadow=!0;const o=new V(new rt(.185,.2,.028,32),new pe({color:"#a4682f",roughness:.42}));o.position.y=.014,o.castShadow=!0,o.receiveShadow=!0;const a=new V(new At(.283,.022,12,48),new pe({color:"#6d4525",roughness:.3,metalness:.12}));a.rotation.x=Math.PI*.5,a.position.y=.563,a.castShadow=!0;const l=new V(new rt(.255,.305,.22,32,1,!0),new pe({color:"#7b4a22",roughness:.55,side:qt}));l.position.y=.445,this.honeyPoolMat=new xt({color:"#f0a41c",emissive:"#8a4b00",emissiveIntensity:.38,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.03,transmission:.35,thickness:.12,ior:1.45,transparent:!0,opacity:.96});const c=new V(new $r(.252,48),this.honeyPoolMat);c.rotation.x=-Math.PI*.5,c.position.y=.543;const h=new V(new At(.248,.011,8,48),this.honeyPoolMat);h.rotation.x=Math.PI*.5,h.position.y=.543,this.potGroup.add(r,o,a,l,c,h);const u=new pe({color:"#b9824c",roughness:.58,metalness:0}),d=new pe({color:"#8d5c31",roughness:.66}),f=new V(new rt(.026,.021,.46,14),u);f.position.y=-.3,f.castShadow=!0;const m=new V(new rt(.038,.03,.05,14),d);m.position.y=-.085;const v=new V(new nt(.027,12,10),d);v.position.y=-.535,this.dipperGroup.add(f,m,v);const g=new V(new nt(.07,16,14),u);g.scale.set(1,1.25,1),this.dipperGroup.add(g);const p=6;for(let y=0;y<p;y++){const _=y/(p-1),P=-.085+_*.17,w=.062+Math.sin(_*Math.PI)*.054,R=new V(new At(w,.017,10,28),y%2===0?u:d);R.rotation.x=Math.PI*.5,R.position.y=P,R.castShadow=!0,this.dipperGroup.add(R)}this.honeyCoatMat=new xt({color:"#f4b01f",emissive:"#a85a00",emissiveIntensity:.55,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,transmission:.42,thickness:.16,ior:1.46,transparent:!0,opacity:.88}),this.honeyCoatMesh=new V(new nt(.135,24,18),this.honeyCoatMat),this.honeyCoatMesh.scale.set(1.03,1.1,1.03),this.honeyCoatMesh.castShadow=!1,this.honeyCoatMesh.visible=!1;const x=new V(new nt(.042,12,10),this.honeyCoatMat);x.scale.set(.85,1.55,.85),x.position.set(.012,-.165,.02),this.honeyCoatMesh.add(x),this.dipperGroup.add(this.honeyCoatMesh),this.dripMaterial=new xt({color:"#f7b221",emissive:"#8f5000",emissiveIntensity:.42,roughness:.06,metalness:0,clearcoat:1,transmission:.3,thickness:.08,transparent:!0,opacity:.94}),this.dipperGroup.position.copy(this.potGroup.position).add(this.dipperRestOffset),this.dipperGroup.rotation.set(this.restRotX,this.restRotY,this.restRotZ),this.group.add(this.potGroup,this.dipperGroup)}setVisible(e){this.group.visible=e,e||(this.dipperTarget=null)}setHasHoney(e){this.hasHoney=e,this.honeyCoatMesh.visible=e}getHasHoney(){return this.hasHoney}isPointOverPot(e,t){return this.potGroup.updateWorldMatrix(!0,!0),e.intersectObject(this.potGroup,!0).length>0?!0:(this.potGroup.getWorldPosition(this.potWorldPos),t?t.distanceTo(this.potWorldPos)<.72:(this.tmpVec.copy(this.potWorldPos).add(this.tmpVec2.set(0,.28,0)),e.ray.distanceToPoint(this.tmpVec)<.5))}setDipperTarget(e){if(!e){this.dipperTarget=null;return}this.group.updateWorldMatrix(!0,!1),this.tmpVec.copy(e),this.group.worldToLocal(this.tmpVec),this.dipperTarget?this.dipperTarget.copy(this.tmpVec):this.dipperTarget=this.tmpVec.clone()}spawnHoneyDrip(){if(this.drips.length>=28)return;this.dipperGroup.updateMatrix();const e=this.tmpVec.set(0,-.55,0).applyMatrix4(this.dipperGroup.matrix);e.x+=(Math.random()-.5)*.03,e.z+=(Math.random()-.5)*.03;const t=new V(this.dripGeometry,this.dripMaterial);t.position.copy(e),t.scale.set(.85,1.35,.85),this.group.add(t),this.drips.push({mesh:t,vel:new C((Math.random()-.5)*.05,-.12,(Math.random()-.5)*.04),life:0,maxLife:1.1+Math.random()*.5})}update(e,t){const n=Math.min(t,.05);this.potGroup.position.y=this.potBaseY+Math.sin(e*1.7)*.008,this.potGroup.rotation.z=Math.sin(e*.85)*.012;const i=.5+.5*Math.sin(e*2.4);this.honeyPoolMat.emissiveIntensity=.32+i*.2,this.honeyCoatMat.emissiveIntensity=.5+i*.32,this.honeyCoatMat.opacity=.84+i*.08;const r=1-Math.exp(-n*14);let o=this.restRotX,a=this.restRotY,l=this.restRotZ;this.dipperTarget?(this.tmpVec.copy(this.dipperTarget),a=.12+Math.sin(e*2.3)*.16,o=Ue.clamp((this.dipperTarget.y-this.dipperGroup.position.y)*1.6,-.5,.5),l=Ue.clamp(-(this.dipperTarget.x-this.dipperGroup.position.x)*1.8,-.62,.62)):this.tmpVec.copy(this.potGroup.position).add(this.dipperRestOffset),this.dipperGroup.position.lerp(this.tmpVec,r),this.dipperGroup.rotation.x+=(o-this.dipperGroup.rotation.x)*r,this.dipperGroup.rotation.y+=(a-this.dipperGroup.rotation.y)*r,this.dipperGroup.rotation.z+=(l-this.dipperGroup.rotation.z)*r,this.dipperGroup.updateMatrix();for(let c=this.drips.length-1;c>=0;c--){const h=this.drips[c];if(h.life+=n,h.life>=h.maxLife||h.mesh.position.y<.03){this.group.remove(h.mesh),this.drips.splice(c,1);continue}h.vel.y-=1.35*n,h.mesh.position.addScaledVector(h.vel,n);const u=1+Math.min(h.vel.length()*.22,.5);h.mesh.scale.set(.85/u,1.35*u,.85/u);const d=1-h.life/h.maxLife;h.mesh.scale.multiplyScalar(Math.max(.4,d))}}createPotTexture(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const n=t.getContext("2d"),i=n.createLinearGradient(0,0,0,1024);i.addColorStop(0,"#e9b76b"),i.addColorStop(.3,"#dea251"),i.addColorStop(.7,"#cd8c3c"),i.addColorStop(1,"#b3732f"),n.fillStyle=i,n.fillRect(0,0,1024,1024);let r=20261209;const o=()=>(r=r*16807%2147483647,(r-1)/2147483646);for(let u=0;u<90;u++){const d=o()*1024,f=o()*1024,m=30+o()*130,v=n.createRadialGradient(d,f,0,d,f,m),g=o()>.5;v.addColorStop(0,g?"rgba(255,229,175,0.16)":"rgba(122,74,30,0.12)"),v.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=v,n.fillRect(d-m,f-m,m*2,m*2)}for(let u=0;u<2400;u++){const d=o()*1024,f=o()*1024,m=.6+o()*2;n.fillStyle=o()>.45?"rgba(255,232,183,0.22)":"rgba(110,64,24,0.16)",n.beginPath(),n.arc(d,f,m,0,Math.PI*2),n.fill()}const a=26;for(let u=0;u<a;u++){const d=u/a*1024+o()*26,f=18+o()*38,m=42+o()*150;this.drawHoneyDrip(n,d,-4,f,m),d<120&&this.drawHoneyDrip(n,d+1024,-4,f,m),d>904&&this.drawHoneyDrip(n,d-1024,-4,f,m)}n.fillStyle="rgba(92,55,24,0.55)",n.fillRect(0,0,1024,10);const l=["H","U","N","N","Y"],c=[{dx:-232,dy:4,rot:-.1,scale:1},{dx:-118,dy:-7,rot:.05,scale:.94},{dx:-6,dy:8,rot:-.04,scale:1.03},{dx:106,dy:-5,rot:.07,scale:.97},{dx:220,dy:7,rot:-.11,scale:1}];n.save(),n.translate(1024*.5,566),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";for(let u=0;u<l.length;u++){const d=c[u];n.save(),n.translate(d.dx,d.dy),n.rotate(d.rot),n.font=`bold ${Math.round(148*d.scale)}px Georgia, 'Times New Roman', serif`,n.lineWidth=10,n.strokeStyle="rgba(48,26,12,0.85)",n.strokeText(l[u],0,0),n.fillStyle="#3a2110",n.fillText(l[u],0,0),n.fillStyle="rgba(255,220,160,0.16)",n.font=`bold ${Math.round(148*d.scale)}px Georgia, 'Times New Roman', serif`,n.fillText(l[u],-2,-3),n.restore()}n.restore();const h=new Pt(t);return h.colorSpace=ot,h.wrapS=yt,h.wrapT=nn,h.anisotropy=4,h}drawHoneyDrip(e,t,n,i,r){const o=i*.5,a=e.createLinearGradient(0,n,0,n+r);a.addColorStop(0,"rgba(222,150,32,0.95)"),a.addColorStop(.45,"rgba(246,181,46,0.95)"),a.addColorStop(1,"rgba(226,151,26,0.9)"),e.fillStyle=a,e.beginPath(),e.moveTo(t-o,n),e.bezierCurveTo(t-o,n+r*.45,t-o*.9,n+r,t,n+r),e.bezierCurveTo(t+o*.9,n+r,t+o,n+r*.45,t+o,n),e.closePath(),e.fill(),e.beginPath(),e.arc(t,n+r,o*.86,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,240,190,0.5)",e.beginPath(),e.ellipse(t-o*.28,n+r*.5,o*.2,r*.22,0,0,Math.PI*2),e.fill()}}const gn={book:{top:"#dcc5a6",mid:"#f4e6d0",bottom:"#e7d1b5",glow:"#ffdf9e",fog:"#efe1cb"},home:{top:"#e3d0be",mid:"#fbf2e5",bottom:"#f2e0cd",glow:"#ffe4b8",fog:"#f6eadb"},journey:{top:"#546d96",mid:"#a8bdd9",bottom:"#f2d9c0",glow:"#ffdfb0",fog:"#c9d7e8"},hospital:{top:"#dce6df",mid:"#f7f3e8",bottom:"#efe2ce",glow:"#fff0c8",fog:"#f3eee2"},finale:{top:"#deb892",mid:"#fdf0d9",bottom:"#f5dcba",glow:"#ffd88a",fog:"#faebd4"}};class z_{constructor(){I(this,"mesh");I(this,"uniforms");I(this,"targetTop",new Ee(gn.book.top));I(this,"targetMid",new Ee(gn.book.mid));I(this,"targetBottom",new Ee(gn.book.bottom));I(this,"targetGlow",new Ee(gn.book.glow));I(this,"targetFog",new Ee(gn.book.fog));this.uniforms={uTop:{value:new Ee(gn.book.top)},uMid:{value:new Ee(gn.book.mid)},uBottom:{value:new Ee(gn.book.bottom)},uGlow:{value:new Ee(gn.book.glow)},uGlowDir:{value:new C(.32,.36,-.88).normalize()}};const e=new On({uniforms:this.uniforms,side:Ht,depthWrite:!1,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uBottom;
        uniform vec3 uGlow;
        uniform vec3 uGlowDir;
        varying vec3 vDir;

        void main() {
          float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 col = h < 0.48
            ? mix(uBottom, uMid, smoothstep(0.15, 0.48, h))
            : mix(uMid, uTop, smoothstep(0.48, 0.9, h));

          float sun = pow(max(dot(normalize(vDir), normalize(uGlowDir)), 0.0), 4.0);
          col = mix(col, uGlow, sun * 0.38);
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.mesh=new V(new nt(34,32,24),e),this.mesh.renderOrder=-10}setPalette(e){const t=gn[e];this.targetTop.set(t.top),this.targetMid.set(t.mid),this.targetBottom.set(t.bottom),this.targetGlow.set(t.glow),this.targetFog.set(t.fog)}update(e){const t=Math.min(1,e*1.8);this.uniforms.uTop.value.lerp(this.targetTop,t),this.uniforms.uMid.value.lerp(this.targetMid,t),this.uniforms.uBottom.value.lerp(this.targetBottom,t),this.uniforms.uGlow.value.lerp(this.targetGlow,t)}}function ru(s,e){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d"),i=n.createRadialGradient(64,64,4,64,64,60);i.addColorStop(0,s),i.addColorStop(.42,e),i.addColorStop(1,"rgba(255, 240, 200, 0)"),n.fillStyle=i,n.fillRect(0,0,128,128);const r=new Pt(t);return r.colorSpace=ot,r}function G_(s){const e=Hi(),t=new pe({map:e.oakWoodMap,color:"#c89b6e",roughness:.72}),n=new V(new Qe(4.6,1.55,.16),t);n.position.set(0,.92,-2.06),n.receiveShadow=!0,s.add(n);const i=new V(new rt(.11,.11,4.66,16),t);i.rotation.z=Math.PI*.5,i.position.set(0,1.7,-2.06),s.add(i);const r=new pe({map:e.knitBlanketMap,roughness:.96}),o=new rt(.24,.24,1.55,22,10),a=o.attributes.uv;for(let d=0;d<a.count;d++)a.setXY(d,a.getX(d)*1.4,a.getY(d)*2.2);const l=new V(o,r);l.rotation.set(.05,.48,Math.PI*.5),l.position.set(-1.95,.24,1.48),l.castShadow=!0,l.receiveShadow=!0,s.add(l);const c=ru("rgba(255,244,205,0.92)","rgba(255,204,132,0.34)"),h=[];for(let d=1;d<=9;d++){const f=d/10,m=Ue.lerp(-2.5,2.5,f),v=2.72-Math.sin(f*Math.PI)*.42,g=-1.94+Math.sin(f*Math.PI)*.25,p=new tl(new jr({map:c,transparent:!0,opacity:.78,depthWrite:!1,blending:pi}));p.position.set(m,v,g),p.scale.set(.55,.55,1),h.push(p),s.add(p)}const u=new no("#ffcf8c",1.35,9,1.7);return u.position.set(-2.3,2.4,.8),s.add(u),{fairyHalos:h,bedsideLamp:u}}function H_(s){const e=ru("rgba(255,238,185,0.95)","rgba(255,190,95,0.35)"),t=[],n=new pe({color:"#ffe092",emissive:"#ffb845",emissiveIntensity:1.15});for(let d=0;d<2;d++){const f=new V(new Qe(.11,.22,.04),n);f.position.set(-2.95+(d===0?-.11:.11),.78,.04),s.add(f)}const i=new pe({color:"#d7a96d",roughness:.84}),r=new V(new Qe(.68,.42,.22),i);r.position.set(-2.22,.33,-.35),r.castShadow=!0,s.add(r);const o=new pe({color:"#3b3736",roughness:.65,metalness:.3}),a=[[-2.15,.52],[-.85,.65],[.65,-.38],[1.92,-.78]];for(const[d,f]of a){const m=new V(new rt(.022,.032,.62,8),o);m.position.set(d,.42,f);const v=new V(new nt(.065,10,10),n);v.position.set(d,.75,f);const g=new tl(new jr({map:e,transparent:!0,opacity:.8,depthWrite:!1,blending:pi}));g.position.set(d,.75,f),g.scale.set(.58,.58,1),t.push(g),s.add(m,v,g)}const l=65,c=new Float32Array(l*3);for(let d=0;d<l;d++){const f=d/l*Math.PI*2+Math.sin(d*3.1)*.4,m=5.5+d%7*.7;c[d*3]=Math.cos(f)*m,c[d*3+1]=2.6+d%5*.85,c[d*3+2]=-3.8-d%4*1.1}const h=new Tt;h.setAttribute("position",new Dt(c,3));const u=new Kr(h,new Vs({color:"#fff6da",map:e,size:.24,transparent:!0,opacity:.82,depthWrite:!1,blending:pi}));return s.add(u),{stars:u,lanternHalos:t}}function V_(s){const e=new Fe;e.position.set(-1.72,.04,-1.15);const t=new V(new rt(.24,.24,.46,18),new xt({color:"#ffffff",roughness:.12,transmission:.72,transparent:!0,opacity:.52}));t.position.y=.24;const n=new V(new rt(.2,.18,.1,16),new pe({color:"#c08e59",roughness:.92}));n.position.y=.5,e.add(t,n);const i=["#c9485b","#e6b74c","#6e9b7e","#e88b76","#f2dfc2"],r=new rt(.06,.06,.025,12);for(let N=0;N<12;N++){const B=new V(r,new pe({color:i[N%i.length],roughness:.55}));B.position.set(Math.cos(N*1.9)*.11,.08+Math.floor(N/4)*.09,Math.sin(N*1.9)*.11),B.rotation.set(Math.sin(N)*.5,N,Math.cos(N)*.4),e.add(B)}s.add(e);const o=new Fe;o.position.set(1.68,.04,-1.08);const a=new pe({color:"#fbf5ea",roughness:.32}),l=new V(new rt(.32,.24,.04,22),a);l.position.y=.02;const c=new V(new rt(.21,.16,.28,22),a);c.position.y=.17,c.castShadow=!0;const h=new V(new $r(.19,20),new pe({color:"#a86730",roughness:.18}));h.rotation.x=-Math.PI*.5,h.position.y=.295;const u=new V(new At(.09,.024,8,16,Math.PI),a);u.position.set(.21,.17,0),u.rotation.z=-Math.PI*.5,o.add(l,c,h,u);const d=[],f=new nt(.055,10,8);for(let N=0;N<4;N++){const B=new V(f,new fn({color:"#ffffff",transparent:!0,opacity:.28,depthWrite:!1}));B.position.set(N%2===0?-.04:.04,.38+N*.14,0),d.push(B),o.add(B)}s.add(o);const m=new Fe,v=new V(new nt(.075,14,12),new pe({color:"#f2c138",roughness:.7}));v.scale.set(.95,.9,1.35);const g=new pe({color:"#2b1e14",roughness:.75}),p=new V(new At(.068,.014,6,14),g);p.position.z=.01;const x=new V(new At(.06,.013,6,14),g);x.position.z=-.04;const y=new nt(.055,10,8);y.scale(1.2,.18,.75);const _=new pe({color:"#eef8ff",transparent:!0,opacity:.75,roughness:.2}),P=new V(y,_);P.position.set(.065,.065,.01);const w=new V(y,_);w.position.set(-.065,.065,.01),m.add(v,p,x,P,w),m.visible=!1,s.add(m);const R=new Fe,L=new pe({color:"#b67d48",roughness:.52}),b=new V(new Qe(.72,.16,.42),L);b.castShadow=!0;const M=new V(new Qe(.68,.07,.38),new pe({color:"#8f263e",roughness:.85}));M.position.y=-.11;const D=new V(new rt(.09,.14,.34,16),L);D.position.y=.24;const z=new V(new nt(.18,16,14),L);return z.position.y=.46,z.castShadow=!0,R.add(b,M,D,z),R.position.set(1.08,1.35,.65),R.rotation.set(.18,-.25,.12),R.visible=!1,s.add(R),{steamWisps:d,beeGroup:m,beeWingL:P,beeWingR:w,stampGroup:R}}class W_{constructor(e){I(this,"renderer");I(this,"scene",new Xd);I(this,"camera");I(this,"clock",new tp);I(this,"storybook");I(this,"honeyTool");I(this,"homeGroup",new Fe);I(this,"journeyGroup",new Fe);I(this,"hospitalGroup",new Fe);I(this,"fxGroup",new Fe);I(this,"pooh");I(this,"backupPoohLarge");I(this,"backupPoohMini");I(this,"travelPooh");I(this,"parcelGroup",new Fe);I(this,"parcelFlapL",new Fe);I(this,"parcelFlapR",new Fe);I(this,"parcelRibbon",new Fe);I(this,"flapGuideL");I(this,"flapGuideR");I(this,"leftFlapProgress",0);I(this,"rightFlapProgress",0);I(this,"ribbonProgress",0);I(this,"leftFlapTarget",0);I(this,"rightFlapTarget",0);I(this,"ribbonTarget",0);I(this,"journeyCurve");I(this,"travelerGroup",new Fe);I(this,"stopMarkers",[]);I(this,"journeyProgress",0);I(this,"journeyTarget",0);I(this,"spongeMesh");I(this,"dragCottonMesh");I(this,"needleMesh");I(this,"cottonBasketGroup",new Fe);I(this,"bubbleBowlGroup",new Fe);I(this,"spoolGroup",new Fe);I(this,"zoneRings");I(this,"faceGuideRing");I(this,"skyDome");I(this,"fairyHalos",[]);I(this,"bedsideLamp");I(this,"journeyStars");I(this,"lanternHalos",[]);I(this,"steamWisps",[]);I(this,"beeGroup");I(this,"beeWingL");I(this,"beeWingR");I(this,"stampGroup");I(this,"stampPressTarget",0);I(this,"stampPressCurrent",0);I(this,"hugCameraZoom",0);I(this,"hugAuraLight");I(this,"ambientMotes");I(this,"particles",[]);I(this,"bubbleGeo",new nt(.11,14,12));I(this,"bubbleMat",new xt({color:"#e8f7ff",roughness:.08,metalness:.05,transmission:.65,transparent:!0,opacity:.72,clearcoat:1}));I(this,"sparkleGeo",new hl(.075,0));I(this,"sparkleMat",new pe({color:"#ffd966",emissive:"#ffb830",emissiveIntensity:.85,roughness:.25}));I(this,"heartGeo");I(this,"heartMat",new pe({color:"#e65c73",emissive:"#a82740",emissiveIntensity:.28,roughness:.45}));I(this,"cottonGeo",new ll(.14,1));I(this,"cottonMat",new pe({color:"#fffdf8",roughness:.96}));I(this,"bgColor",new Ee("#f7efe3"));I(this,"targetBgColor",new Ee("#f7efe3"));I(this,"keyLight");I(this,"hemiLight");I(this,"camPos",new C(0,1.8,5.4));I(this,"camTarget",new C(0,.88,0));I(this,"desiredCamPos",new C(0,1.8,5.4));I(this,"desiredCamTarget",new C(0,.88,0));I(this,"orbitYaw",0);I(this,"targetOrbitYaw",0);I(this,"stage","title");I(this,"elapsed",0);I(this,"rafId",0);I(this,"isPortrait",!0);I(this,"raycaster",new up);I(this,"pointerNdc",new oe);I(this,"interactPlane",new Xn(new C(0,0,1),-.68));I(this,"planeHit",new C);I(this,"handleResize",()=>{const e=window.innerWidth,t=window.innerHeight;this.isPortrait=t>e*1.05,this.camera.aspect=e/t,this.camera.fov=this.isPortrait?48:40,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.updateCameraTargets()});I(this,"animate",()=>{this.rafId=requestAnimationFrame(this.animate);const e=Math.min(this.clock.getDelta(),.05);if(this.elapsed+=e,this.skyDome.update(e),this.bgColor.lerp(this.targetBgColor,e*1.8),this.scene.fog instanceof Hr&&this.scene.fog.color.lerp(this.skyDome.targetFog,e*1.8),this.homeGroup.visible&&(this.bedsideLamp.intensity=1.25+Math.sin(this.elapsed*2.1)*.14+Math.sin(this.elapsed*3.7)*.06,this.fairyHalos.forEach((o,a)=>{const l=.62+Math.sin(this.elapsed*1.8+a*.9)*.24;o.material.opacity=l})),this.hugAuraLight.intensity=Ue.lerp(this.hugAuraLight.intensity,this.hugCameraZoom*1.9,e*4),this.journeyGroup.visible&&(this.lanternHalos.forEach((o,a)=>{o.material.opacity=.65+Math.sin(this.elapsed*2.4+a*1.3)*.22}),this.journeyStars.rotation.y=Math.sin(this.elapsed*.08)*.06),this.hospitalGroup.visible){if(this.steamWisps.forEach((o,a)=>{const l=(this.elapsed*.32+a*.25)%1;o.position.y=.34+l*.56,o.position.x=Math.sin(this.elapsed*1.4+a*2)*.045;const c=.65+l*.9;o.scale.setScalar(c),o.material.opacity=Math.sin(l*Math.PI)*.26}),this.beeGroup.visible){const o=this.elapsed*1.35;this.beeGroup.position.set(-1.08+Math.sin(o)*.38,.95+Math.sin(o*2)*.14,.86+Math.cos(o)*.26),this.beeGroup.rotation.y=o+Math.PI*.5;const a=Math.sin(this.elapsed*38)*.45;this.beeWingL.rotation.z=a,this.beeWingR.rotation.z=-a}if(this.stampGroup.visible){this.stampPressCurrent=Ue.lerp(this.stampPressCurrent,this.stampPressTarget,e*9);const o=Math.sin(this.elapsed*2.2)*.04*(1-this.stampPressCurrent);this.stampGroup.position.y=Ue.lerp(1.38,.24,this.stampPressCurrent)+o,this.stampGroup.position.x=Ue.lerp(1.08,.88,this.stampPressCurrent),this.stampGroup.rotation.z=Ue.lerp(.12,0,this.stampPressCurrent)}}if(this.pooh.applyState(this.elapsed,e),this.backupPoohLarge.applyState(this.elapsed,e),this.backupPoohMini.applyState(this.elapsed,e),this.travelPooh.applyState(this.elapsed,e),this.stage==="title"){this.storybook.update(this.elapsed,e);const o=this.storybook.getOpenProgress(),a=this.isPortrait?1.32:1,l=this.isPortrait?-.26:0,c=-1.12*o;this.desiredCamPos.set(c,2.02+o*.35,(6.85+o*2.15)*a),this.desiredCamTarget.set(c,1.42+l*.85,.12)}if(this.stage==="hospital-honey"&&this.honeyTool.update(this.elapsed,e),this.stage==="hospital-stuffing"){const o=1+Math.sin(this.elapsed*4.5)*.14;["rightLeg","leftLeg","belly"].forEach((a,l)=>{const c=this.zoneRings[a];c.visible&&(c.position.copy(this.pooh.getZoneWorldPos(a)),c.scale.setScalar(o+Math.sin(this.elapsed*4.5+l)*.05))}),this.cottonBasketGroup.position.y=.04+Math.sin(this.elapsed*3.2)*.025}if(this.faceGuideRing.visible){const o=1+Math.sin(this.elapsed*5.2)*.14;this.faceGuideRing.rotation.z=this.elapsed*1.2,this.faceGuideRing.scale.setScalar(o)}if(this.stage==="home-pack"){this.leftFlapProgress=Ue.lerp(this.leftFlapProgress,this.leftFlapTarget,e*8.5),this.rightFlapProgress=Ue.lerp(this.rightFlapProgress,this.rightFlapTarget,e*8.5),this.ribbonProgress=Ue.lerp(this.ribbonProgress,this.ribbonTarget,e*7.5),this.parcelFlapL.rotation.z=Ue.lerp(2.05,0,this.leftFlapProgress),this.parcelFlapR.rotation.z=Ue.lerp(-2.05,0,this.rightFlapProgress);const o=(this.leftFlapProgress+this.rightFlapProgress)*.5;this.pooh.root.position.set(0,Ue.lerp(.24,.06,o),.02),this.pooh.root.scale.setScalar(Ue.lerp(.72,.62,o));const a=Math.max(.001,this.ribbonProgress);this.parcelRibbon.scale.setScalar(a);const l=1+Math.sin(this.elapsed*4.8)*.14;this.flapGuideL.scale.setScalar(l),this.flapGuideR.scale.setScalar(l)}if(this.stage==="journey"){const o=this.journeyProgress;this.journeyProgress=Ue.lerp(this.journeyProgress,this.journeyTarget,e*5);const a=this.journeyCurve.getPointAt(this.journeyProgress),l=this.journeyCurve.getPointAt(Math.min(1,this.journeyProgress+.03)),h=Math.abs(this.journeyTarget-o)>.004?Math.abs(Math.sin(this.elapsed*13))*.15:Math.sin(this.elapsed*2.5)*.025;this.travelerGroup.position.set(a.x,a.y+h,a.z);const u=Math.atan2(l.x-a.x,l.z-a.z);this.travelerGroup.rotation.y=Ue.lerp(this.travelerGroup.rotation.y,u,e*6);const d=a.x*(this.isPortrait?.78:.38),f=a.z*(this.isPortrait?.45:.2),m=this.isPortrait?1.32:1,v=this.isPortrait?-.22:0;this.desiredCamTarget.set(d,.32+v,f),this.desiredCamPos.set(d*.9,3.85,f+5.1*m),this.stopMarkers.forEach((g,p)=>{const x=1+Math.sin(this.elapsed*3.2+p)*.08;g.scale.set(x,1,x)})}for(let o=this.particles.length-1;o>=0;o--){const a=this.particles[o];a.life+=e;const l=a.life/a.maxLife;if(l>=1){this.fxGroup.remove(a.mesh),this.particles.splice(o,1);continue}if(a.kind==="cotton"&&a.target)a.mesh.position.lerp(a.target,e*11),a.mesh.scale.setScalar(1-l*.65);else{a.mesh.position.addScaledVector(a.vel,e),a.mesh.rotation.y+=a.spin*e,a.mesh.rotation.z+=a.spin*.5*e;const c=l<.2?l/.2:1-(l-.2)/.8;a.mesh.scale.setScalar(Math.max(.01,c))}}const t=this.ambientMotes.geometry.attributes.position,n=this.stage==="journey"?.22:.11;for(let o=0;o<t.count;o++){let a=t.getY(o)-e*n,l=t.getX(o)+Math.sin(this.elapsed*.45+o)*e*.06;a<0&&(a=6),t.setXYZ(o,l,a,t.getZ(o))}t.needsUpdate=!0,this.orbitYaw=Ue.lerp(this.orbitYaw,this.targetOrbitYaw,e*3.2);const i=this.desiredCamPos.clone().sub(this.desiredCamTarget);i.multiplyScalar(1-this.hugCameraZoom*.14),i.applyAxisAngle(new C(0,1,0),this.orbitYaw+Math.sin(this.elapsed*.32)*.028);const r=this.desiredCamTarget.clone().add(i);this.camPos.lerp(r,e*2.25),this.camTarget.lerp(this.desiredCamTarget,e*2.5),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camTarget),this.renderer.render(this.scene,this.camera)});this.canvas=e,this.renderer=new jv({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=uh,this.renderer.toneMapping=fh,this.renderer.toneMappingExposure=1.08,this.skyDome=new z_,this.scene.add(this.skyDome.mesh),this.scene.background=this.bgColor,this.scene.fog=new Hr("#efe1cb",.024),this.hugAuraLight=new no("#ffca80",0,5.5,1.8),this.hugAuraLight.position.set(0,1.35,1.45),this.scene.add(this.hugAuraLight),this.camera=new Gt(42,1,.1,60);const t=new cl;t.moveTo(0,-.09),t.bezierCurveTo(.12,-.02,.14,.11,.055,.12),t.bezierCurveTo(.015,.125,0,.08,0,.06),t.bezierCurveTo(0,.08,-.015,.125,-.055,.12),t.bezierCurveTo(-.14,.11,-.12,-.02,0,-.09),this.heartGeo=new eo(t,{depth:.04,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2}),this.heartGeo.center(),this.hemiLight=new jf("#fff8ec","#d9bc9d",1.15),this.scene.add(this.hemiLight),this.keyLight=new ka("#fff2da",1.65),this.keyLight.position.set(3.6,6.2,4.9),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.camera.near=1,this.keyLight.shadow.camera.far=20;const n=5.5;this.keyLight.shadow.camera.left=-n,this.keyLight.shadow.camera.right=n,this.keyLight.shadow.camera.top=n,this.keyLight.shadow.camera.bottom=-n,this.keyLight.shadow.bias=-5e-4,this.scene.add(this.keyLight);const i=new ka("#ffe0b5",.85);i.position.set(-4.2,3.8,-3.2),this.scene.add(i),this.pooh=new Pr({variant:"original",scale:1}),this.backupPoohLarge=new Pr({variant:"backup",scale:.94}),this.backupPoohMini=new Pr({variant:"backup",scale:.5}),this.travelPooh=new Pr({variant:"original",scale:.34}),this.spongeMesh=this.buildSpongeTool(),this.dragCottonMesh=this.buildDragCottonTool(),this.needleMesh=this.buildNeedleTool(),this.zoneRings=this.buildZoneRings(),this.faceGuideRing=this.buildFaceGuideRing(),this.flapGuideL=this.buildFlapGuideRing(),this.flapGuideR=this.buildFlapGuideRing(),this.fxGroup.add(this.spongeMesh,this.dragCottonMesh,this.needleMesh,this.zoneRings.rightLeg,this.zoneRings.leftLeg,this.zoneRings.belly,this.faceGuideRing),this.storybook=new B_,this.storybook.tryLoadExternalGlb("./models/pooh-book.glb"),this.honeyTool=new k_,this.honeyTool.setVisible(!1),this.journeyCurve=this.buildJourneyDiorama(),this.buildHomeDiorama(),this.buildHospitalDiorama(),this.hospitalGroup.add(this.honeyTool.group),this.scene.add(this.storybook.group,this.homeGroup,this.journeyGroup,this.hospitalGroup,this.fxGroup),this.ambientMotes=this.buildAmbientMotes(),this.scene.add(this.ambientMotes),this.handleResize(),window.addEventListener("resize",this.handleResize),this.setStage("title"),this.animate()}buildSpongeTool(){const e=Hi(),t=new Fe,n=new V(new Qe(.46,.28,.18),new pe({map:e.spongeMap,roughness:.92}));n.castShadow=!0;const i=new V(new nt(.18,12,10),new pe({color:"#f3fbff",roughness:.65,transparent:!0,opacity:.85}));return i.scale.set(1.2,.7,.6),i.position.set(0,-.05,-.08),t.add(n,i),t.visible=!1,t}buildDragCottonTool(){const e=new Fe,t=[[0,0,0,1.15],[-.12,.05,.04,.85],[.12,-.04,.03,.82],[.03,.11,-.03,.78]];for(const[n,i,r,o]of t){const a=new V(this.cottonGeo,this.cottonMat);a.position.set(n,i,r),a.scale.setScalar(o),e.add(a)}return e.visible=!1,e}buildNeedleTool(){const e=new Fe,t=new V(new qn(.025,.55,10),new pe({color:"#e5e9ee",metalness:.8,roughness:.2}));t.rotation.z=Math.PI*.72;const n=new V(new At(.12,.012,8,16,Math.PI*1.3),new pe({color:"#f5cf58",emissive:"#c98d1a",emissiveIntensity:.4}));return n.position.set(.24,.18,0),e.add(t,n),e.visible=!1,e}buildZoneRings(){const e=()=>{const t=new V(new At(.27,.03,10,28),new pe({color:"#ffcf54",emissive:"#e09a1e",emissiveIntensity:.75,transparent:!0,opacity:.88}));return t.visible=!1,t};return{rightLeg:e(),leftLeg:e(),belly:e()}}buildFaceGuideRing(){const e=new V(new At(.17,.022,10,28),new pe({color:"#ffda6b",emissive:"#e59d20",emissiveIntensity:.85,transparent:!0,opacity:.9}));return e.visible=!1,e}buildFlapGuideRing(){const e=new V(new At(.22,.028,10,24),new pe({color:"#ffd866",emissive:"#d88e16",emissiveIntensity:.85,transparent:!0,opacity:.92}));return e.visible=!1,e}buildAmbientMotes(){const t=new Float32Array(255);for(let c=0;c<85;c++)t[c*3]=(Math.random()-.5)*12,t[c*3+1]=Math.random()*6,t[c*3+2]=(Math.random()-.5)*10;const n=new Tt;n.setAttribute("position",new Dt(t,3));const i=document.createElement("canvas");i.width=64,i.height=64;const r=i.getContext("2d"),o=r.createRadialGradient(32,32,2,32,32,30);o.addColorStop(0,"rgba(255, 250, 236, 0.95)"),o.addColorStop(.5,"rgba(255, 240, 210, 0.45)"),o.addColorStop(1,"rgba(255, 240, 210, 0)"),r.fillStyle=o,r.fillRect(0,0,64,64);const a=new Pt(i),l=new Vs({color:"#fff8e6",map:a,size:.16,transparent:!0,opacity:.78,depthWrite:!1});return new Kr(n,l)}buildHomeDiorama(){const e=Hi(),t=new V(new rt(3.25,3.45,.32,48),new pe({map:e.oakWoodMap,color:"#d6b289",roughness:.72}));t.position.y=-.18,t.receiveShadow=!0,this.homeGroup.add(t);const n=G_(this.homeGroup);this.fairyHalos=n.fairyHalos,this.bedsideLamp=n.bedsideLamp;const i=new V(new rt(3.12,3.16,.24,48),new pe({map:e.bedsheetMap,roughness:.92}));i.position.y=.04,i.receiveShadow=!0,this.homeGroup.add(i);const r=new pe({color:"#f7ece0",roughness:.95}),o=new pe({color:"#e6c5c8",roughness:.95}),a=new V(new nt(.95,24,18),r);a.scale.set(1.25,.72,.55),a.position.set(-1.15,.68,-1.45),a.rotation.set(-.22,.25,.06),a.castShadow=!0,a.receiveShadow=!0;const l=new V(new nt(.95,24,18),o);l.scale.set(1.25,.72,.55),l.position.set(1.15,.68,-1.45),l.rotation.set(-.22,-.25,-.06),l.castShadow=!0,l.receiveShadow=!0,this.homeGroup.add(a,l);const c=[];for(let K=0;K<=10;K++){const H=K/10,re=Ue.lerp(-2.5,2.5,H),de=2.78-Math.sin(H*Math.PI)*.42,fe=-1.95+Math.sin(H*Math.PI)*.25;c.push(new C(re,de,fe))}const h=new qr(new Ua(c),24,.015,6,!1);this.homeGroup.add(new V(h,new pe({color:"#6b5344",roughness:.8})));const u=new nt(.065,10,10),d=["#ffdf8e","#ffbe76","#ffeaa7","#ff9f89"];c.forEach((K,H)=>{if(H===0||H===c.length-1)return;const re=new V(u,new pe({color:d[H%d.length],emissive:d[H%d.length],emissiveIntensity:1.4,roughness:.3}));re.position.copy(K).add(new C(0,-.06,0)),this.homeGroup.add(re)}),this.backupPoohLarge.root.position.set(-1.52,.18,-.45),this.backupPoohLarge.root.rotation.y=.42,this.backupPoohMini.root.position.set(1.28,.16,-.05),this.backupPoohMini.root.rotation.y=-.48,this.homeGroup.add(this.backupPoohLarge.root,this.backupPoohMini.root);const f=new pe({map:e.cardboardMap,roughness:.9,side:qt}),m=1.9,v=1.56,g=1.76,p=new V(new Qe(m,.06,g),f),x=new V(new Qe(m,v,.06),f);x.position.set(0,v/2,g/2);const y=new V(new Qe(m,v,.06),f);y.position.set(0,v/2,-g/2);const _=new V(new Qe(.06,v,g),f);_.position.set(-m/2,v/2,0);const P=new V(new Qe(.06,v,g),f);P.position.set(m/2,v/2,0),[p,x,y,_,P].forEach(K=>{K.castShadow=!0,K.receiveShadow=!0,this.parcelGroup.add(K)});const w=document.createElement("canvas");w.width=320,w.height=168;const R=w.getContext("2d");R.fillStyle="#fff9ee",R.fillRect(0,0,320,168),R.strokeStyle="#92263e",R.lineWidth=7,R.strokeRect(10,10,300,148),R.fillStyle="#92263e",R.font="bold 21px sans-serif",R.fillText("PARA:",26,46),R.fillStyle="#3c2a21",R.font="bold 20px sans-serif",R.fillText("L'Hospital de les Joguines",26,84),R.fillStyle="#6f5243",R.font="18px sans-serif",R.fillText("C/ de la Virtut, 14 · Barcelona",26,120);const L=new Pt(w);L.colorSpace=ot;const b=new V(new Qn(1.16,.61),new pe({map:L,roughness:.8}));b.position.set(0,.78,g/2+.036),this.parcelGroup.add(b),this.parcelFlapL.position.set(-m/2,v,0);const M=new V(new Qe(m*.52,.045,g),f);M.position.set(m*.26,0,0),M.castShadow=!0,this.flapGuideL.position.set(m*.36,.08,g*.25),this.flapGuideL.rotation.x=Math.PI*.5,this.parcelFlapL.add(M,this.flapGuideL),this.parcelFlapR.position.set(m/2,v+.03,0);const D=new V(new Qe(m*.52,.045,g),f);D.position.set(-m*.26,0,0),D.castShadow=!0,this.flapGuideR.position.set(-m*.36,.08,g*.25),this.flapGuideR.rotation.x=Math.PI*.5,this.parcelFlapR.add(D,this.flapGuideR),this.parcelGroup.add(this.parcelFlapL,this.parcelFlapR);const z=new pe({color:"#9c2640",roughness:.45}),N=new V(new Qe(m+.08,.075,.17),z);N.position.y=v+.065;const B=new V(new Qe(.17,.075,g+.08),z);B.position.y=v+.065;const Q=new V(new At(.2,.058,10,18),z);Q.position.set(-.15,v+.22,0),Q.rotation.set(.3,0,.5);const W=new V(new At(.2,.058,10,18),z);W.position.set(.15,v+.22,0),W.rotation.set(.3,0,-.5),this.parcelRibbon.add(N,B,Q,W),this.parcelRibbon.scale.setScalar(.001),this.parcelGroup.add(this.parcelRibbon),this.parcelGroup.position.set(0,.17,.08),this.parcelGroup.visible=!1,this.homeGroup.add(this.parcelGroup)}buildJourneyDiorama(){const e=new V(new rt(4.2,4.45,.42,56),new pe({color:"#8f6d4f",roughness:.85}));e.position.y=-.22,e.receiveShadow=!0,this.journeyGroup.add(e);const t=new V(new rt(4.08,4.14,.18,56),new pe({color:"#eef4fa",roughness:.92}));t.position.y=.04,t.receiveShadow=!0,this.journeyGroup.add(t);const n=new pe({color:"#f5f9fd",roughness:.92}),i=[[-1.5,-1.65,1.32,.62],[.45,-1.9,1.48,.74],[1.35,-2.15,1.05,.5],[-2.35,1.28,1.05,.4]];for(const[re,de,fe,Ie]of i){const ke=new V(new nt(fe,20,14,0,Math.PI*2,0,Math.PI*.5),n);ke.scale.set(1,Ie/fe,1),ke.position.set(re,.08,de),ke.receiveShadow=!0,this.journeyGroup.add(ke)}const r=[new C(-2.65,.15,.75),new C(-.95,.15,1.25),new C(.85,.15,.15),new C(2.45,.15,-.35)],o=new Ua(r),a=new qr(o,64,.16,8,!1);a.scale(1,.18,1);const l=new V(a,new pe({color:"#d8b78e",roughness:.9}));l.position.y=.13,l.receiveShadow=!0,this.journeyGroup.add(l);const c=new rt(.24,.28,.06,20);r.forEach((re,de)=>{const fe=new V(c,new pe({color:de===3?"#c93855":"#e6a844",emissive:de===3?"#8a1b33":"#9c6614",emissiveIntensity:.35,roughness:.5}));fe.position.set(re.x,.15,re.z),this.stopMarkers.push(fe),this.journeyGroup.add(fe)});const h=new Fe;h.position.set(-2.95,.12,-.25);const u=new pe({color:"#d9ae73",roughness:.82}),d=new V(new Qe(.55,1.15,.55),u);d.position.y=.58,d.castShadow=!0;const f=new V(new nt(.27,14,12),new pe({color:"#b57b45",roughness:.7}));f.position.y=1.24;const m=new V(new qn(.11,.34,10),u);m.position.y=1.56,h.add(d,f,m),this.journeyGroup.add(h);const v=new Fe;v.position.set(2.55,.12,-1.22),v.rotation.y=-.35;const g=new pe({color:"#fdf1dc",roughness:.85}),p=new pe({color:"#a8344c",roughness:.7}),x=new V(new Qe(1.25,1.05,.92),g);x.position.y=.52,x.castShadow=!0,x.receiveShadow=!0,v.add(x);const y=new V(new qn(.95,.52,4),p);y.rotation.y=Math.PI*.25,y.position.y=1.3,y.castShadow=!0,v.add(y);const _=new V(new Qe(1.02,.12,.36),new pe({color:"#c43a54",roughness:.65}));_.position.set(0,.68,.58),_.rotation.x=.28,v.add(_);const P=new pe({color:"#ffdf91",emissive:"#ffb84d",emissiveIntensity:.95}),w=new V(new Qe(.28,.48,.04),new pe({color:"#7b4931"}));w.position.set(-.24,.24,.47);const R=new V(new Qe(.42,.34,.04),P);R.position.set(.24,.36,.47),v.add(w,R);const L=new pe({color:"#d43652",emissive:"#751225",emissiveIntensity:.3}),b=new V(new Qe(.11,.32,.06),L),M=new V(new Qe(.32,.11,.06),L);b.position.set(0,.92,.48),M.position.set(0,.92,.48),v.add(b,M),this.journeyGroup.add(v);const D=new pe({color:"#396046",roughness:.88}),z=new pe({color:"#6b472f",roughness:.9}),N=new pe({color:"#f7fbff",roughness:.9}),B=[[-1.7,-.5,.95],[-.7,-1.2,1.15],[.15,-.95,.85],[1.35,-1.55,1.05],[-1.6,2,.8],[.45,1.6,.95],[1.85,1.05,.85],[-.2,2.25,.72]];for(const[re,de,fe]of B){const Ie=new Fe,ke=new V(new rt(.06,.08,.25,8),z);ke.position.y=.12;const Z=new V(new qn(.32,.55,10),D);Z.position.y=.45,Z.castShadow=!0;const ce=new V(new qn(.24,.45,10),D);ce.position.y=.75;const ye=new V(new qn(.14,.24,10),N);ye.position.y=.95,Ie.add(ke,Z,ce,ye),Ie.position.set(re,.12,de),Ie.scale.setScalar(fe),this.journeyGroup.add(Ie)}const Q=Hi(),W=new V(new Qe(.62,.42,.56),new pe({map:Q.cardboardMap,roughness:.88}));W.position.y=.22,W.castShadow=!0;const K=new V(new Qe(.64,.09,.58),new pe({color:"#a82c45",roughness:.5}));K.position.y=.22,this.travelPooh.root.position.set(0,.16,.02),this.travelerGroup.add(W,K,this.travelPooh.root),this.travelerGroup.position.copy(r[0]),this.journeyGroup.add(this.travelerGroup);const H=H_(this.journeyGroup);return this.journeyStars=H.stars,this.lanternHalos=H.lanternHalos,this.journeyGroup.visible=!1,o}buildHospitalDiorama(){const e=Hi(),t=new V(new rt(3.35,3.55,.36,48),new pe({map:e.oakWoodMap,color:"#e4c7a0",roughness:.68}));t.position.y=-.18,t.receiveShadow=!0,this.hospitalGroup.add(t);const n=new V(new rt(1.55,1.58,.08,40),new pe({color:"#faf3e8",roughness:.95}));n.position.y=.03,n.receiveShadow=!0,this.hospitalGroup.add(n);const i=new V(new At(1.56,.045,10,48),new pe({color:"#84b5a8",roughness:.85}));i.rotation.x=Math.PI*.5,i.position.y=.05,this.hospitalGroup.add(i),this.spoolGroup.position.set(-1.58,.02,-.35);const r=new pe({color:"#b58354",roughness:.8}),o=new V(new rt(.24,.24,.06,18),r);o.position.y=.46;const a=new V(new rt(.24,.24,.06,18),r);a.position.y=.04;const l=new V(new rt(.17,.17,.38,18),new pe({color:"#ecc24d",roughness:.6}));l.position.y=.25,this.spoolGroup.add(a,l,o),this.hospitalGroup.add(this.spoolGroup),this.bubbleBowlGroup.position.set(-1.42,.02,.58);const c=new V(new rt(.38,.25,.26,22),new pe({color:"#8dbbb0",roughness:.32}));c.position.y=.13,c.castShadow=!0;const h=new V(new nt(.32,14,12),new pe({color:"#f3fbff",roughness:.6}));h.scale.set(1,.46,1),h.position.y=.26,this.bubbleBowlGroup.add(c,h),this.hospitalGroup.add(this.bubbleBowlGroup);const u=V_(this.hospitalGroup);this.steamWisps=u.steamWisps,this.beeGroup=u.beeGroup,this.beeWingL=u.beeWingL,this.beeWingR=u.beeWingR,this.stampGroup=u.stampGroup,this.cottonBasketGroup.position.set(1.52,.04,.38);const d=new V(new rt(.46,.34,.36,20),new pe({color:"#c48f5a",roughness:.88}));d.position.y=.16,d.castShadow=!0,this.cottonBasketGroup.add(d);const f=[[0,.36,0],[-.17,.33,.12],[.18,.32,-.08],[.08,.44,.15],[-.08,.42,-.1]];for(const[x,y,_]of f){const P=new V(this.cottonGeo,this.cottonMat);P.position.set(x,y,_),this.cottonBasketGroup.add(P)}this.hospitalGroup.add(this.cottonBasketGroup);const m=document.createElement("canvas");m.width=512,m.height=148;const v=m.getContext("2d");v.fillStyle="#fff9ee",v.fillRect(0,0,512,148),v.strokeStyle="#92263e",v.lineWidth=10,v.strokeRect(8,8,496,132),v.fillStyle="#c93855",v.fillRect(40,42,64,64),v.fillStyle="#fff9ee",v.fillRect(64,52,16,44),v.fillRect(50,66,44,16),v.fillStyle="#3c261c",v.font="bold 26px Georgia, serif",v.fillText("L'Hospital de les Joguines",122,68),v.fillStyle="#8c273e",v.font="bold 20px sans-serif",v.fillText("Carrer de la Virtut, 14 · Barcelona",122,104);const g=new Pt(m);g.colorSpace=ot;const p=new V(new Qe(2.55,.72,.08),new pe({map:g,roughness:.8}));p.position.set(0,2.52,-2.15),this.hospitalGroup.add(p),this.hospitalGroup.visible=!1}setStage(e){this.stage=e,this.targetOrbitYaw=0,this.spongeMesh.visible=!1,this.dragCottonMesh.visible=!1,this.needleMesh.visible=!1,this.faceGuideRing.visible=!1,this.setVisibleStuffingZones({rightLeg:!1,leftLeg:!1,belly:!1});const t=e==="title",n=e==="home-hug"||e==="home-pack"||e==="finale",i=e==="journey",r=e==="hospital-bath"||e==="hospital-stuffing"||e==="hospital-face"||e==="hospital-honey"||e==="hospital-stamp";this.storybook.group.visible=t,this.homeGroup.visible=n,this.journeyGroup.visible=i,this.hospitalGroup.visible=r,this.bubbleBowlGroup.visible=e==="hospital-bath",this.cottonBasketGroup.visible=e==="hospital-stuffing",this.spoolGroup.visible=e==="hospital-face"||e==="hospital-bath",this.honeyTool.setVisible(e==="hospital-honey"),this.beeGroup.visible=e==="hospital-honey",this.stampGroup.visible=e==="hospital-stamp",e!=="hospital-stamp"&&(this.stampPressTarget=0,this.stampPressCurrent=0),e!=="home-hug"&&(this.hugCameraZoom=0),t?(this.skyDome.setPalette("book"),this.targetBgColor.set("#efe1cb")):n?(this.skyDome.setPalette(e==="finale"?"finale":"home"),this.homeGroup.add(this.pooh.root),this.pooh.root.rotation.set(0,0,0),this.parcelGroup.visible=e==="home-pack",this.pooh.setBoxTuck(e==="home-pack"?1:0),e!=="home-pack"?(this.leftFlapProgress=0,this.rightFlapProgress=0,this.ribbonProgress=0,this.leftFlapTarget=0,this.rightFlapTarget=0,this.ribbonTarget=0,this.flapGuideL.visible=!1,this.flapGuideR.visible=!1,this.pooh.root.scale.setScalar(1),this.pooh.root.position.set(0,.21,.18)):(this.flapGuideL.visible=this.leftFlapTarget<.98,this.flapGuideR.visible=this.rightFlapTarget<.98,this.pooh.root.scale.setScalar(.72),this.pooh.root.position.set(0,.24,.04)),this.targetBgColor.set(e==="finale"?"#faebd4":"#f6eadb")):i?(this.skyDome.setPalette("journey"),this.pooh.setBoxTuck(0),this.targetBgColor.set("#c9d7e8")):r&&(this.skyDome.setPalette("hospital"),this.pooh.setBoxTuck(0),this.hospitalGroup.add(this.pooh.root),this.pooh.root.position.set(0,.14,.06),this.pooh.root.rotation.set(0,0,0),this.pooh.root.scale.setScalar(1.04),this.targetBgColor.set("#f3eee2")),this.updateCameraTargets()}updateCameraTargets(){const e=this.isPortrait?1.32:1,t=this.isPortrait?-.26:0;switch(this.stage){case"title":{const n=this.storybook.getOpenProgress(),i=-1.12*n;this.desiredCamPos.set(i,2.02+n*.35,(6.85+n*2.15)*e),this.desiredCamTarget.set(i,1.42+t*.85,.12);break}case"home-hug":this.desiredCamPos.set(0,1.75,4.95*e),this.desiredCamTarget.set(0,.86+t,.05);break;case"home-pack":this.desiredCamPos.set(0,2.55,5.45*e),this.desiredCamTarget.set(0,1.05+t,.08);break;case"journey":this.desiredCamPos.set(0,4,5.4*e),this.desiredCamTarget.set(0,.25+t*.6,.2);break;case"hospital-bath":this.desiredCamPos.set(0,1.76,5*e),this.desiredCamTarget.set(0,.94+t,.06);break;case"hospital-stuffing":this.desiredCamPos.set(.24,1.78,5.15*e),this.desiredCamTarget.set(.16,.9+t,.06);break;case"hospital-face":this.desiredCamPos.set(0,1.9,3.65*e),this.desiredCamTarget.set(0,1.38+t*.65,.22);break;case"hospital-honey":this.desiredCamPos.set(-.2,1.78,5.1*e),this.desiredCamTarget.set(-.16,.95+t,.14);break;case"hospital-stamp":this.desiredCamPos.set(0,1.78,5.05*e),this.desiredCamTarget.set(0,.96+t,.06);break;case"finale":this.desiredCamPos.set(0,1.88,5.35*e),this.desiredCamTarget.set(0,.9+t,0);break}}setPackFlaps(e,t,n){this.leftFlapTarget=Ue.clamp(e,0,1),this.rightFlapTarget=Ue.clamp(t,0,1),this.ribbonTarget=Ue.clamp(n,0,1),this.flapGuideL.visible=this.stage==="home-pack"&&this.leftFlapTarget<.98,this.flapGuideR.visible=this.stage==="home-pack"&&this.rightFlapTarget<.98}hitTestFlap(e,t){if(this.leftFlapTarget>=.98&&this.rightFlapTarget>=.98)return"top";if(this.leftFlapTarget>=.98)return"right";if(this.rightFlapTarget>=.98)return"left";const n=this.canvas.getBoundingClientRect();return this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.intersectObject(this.parcelFlapL,!0).length>0?"left":this.raycaster.intersectObject(this.parcelFlapR,!0).length>0?"right":this.pointerNdc.x<=0?"left":"right"}setJourneyProgress(e){this.journeyTarget=Ue.clamp(e,0,1)}getJourneyProgress(){return this.journeyProgress}setHugWarmth(e){this.hugCameraZoom=Ue.clamp(e,0,1)}setStampPress(e){this.stampPressTarget=Ue.clamp(e,0,1)}addOrbitDelta(e){this.targetOrbitYaw=Ue.clamp(this.targetOrbitYaw+e*.008,-.75,.75)}screenToInteractPoint(e,t,n=.68){const i=this.canvas.getBoundingClientRect();return this.pointerNdc.x=(e-i.left)/i.width*2-1,this.pointerNdc.y=-((t-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.interactPlane.constant=-n,this.raycaster.ray.intersectPlane(this.interactPlane,this.planeHit),this.planeHit.clone()}getPoohHitPoint(e,t){const n=this.canvas.getBoundingClientRect();this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const i=this.raycaster.intersectObject(this.pooh.root,!0);return i.length>0?i[0].point.clone():null}isPointOverBasket(e,t){const n=this.canvas.getBoundingClientRect();return this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.raycaster.intersectObject(this.cottonBasketGroup,!0).length>0?!0:this.screenToInteractPoint(e,t,.38).distanceTo(new C(1.52,.35,.38))<.85}setSpongeTransform(e,t,n=0){this.spongeMesh.visible=e,t&&(this.spongeMesh.position.copy(t),this.spongeMesh.position.z+=.16,this.spongeMesh.rotation.z=Math.sin(n*14)*.25,this.spongeMesh.rotation.x=-.18)}setDragCottonTransform(e,t){this.dragCottonMesh.visible=e,t&&(this.dragCottonMesh.position.copy(t),this.dragCottonMesh.rotation.y=this.elapsed*2)}setNeedleTransform(e,t){this.needleMesh.visible=e,t&&(this.needleMesh.position.copy(t),this.needleMesh.position.z+=.14,this.needleMesh.rotation.z=Math.sin(this.elapsed*12)*.12)}setVisibleStuffingZones(e){["rightLeg","leftLeg","belly"].forEach(t=>{this.zoneRings[t].visible=e[t]})}findHoveredStuffingZone(e,t){let n=null,i=.78;return["rightLeg","leftLeg","belly"].forEach(r=>{if(!t[r])return;const o=this.pooh.getZoneWorldPos(r),a=Math.hypot(e.x-o.x,e.y-o.y);a<i&&(i=a,n=r)}),n}isPointOverHoneyPot(e,t){const n=this.canvas.getBoundingClientRect();this.pointerNdc.x=(e-n.left)/n.width*2-1,this.pointerNdc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);const i=this.screenToInteractPoint(e,t,.48);return this.honeyTool.isPointOverPot(this.raycaster,i)}isNearPoohMouth(e){const t=this.pooh.getMouthWorldPos();return Math.hypot(e.x-t.x,e.y-t.y)<.7}setFaceGuide(e){if(e==="none"){this.faceGuideRing.visible=!1;return}if(this.faceGuideRing.visible=!0,e==="nose"){const t=this.pooh.getNoseWorldPos();this.faceGuideRing.position.set(t.x+.04,t.y,t.z+.12),this.faceGuideRing.scale.setScalar(1)}else if(e==="eye"){const t=this.pooh.getRightEyeWorldPos();this.faceGuideRing.position.set(t.x,t.y+.04,t.z+.12),this.faceGuideRing.scale.setScalar(.82)}else if(e==="mouth"){const t=this.pooh.getMouthWorldPos();this.faceGuideRing.position.set(t.x,t.y+.07,t.z+.16),this.faceGuideRing.scale.setScalar(.64)}else{const t=this.pooh.getRightEyeWorldPos();this.faceGuideRing.position.set(t.x+.08,t.y-.12,t.z+.16),this.faceGuideRing.scale.setScalar(1.1)}}spawnBurst(e,t=6,n=new C(0,1.05,.35),i){for(let r=0;r<t;r++){let o;const a=new C;let l;e==="bubble"?(o=new V(this.bubbleGeo,this.bubbleMat),o.scale.setScalar(.55+Math.random()*1.05),o.position.set(n.x+(Math.random()-.5)*.55,n.y+(Math.random()-.5)*.55,n.z+.12+Math.random()*.25),a.set((Math.random()-.5)*.35,.65+Math.random()*.6,(Math.random()-.5)*.25)):e==="heart"?(o=new V(this.heartGeo,this.heartMat),o.scale.setScalar(.85+Math.random()*.75),o.position.set(n.x+(Math.random()-.5)*.9,n.y+Math.random()*.4,n.z+.35),a.set((Math.random()-.5)*.65,1+Math.random()*.7,(Math.random()-.5)*.3)):e==="cotton"?(o=new V(this.cottonGeo,this.cottonMat),o.scale.setScalar(.75+Math.random()*.55),o.position.set(n.x+(Math.random()-.5)*.28,n.y+(Math.random()-.5)*.28,n.z+.1),l=i?i.clone().add(new C((Math.random()-.5)*.15,(Math.random()-.5)*.12,0)):new C(0,.5,.3)):(o=new V(this.sparkleGeo,this.sparkleMat),o.scale.setScalar(.75+Math.random()*.9),o.position.set(n.x+(Math.random()-.5)*1.1,n.y+(Math.random()-.5)*.85,n.z+.35),a.set((Math.random()-.5)*1.1,.8+Math.random()*1,(Math.random()-.5)*.6)),this.fxGroup.add(o),this.particles.push({mesh:o,vel:a,life:0,maxLife:e==="cotton"?.42:1.15+Math.random()*.55,spin:(Math.random()-.5)*3.5,kind:e,target:l})}}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.renderer.dispose()}}const X_="c9fF_BDGxq0",lh="https://www.youtube.com/iframe_api";let Cr=null;function q_(){return typeof window>"u"?Promise.reject(new Error("YouTubeMusic requires a browser environment")):window.YT&&typeof window.YT.Player=="function"?Promise.resolve(window.YT):Cr||(Cr=new Promise((s,e)=>{const t=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{typeof t=="function"&&t(),window.YT&&typeof window.YT.Player=="function"?s(window.YT):e(new Error("YouTube IFrame API loaded without YT.Player"))};let n=document.querySelector(`script[src="${lh}"]`);n||(n=document.createElement("script"),n.src=lh,n.async=!0,n.onerror=()=>e(new Error("Failed to load the YouTube IFrame API")),document.head.appendChild(n))}),Cr)}class Y_{constructor(e=X_){I(this,"videoId");I(this,"player",null);I(this,"wrapper",null);I(this,"started",!1);I(this,"muted",!1);I(this,"playing",!1);I(this,"volume",40);I(this,"onStatusChange",null);this.videoId=e}start(){if(this.started){this.player?.playVideo();return}this.started=!0,this.createPlayer()}setMuted(e){this.muted=e,this.player&&(e?this.player.mute():(this.player.unMute(),this.player.setVolume(this.volume)))}isPlaying(){return this.playing}destroy(){if(this.player){try{this.player.destroy()}catch{}this.player=null}this.wrapper?.isConnected&&this.wrapper.remove(),this.wrapper=null,this.setPlaying(!1)}async createPlayer(){try{const e=await q_(),t="winnie-pooh-yt-player",n=document.createElement("div");n.style.cssText="position: fixed; left: -9999px; top: -9999px; width: 1px; height: 1px; pointer-events: none;";const i=document.createElement("div");i.id=t,i.style.cssText="width: 1px; height: 1px;",n.appendChild(i),document.body.appendChild(n),this.wrapper=n,this.player=new e.Player(t,{videoId:this.videoId,width:1,height:1,playerVars:{autoplay:1,controls:0,loop:1,playlist:this.videoId,playsinline:1,modestbranding:1,rel:0},events:{onReady:r=>this.handleReady(r.target),onStateChange:r=>this.handleStateChange(r.data,e),onError:()=>this.setPlaying(!1)}})}catch{this.player=null,this.setPlaying(!1)}}handleReady(e){e.setVolume(this.volume),this.muted?e.mute():e.unMute(),e.playVideo()}handleStateChange(e,t){e===t.PlayerState.PLAYING?this.setPlaying(!0):(e===t.PlayerState.ENDED||e===t.PlayerState.PAUSED||e===t.PlayerState.CUED)&&this.setPlaying(!1)}setPlaying(e){this.playing!==e&&(this.playing=e,this.onStatusChange?.(e))}}const j_=""+new URL("Winnie the Pooh - Theme Song-CYLESUBB.mp3",import.meta.url).href,Ne={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,Bb4:466.16,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880,C6:1046.5},ch=[["C5","F4"],["A4",null],["C5","A4"],["D5","Bb4"],["C5",null],["A4","F4"],["G4","C4"],["A4",null],["Bb4","G4"],["A4","F4"],["G4",null],["F4","C4"],["C5","F4"],["D5",null],["F5","Bb4"],["E5","C5"],["D5",null],["C5","A4"],["A4","D4"],["G4","C4"],["F4","F4"],[null,null],["A4","F4"],[null,null]];class K_{constructor(){I(this,"ctx",null);I(this,"masterGain",null);I(this,"musicTimer",null);I(this,"stepIdx",0);I(this,"muted",!1);I(this,"started",!1);I(this,"ytMusic",new Y_("c9fF_BDGxq0"));I(this,"ytActive",!1);I(this,"bgmAudio",null);I(this,"bgmPlaying",!1);this.ytMusic.onStatusChange=e=>{this.ytActive=e}}startLocalTheme(){if(!this.bgmAudio){const e=new Audio(j_);e.loop=!0,e.volume=.01,e.muted=this.muted,e.addEventListener("playing",()=>{this.bgmPlaying=!0;const t=performance.now(),n=.36,i=()=>{if(!this.bgmAudio)return;const r=(performance.now()-t)/2400;if(r>=1){this.bgmAudio.volume=n;return}this.bgmAudio.volume=.01+(n-.01)*(r*r*(3-2*r)),requestAnimationFrame(i)};requestAnimationFrame(i)}),e.addEventListener("error",()=>{this.bgmPlaying=!1,this.ytMusic.start()}),this.bgmAudio=e}this.bgmAudio.muted=this.muted,this.bgmAudio.play().then(()=>{this.bgmPlaying=!0}).catch(()=>{this.bgmPlaying=!1,this.ytMusic.start()})}unlockAndStartMusic(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.masterGain.connect(this.ctx.destination)}this.ctx.state==="suspended"&&this.ctx.resume(),this.started?this.bgmAudio&&this.bgmAudio.paused&&!this.muted&&this.bgmAudio.play().catch(()=>{}):(this.started=!0,this.startLocalTheme(),this.startMusicLoop())}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.06),this.bgmAudio&&(this.bgmAudio.muted=this.muted),this.ytMusic.setMuted(this.muted),this.muted}startMusicLoop(){const e=()=>{const t=this.bgmPlaying||this.ytMusic.isPlaying()||this.ytActive;if(this.ctx&&this.ctx.state==="running"&&!this.muted&&!t){const[n,i]=ch[this.stepIdx%ch.length];n&&Ne[n]&&this.playMusicBoxNote(Ne[n],.085,1.45),i&&Ne[i]&&this.playMusicBoxNote(Ne[i]*.5,.045,1.85),this.stepIdx++}};e(),this.musicTimer=window.setInterval(e,540)}playMusicBoxNote(e,t,n,i=0){if(!this.ctx||!this.masterGain)return;const r=this.ctx.currentTime+i,o=this.ctx.createOscillator(),a=this.ctx.createOscillator(),l=this.ctx.createGain(),c=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(e,r),a.type="triangle",a.frequency.setValueAtTime(e*2,r),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(t,r+.015),l.gain.exponentialRampToValueAtTime(1e-4,r+n),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(t*.18,r+.01),c.gain.exponentialRampToValueAtTime(1e-4,r+n*.45),o.connect(l),a.connect(c),c.connect(l),l.connect(this.masterGain),o.start(r),a.start(r),o.stop(r+n+.05),a.stop(r+n+.05)}playClick(){this.unlockAndStartMusic(),this.playMusicBoxNote(Ne.C5,.08,.25)}playHug(){this.unlockAndStartMusic(),[Ne.F4,Ne.A4,Ne.C5,Ne.F5].forEach((t,n)=>this.playMusicBoxNote(t,.09,1.2,n*.065))}playPackBox(){this.unlockAndStartMusic(),this.playSoftNoise(.14,650,.07),this.playMusicBoxNote(Ne.A4,.08,.6,.08),this.playMusicBoxNote(Ne.C5,.09,.7,.16),this.playMusicBoxNote(Ne.F5,.1,.9,.24)}playTravelStop(e){this.unlockAndStartMusic();const t=[Ne.F4,Ne.A4,Ne.C5,Ne.F5],n=t[Math.min(e,t.length-1)];this.playMusicBoxNote(n,.11,.9,0),this.playMusicBoxNote(n*1.5,.08,.85,.09)}playBubble(){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain(),i=380+Math.random()*280;t.type="sine",t.frequency.setValueAtTime(i,e),t.frequency.exponentialRampToValueAtTime(i*1.85,e+.09),n.gain.setValueAtTime(.001,e),n.gain.exponentialRampToValueAtTime(.085,e+.015),n.gain.exponentialRampToValueAtTime(1e-4,e+.1),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.12)}playStuffing(e){this.unlockAndStartMusic(),this.playSoftNoise(.11,900,.055);const t=[Ne.F4,Ne.G4,Ne.A4,Ne.Bb4,Ne.C5,Ne.D5,Ne.F5],n=Math.min(t.length-1,Math.floor(e*t.length));this.playMusicBoxNote(t[n],.11,.65)}playStitch(e){this.unlockAndStartMusic();const t=[Ne.A4,Ne.C5,Ne.D5,Ne.F5,Ne.A5],n=t[e%t.length];this.playMusicBoxNote(n,.1,.55),this.playMusicBoxNote(n*2,.035,.35,.04)}playStamp(){if(this.unlockAndStartMusic(),this.ctx&&this.masterGain&&!this.muted){const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(145,t),n.frequency.exponentialRampToValueAtTime(48,t+.14),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.16),n.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.18)}[Ne.F4,Ne.A4,Ne.C5,Ne.F5,Ne.A5].forEach((t,n)=>this.playMusicBoxNote(t,.1,1.3,.14+n*.075))}playFinale(){this.unlockAndStartMusic(),[Ne.F4,Ne.A4,Ne.C5,Ne.D5,Ne.F5,Ne.A5,Ne.C6].forEach((t,n)=>this.playMusicBoxNote(t,.095,1.8,n*.09))}playHoldPulse(e){if(this.unlockAndStartMusic(),!this.ctx||!this.masterGain||this.muted)return;const t=Math.max(0,Math.min(1,e)),n=this.ctx.currentTime,i=(o,a,l,c,h)=>{if(!this.ctx||!this.masterGain)return;const u=n+o,d=this.ctx.createOscillator(),f=this.ctx.createGain();d.type="sine",d.frequency.setValueAtTime(a,u),d.frequency.exponentialRampToValueAtTime(l,u+h),f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(c,u+.018),f.gain.exponentialRampToValueAtTime(1e-4,u+h),d.connect(f),f.connect(this.masterGain),d.start(u),d.stop(u+h+.02)};i(0,84+t*24,52+t*12,.075+t*.04,.12),i(.09,96+t*26,58+t*12,.045+t*.025,.1);const r=Ne.F4*Math.pow(2,t);this.playMusicBoxNote(r,.036+t*.032,.34+t*.16)}playGrabCotton(){if(this.unlockAndStartMusic(),!this.ctx||!this.masterGain||this.muted)return;this.playSoftNoise(.055,1150,.042);const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(240,e),t.frequency.exponentialRampToValueAtTime(430,e+.055),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.065,e+.01),n.gain.exponentialRampToValueAtTime(1e-4,e+.068),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.08)}playZoneComplete(){if(this.unlockAndStartMusic(),!this.ctx||!this.masterGain||this.muted)return;[Ne.A4,Ne.C5,Ne.F5].forEach((t,n)=>this.playMusicBoxNote(t,.085,.92,n*.055))}playSlideProgress(e){if(this.unlockAndStartMusic(),!this.ctx||!this.masterGain||this.muted)return;const t=Math.max(0,Math.min(1,e)),n=this.ctx.currentTime,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(480+t*260,n),i.frequency.exponentialRampToValueAtTime(300+t*160,n+.028),r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.038,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.032),i.connect(r),r.connect(this.masterGain),i.start(n),i.stop(n+.04);const o=[Ne.C5,Ne.D5,Ne.F5,Ne.G5,Ne.A5,Ne.C6],a=Math.min(o.length-1,Math.floor(t*(o.length-.001)));this.playMusicBoxNote(o[a],.036,.22,.006)}playFlapFold(){if(this.unlockAndStartMusic(),!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(188,e),t.frequency.exponentialRampToValueAtTime(62,e+.15),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.17,e+.012),n.gain.exponentialRampToValueAtTime(1e-4,e+.19),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.21),this.playSoftNoise(.11,520,.075),this.playFilteredNoise(.09,.038,"bandpass",1900,.9,.012);const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(560,e+.02),i.frequency.exponentialRampToValueAtTime(310,e+.075),r.gain.setValueAtTime(1e-4,e+.02),r.gain.exponentialRampToValueAtTime(.045,e+.028),r.gain.exponentialRampToValueAtTime(1e-4,e+.08),i.connect(r),r.connect(this.masterGain),i.start(e+.02),i.stop(e+.1),this.playMusicBoxNote(Ne.C5,.04,.34,.025)}playPageTurn(){if(this.unlockAndStartMusic(),!this.ctx||!this.masterGain||this.muted)return;this.playFilteredNoise(.32,.045,"bandpass",2400,.7),this.playFilteredNoise(.2,.026,"highpass",3600,.5,.06),[Ne.F5,Ne.A5,Ne.C6].forEach((t,n)=>this.playMusicBoxNote(t,.045,1.05,.12+n*.06)),this.playMusicBoxNote(Ne.C5,.028,.85,.11)}playHoneyYum(){if(this.unlockAndStartMusic(),!this.ctx||!this.masterGain||this.muted)return;[Ne.C5,Ne.E5,Ne.G5].forEach((n,i)=>{this.playMusicBoxNote(n,.09,1.1,i*.085),this.playMusicBoxNote(n*2,.028,.7,i*.085+.012)}),this.playFilteredNoise(.4,.018,"highpass",5200,.4,.1),[Ne.G5,Ne.C6,Ne.A5].forEach((n,i)=>this.playMusicBoxNote(n,.02,.5,.18+i*.055))}playFilteredNoise(e,t,n,i,r=1,o=0){if(!this.ctx||!this.masterGain||this.muted)return;const a=this.ctx.currentTime+o,l=Math.max(1,Math.floor(this.ctx.sampleRate*e)),c=this.ctx.createBuffer(1,l,this.ctx.sampleRate),h=c.getChannelData(0);for(let m=0;m<l;m++){const v=Math.sin(Math.PI*m/l);h[m]=(Math.random()*2-1)*v}const u=this.ctx.createBufferSource();u.buffer=c;const d=this.ctx.createBiquadFilter();d.type=n,d.frequency.value=i,d.Q.value=r;const f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,a),f.gain.exponentialRampToValueAtTime(t,a+.02),f.gain.exponentialRampToValueAtTime(1e-4,a+e),u.connect(d),d.connect(f),f.connect(this.masterGain),u.start(a),u.stop(a+e+.02)}playSoftNoise(e,t,n){if(!this.ctx||!this.masterGain||this.muted)return;const i=Math.floor(this.ctx.sampleRate*e),r=this.ctx.createBuffer(1,i,this.ctx.sampleRate),o=r.getChannelData(0);for(let h=0;h<i;h++)o[h]=(Math.random()*2-1)*(1-h/i);const a=this.ctx.createBufferSource();a.buffer=r;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=t;const c=this.ctx.createGain();c.gain.value=n,a.connect(l),l.connect(c),c.connect(this.masterGain),a.start()}dispose(){this.musicTimer!==null&&clearInterval(this.musicTimer),this.ytMusic.destroy(),this.ctx&&this.ctx.close()}}function Ss(s,e,t,n,i,r){s.beginPath(),s.moveTo(e+r,t),s.lineTo(e+n-r,t),s.quadraticCurveTo(e+n,t,e+n,t+r),s.lineTo(e+n,t+i-r),s.quadraticCurveTo(e+n,t+i,e+n-r,t+i),s.lineTo(e+r,t+i),s.quadraticCurveTo(e,t+i,e,t+i-r),s.lineTo(e,t+r),s.quadraticCurveTo(e,t,e+r,t),s.closePath()}function Z_(s,e,t,n){s.save(),s.translate(e,t),s.fillStyle="#faf0dc",s.beginPath(),s.arc(0,0,n,0,Math.PI*2),s.fill(),s.strokeStyle="#d8a64e",s.lineWidth=2.8,s.stroke(),s.save(),s.setLineDash([4,4]),s.strokeStyle="rgba(140, 39, 62, 0.28)",s.lineWidth=1.4,s.beginPath(),s.arc(0,0,n-5,0,Math.PI*2),s.stroke(),s.restore(),s.beginPath(),s.arc(0,0,n-4,0,Math.PI*2),s.clip();const i=s.createRadialGradient(0,-4,4,0,-2,n);i.addColorStop(0,"rgba(246, 202, 101, 0.28)"),i.addColorStop(1,"rgba(246, 202, 101, 0)"),s.fillStyle=i,s.fillRect(-n,-n,n*2,n*2);const r=[-17,17];for(const l of r)s.fillStyle="#e5ab3e",s.strokeStyle="#6d4726",s.lineWidth=2,s.beginPath(),s.arc(l,-20,8.2,0,Math.PI*2),s.fill(),s.stroke(),s.fillStyle="#cf912b",s.beginPath(),s.arc(l*.96,-19.5,4.2,0,Math.PI*2),s.fill();s.fillStyle="#8c273e",s.strokeStyle="#5e1727",s.lineWidth=2,s.beginPath(),s.moveTo(-26,21),s.quadraticCurveTo(-18,12,0,13),s.quadraticCurveTo(18,12,26,21),s.quadraticCurveTo(30,34,24,44),s.lineTo(-24,44),s.quadraticCurveTo(-30,34,-26,21),s.closePath(),s.fill(),s.stroke(),s.strokeStyle="rgba(248, 224, 184, 0.72)",s.lineWidth=1.5,s.lineCap="round",s.beginPath(),s.moveTo(-13,22),s.lineTo(-8,28),s.moveTo(-12,27),s.lineTo(-7,23),s.moveTo(0,23),s.lineTo(0,31),s.moveTo(-3,27),s.lineTo(3,27),s.stroke(),s.save(),s.translate(15,25),s.rotate(-.42),s.fillStyle="#5f944b",s.strokeStyle="#3c662e",s.lineWidth=1.5,s.beginPath(),s.moveTo(-7,0),s.quadraticCurveTo(0,-6.5,8,0),s.quadraticCurveTo(0,6.5,-7,0),s.closePath(),s.fill(),s.stroke(),s.strokeStyle="#97c47d",s.lineWidth=1.1,s.beginPath(),s.moveTo(-5,0),s.lineTo(6,0),s.stroke(),s.restore();const o=s.createRadialGradient(-5,-10,4,0,-2,26);o.addColorStop(0,"#f7cd6b"),o.addColorStop(.68,"#e6ac3f"),o.addColorStop(1,"#ce9129"),s.fillStyle=o,s.strokeStyle="#6d4726",s.lineWidth=2.1,s.beginPath(),s.moveTo(0,-23),s.bezierCurveTo(14,-23,21,-13,21,-3),s.bezierCurveTo(23,6,17,17,0,17),s.bezierCurveTo(-17,17,-23,6,-21,-3),s.bezierCurveTo(-21,-13,-14,-23,0,-23),s.closePath(),s.fill(),s.stroke(),s.fillStyle="rgba(252, 224, 152, 0.72)",s.beginPath(),s.ellipse(0,5.5,11.5,8.2,0,0,Math.PI*2),s.fill(),s.strokeStyle="#6d4726",s.lineWidth=1.4,s.lineCap="round",s.beginPath(),s.arc(-8.5,-9,3.2,Math.PI*1.15,Math.PI*1.85),s.stroke(),s.beginPath(),s.arc(8.5,-9,3.2,Math.PI*1.15,Math.PI*1.85),s.stroke();for(const l of[-8.2,8.2])s.fillStyle="#3a261c",s.beginPath(),s.arc(l,-4,2.3,0,Math.PI*2),s.fill(),s.fillStyle="#fff9ee",s.beginPath(),s.arc(l-.7,-4.7,.75,0,Math.PI*2),s.fill();const a=s.createLinearGradient(0,-2,0,6);a.addColorStop(0,"#9b9791"),a.addColorStop(1,"#6f6b66"),s.fillStyle=a,s.strokeStyle="#4e4a46",s.lineWidth=1.5,s.beginPath(),s.ellipse(0,1.5,5.6,3.8,0,0,Math.PI*2),s.fill(),s.stroke(),s.fillStyle="rgba(255, 255, 255, 0.35)",s.beginPath(),s.ellipse(-1.4,.4,2,1,-.2,0,Math.PI*2),s.fill(),s.strokeStyle="#6d4726",s.lineWidth=1.5,s.beginPath(),s.moveTo(0,5.3),s.lineTo(0,8.3),s.moveTo(-4.5,8.2),s.quadraticCurveTo(0,11.4,4.5,8.2),s.stroke(),s.restore()}function $_(){const t=document.createElement("canvas");t.width=1080,t.height=1440;const n=t.getContext("2d"),i=n.createLinearGradient(0,0,0,1440);i.addColorStop(0,"#fcf6eb"),i.addColorStop(1,"#f4e8d3"),n.fillStyle=i,n.fillRect(0,0,1080,1440),n.strokeStyle="#8c273e",n.lineWidth=10,Ss(n,42,42,996,1356,34),n.stroke(),n.strokeStyle="#d8a64e",n.lineWidth=3,Ss(n,60,60,960,1320,26),n.stroke();const r=[[82,82,1,1],[998,82,-1,1],[82,1358,1,-1],[998,1358,-1,-1]];n.strokeStyle="rgba(216, 166, 78, 0.65)",n.lineWidth=2;for(const[h,u,d,f]of r)n.beginPath(),n.moveTo(h,u+26*f),n.lineTo(h,u),n.lineTo(h+26*d,u),n.stroke();Z_(n,1080/2-58,152,46),n.strokeStyle="rgba(216, 166, 78, 0.75)",n.lineWidth=2,n.beginPath(),n.moveTo(1080/2-6,152),n.lineTo(1080/2+6,152),n.stroke(),n.fillStyle="#8c273e",Ss(n,1080/2+14,108,88,88,22),n.fill(),n.fillStyle="#fcf6eb",n.fillRect(1080/2+47,126,22,52),n.fillRect(1080/2+32,141,52,22),n.textAlign="center",n.fillStyle="#8c273e",n.font='700 28px "Nunito", sans-serif',n.fillText("VOLANTE OFICIAL DE INGRESO",1080/2,248),n.fillStyle="#3a261c",n.font='700 56px "Fraunces", Georgia, serif',n.fillText("L'Hospital de les Joguines",1080/2,318),n.fillStyle="#7b5c49",n.font='600 26px "Nunito", sans-serif',n.fillText("Carrer de la Virtut, 14 · Barcelona · hospitaldelesjoguines.com",1080/2,366),n.strokeStyle="#d8a64e",n.lineWidth=2.5,n.beginPath(),n.moveTo(150,405),n.lineTo(930,405),n.stroke(),n.fillStyle="rgba(255, 253, 248, 0.85)",n.strokeStyle="#e2cfa8",n.lineWidth=2.5,Ss(n,110,445,860,470,24),n.fill(),n.stroke();const o=[["PACIENTE","Winnie the Pooh (el original de Bea)"],["ACOMPAÑANTE","Bea (y sus dos Poohs de relevo, el grande y el pequeñito)"],["RUTA DEL VIAJE","Salamanca  →  Barcelona"],["TRATAMIENTO","• Baño suave y recuperación de color miel"],["","• Relleno nuevo en piernitas y barriguita"],["","• Ajuste con mimo del ojito derecho y la nariz"],["","• Cuidado especial de su camiseta y hojita verde"]];n.textAlign="left";let a=505;for(const[h,u]of o)h&&(n.fillStyle="#8c273e",n.font='800 21px "Nunito", sans-serif',n.fillText(h,152,a),a+=32),n.fillStyle="#3a261c",n.font=h==="PACIENTE"?'700 30px "Fraunces", Georgia, serif':'600 25px "Nunito", sans-serif',n.fillText(u,152,a),a+=h?44:36;n.textAlign="center",n.fillStyle="#4c3224",n.font='italic 30px "Fraunces", Georgia, serif';const l=["«Para que tu compañero de sueños de toda la vida","vuelva blandito, brillante y listo para","muchísimos años más de abrazos.»"];let c=995;for(const h of l)n.fillText(h,1080/2,c),c+=44;return n.save(),n.translate(845,865),n.rotate(-.18),n.strokeStyle="rgba(156, 38, 64, 0.82)",n.lineWidth=6,Ss(n,-125,-48,250,96,16),n.stroke(),n.fillStyle="rgba(156, 38, 64, 0.88)",n.font='800 24px "Nunito", sans-serif',n.fillText("CITA PENDIENTE",0,-6),n.font='700 19px "Nunito", sans-serif',n.fillText("DESPUÉS DE NAVIDAD",0,24),n.restore(),n.fillStyle="#8c273e",n.font='700 62px "Caveat", cursive',n.fillText("Bicos, Fiz",1080/2,1215),n.fillStyle="#8b6d58",n.font='600 24px "Nunito", sans-serif',n.fillText("Feliz Navidad, Bea  ·  Diciembre 2026",1080/2,1278),t.toDataURL("image/png")}const Lr=[{at:0,city:"Salamanca",title:"Salida desde Salamanca",text:"Pooh va bien arropado en su cajita. El Pooh grande y el pequeñito se quedan de guardia cuidando la cama."},{at:.33,city:"Meseta nevada",title:"Cruzando la meseta",text:"Nieve suave por la ventanilla y una pequeña siesta en el camino… que tantos años de abrazos cansan."},{at:.66,city:"Camino al Mediterráneo",title:"¡Ya queda poquito!",text:"El aire se vuelve más cálido y Pooh asoma su naricita gris con curiosidad."},{at:.99,city:"Barcelona · C/ de la Virtut, 14",title:"¡Llegamos a L'Hospital de les Joguines!",text:"Un taller mágico donde devuelven la vida a los peluches más queridos. ¡Vamos a cuidarlo!"}];class J_{constructor(){I(this,"canvas",document.getElementById("scene-canvas"));I(this,"uiRoot",document.getElementById("ui-root"));I(this,"curtainEl");I(this,"world");I(this,"sound",new K_);I(this,"stage","title");I(this,"transitioning",!1);I(this,"bookOpenProgress",0);I(this,"bookOpened",!1);I(this,"hugProgress",0);I(this,"hugDone",!1);I(this,"leftFlapProgress",0);I(this,"rightFlapProgress",0);I(this,"ribbonProgress",0);I(this,"leftFlapClosed",!1);I(this,"rightFlapClosed",!1);I(this,"packDone",!1);I(this,"activeFlap",null);I(this,"journeyProgress",0);I(this,"journeyMilestoneIdx",0);I(this,"bathProgress",0);I(this,"scrubDistance",0);I(this,"zoneFill",{rightLeg:0,leftLeg:0,belly:0});I(this,"zoneGoal",2);I(this,"draggingCotton",!1);I(this,"faceStep",0);I(this,"noseProgress",0);I(this,"eyeProgress",0);I(this,"stitchProgress",0);I(this,"honeyFeeds",0);I(this,"honeyGoal",3);I(this,"draggingDipper",!1);I(this,"lastDripTime",0);I(this,"stampHoldProgress",0);I(this,"stamped",!1);I(this,"showLetterModal",!1);I(this,"pointerDown",!1);I(this,"activeHoldMode","none");I(this,"activeCanvasGesture","none");I(this,"lastPointerX",0);I(this,"lastPointerY",0);I(this,"lastTickSound",0);I(this,"lastBubbleTime",0);I(this,"dragMoved",!1);I(this,"holdRaf",0);I(this,"lastFrameTime",performance.now());this.curtainEl=document.createElement("div"),this.curtainEl.className="chapter-curtain",document.getElementById("app").appendChild(this.curtainEl),this.world=new W_(this.canvas),this.bindCanvasEvents(),this.renderUI(),this.startHoldLoop()}startHoldLoop(){const e=t=>{this.holdRaf=requestAnimationFrame(e);const n=Math.min((t-this.lastFrameTime)/1e3,.06);if(this.lastFrameTime=t,!this.transitioning){if(this.activeHoldMode==="hug"&&this.stage==="home-hug"&&!this.hugDone?(this.hugProgress=Math.min(1,this.hugProgress+n*.5),this.world.pooh.setHugHoldLevel(this.hugProgress),this.world.setHugWarmth(this.hugProgress),this.world.pooh.state.happiness=.2+this.hugProgress*.58,this.updateHoldButtonFill(this.hugProgress),t-this.lastTickSound>320&&(this.lastTickSound=t,this.sound.playHoldPulse(this.hugProgress),this.world.spawnBurst("heart",2,new C(0,1.28,.45))),this.hugProgress>=1&&(this.hugDone=!0,this.activeHoldMode="none",this.world.pooh.setHugHoldLevel(0),this.world.setHugWarmth(0),this.world.pooh.triggerHug(),this.world.pooh.triggerHappySquint(2.2),this.world.spawnBurst("heart",12,new C(0,1.38,.45)),this.sound.playHug(),this.renderUI())):this.stage==="home-hug"&&!this.hugDone&&this.hugProgress>0&&(this.hugProgress=Math.max(0,this.hugProgress-n*.35),this.world.pooh.setHugHoldLevel(this.hugProgress),this.world.setHugWarmth(this.hugProgress),this.updateHoldButtonFill(this.hugProgress)),this.activeHoldMode==="ribbon"&&this.stage==="home-pack"&&!this.packDone&&(this.ribbonProgress=Math.min(1,this.ribbonProgress+n*.88),this.world.setPackFlaps(this.leftFlapProgress,this.rightFlapProgress,this.ribbonProgress),this.updateHoldButtonFill(this.ribbonProgress),t-this.lastTickSound>220&&(this.lastTickSound=t,this.sound.playSlideProgress(this.ribbonProgress)),this.ribbonProgress>=1&&this.finishBoxPack()),this.activeHoldMode==="journey"&&this.stage==="journey"&&this.journeyProgress<1){this.journeyProgress=Math.min(1,this.journeyProgress+n*.165),this.world.setJourneyProgress(this.journeyProgress),this.updateHoldButtonFill(this.journeyProgress),this.updateLiveMeter(this.journeyProgress>=1?100:Math.min(99,Math.round(this.journeyProgress*100))),t-this.lastTickSound>290&&(this.lastTickSound=t,this.sound.playSlideProgress(this.journeyProgress));const i=this.computeMilestoneIdx(this.journeyProgress),r=this.journeyProgress>=1;(i!==this.journeyMilestoneIdx||r)&&(i!==this.journeyMilestoneIdx&&(this.journeyMilestoneIdx=i,this.sound.playTravelStop(i),this.world.spawnBurst("sparkle",9,new C(0,1.15,.2))),r&&(this.journeyProgress=1,this.journeyMilestoneIdx=Lr.length-1,this.activeHoldMode="none"),this.renderUI())}this.activeHoldMode==="stamp"&&this.stage==="hospital-stamp"&&!this.stamped?(this.stampHoldProgress=Math.min(1,this.stampHoldProgress+n*.88),this.world.setStampPress(this.stampHoldProgress),this.updateHoldButtonFill(this.stampHoldProgress),t-this.lastTickSound>240&&(this.lastTickSound=t,this.sound.playHoldPulse(this.stampHoldProgress)),this.stampHoldProgress>=1&&(this.stamped=!0,this.activeHoldMode="none",this.world.setStampPress(0),this.world.pooh.triggerHug(),this.world.pooh.triggerHappySquint(2.4),this.world.spawnBurst("sparkle",18,new C(0,1.25,.4)),this.world.spawnBurst("heart",10,new C(0,1.4,.4)),this.sound.playStamp(),this.renderUI())):this.stage==="hospital-stamp"&&!this.stamped&&this.stampHoldProgress>0&&(this.stampHoldProgress=Math.max(0,this.stampHoldProgress-n*.65),this.world.setStampPress(this.stampHoldProgress),this.updateHoldButtonFill(this.stampHoldProgress))}};this.holdRaf=requestAnimationFrame(e)}computeMilestoneIdx(e){let t=0;for(let n=0;n<Lr.length;n++)e>=Lr[n].at&&(t=n);return t}bindCanvasEvents(){window.addEventListener("contextmenu",t=>t.preventDefault()),this.canvas.addEventListener("pointerdown",t=>{if(!this.transitioning)if(this.pointerDown=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.dragMoved=!1,this.sound.unlockAndStartMusic(),this.stage==="title")this.activeCanvasGesture=this.bookOpened?"orbit":"book";else if(this.stage==="home-hug"&&!this.hugDone)this.world.getPoohHitPoint(t.clientX,t.clientY)?this.activeHoldMode="hug":this.activeCanvasGesture="orbit";else if(this.stage==="home-pack"&&!this.packDone){const n=this.world.hitTestFlap(t.clientX,t.clientY);n&&(this.activeFlap=n,this.activeCanvasGesture="flap")}else if(this.stage==="journey"&&this.journeyProgress<1)this.activeHoldMode="journey";else if(this.stage==="hospital-bath"&&this.bathProgress<1){this.activeCanvasGesture="bath";const n=this.world.getPoohHitPoint(t.clientX,t.clientY)??this.world.screenToInteractPoint(t.clientX,t.clientY,.65);this.world.setSpongeTransform(!0,n,this.scrubDistance)}else if(this.stage==="hospital-stuffing"&&!this.isAllStuffingDone())this.world.isPointOverBasket(t.clientX,t.clientY)&&this.startCottonDrag(t.clientX,t.clientY);else if(this.stage==="hospital-face"&&this.faceStep<3){if(this.activeCanvasGesture="face",this.faceStep===2){const n=this.world.screenToInteractPoint(t.clientX,t.clientY,.62);this.world.setNeedleTransform(!0,n)}}else this.stage==="hospital-honey"&&this.honeyFeeds<this.honeyGoal?this.world.isPointOverHoneyPot(t.clientX,t.clientY)&&this.startDipperDrag(t.clientX,t.clientY):this.stage==="hospital-stamp"&&!this.stamped?this.activeHoldMode="stamp":this.stage==="finale"&&(this.activeCanvasGesture="orbit")}),window.addEventListener("pointermove",t=>{if(!this.pointerDown&&!this.draggingCotton&&!this.draggingDipper||this.transitioning)return;const n=t.clientX-this.lastPointerX,i=t.clientY-this.lastPointerY,r=Math.hypot(n,i);if(r>5&&(this.dragMoved=!0),this.activeCanvasGesture==="book"&&!this.bookOpened){const o=Math.max(0,-n*.0046)+r*.001;o>0&&this.advanceBookOpen(o)}else if(this.activeCanvasGesture==="orbit")this.world.addOrbitDelta(n);else if(this.activeCanvasGesture==="flap"&&!this.packDone)this.handleFlapDrag(n,i,r);else if(this.activeCanvasGesture==="bath"&&this.bathProgress<1){const o=this.world.getPoohHitPoint(t.clientX,t.clientY),a=o??this.world.screenToInteractPoint(t.clientX,t.clientY,.62);this.scrubDistance+=r*.012,this.world.setSpongeTransform(!0,a,this.scrubDistance);const l=Math.hypot(a.x,a.y-1)<1.35;if((o||l)&&r>2){const c=o?46e-5:24e-5;this.advanceBath(Math.min(.02,r*c),o??a)}}else if(this.draggingCotton){const o=this.world.screenToInteractPoint(t.clientX,t.clientY,.62);this.world.setDragCottonTransform(!0,o);const a=this.world.findHoveredStuffingZone(o,this.getActiveStuffingZones());a&&this.dropCottonIntoZone(a,o)}else if(this.activeCanvasGesture==="face"&&this.faceStep<3)this.handleFaceGestureMove(t.clientX,t.clientY,n,i,r);else if(this.draggingDipper&&this.stage==="hospital-honey"){const o=this.world.screenToInteractPoint(t.clientX,t.clientY,.64);this.world.honeyTool.setDipperTarget(o);const a=performance.now();this.world.honeyTool.getHasHoney()&&r>4&&a-this.lastDripTime>175&&(this.lastDripTime=a,this.world.honeyTool.spawnHoneyDrip()),this.world.honeyTool.getHasHoney()&&this.world.isNearPoohMouth(o)&&this.feedPoohHoney()}this.lastPointerX=t.clientX,this.lastPointerY=t.clientY});const e=t=>{const n=this.pointerDown&&!this.dragMoved;if(this.pointerDown=!1,this.activeHoldMode="none",this.activeCanvasGesture="none",this.activeFlap=null,this.stage==="hospital-bath"&&this.world.setSpongeTransform(!1),this.draggingCotton){const i=this.world.screenToInteractPoint(t.clientX,t.clientY,.62),r=this.world.findHoveredStuffingZone(i,this.getActiveStuffingZones());r?this.dropCottonIntoZone(r,i):(this.draggingCotton=!1,this.world.setDragCottonTransform(!1))}if(this.draggingDipper){const i=this.world.screenToInteractPoint(t.clientX,t.clientY,.64);this.world.honeyTool.getHasHoney()&&this.world.isNearPoohMouth(i)?this.feedPoohHoney():(this.draggingDipper=!1,this.world.honeyTool.setDipperTarget(null),this.world.honeyTool.setHasHoney(!1))}this.stage==="hospital-face"&&this.world.setNeedleTransform(!1),n&&this.stage==="title"&&!this.bookOpened?this.openBookAnimated():n&&this.stage==="finale"&&this.world.getPoohHitPoint(t.clientX,t.clientY)&&(this.world.pooh.triggerHug(),this.world.pooh.triggerHappySquint(1.8),this.world.spawnBurst("heart",8,new C(0,1.35,.4)),this.sound.playHug())};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e)}transitionToStage(e,t){if(!this.transitioning){if(!t){this.setStage(e);return}this.transitioning=!0,this.activeHoldMode="none",this.activeCanvasGesture="none",this.curtainEl.innerHTML=`
      <span class="curtain-eyebrow">${t.eyebrow}</span>
      <h2 class="curtain-title">${t.title}</h2>
      <p class="curtain-sub">${t.sub}</p>
    `,this.curtainEl.classList.add("visible"),window.setTimeout(()=>{this.setStage(e),window.setTimeout(()=>{this.curtainEl.classList.remove("visible"),window.setTimeout(()=>{this.transitioning=!1},420)},680)},520)}}setStage(e){this.stage=e,this.activeHoldMode="none",this.activeCanvasGesture="none",this.draggingCotton=!1,this.draggingDipper=!1,this.activeFlap=null,this.world.setStage(e),e!=="hospital-bath"&&this.world.pooh.setBathFoam(0),e==="hospital-stuffing"?this.world.setVisibleStuffingZones(this.getActiveStuffingZones()):e==="hospital-face"?this.syncFaceGuide():e==="hospital-honey"&&this.world.setFaceGuide(this.honeyFeeds<this.honeyGoal?"mouth":"none"),this.renderUI()}advanceBookOpen(e){const t=this.bookOpenProgress;this.bookOpenProgress=Math.min(1,this.bookOpenProgress+e),this.world.storybook.setOpenProgress(this.bookOpenProgress),t<.08&&this.bookOpenProgress>=.08&&this.sound.playPageTurn(),this.bookOpenProgress>=.88&&!this.bookOpened&&(this.bookOpenProgress=1,this.bookOpened=!0,this.world.storybook.setOpenProgress(1),this.sound.playPageTurn(),this.world.spawnBurst("sparkle",14,new C(-1.1,1.8,.5)),this.renderUI())}openBookAnimated(){this.sound.unlockAndStartMusic(),this.sound.playPageTurn(),this.bookOpenProgress=1,this.bookOpened=!0,this.world.storybook.setOpenProgress(1),this.world.spawnBurst("sparkle",14,new C(-1.1,1.8,.5)),this.renderUI()}handleFlapDrag(e,t,n){const i=performance.now();if(this.activeFlap==="left"&&!this.leftFlapClosed){const r=Math.max(0,e*.0068+t*.0028);if(r<=0)return;this.leftFlapProgress=Math.min(1,this.leftFlapProgress+r),this.leftFlapProgress>=.86?(this.leftFlapProgress=1,this.leftFlapClosed=!0,this.world.pooh.triggerHug(),this.sound.playFlapFold(),this.world.spawnBurst("sparkle",7,new C(-.4,1.75,.25)),this.renderUI()):i-this.lastTickSound>170&&(this.lastTickSound=i,this.sound.playSlideProgress(this.leftFlapProgress)),this.world.setPackFlaps(this.leftFlapProgress,this.rightFlapProgress,this.ribbonProgress)}else if(this.activeFlap==="right"&&!this.rightFlapClosed){const r=Math.max(0,-e*.0068+t*.0028);if(r<=0)return;this.rightFlapProgress=Math.min(1,this.rightFlapProgress+r),this.rightFlapProgress>=.86?(this.rightFlapProgress=1,this.rightFlapClosed=!0,this.sound.playFlapFold(),this.world.spawnBurst("sparkle",7,new C(.4,1.75,.25)),this.renderUI()):i-this.lastTickSound>170&&(this.lastTickSound=i,this.sound.playSlideProgress(this.rightFlapProgress)),this.world.setPackFlaps(this.leftFlapProgress,this.rightFlapProgress,this.ribbonProgress)}else if(this.leftFlapClosed&&this.rightFlapClosed&&!this.packDone){const r=n*.0052;this.ribbonProgress=Math.min(1,this.ribbonProgress+r),this.world.setPackFlaps(1,1,this.ribbonProgress),this.updateHoldButtonFill(this.ribbonProgress),this.ribbonProgress>=.96&&this.finishBoxPack()}}finishBoxPack(){this.packDone||(this.ribbonProgress=1,this.packDone=!0,this.activeHoldMode="none",this.world.setPackFlaps(1,1,1),this.world.spawnBurst("sparkle",14,new C(0,1.85,.25)),this.sound.playPackBox(),this.renderUI())}advanceBath(e,t){this.bathProgress=Math.min(1,this.bathProgress+e),this.world.pooh.state.cleanliness=this.bathProgress,this.world.pooh.setBathFoam(this.bathProgress),this.world.pooh.state.happiness=.35+this.bathProgress*.28;const n=performance.now();if(n-this.lastBubbleTime>105&&(this.lastBubbleTime=n,this.sound.playBubble(),this.world.spawnBurst("bubble",3,t)),this.bathProgress>=1)this.world.setSpongeTransform(!1),this.world.pooh.setBathFoam(0),this.world.pooh.triggerHappySquint(1.9),this.world.spawnBurst("sparkle",16,new C(0,1.15,.4)),this.sound.playZoneComplete(),this.renderUI();else{const i=Math.min(99,Math.round(this.bathProgress*100));this.updateLiveMeter(i,i>75?"Aclarando espuma… ✨":"Limpieza con esponja")}}getActiveStuffingZones(){return{rightLeg:this.zoneFill.rightLeg<this.zoneGoal,leftLeg:this.zoneFill.leftLeg<this.zoneGoal,belly:this.zoneFill.belly<this.zoneGoal}}isAllStuffingDone(){return this.zoneFill.rightLeg>=this.zoneGoal&&this.zoneFill.leftLeg>=this.zoneGoal&&this.zoneFill.belly>=this.zoneGoal}startCottonDrag(e,t){this.draggingCotton=!0,this.sound.playGrabCotton();const n=this.world.screenToInteractPoint(e,t,.62);this.world.setDragCottonTransform(!0,n)}dropCottonIntoZone(e,t){this.draggingCotton=!1,this.world.setDragCottonTransform(!1),this.zoneFill[e]=Math.min(this.zoneGoal,this.zoneFill[e]+1);const n=this.zoneFill[e]/this.zoneGoal;e==="rightLeg"&&(this.world.pooh.state.rightLegStuffing=n),e==="leftLeg"&&(this.world.pooh.state.leftLegStuffing=n),e==="belly"&&(this.world.pooh.state.bellyStuffing=n);const r=(this.zoneFill.rightLeg+this.zoneFill.leftLeg+this.zoneFill.belly)/(this.zoneGoal*3);this.world.pooh.state.happiness=.55+r*.25,this.world.pooh.triggerHug();const o=this.world.pooh.getZoneWorldPos(e);this.world.spawnBurst("cotton",5,t,o),this.zoneFill[e]>=this.zoneGoal?(this.world.pooh.triggerHappySquint(1.2),this.world.spawnBurst("sparkle",10,o),this.sound.playZoneComplete()):this.sound.playStuffing(r),this.world.setVisibleStuffingZones(this.getActiveStuffingZones()),this.renderUI()}syncFaceGuide(){this.faceStep===0?this.world.setFaceGuide("nose"):this.faceStep===1?this.world.setFaceGuide("eye"):this.faceStep===2?this.world.setFaceGuide("stitch"):this.world.setFaceGuide("none")}handleFaceGestureMove(e,t,n,i,r){const o=performance.now();if(this.faceStep===0){const a=Math.max(0,n*.005)+r*.0018;if(a<=0)return;this.noseProgress=Math.min(1,this.noseProgress+a),this.world.pooh.state.noseFix=this.noseProgress,this.updateLiveMeter(Math.round(this.noseProgress*100)),o-this.lastTickSound>175&&(this.lastTickSound=o,this.sound.playSlideProgress(this.noseProgress)),this.noseProgress>=1&&(this.faceStep=1,this.world.spawnBurst("sparkle",10,this.world.pooh.getNoseWorldPos()),this.sound.playZoneComplete(),this.syncFaceGuide(),this.renderUI())}else if(this.faceStep===1){const a=Math.max(0,-i*.0054)+r*.0016;if(a<=0)return;this.eyeProgress=Math.min(1,this.eyeProgress+a),this.world.pooh.state.eyeFix=this.eyeProgress,this.updateLiveMeter(Math.round(this.eyeProgress*100)),o-this.lastTickSound>175&&(this.lastTickSound=o,this.sound.playSlideProgress(this.eyeProgress)),this.eyeProgress>=1&&(this.faceStep=2,this.world.spawnBurst("sparkle",10,this.world.pooh.getRightEyeWorldPos()),this.sound.playZoneComplete(),this.syncFaceGuide(),this.renderUI())}else if(this.faceStep===2){const a=this.world.screenToInteractPoint(e,t,.62);if(this.world.setNeedleTransform(!0,a),r<2)return;const l=Math.floor(this.stitchProgress*4);this.stitchProgress=Math.min(1,this.stitchProgress+r*.0024),this.world.pooh.state.stitchProgress=this.stitchProgress,this.world.pooh.state.happiness=.78+this.stitchProgress*.22,this.updateLiveMeter(Math.round(this.stitchProgress*100));const c=Math.floor(this.stitchProgress*4);c>l&&(this.sound.playStitch(c),this.world.spawnBurst("sparkle",6,a)),this.stitchProgress>=1&&(this.faceStep=3,this.world.setNeedleTransform(!1),this.world.setFaceGuide("none"),this.world.pooh.triggerHappySquint(1.8),this.world.spawnBurst("heart",9,new C(0,1.65,.45)),this.sound.playZoneComplete(),this.renderUI())}}startDipperDrag(e,t){this.draggingDipper=!0,this.world.honeyTool.setHasHoney(!0),this.sound.playGrabCotton();const n=this.world.screenToInteractPoint(e,t,.64);this.world.honeyTool.setDipperTarget(n)}feedPoohHoney(){this.draggingDipper=!1,this.world.honeyTool.setHasHoney(!1),this.world.honeyTool.setDipperTarget(null),this.honeyFeeds=Math.min(this.honeyGoal,this.honeyFeeds+1),this.world.pooh.triggerHug(),this.world.pooh.triggerHappySquint(1.9),this.world.pooh.state.happiness=Math.min(1,.8+this.honeyFeeds/this.honeyGoal*.2);const e=this.world.pooh.getMouthWorldPos();this.world.spawnBurst("sparkle",10,e),this.world.spawnBurst("heart",6,e),this.sound.playHoneyYum(),this.honeyFeeds>=this.honeyGoal&&(this.world.setFaceGuide("none"),this.sound.playZoneComplete()),this.renderUI()}goToFinale(){this.sound.playFinale(),this.transitionToStage("finale",{eyebrow:"Capítulo IV",title:"De vuelta a casa",sub:"Listo para muchísimos años más contigo…"}),window.setTimeout(()=>{this.world.pooh.state={cleanliness:1,rightLegStuffing:1,leftLegStuffing:1,bellyStuffing:1,noseFix:1,eyeFix:1,stitchProgress:0,happiness:1},this.world.pooh.triggerHug(),this.world.pooh.triggerHappySquint(2.4),this.world.spawnBurst("heart",12,new C(0,1.35,.4)),this.world.spawnBurst("sparkle",16,new C(0,1.5,.2))},600)}restartStory(){this.bookOpenProgress=0,this.bookOpened=!1,this.world.storybook.setOpenProgress(0),this.hugProgress=0,this.hugDone=!1,this.leftFlapProgress=0,this.rightFlapProgress=0,this.ribbonProgress=0,this.leftFlapClosed=!1,this.rightFlapClosed=!1,this.packDone=!1,this.journeyProgress=0,this.journeyMilestoneIdx=0,this.bathProgress=0,this.zoneFill={rightLeg:0,leftLeg:0,belly:0},this.faceStep=0,this.noseProgress=0,this.eyeProgress=0,this.stitchProgress=0,this.honeyFeeds=0,this.stampHoldProgress=0,this.stamped=!1,this.showLetterModal=!1,this.world.setJourneyProgress(0),this.world.pooh.setBathFoam(0),this.world.pooh.state={cleanliness:0,rightLegStuffing:0,leftLegStuffing:0,bellyStuffing:0,noseFix:0,eyeFix:0,stitchProgress:0,happiness:.2},this.sound.playClick(),this.transitionToStage("title",{eyebrow:"Otra vez desde el principio",title:"El pequeño gran viaje de Pooh",sub:"Con todo mi cariño…"})}updateLiveMeter(e,t){const n=this.uiRoot.querySelector(".meter-fill"),i=this.uiRoot.querySelector("[data-meter-pct]"),r=this.uiRoot.querySelector("[data-meter-text]");n&&(n.style.width=`${e}%`),i&&(i.textContent=`${e}%`),r&&t&&(r.textContent=t)}updateHoldButtonFill(e){const t=this.uiRoot.querySelector(".btn-hold .hold-fill"),n=this.uiRoot.querySelector(".btn-hold");t&&(t.style.width=`${Math.round(e*100)}%`),n&&n.classList.toggle("active",e>.35)}getChapterIndex(){return this.stage==="title"||this.stage==="home-hug"||this.stage==="home-pack"?0:this.stage==="journey"?1:this.stage.startsWith("hospital")?2:3}renderUI(){const e=this.getChapterIndex(),t=["El cuento","El viaje","El Hospital","De vuelta"],n=[0,1,2,3].map(c=>`<span class="chapter-dot ${c<e?"done":c===e?"active":""}"></span>`).join("");let i="",r="",o="";if(this.stage==="title")this.bookOpened?(i="El mapa del Bosque de los 100 Acres ✨ (arrastra para mirar)",r=`
          <p class="eyebrow">El Bosque de los 100 Acres → Barcelona</p>
          <h1 class="story-title">Érase una vez un osito muy querido…</h1>
          <p class="story-text">
            Después de tantísimos años durmiendo contigo, tu Pooh original va a vivir un viaje muy especial.
          </p>
          <div class="btn-row">
            <button class="btn btn-primary" data-action="start">Entrar en el cuento ✨</button>
          </div>
        `):(i="Desliza la portada hacia la izquierda para abrir el libro 📖",r=`
          <p class="eyebrow">Un cuento clásico de Navidad para Bea</p>
          <h1 class="story-title">El pequeño gran viaje de Pooh</h1>
          <p class="story-text">
            Tómate un respiro, sube el volumen despacito y abre el libro del Bosque de los 100 Acres.
          </p>
          <div class="btn-row">
            <button class="btn btn-primary" data-action="open-book">Abrir el libro 📖</button>
          </div>
        `);else if(this.stage==="home-hug")i=this.hugDone?"¡Abrazo calentito recibido! 💛":"Mantén pulsado despacito sobre Pooh para darle un abrazo largo 💛",r=`
        <p class="eyebrow">Capítulo 1 · En casa</p>
        <h2 class="story-title">El veterano y sus dos Poohs de relevo</h2>
        <p class="story-text">
          El <strong>Pooh nuevo grande</strong> y el <strong>pequeñito</strong> le hacen guardia para que no se estropee más,
          pero sus piernitas sin relleno, su ojito derecho caído y su naricita aplastada piden mimos.
        </p>
        <div class="btn-row">
          ${this.hugDone?'<button class="btn btn-primary" data-action="to-pack">Preparar su viaje →</button>':'<button class="btn btn-hold" data-hold="hug"><span class="hold-fill"></span><span class="hold-label">Mantén pulsado para abrazar 💛</span></button>'}
        </div>
      `;else if(this.stage==="home-pack"){const c=this.leftFlapClosed&&this.rightFlapClosed;this.packDone?i="¡Paquete cerrado con su lazo! 🎀":c?i="¡Tapas cerradas! Ahora ata el lazo granate 🎀":(i="Empuja cada solapa de cartón hacia dentro con el dedo o ratón 📦",o=`
          <div class="flap-cues">
            ${this.leftFlapClosed?"<span></span>":'<span class="flap-cue-pill left">Empuja →</span>'}
            ${this.rightFlapClosed?"<span></span>":'<span class="flap-cue-pill right">← Empuja</span>'}
          </div>
        `),r=`
        <p class="eyebrow">Capítulo 1 · Rumbo a Barcelona</p>
        <h2 class="story-title">${this.packDone?"¡Listo para el viaje!":"Cerrar su cajita acolchada"}</h2>
        <p class="story-text">
          ${this.packDone?"Pooh va súper recogidito y seguro rumbo a <strong>L'Hospital de les Joguines</strong>.":"Empuja hacia dentro la solapa izquierda y la derecha para cerrarlo bien antes de salir de <strong>Salamanca</strong>."}
        </p>
        <div class="zone-chips">
          <span class="zone-chip ${this.leftFlapClosed?"done":"active"}">Solapa izq. →</span>
          <span class="zone-chip ${this.rightFlapClosed?"done":"active"}">← Solapa der.</span>
          <span class="zone-chip ${this.packDone?"done":c?"active":""}">Lazo 🎀</span>
        </div>
        ${c&&!this.packDone?'<div class="btn-row"><button class="btn btn-hold" data-hold="ribbon"><span class="hold-fill"></span><span class="hold-label">Mantén pulsado para atar el lazo 🎀</span></button></div>':this.packDone?'<div class="btn-row"><button class="btn btn-primary" data-action="to-journey">¡Buen viaje, Pooh! →</button></div>':""}
      `}else if(this.stage==="journey"){const c=Lr[this.journeyMilestoneIdx],h=this.journeyProgress>=1,u=h?100:Math.min(99,Math.round(this.journeyProgress*100));i=h?"¡Llegamos a Carrer de la Virtut, 14! ✨":"Mantén pulsado en el mapa o botón para avanzar despacito 🚂",r=`
        <p class="eyebrow">Capítulo 2 · ${c.city}</p>
        <h2 class="story-title">${c.title}</h2>
        <p class="story-text">${c.text}</p>
        <div class="meter-wrap">
          <div class="meter-track"><div class="meter-fill" style="width:${u}%"></div></div>
          <div class="meter-label"><span>Salamanca</span><span data-meter-pct>${u}%</span><span>Barcelona</span></div>
        </div>
        <div class="btn-row">
          ${h?'<button class="btn btn-primary" data-action="to-bath">Entrar al hospital →</button>':`<button class="btn btn-hold" data-hold="journey"><span class="hold-fill" style="width:${u}%"></span><span class="hold-label">Mantén pulsado para viajar 🚂</span></button>`}
        </div>
      `}else if(this.stage==="hospital-bath"){const c=this.bathProgress>=1,h=c?100:Math.min(99,Math.round(this.bathProgress*100));i=c?"¡Pelito miel dorado y camiseta patchwork reluciente! ✨":"Mantén pulsado y frota suavemente sobre Pooh con la esponja 🧽🫧",r=`
        <p class="eyebrow">Capítulo 3 · Cura 1 de 4</p>
        <h2 class="story-title">Baño de espumita y cepillado</h2>
        <p class="story-text">
          Frota despacito sobre Pooh para cubrirlo de espuma suave, aclarar los años de abrazos y avivar su <strong>hojita verde</strong>.
        </p>
        <div class="meter-wrap">
          <div class="meter-track"><div class="meter-fill" style="width:${h}%"></div></div>
          <div class="meter-label"><span data-meter-text>${h>75&&!c?"Aclarando espuma… ✨":"Limpieza con esponja"}</span><span data-meter-pct>${h}%</span></div>
        </div>
        ${c?'<div class="btn-row"><button class="btn btn-primary" data-action="to-stuffing">Siguiente: Relleno nuevo →</button></div>':""}
      `}else if(this.stage==="hospital-stuffing"){const c=this.isAllStuffingDone(),h=u=>this.zoneFill[u]>=this.zoneGoal?"done":"active";i=c?"¡Barriguita y piernitas súper mullidas! 💛":"Arrastra algodón desde la cesta derecha hasta cada aro dorado ☁️",r=`
        <p class="eyebrow">Capítulo 3 · Cura 2 de 4</p>
        <h2 class="story-title">Relleno nuevo por zonas</h2>
        <p class="story-text">
          Arrastra copos de algodón hasta cada piernita y la barriga para rellenar bien las caderas y que vuelva a sostenerse firme.
        </p>
        <div class="zone-chips">
          <span class="zone-chip ${h("rightLeg")}">Pierna der. ${this.zoneFill.rightLeg}/${this.zoneGoal}</span>
          <span class="zone-chip ${h("leftLeg")}">Pierna izq. ${this.zoneFill.leftLeg}/${this.zoneGoal}</span>
          <span class="zone-chip ${h("belly")}">Barriguita ${this.zoneFill.belly}/${this.zoneGoal}</span>
        </div>
        <div class="btn-row">
          ${c?'<button class="btn btn-primary" data-action="to-face">Siguiente: Carita y puntada →</button>':'<div class="cotton-grab-chip" data-grab="cotton">☁️ Mantén y arrastra algodón a Pooh</div>'}
        </div>
      `}else if(this.stage==="hospital-face"){const c=[{hint:"Arrastra suavemente su naricita gris hacia el centro 👉",title:"Paso 1: Acomodar su naricita",text:"Desliza despacito sobre su nariz gris hacia el centro para devolverle su forma redondeada.",pct:Math.round(this.noseProgress*100),meter:"Nariz centrada"},{hint:"Desliza hacia arriba sobre su ojito derecho caído 👆",title:"Paso 2: Levantar su ojito derecho",text:"Sube suavemente el ojito derecho que estaba un poco caído para que vuelva a mirar contento.",pct:Math.round(this.eyeProgress*100),meter:"Ojito despierto"},{hint:"Mantén pulsado y traza la puntada con la aguja dorada 🪡",title:"Paso 3: Última puntada de oro",text:"Pasa el dedo o ratón por su carita para dar las 4 puntadas finales con hilo dorado.",pct:Math.round(this.stitchProgress*100),meter:"Puntada de oro"},{hint:"¡Su carita de siempre, radiante! ✨",title:"¡Carita lista y sonriente!",text:"Nariz centrada, ojito despierto y última puntada cerrada. ¡Ahora se merece una buena merienda!",pct:100,meter:"Completado"}][this.faceStep];i=c.hint,r=`
        <p class="eyebrow">Capítulo 3 · Cura 3 de 4</p>
        <h2 class="story-title">${c.title}</h2>
        <p class="story-text">${c.text}</p>
        <div class="zone-chips">
          <span class="zone-chip ${this.faceStep>0?"done":"active"}">1. Nariz</span>
          <span class="zone-chip ${this.faceStep>1?"done":this.faceStep===1?"active":""}">2. Ojito</span>
          <span class="zone-chip ${this.faceStep>2?"done":this.faceStep===2?"active":""}">3. Puntada</span>
        </div>
        ${this.faceStep<3?`<div class="meter-wrap">
                <div class="meter-track"><div class="meter-fill" style="width:${c.pct}%"></div></div>
                <div class="meter-label"><span>${c.meter}</span><span data-meter-pct>${c.pct}%</span></div>
              </div>`:'<div class="btn-row"><button class="btn btn-primary" data-action="to-honey">Siguiente: ¡Darle miel! 🍯</button></div>'}
      `}else if(this.stage==="hospital-honey"){const c=this.honeyFeeds>=this.honeyGoal,h=Math.round(this.honeyFeeds/this.honeyGoal*100);i=c?"¡Qué rica estaba la miel! Barriguita feliz 🍯💛":"Moja el palito en el tarro HUNNY y llévalo despacio hasta la boca de Pooh 🍯",r=`
        <p class="eyebrow">Capítulo 3 · Cura 4 de 4</p>
        <h2 class="story-title">Merienda de miel para coger fuerzas</h2>
        <p class="story-text">
          Arrastra desde el tarro <strong>HUNNY</strong> hasta su boquita para darle ${this.honeyGoal} cucharaditas de miel dorada.
        </p>
        <div class="meter-wrap">
          <div class="meter-track"><div class="meter-fill" style="width:${h}%"></div></div>
          <div class="meter-label"><span>Cucharaditas de miel</span><span data-meter-pct>${this.honeyFeeds}/${this.honeyGoal}</span></div>
        </div>
        <div class="btn-row">
          ${c?'<button class="btn btn-primary" data-action="to-stamp">Pasar a revisión final →</button>':'<div class="cotton-grab-chip" data-grab="honey">🍯 Mantén y lleva miel a su boca</div>'}
        </div>
      `}else this.stage==="hospital-stamp"?(i=this.stamped?"¡Pooh está listo para volver a casa! 💛":"Mantén pulsado para bajar el sello de madera 🩺",r=`
        <p class="eyebrow">L'Hospital de les Joguines · Barcelona</p>
        <h2 class="story-title">${this.stamped?"¡Alta médica concedida!":"Revisión final completada"}</h2>
        <p class="story-text">
          ${this.stamped?"Pooh está limpio, rellenito, con la barriga llena de miel y deseando volver a casa contigo.":"Pelito dorado, piernitas fuertes, nariz y ojito en su sitio y energía a tope. Solo falta estampar el sello oficial."}
        </p>
        <div class="btn-row">
          ${this.stamped?'<button class="btn btn-primary" data-action="to-finale">Volver a casa con Bea 🏠</button>':'<button class="btn btn-hold" data-hold="stamp"><span class="hold-fill"></span><span class="hold-label">Mantén pulsado para sellar 🩺</span></button>'}
        </div>
      `):this.stage==="finale"&&(i="Arrastra despacito para girar · Toca a Pooh para abrazarlo 💛",r=`
        <p class="eyebrow">¡De vuelta en casa!</p>
        <h2 class="story-title">¡Feliz Navidad, Bea! 🎄</h2>
        <p class="story-text">
          Ahora solo falta hacer este viaje de verdad: después de Navidad enviamos juntos a tu Pooh original a
          <strong>L'Hospital de les Joguines</strong>.
        </p>
        <div class="btn-row">
          <button class="btn btn-primary" data-action="open-letter">Abrir carta y vale 💌</button>
          <button class="btn btn-secondary" data-action="restart">Volver a jugar</button>
        </div>
      `);const a=this.stage==="hospital-stamp"&&this.stamped?'<div class="stamp-overlay"><strong>ALTA MÉDICA</strong><span>LISTO PARA MIL ABRAZOS</span></div>':"",l=this.showLetterModal?`
        <div class="modal-backdrop" data-action="close-modal-bg">
          <div class="letter-modal">
            <span class="letter-badge">REGALO DE NAVIDAD · PARA BEA</span>
            <h2>El viaje real de tu Pooh 🧸</h2>
            <div class="letter-body">
              <p>Sé cuánto quieres a tu Pooh de la infancia y que incluso compraste otros nuevos para que el original no se estropeara más de tanto dormir contigo.</p>
              <p>Por eso esta Navidad quiero regalarte su visita de verdad a <strong>L'Hospital de les Joguines</strong> en Barcelona, para que lo limpien con todo el mimo, le pongan relleno nuevo en sus piernitas y barriga, y le recoloquen su ojito y su nariz.</p>
              <p>Después de Navidad lo preparamos y lo enviamos juntos para que vuelva a casa listo para muchísimos años más de abrazos.</p>
            </div>
            <div class="voucher-box">
              <strong>Volante de Ingreso · L'Hospital de les Joguines</strong><br />
              📍 Carrer de la Virtut, 14 · Barcelona<br />
              🧸 Paciente: Winnie the Pooh original de Bea<br />
              🗓️ Envío juntos después de Navidad
            </div>
            <div class="signature">Bicos, Fiz</div>
            <div class="btn-row">
              <button class="btn btn-gold" data-action="download-voucher">Guardar vale (PNG) 🎟️</button>
              <button class="btn btn-secondary" data-action="close-modal">Cerrar</button>
            </div>
          </div>
        </div>
      `:"";this.uiRoot.innerHTML=`
      <div class="top-stack">
        <div class="top-bar">
          <div class="chapter-pill">
            <span>${t[e]}</span>
            <span class="chapter-dots">${n}</span>
          </div>
          <button class="icon-btn" data-action="toggle-mute" aria-label="Sonido">
            ${this.sound.muted?"🔇":"🎵"}
          </button>
        </div>
        ${i?`<div class="hint-banner">${i}</div>`:""}
      </div>
      ${o}
      ${a}
      <section class="story-card">${r}</section>
      ${l}
    `,this.bindUIActions()}bindUIActions(){this.uiRoot.querySelectorAll("[data-hold]").forEach(n=>{const i=n.dataset.hold;n.addEventListener("pointerdown",r=>{r.stopPropagation(),this.sound.unlockAndStartMusic(),this.activeHoldMode=i})});const e=this.uiRoot.querySelector('[data-grab="cotton"]');e&&e.addEventListener("pointerdown",n=>{n.stopPropagation(),this.sound.unlockAndStartMusic(),this.startCottonDrag(n.clientX,n.clientY)});const t=this.uiRoot.querySelector('[data-grab="honey"]');t&&t.addEventListener("pointerdown",n=>{n.stopPropagation(),this.sound.unlockAndStartMusic(),this.startDipperDrag(n.clientX,n.clientY)}),this.uiRoot.querySelectorAll("[data-action]").forEach(n=>{n.addEventListener("click",i=>{const r=n.dataset.action;if(!(r==="close-modal-bg"&&i.target!==n))switch(i.stopPropagation(),r){case"toggle-mute":this.sound.unlockAndStartMusic(),this.sound.toggleMute(),this.renderUI();break;case"open-book":this.openBookAnimated();break;case"start":this.sound.unlockAndStartMusic(),this.sound.playPageTurn(),this.transitionToStage("home-hug",{eyebrow:"Capítulo I",title:"En casa, con sus guardianes",sub:"Donde duerme desde hace tantos años…"});break;case"to-pack":this.sound.playClick(),this.setStage("home-pack");break;case"to-journey":this.sound.playTravelStop(0),this.transitionToStage("journey",{eyebrow:"Capítulo II",title:"De Salamanca a Barcelona",sub:"Un pequeño gran viaje de invierno…"});break;case"to-bath":this.sound.playClick(),this.transitionToStage("hospital-bath",{eyebrow:"Capítulo III",title:"L'Hospital de les Joguines",sub:"Carrer de la Virtut, 14 · Barcelona"});break;case"to-stuffing":this.sound.playClick(),this.setStage("hospital-stuffing");break;case"to-face":this.sound.playClick(),this.setStage("hospital-face");break;case"to-honey":this.sound.playClick(),this.setStage("hospital-honey");break;case"to-stamp":this.sound.playClick(),this.setStage("hospital-stamp");break;case"to-finale":this.goToFinale();break;case"open-letter":this.sound.playClick(),this.showLetterModal=!0,this.renderUI();break;case"close-modal":case"close-modal-bg":this.showLetterModal=!1,this.renderUI();break;case"download-voucher":{this.sound.playHug();const o=$_(),a=document.createElement("a");a.href=o,a.download="vale-hospital-pooh-bea.png",a.click();break}case"restart":this.restartStory();break}})})}}new J_;
