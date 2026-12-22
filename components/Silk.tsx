"use client";
/* A living silk background, drawn in real time (WebGL). Ink and deep blue with soft
   glints of the product colours. Time is shared across instances, so the splash and the
   home stage show the exact same frame and can hand over seamlessly. */
import { useEffect, useRef } from "react";

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision mediump float;
uniform vec2 r;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<5;k++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r; vec2 p=uv*vec2(r.x/r.y,1.);
 float tt=t*.055;
 vec2 q=vec2(fbm(p*1.1+tt),fbm(p*1.1+vec2(5.2,1.3)-tt));
 float f=fbm(p*1.4+2.2*q+vec2(0.,tt*1.6));
 float b=sin((p.y*2.6+p.x*.6+f*4.2+tt*2.4)*3.14159);
 float s=smoothstep(-.3,1.,b)*.55+f*.65;
 vec3 ink=vec3(.047,.05,.064), navy=vec3(.10,.15,.29), blue=vec3(.50,.66,.90), peach=vec3(1.,.80,.66), sand=vec3(.93,.88,.80);
 vec3 c=mix(ink,navy,smoothstep(.15,.75,s));
 c=mix(c,blue,smoothstep(.68,1.05,s)*.55);
 c+=peach*pow(smoothstep(.78,1.18,s+q.x*.35),3.)*.30;
 c+=sand*pow(smoothstep(.9,1.25,s+q.y*.25),4.)*.18;
 c*=1.-.42*length(uv-vec2(.5,.45));
 gl_FragColor=vec4(c,1.);}`;

export default function Silk({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(pr, "r"), uT = gl.getUniformLocation(pr, "t");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fit = () => {
      const k = Math.min(1, (window.devicePixelRatio || 1) * 0.6);
      cv.width = Math.max(2, Math.round(cv.clientWidth * k)); cv.height = Math.max(2, Math.round(cv.clientHeight * k));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(cv);
    let vis = true, id = 0;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(cv);
    const draw = (now: number) => {
      if (vis) { gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, still ? 20 : 20 + now / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      if (!still) id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className={`silk ${className}`} aria-hidden />;
}
