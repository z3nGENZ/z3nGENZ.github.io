(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,81862,a=>{"use strict";var b=a.i(43476),c=a.i(71645),d=a.i(75056),e=a.i(98903),f=a.i(90072),g=a.i(24529);let h=`
vec3 mod289(vec3 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 mod289(vec4 x){return x - floor(x * (1.0/289.0)) * 289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`,i=`
uniform float uTime;
uniform float uPulse;
uniform float uHover;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
${h}
void main(){
  float n = snoise(normalize(position) * 1.6 + uTime * 0.12);
  vNoise = n;
  float amp = 0.09 + uPulse * 0.3 + uHover * 0.04;
  vec3 displaced = position + normal * n * amp;
  vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`,j=`
uniform float uPulse;
uniform float uHover;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
void main(){
  float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.4);
  vec3 deep = vec3(0.035, 0.035, 0.04);
  vec3 bone = vec3(0.95, 0.94, 0.92);
  vec3 signal = vec3(1.0, 0.325, 0.063);
  vec3 col = mix(deep, bone * 0.55, fres);
  col += signal * (uPulse * 0.55 + uHover * 0.12) * (0.35 + fres);
  col += bone * smoothstep(0.55, 0.95, vNoise) * 0.12;
  gl_FragColor = vec4(col, 1.0);
}
`;function k(a=1){return(0,c.useMemo)(()=>{let b=new f.$7([[.001,-1.28],[.34,-1.2],[.62,-1],[.82,-.68],[.92,-.3],[.9,.08],[.79,.44],[.6,.78],[.38,1.07],[.17,1.31],[.001,1.55]].map(([a,b])=>new f.cE(a,b,0))).getPoints(56).map(b=>new f.wq(Math.max(.001,b.x*a),b.y*a));return new f.rj(b,80)},[a])}function l({reduced:a,isMobile:d}){let f=(0,c.useRef)(null),g=(0,c.useRef)(null),h=(0,c.useRef)(null),m=(0,c.useRef)({tx:0,ty:0,rx:0,ry:0,pulse:0,hover:0,hoverT:0}),n=k(1.12),o=k(1.145),p=k(.6),q=(0,c.useMemo)(()=>({uTime:{value:0},uPulse:{value:0},uHover:{value:0}}),[]);return(0,e.f)((b,c)=>{let e=m.current,i=b.clock.elapsedTime;if(e.rx+=(e.tx-e.rx)*.045,e.ry+=(e.ty-e.ry)*.045,e.pulse=Math.max(0,e.pulse-1.4*c),e.hover+=(e.hoverT-e.hover)*.06,f.current){f.current.rotation.y=e.ry+(a?0:.07*i),f.current.rotation.x=e.rx+.05*Math.sin(a?0:.22*i),f.current.position.y=.08*Math.sin(a?0:.6*i);let c=1+.018*Math.sin(a?0:.9*i)+.05*e.pulse;f.current.scale.set(1/Math.sqrt(c),c,1/Math.sqrt(c));let g=window.scrollY/Math.max(1,window.innerHeight);f.current.rotation.z=.25*g,b.camera.position.z=(d?6.4:5.4)+1.1*Math.min(1,g),b.camera.lookAt(0,0,0)}if(g.current&&(g.current.uniforms.uTime.value=a?.8:i,g.current.uniforms.uPulse.value=e.pulse,g.current.uniforms.uHover.value=e.hover),h.current){let a=1.012+.05*e.pulse;h.current.scale.setScalar(a)}}),(0,b.jsxs)("group",{ref:f,children:[(0,b.jsxs)("mesh",{visible:!1,onPointerMove:a=>{m.current.tx=a.point.x/3*.55,m.current.ty=-(.4*(a.point.y/3))},onClick:()=>{m.current.pulse=1},onPointerOver:()=>{m.current.hoverT=1},onPointerOut:()=>{m.current.hoverT=0,m.current.tx=0,m.current.ty=0},children:[(0,b.jsx)("sphereGeometry",{args:[2.3,12,12]}),(0,b.jsx)("meshBasicMaterial",{})]}),(0,b.jsx)("mesh",{geometry:n,children:(0,b.jsx)("shaderMaterial",{ref:g,vertexShader:i,fragmentShader:j,uniforms:q})}),(0,b.jsx)("mesh",{ref:h,geometry:o,children:(0,b.jsx)("meshBasicMaterial",{color:"#f2f0ea",wireframe:!0,transparent:!0,opacity:.09})}),(0,b.jsx)("mesh",{geometry:p,position:[0,-.12,0],children:(0,b.jsx)("meshBasicMaterial",{color:"#ff5310",wireframe:!0,transparent:!0,opacity:.22})})]})}function m({count:a,reduced:d}){let f=(0,c.useRef)(null),g=(0,c.useMemo)(()=>{let b=(a,b)=>{let c=43758.5453*Math.sin(127.1*a+311.7*b);return c-Math.floor(c)},c=new Float32Array(3*a);for(let d=0;d<a;d++){let a=2.6+3.6*b(d,1),e=b(d,2)*Math.PI*2,f=Math.acos(2*b(d,3)-1);c[3*d]=a*Math.sin(f)*Math.cos(e),c[3*d+1]=a*Math.sin(f)*Math.sin(e),c[3*d+2]=a*Math.cos(f)}return c},[a]);return(0,e.f)(a=>{f.current&&!d&&(f.current.rotation.y=.016*a.clock.elapsedTime,f.current.rotation.x=.05*Math.sin(.05*a.clock.elapsedTime))}),(0,b.jsxs)("points",{ref:f,children:[(0,b.jsx)("bufferGeometry",{children:(0,b.jsx)("bufferAttribute",{attach:"attributes-position",args:[g,3]})}),(0,b.jsx)("pointsMaterial",{size:.022,color:"#a7a49a",transparent:!0,opacity:.65,sizeAttenuation:!0,depthWrite:!1})]})}a.s(["default",0,function(){let a=(0,g.k)(),c=window.innerWidth<768;return(0,b.jsxs)(d.f,{dpr:[1,1.75],camera:{position:[0,0,5.4],fov:42},gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},frameloop:a?"demand":"always","aria-hidden":"true",children:[(0,b.jsx)(l,{reduced:a,isMobile:c}),(0,b.jsx)(m,{count:c?320:850,reduced:a})]})}])},78816,function(a){a.n(a.i(81862))}]);