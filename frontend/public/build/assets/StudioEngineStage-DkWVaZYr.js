import{f as e,p as t,u as n}from"./icons-vendor-NC7we2jp.js";import{a as r,c as i,d as a,f as o,i as s,l as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h}from"./three-vendor-C4VG1mNC.js";import{n as g}from"./index-D6D8bhCj.js";import{t as _}from"./react-vendor-BdY-8A5e.js";var v=t();function y(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function ee(e,t){let n=y(4040),r=new Float32Array(e*3),i=new Float32Array(e*3),a=t<1?2.2:4.2,o=[],s=[],c=Math.floor(e*.72),l=Math.floor(c/4),u=2.8,d=14.8,f=0,p=(t,n,a,o,s,c)=>{if(f>=e)return;let l=f*3;r[l]=t,r[l+1]=n,r[l+2]=a,i[l]=o,i[l+1]=s,i[l+2]=c,f++},m=(e,n)=>{let r=(e-1.5)/1.5*(a*.62),i=u-n*d;return[r+Math.sin(n*Math.PI*3+e*1.15)*(t<1?.35:.65),i,Math.cos(n*Math.PI*2.6+e*1.45)*.95-.6]};for(let e=0;e<4;e++){let t=e/3;for(let t=-1;t<=1;t++){let n=t*.14,r=m(e,0);r=[r[0]+n,r[1],r[2]];for(let t=1;t<=90;t++){let i=t/90,a=m(e,i),c=[a[0]+n,a[1],a[2]];o.push(r[0],r[1],r[2],c[0],c[1],c[2]),s.push((t-1)/90,i),r=c}}for(let r=0;r<l;r++){let r=n(),[i,a,o]=m(e,r),s=n()<.4?(n()<.5?-1:1)*(.2+n()*.04):(n()-.5)*.36,c=(n()-.5)*.04,l=Math.abs(s)>.16?.85:.25;p(i+s,a,o+c,r,l,t)}}let h=e-f,g=Math.floor(h*.68/9);for(let e=0;e<9;e++){let r=u-(e+.5)/9*d,i=(t<1?1.45:2.35)+e%2*.35,a=(e%2==0?1:-1)*.22;for(let e=0;e<48;e++){let t=e/48*Math.PI*2,n=(e+1)/48*Math.PI*2,c=[i*Math.cos(t),r+Math.sin(t)*a*.45,i*Math.sin(t)-.8],l=[i*Math.cos(n),r+Math.sin(n)*a*.45,i*Math.sin(n)-.8];o.push(c[0],c[1],c[2],l[0],l[1],l[2]),s.push(e/48,(e+1)/48)}for(let t=0;t<g;t++){let o=t/g*Math.PI*2+n()*.01,s=i+(n()-.5)*.025,c=s*Math.cos(o),l=s*Math.sin(o)-.8,u=r+Math.sin(o)*a*.45+(n()-.5)*.015,d=Math.abs(Math.cos(o*2))>.985?1:.3;p(c,u,l,o/(Math.PI*2),d,e%4/3)}}for(;f<e;)p((Math.floor(n()*14)-6.5)*(a*.16),u-n()*d,-2.2+n()*2.2,n(),.2,n());return{positions:r,meta:i,linePositions:new Float32Array(o),linePhase:new Float32Array(s)}}var b=_(),x=96,te=92,ne=900,re=1452016;function S(e){let t=(e&32768)>>15,n=(e&31744)>>10,r=e&1023;return n===0?(t?-1:1)*2**-14*(r/1024):n===31?r?NaN:(t?-1:1)*(1/0):(t?-1:1)*2**(n-15)*(1+r/1024)}function ie(e){let t=new DataView(e);if(String.fromCharCode(t.getUint8(0),t.getUint8(1),t.getUint8(2),t.getUint8(3))!==`DOT1`)throw Error(`Invalid point cloud header`);let n=t.getUint32(4,!0),r=t.getFloat32(8,!0),i=t.getFloat32(12,!0),a=new Uint16Array(e,16,n*11),o=new Float32Array(n*3),s=new Float32Array(n*3),c=new Float32Array(n),l=new Float32Array(n*2),u=new Float32Array(n),d=new Float32Array(n);for(let e=0;e<n;e++){let t=e*11,n=e*3,r=e*2;o[n]=S(a[t]),o[n+1]=S(a[t+1]),o[n+2]=S(a[t+2]),s[n]=S(a[t+3]),s[n+1]=S(a[t+4]),s[n+2]=S(a[t+5]),c[e]=S(a[t+6]),l[r]=S(a[t+7]),l[r+1]=S(a[t+8]),u[e]=S(a[t+9]),d[e]=S(a[t+10])}return{count:n,glintMinX:r,glintMaxX:i,positions:o,normals:s,aRand:c,aShade:l,aPart:u,aTone:d}}var C=Array.from({length:x},(e,t)=>{let n=t/x*Math.PI*2-Math.PI/2;return{cx:(te*Math.cos(n)).toFixed(2),cy:(te*Math.sin(n)).toFixed(2)}});function w({onApply:t}){let _=(0,v.useRef)(null),y=(0,v.useRef)(null),[S,w]=(0,v.useState)(0),[T,ae]=(0,v.useState)(`loading`),[E,D]=(0,v.useState)(!1),[O,oe]=(0,v.useState)(1),[k,se]=(0,v.useState)(!1);(0,v.useEffect)(()=>{let e=y.current,t=_.current;if(!e||!t)return;let n=t,g=!1,v=0,b=null,x=null,S=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;async function C(){try{let t=await fetch(`/build/studio-engine.bin`);if(!t.ok)throw Error(`HTTP ${t.status}`);let _=t.headers.get(`Content-Length`),y=_?parseInt(_,10):0,C;if(!t.body)C=await t.arrayBuffer(),g||w(1);else{let e=t.body.getReader(),n=[],r=0;for(;;){let{done:t,value:i}=await e.read();if(t)break;if(g)return;n.push(i),r+=i.byteLength;let a=y?r/y:Math.min(.95,r/re);w(a)}let i=new Uint8Array(r),a=0;for(let e of n)i.set(e,a),a+=e.byteLength;C=i.buffer}if(g)return;let T=ie(C);if(w(1),S||await new Promise(e=>setTimeout(e,260)),g||!e)return;b=new d({alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`high-performance`});let E=Math.min(window.devicePixelRatio||1,2);b.setPixelRatio(E),b.setClearColor(0,0),b.domElement.style.width=`100%`,b.domElement.style.height=`100%`,b.domElement.style.display=`block`,e.innerHTML=``,e.appendChild(b.domElement);let D=new c,O=new o(0,0,0),k=new r(30,1,.1,100),ce=new o(0,0,0),A=window.innerWidth||1440,le=A/(window.innerHeight||900),j=Math.tan(15*Math.PI/180),ue=Math.max(2.35/j,1.7/(j*le)),M=ee(T.count,le),N=new l;N.setAttribute(`position`,new m(T.positions,3)),N.setAttribute(`normal`,new m(T.normals,3)),N.setAttribute(`aRand`,new m(T.aRand,1)),N.setAttribute(`aShade`,new m(T.aShade,2)),N.setAttribute(`aPart`,new m(T.aPart,1)),N.setAttribute(`aTone`,new m(T.aTone,1));let de=new m(M.positions,3),fe=new m(M.meta,3);N.setAttribute(`aFlowPos`,de),N.setAttribute(`aFlowMeta`,fe);let P={uTime:{value:0},uAssemble:{value:+!!S},uMorph:{value:0},uPagePan:{value:0},uDesktopOffset:{value:A>=1024?1.56:0},uMobileLift:{value:A<1024?.24:0},uEngineScale:{value:A>=1024?.86:1.44},uSize:{value:25*E},uGlint:{value:-9},uShine:{value:99},uHead:{value:new a(0,0)},uDrag:{value:new a(0,0)},uPulseAge:{value:99},uPulseOrigin:{value:new o(0,0,0)},uLight:{value:new o(-1.4,1.2,1.6)},uRingCenter:{value:ce},uRingRadius:{value:1},uInk:{value:new f(0xd6cfc2)},uAccent:{value:new f(0xfc4d18)},uCream:{value:new f(0xf6f5f0)},uCharcoal:{value:new f(2762273)}},pe=new h({uniforms:P,transparent:!0,depthWrite:!1,blending:1,vertexShader:`
            attribute float aRand;
            attribute vec2 aShade;
            attribute float aPart;
            attribute float aTone;
            attribute vec3 aFlowPos;
            attribute vec3 aFlowMeta; // x=flowPhase, y=laneFocus, z=laneId

            uniform float uTime;
            uniform float uAssemble;
            uniform float uMorph;
            uniform float uPagePan;
            uniform float uDesktopOffset;
            uniform float uMobileLift;
            uniform float uEngineScale;
            uniform float uSize;
            uniform float uGlint;
            uniform float uShine;
            uniform vec2 uHead;
            uniform vec2 uDrag;
            uniform float uPulseAge;
            uniform vec3 uPulseOrigin;
            uniform vec3 uLight;
            uniform vec3 uRingCenter;
            uniform float uRingRadius;

            varying float vBright;
            varying float vAlpha;
            varying float vShine;
            varying float vEmber;
            varying float vDarkMix;

            mat3 rotY(float a) {
              float c = cos(a), s = sin(a);
              return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
            }

            mat3 rotX(float a) {
              float c = cos(a), s = sin(a);
              return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
            }

            mat3 rotZ(float a) {
              float c = cos(a), s = sin(a);
              return mat3(c, -s, 0.0, s, c, 0.0, 0.0, 0.0, 1.0);
            }

            float easeQuintic(float t) {
              return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
            }

            void main() {
              vec3 homePos = position;
              vec3 homeNorm = normalize(normal);

              float pid = floor(aPart + 0.05);
              float isMarker = step(0.25, fract(aPart));

              // 1. Self-running perpetual counter-rotation per gimbal ring & core
              float motionDamp = 1.0 - smoothstep(0.0, 0.4, uMorph);
              mat3 partRot = mat3(1.0);
              if (pid < 0.5) {
                // Core chamfered monolith
                partRot = rotY(uTime * 0.28 * motionDamp) * rotX(sin(uTime * 0.35) * 0.14 * motionDamp);
              } else if (pid < 1.5) {
                // Ring 1 (Design)
                partRot = rotY(uTime * 0.22 * motionDamp) * rotZ(uTime * 0.11 * motionDamp);
              } else if (pid < 2.5) {
                // Ring 2 (Build)
                partRot = rotX(-uTime * 0.18 * motionDamp) * rotY(-uTime * 0.14 * motionDamp);
              } else if (pid < 3.5) {
                // Ring 3 (Grow)
                partRot = rotZ(uTime * 0.15 * motionDamp) * rotY(uTime * 0.19 * motionDamp);
              } else if (pid < 4.5) {
                // Ring 4 (Enable)
                partRot = rotX(uTime * 0.13 * motionDamp) * rotZ(-uTime * 0.16 * motionDamp);
              } else {
                // Outer equatorial ring + 4 ember satellites
                partRot = rotY(-uTime * 0.10 * motionDamp);
              }

              vec3 spunPos = partRot * homePos;
              vec3 spunNorm = normalize(partRot * homeNorm);

              // Position offset (right on desktop, lifted on mobile)
              float offsetX = mix(uDesktopOffset, 0.0, smoothstep(0.0, 0.45, uMorph));
              float offsetY = mix(uMobileLift, 0.0, smoothstep(0.0, 0.45, uMorph));
              vec3 offsetVec = vec3(offsetX, offsetY, 0.0);

              // Interactive 360° drag orbit + subtle cursor tilt
              float ry = uDrag.x + uHead.x * 0.42;
              float rx = clamp(uDrag.y + uHead.y * 0.28, -1.15, 1.15);
              mat3 globalTurn = rotY(ry) * rotX(rx);

              vec3 turnedEngine = globalTurn * (spunPos * uEngineScale) + offsetVec;
              vec3 turnedNorm = normalize(globalTurn * spunNorm);

              // Subtle precision hum
              vec3 breathed = turnedEngine + turnedNorm * (sin(uTime * 1.4 + aRand * 60.0) * 0.005);

              // 2. Ring assembly entrance
              float r2 = fract(sin(aRand * 91.7) * 43758.5453);
              float r3 = fract(sin(aRand * 173.3) * 19432.1234);
              float t = clamp((uAssemble - aRand * 0.45) / 0.55, 0.0, 1.0);
              float e = easeQuintic(t);

              float ang = 1.57079632679 - aRand * 6.28318530718;
              float ringR = uRingRadius * (1.0 + (r2 - 0.5) * 0.06);
              vec3 startPos = uRingCenter + vec3(cos(ang) * ringR, sin(ang) * ringR, 0.0);

              vec3 arcOffset = vec3(
                sin(aRand * 40.0 + uTime * 0.3),
                cos(aRand * 31.0),
                0.9 + r2 * 1.4
              ) * (sin(e * 3.14159265) * 0.45);

              vec3 assembledEngine = mix(startPos, breathed, e) + arcOffset;

              // 3. 4-Lane Architectural Flow Field (runs smoothly behind every page till Footer)
              vec3 fPos = aFlowPos;
              fPos.y += uPagePan;
              fPos = rotY(uHead.x * 0.12 + sin(uTime * 0.08) * 0.04) * rotX(-uHead.y * 0.08) * fPos;
              fPos += vec3(
                sin(uTime * 0.45 + aFlowMeta.z * 12.0 + aFlowMeta.x * 6.0) * 0.025,
                0.0,
                cos(uTime * 0.38 + aRand * 10.0) * 0.02
              );

              // 4. Smooth Quintic Morph Engine -> Architectural Flow Field
              float mRaw = clamp((uMorph - (1.0 - aRand) * 0.16) / 0.84, 0.0, 1.0);
              float m = easeQuintic(mRaw);
              float mArc = sin(m * 3.14159265);

              vec3 swirl = vec3(
                sin(homePos.y * 2.5 + aRand * 12.0 + uTime * 0.45),
                cos(homePos.x * 2.5 + r3 * 10.0),
                0.85 + r2 * 1.4
              ) * (mArc * 0.90);

              vec3 worldPos = mix(assembledEngine, fPos, m) + swirl;

              // Click calibration pulse wave across the 3D engine
              float clickDist = length(turnedEngine - uPulseOrigin);
              float clickWave = exp(-pow((clickDist - uPulseAge * 3.8) * 3.0, 2.0))
                * exp(-uPulseAge * 1.45)
                * step(0.0, uPulseAge) * step(uPulseAge, 2.2);
              worldPos += turnedNorm * (clickWave * 0.045);

              // 5. Architectural Sprint Signal Packets gliding down the 4 flow lanes
              float wave = fract(aFlowMeta.x - uTime * 0.24 + aFlowMeta.z * 0.37);
              float signalPacket = exp(-pow((wave - 0.5) * 9.0, 2.0));

              // 6. Lighting on Engine
              vec3 toLight = uLight - worldPos;
              float dist2 = dot(toLight, toLight);
              vec3 lightDir = normalize(toLight);
              float lit = max(dot(turnedNorm, lightDir), 0.0) / (1.0 + dist2 * 0.30);

              vec3 keyDir = normalize(vec3(-0.5, 0.6, 0.7));
              float key = max(dot(turnedNorm, keyDir), 0.0);

              vec3 viewNorm = normalize((viewMatrix * vec4(turnedNorm, 0.0)).xyz);
              float facing = viewNorm.z;
              float rim = pow(1.0 - abs(facing), 3.0);

              float bEngine = 0.28 + key * 0.30 + lit * 1.45 + rim * 0.22;
              bEngine *= mix(0.55, 1.0, smoothstep(-0.3, 0.25, facing));
              bEngine *= mix(0.65, 1.18, aTone);

              float ridge = aShade.x;
              float thin = aShade.y;
              bEngine *= (ridge > 0.0) ? (1.0 + ridge * 0.85) : (1.0 + ridge * 0.55);
              bEngine += thin * (0.24 + key * 0.28);

              // Ember index nodes & monolith beveled edges shine crisply
              bEngine *= mix(1.0, 1.38, isMarker);
              bEngine *= (0.72 + r2 * 0.48);

              float glint = smoothstep(0.24, 0.0, abs(spunPos.x - uGlint)) * (0.35 + 0.85 * isMarker) * (1.0 - m);
              bEngine += glint * 1.2 + clickWave * 1.6;

              float band = turnedEngine.y - turnedEngine.x * 0.5 - uShine;
              float shine = exp(-(band * band) * 4.0) * (1.0 - m);
              bEngine += shine * 1.3;

              // Flow Field Brightness (clean & atmospheric behind transparent cards)
              float cursorNear = 1.0 / (1.0 + dist2 * 0.45);
              float bFlow = (0.28 + aFlowMeta.y * 0.38 + signalPacket * 1.10 + cursorNear * 0.50) * (0.65 + r2 * 0.45);

              float shock = exp(-pow((length(homePos.xy) - uMorph * 3.8) * 2.4, 2.0))
                * smoothstep(0.03, 0.12, uMorph) * (1.0 - smoothstep(0.5, 0.85, uMorph));

              float b = mix(bEngine, bFlow, m) + shock * 1.35 + mArc * 0.28 * r2;

              vec4 mvPosition = modelViewMatrix * vec4(worldPos, 1.0);
              float depth = max(0.35, -mvPosition.z);

              float engineSize = 0.45 + r2 * r2 * 1.25;
              float flowSize = 0.38 + aFlowMeta.y * 0.45 + signalPacket * 0.70 + r2 * 0.45;
              float sizeFactor = mix(engineSize, flowSize, m);

              vBright = b;
              vAlpha = mix(0.75, 1.0, e);
              vShine = shine;
              vEmber = clamp(
                isMarker * 0.85 * (1.0 - m)
                + glint * 0.80
                + clickWave * 0.95
                + shock * 0.90
                + m * (signalPacket * 0.95 + step(0.58, aRand) * 0.72),
                0.0,
                1.0
              );
              vDarkMix = m * step(aRand, 0.30) * 0.85;

              float swell = 1.0 + shine * 0.55 + shock * 0.7 + clickWave * 0.8;
              gl_PointSize = uSize * sizeFactor * swell / depth;
              gl_Position = projectionMatrix * mvPosition;
            }
          `,fragmentShader:`
            uniform vec3 uInk;
            uniform vec3 uAccent;
            uniform vec3 uCream;
            uniform vec3 uCharcoal;

            varying float vBright;
            varying float vAlpha;
            varying float vShine;
            varying float vEmber;
            varying float vDarkMix;

            void main() {
              vec2 uv = gl_PointCoord - 0.5;
              float r2 = dot(uv, uv);
              if (r2 > 0.25) discard;

              float alpha = exp(-16.0 * r2) * vAlpha;
              vec3 ink = mix(uInk, uCream, clamp(vShine * 0.6, 0.0, 1.0));
              ink = mix(ink, uCharcoal, clamp(vDarkMix, 0.0, 1.0));
              ink = mix(ink, uAccent, clamp(vEmber * 0.94, 0.0, 1.0));

              float pointA = clamp(alpha * clamp(vBright * 1.45, 0.0, 1.0), 0.0, 1.0);
              vec3 outCol = ink * min(1.45, max(0.88, vBright * 1.15));
              gl_FragColor = vec4(outCol * pointA, pointA);
            }
          `}),me=new p(N,pe);me.frustumCulled=!1,D.add(me);let F=new l;F.setAttribute(`position`,new m(M.linePositions,3)),F.setAttribute(`aPhase`,new m(M.linePhase,1));let I={uTime:{value:0},uMorph:{value:0},uPagePan:{value:0},uHead:{value:new a(0,0)},uInk:{value:new f(0xd6cfc2)},uAccent:{value:new f(0xfc4d18)}},he=new h({uniforms:I,transparent:!0,depthWrite:!1,blending:1,vertexShader:`
            attribute float aPhase;
            uniform float uTime;
            uniform float uPagePan;
            uniform vec2 uHead;
            varying float vPulse;

            mat3 rotY(float a) {
              float c = cos(a), s = sin(a);
              return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
            }

            mat3 rotX(float a) {
              float c = cos(a), s = sin(a);
              return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
            }

            void main() {
              vec3 p = position;
              p.y += uPagePan;
              p = rotY(uHead.x * 0.12 + sin(uTime * 0.08) * 0.04) * rotX(-uHead.y * 0.08) * p;
              float wave = fract(aPhase - uTime * 0.24);
              vPulse = exp(-pow((wave - 0.5) * 7.5, 2.0));
              gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
            }
          `,fragmentShader:`
            uniform float uMorph;
            uniform vec3 uInk;
            uniform vec3 uAccent;
            varying float vPulse;

            void main() {
              float vis = smoothstep(0.45, 0.95, uMorph);
              if (vis < 0.01) discard;
              float lineA = clamp(vis * (0.14 + vPulse * 0.45), 0.0, 0.8);
              vec3 col = mix(uInk, uAccent, vPulse);
              gl_FragColor = vec4(col * lineA, lineA);
            }
          `}),ge=new s(F,he);ge.frustumCulled=!1,D.add(ge);let _e=new l;_e.setAttribute(`position`,new m(new Float32Array([0,0,0]),3));let ve={uPos:{value:P.uLight.value},uOn:{value:+!!S},uSize:{value:240*E},uCream:{value:new f(0xf6f5f0)}},ye=new h({uniforms:ve,transparent:!0,depthWrite:!1,blending:1,vertexShader:`
            uniform vec3 uPos;
            uniform float uOn;
            uniform float uSize;
            void main() {
              vec4 mv = modelViewMatrix * vec4(uPos, 1.0);
              float depth = max(0.2, -mv.z);
              gl_PointSize = uSize * uOn / depth;
              gl_Position = projectionMatrix * mv;
            }
          `,fragmentShader:`
            uniform vec3 uCream;
            uniform float uOn;
            void main() {
              vec2 uv = gl_PointCoord - 0.5;
              float r = length(uv) * 2.0;
              if (r > 1.0) discard;
              float core = smoothstep(0.14, 0.08, r);
              float glow = exp(-4.0 * r) * 0.45 + exp(-12.0 * r) * 0.7;
              vec3 col = mix(uCream, vec3(1.0), core);
              float lightA = clamp((core + glow) * uOn * 0.75, 0.0, 1.0);
              gl_FragColor = vec4(col * lightA, lightA);
            }
          `}),be=new p(_e,ye);be.frustumCulled=!1,D.add(be);let L=new Float32Array(ne*3),xe=new Float32Array(ne);for(let e=0;e<ne;e++)L[e*3]=(Math.random()*2-1)*9,L[e*3+1]=(Math.random()*2-1)*6,L[e*3+2]=-6+Math.random()*8,xe[e]=Math.random();let Se=new l;Se.setAttribute(`position`,new m(L,3)),Se.setAttribute(`aRand`,new m(xe,1));let R={uTime:{value:0},uOn:{value:+!!S},uSize:{value:22*E},uInk:{value:new f(0xd6cfc2)}},Ce=new h({uniforms:R,transparent:!0,depthWrite:!1,blending:1,vertexShader:`
            attribute float aRand;
            uniform float uTime;
            uniform float uOn;
            uniform float uSize;
            varying float vBright;
            void main() {
              vec3 p = position;
              float speed = 0.03 + aRand * 0.05;
              p.y = mod(p.y + 6.0 + uTime * speed, 12.0) - 6.0;
              p.x += sin(uTime * 0.2 + aRand * 40.0) * 0.15;
              vec4 mv = modelViewMatrix * vec4(p, 1.0);
              float depth = max(0.2, -mv.z);
              vBright = (0.1 + aRand * 0.18) * uOn;
              gl_PointSize = uSize * (0.5 + aRand) / depth;
              gl_Position = projectionMatrix * mv;
            }
          `,fragmentShader:`
            uniform vec3 uInk;
            varying float vBright;
            void main() {
              vec2 uv = gl_PointCoord - 0.5;
              float r2 = dot(uv, uv);
              if (r2 > 0.25) discard;
              float alpha = exp(-16.0 * r2);
              float dustA = clamp(vBright * alpha, 0.0, 1.0);
              gl_FragColor = vec4(uInk * dustA, dustA);
            }
          `}),we=new p(Se,Ce);we.frustumCulled=!1,D.add(we);let z=ue,Te=Math.round(le*10),Ee=()=>{if(!b)return;let e=window.innerWidth||1,t=window.innerHeight||1,n=e/t;z=Math.max(2.35/j,1.7/(j*n)),k.aspect=n,k.position.set(0,0,z),k.lookAt(O),k.updateProjectionMatrix(),b.setSize(e,t,!1);let r=2*z*j/t;P.uRingRadius.value=te*r,P.uDesktopOffset.value=e>=1024?1.56:0,P.uMobileLift.value=e<1024?.24:0,P.uEngineScale.value=e>=1024?.86:1.44;let i=Math.round(n*10);i!==Te&&(Te=i,M=ee(T.count,n),de.array.set(M.positions),de.needsUpdate=!0,fe.array.set(M.meta),fe.needsUpdate=!0,F.setAttribute(`position`,new m(M.linePositions,3)),F.setAttribute(`aPhase`,new m(M.linePhase,1)))};Ee(),window.addEventListener(`resize`,Ee);let B=0,V=0,De=0,H=0,Oe=()=>{let e=window.scrollY,t=Math.max(1,window.innerHeight),n=t*1.4;B=Math.min(1,Math.max(0,e/n));let r=Math.max(1,document.documentElement.scrollHeight-t);De=Math.max(0,(e-n*.4)/Math.max(1,r-n*.4))*8.6,oe(Math.max(0,1-e/(t*.65)))};Oe(),window.addEventListener(`scroll`,Oe,{passive:!0});let U=new a(0,0),W=new i,ke=new u(new o(0,0,1),-2.6),Ae=new u(new o(0,0,1),0),G=new o,je=!1,Me=`mouse`,Ne=0,K=!1,Pe=0,Fe=0,Ie=0,Le=0,Re=0,ze=0,q=0,J=0,Y=0,Be=-99,X=new o(-1.4,1.2,1.6),Z=new a(0,0),Q=new a(0,0),Ve=e=>{let t=window.innerWidth||1,n=window.innerHeight||1;if(U.x=e.clientX/t*2-1,U.y=-(e.clientY/n)*2+1,je=!0,Me=e.pointerType||`mouse`,Me===`touch`&&(Ne=performance.now()),K){let t=e.clientX-Ie,n=e.clientY-Le;Re+=Math.hypot(t,n),J=t*.0085,Y=n*.0065,ze+=J,q=Math.max(-.95,Math.min(.95,q+Y)),Ie=e.clientX,Le=e.clientY}},He=e=>{let t=e.target;t&&t.closest(`button, a`)||(K=!0,Pe=e.clientX,Fe=e.clientY,Ie=e.clientX,Le=e.clientY,Re=0,J=0,Y=0,se(!0))},Ue=e=>{if(K&&(K=!1,se(!1),Re<6&&Math.hypot(e.clientX-Pe,e.clientY-Fe)<6)){let t=window.innerWidth||1,n=window.innerHeight||1,r=new a(e.clientX/t*2-1,-(e.clientY/n)*2+1);W.setFromCamera(r,k),W.ray.intersectPlane(Ae,G)&&(P.uPulseOrigin.value.copy(G),Be=P.uTime.value)}},We=()=>{je=!1};n.addEventListener(`pointerdown`,He),window.addEventListener(`pointermove`,Ve,{passive:!0}),window.addEventListener(`pointerup`,Ue),window.addEventListener(`pointerleave`,We),x=()=>{window.removeEventListener(`resize`,Ee),window.removeEventListener(`scroll`,Oe),n.removeEventListener(`pointerdown`,He),window.removeEventListener(`pointermove`,Ve),window.removeEventListener(`pointerup`,Ue),window.removeEventListener(`pointerleave`,We)},S&&ae(`ready`);let Ge=null,$=null,Ke=S,qe=e=>{if(g||!b)return;v=requestAnimationFrame(qe),Ge===null&&(Ge=e,$=e);let t=Math.min(.05,(e-($??e))/1e3);$=e;let n=(e-Ge)/1e3;if(S?(V+=(B-V)*(1-Math.exp(-t*8)),H+=(De-H)*(1-Math.exp(-t*8))):(V+=(B-V)*(1-Math.exp(-t*4.2)),H+=(De-H)*(1-Math.exp(-t*4.5))),!K){ze+=J,q=Math.max(-.95,Math.min(.95,q+Y));let e=Math.exp(-t*4.5);J*=e,Y*=e}P.uMorph.value=V,P.uPagePan.value=H,I.uMorph.value=V,I.uPagePan.value=H,P.uDrag.value.lerp(new a(ze,q),1-Math.exp(-t*14)),P.uPulseAge.value=n-Be;let r=+Math.sin(V*Math.PI);if(k.position.set(0,0,Math.max(2.6,z-r)),k.lookAt(O),P.uTime.value=S?n*.25:n,I.uTime.value=S?n*.25:n,R.uTime.value=S?0:n,!S){let e=Math.min(1,n/2.2);P.uAssemble.value=e,!Ke&&e>.32&&(Ke=!0,ae(`ready`));let r=Math.min(1,1.6*e)*(1-V*.45);if(ve.uOn.value+=(r-ve.uOn.value)*(1-Math.exp(-t*4)),R.uOn.value+=(1-R.uOn.value)*(1-Math.exp(-t*.8)),n>=2&&n<=4.2){let e=(n-2)/2.2;P.uShine.value=2.6-(1-(1-e)*(1-e))*6.4}else P.uShine.value=99;if(n>=4.2){let e=(n-4.2)%4;if(e<=.9){let t=e/.9,n=T.glintMinX-.15,r=T.glintMaxX+.15;P.uGlint.value=n+(r-n)*t}else P.uGlint.value=-9}}let i=Me===`touch`&&e-Ne>1500;je&&!i?(W.setFromCamera(U,k),W.ray.intersectPlane(ke,G)&&X.copy(G),Q.set(.45*U.x,.18*U.y),S?P.uLight.value.copy(X):(P.uLight.value.lerp(X,1-Math.exp(-t*5)),Z.lerp(Q,1-Math.exp(-t*3)))):S||(X.set(.8+1.5*Math.sin(.45*n),.4+.8*Math.cos(.33*n),2.6),Q.set(.3*Math.sin(.45*n),.12*Math.cos(.33*n)),P.uLight.value.lerp(X,1-Math.exp(-t*1.5)),Z.lerp(Q,1-Math.exp(-t*1.5))),S||(P.uHead.value.set(Z.x,-Z.y),I.uHead.value.set(Z.x,-Z.y)),b.render(D,k)};v=requestAnimationFrame(qe)}catch(e){console.error(e),g||D(!0)}}return C(),()=>{g=!0,cancelAnimationFrame(v),x?.(),b&&(b.dispose(),b.domElement.remove())}},[]);let ce=Math.round(Math.max(0,Math.min(1,S))*100),A=T===`ready`;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{className:`pointer-events-none fixed inset-0 z-[15] overflow-hidden`,children:[(0,b.jsx)(`div`,{ref:y,"aria-hidden":`true`,className:`absolute inset-0 h-full w-full`}),(0,b.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 opacity-[0.05] invert`,style:{backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.7 0 0 0 -0.6'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23g)'/%3E%3C/svg%3E")`,backgroundRepeat:`repeat`}})]}),(0,b.jsxs)(`section`,{ref:_,"aria-label":`Incubr Build Interactive 3D Studio Engine Hero`,className:`relative bg-[#0e0e0c] min-h-[100svh] lg:min-h-[108vh] flex items-center text-[#f6f5f0] pt-20 pb-24 lg:pt-16 lg:pb-20 select-none overflow-x-clip ${k?`cursor-grabbing`:`cursor-grab`}`,children:[(0,b.jsxs)(`div`,{role:`progressbar`,"aria-label":`Loading the dots`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":ce,className:`pointer-events-none fixed inset-0 z-30 grid place-items-center transition-opacity duration-500 delay-150 ${A?`opacity-0`:`opacity-100`}`,children:[(0,b.jsx)(`svg`,{viewBox:`-110 -110 220 220`,className:`h-[220px] w-[220px] overflow-visible`,children:C.map((e,t)=>{let n=t/x<S;return(0,b.jsx)(`circle`,{cx:e.cx,cy:e.cy,r:n?2.2:1.6,style:{fill:n?`#f6f5f0`:`rgba(246, 245, 240, 0.18)`,transition:`fill 0.25s ease, r 0.25s ease`}},t)})}),(0,b.jsx)(`span`,{className:`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] font-mono text-[34px] tracking-[0.02em] tabular-nums text-[#f6f5f0]`,children:E?`Could not load`:String(ce).padStart(3,`0`)}),(0,b.jsx)(`span`,{className:`absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-[26px] font-mono text-[11px] uppercase tracking-[0.12em] text-[#f6f5f0]/50`,children:E?`Refresh to try again`:`66,000 dots`})]}),(0,b.jsxs)(`div`,{className:`relative z-20 mx-auto w-full min-w-0 max-w-[1220px] px-5 sm:px-10`,style:{opacity:A?O:0,transform:`translate3d(0, ${(1-O)*-32}px, 0)`,transition:A?`opacity 0.55s ease`:`none`},children:[(0,b.jsxs)(`div`,{className:`max-w-[540px] min-w-0 rounded-3xl border border-white/55 bg-gradient-to-br from-[#faf7f0]/68 via-[#efe9dc]/58 to-[#e6dfd0]/52 lg:from-[#faf7f0]/86 lg:via-[#efe9dc]/76 lg:to-[#e6dfd0]/68 backdrop-blur-[5px] lg:backdrop-blur-2xl backdrop-saturate-150 p-6 sm:p-8 lg:p-9 text-[#11100e] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,255,255,0.75)]`,children:[(0,b.jsx)(`p`,{className:`eyebrow text-[#6a645a] mb-3 sm:mb-4`,children:`DESIGN & EXECUTION STUDIO`}),(0,b.jsxs)(`h1`,{className:`font-display font-bold text-[#11100e] tracking-[-0.04em] leading-[1.03] text-[30px] sm:text-[48px] lg:text-[54px]`,children:[`We design, build`,(0,b.jsx)(`br`,{}),`and grow brands`,(0,b.jsx)(`br`,{}),`that `,(0,b.jsx)(`span`,{className:`text-[#c6360c] lg:text-[#db4114]`,children:`run themselves.`})]}),(0,b.jsx)(`p`,{className:`mt-3.5 sm:mt-5 max-w-[440px] text-[14px] sm:text-[15.5px] leading-[1.55] sm:leading-[1.6] text-[#3f3b34]`,children:`Incubr Build is a studio for companies that refuse to choose between quality and results. We craft digital products to a high standard, then wire them to leads, revenue and retention.`}),(0,b.jsxs)(`div`,{className:`mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3`,children:[(0,b.jsxs)(`button`,{type:`button`,onClick:t,className:`group inline-flex items-center gap-2 rounded-full bg-[#fc4d18] px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_-6px_rgba(252,77,24,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e54110] active:translate-y-0 cursor-pointer`,children:[(0,b.jsx)(`span`,{children:`Apply to work with us`}),(0,b.jsx)(n,{"aria-hidden":`true`,className:`h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1`})]}),(0,b.jsx)(`a`,{href:`#what-we-do`,className:`inline-flex items-center rounded-full border border-[#11100e]/15 bg-[#faf7f0]/80 px-6 py-3 text-[13.5px] font-medium text-[#11100e] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#11100e]/35 hover:bg-white cursor-pointer`,children:`See how it works`})]}),(0,b.jsx)(`div`,{className:`mt-7 hidden sm:grid grid-cols-3 gap-6 border-t border-[#11100e]/10 pt-5 max-w-[500px]`,children:g.map(e=>(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`p`,{className:`font-display text-[13.5px] font-semibold text-[#11100e]`,children:e.label}),(0,b.jsx)(`p`,{className:`mt-0.5 text-[11.5px] text-[#5e5950]`,children:e.value})]},e.label))})]}),(0,b.jsxs)(`div`,{className:`mt-8 hidden lg:flex items-center justify-between text-[#f6f5f0]/70 pointer-events-none`,children:[(0,b.jsx)(`span`,{className:`font-mono text-[11px] uppercase tracking-[0.14em]`,children:`Drag to orbit 3D • Click to pulse`}),(0,b.jsxs)(`span`,{className:`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]`,children:[(0,b.jsx)(`span`,{children:`Scroll to explore`}),(0,b.jsx)(e,{"aria-hidden":`true`,className:`h-3.5 w-3.5 text-[#fc4d18] animate-bounce`})]})]})]})]})]})}export{w as StudioEngineStage};