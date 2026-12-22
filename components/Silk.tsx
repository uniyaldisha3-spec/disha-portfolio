"use client";
/* "Halo": a slowly orbiting ring of light particles in a field of faint stars (WebGL).
   Inner particles orbit faster than outer ones. A parent can fly the camera through the ring
   by setting data-dive (0 → 1) on the canvas. */
import { useEffect, useRef } from "react";

const VS = `
attribute vec4 a; // angle, radius, height, brightness
uniform float t, dist, tilt, aspect;
varying float v;
void main(){
  float r = a.y;
  float th = a.x + t * 0.10 / pow(max(r, .35), 1.3);
  vec3 p = vec3(cos(th) * r, a.z, sin(th) * r);
  float c = cos(tilt), s = sin(tilt);
  p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
  p.y -= .34; p.z += dist;
  float f = 1.8;
  gl_Position = vec4(p.x * f / aspect, p.y * f, p.z * .02, p.z);
  if (p.z < .05) gl_Position = vec4(2., 2., 2., 1.);
  gl_PointSize = clamp((1.1 + a.w * 1.6) * 4.2 / p.z, 1., 9.);
  v = a.w * smoothstep(.05, .9, p.z) * clamp(4.5 / p.z, 0., 1.8);
}`;
const FS = `
precision mediump float;
varying float v;
void main(){
  vec2 d = gl_PointCoord - .5;
  float k = smoothstep(.5, 0., length(d));
  gl_FragColor = vec4(vec3(.86, .9, 1.) * k * v, 1.);
}`;

function build(n: number) {
  const out = new Float32Array(n * 4);
  const g = () => { let u = 0; for (let i = 0; i < 4; i++) u += Math.random(); return u / 4 - .5; };
  for (let i = 0; i < n; i++) {
    const star = i < n * 0.06;
    const wisp = !star && Math.random() < .18;
    const r = star ? 9 + Math.random() * 14 : wisp ? 1.4 + Math.random() * 3.2 : 2.5 + g() * .75;
    out[i * 4] = Math.random() * Math.PI * 2;
    out[i * 4 + 1] = Math.max(.25, r);
    out[i * 4 + 2] = star ? (Math.random() - .5) * 18 : g() * (wisp ? .18 : .06);
    out[i * 4 + 3] = star ? .15 + Math.random() * .25 : wisp ? .12 + Math.random() * .25 : .22 + Math.random() * .6;
  }
  return out;
}

export default function Silk({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const N = innerWidth < 700 ? 14000 : 30000;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, build(N), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
    const u = (k: string) => gl.getUniformLocation(pr, k);
    const uT = u("t"), uD = u("dist"), uTi = u("tilt"), uA = u("aspect");
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0.016, 0.017, 0.022, 1);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fit = () => {
      const k = Math.min(1.5, window.devicePixelRatio || 1);
      cv.width = Math.max(2, Math.round(cv.clientWidth * k)); cv.height = Math.max(2, Math.round(cv.clientHeight * k));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(cv);
    let vis = true, id = 0, dive = 0;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(cv);
    const draw = (now: number) => {
      if (vis) {
        const want = parseFloat(cv.dataset.dive || "0"); dive += (want - dive) * 0.12;
        const e = dive * dive * (3 - 2 * dive);
        gl.uniform1f(uT, still ? 40 : 40 + now / 1000);
        gl.uniform1f(uD, 5.6 - e * 5.45);
        gl.uniform1f(uTi, 0.36 - e * 0.22);
        gl.uniform1f(uA, cv.width / cv.height);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.POINTS, 0, N);
      }
      if (!still) id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className={`silk ${className}`} aria-hidden />;
}
