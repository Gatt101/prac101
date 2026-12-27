"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

// r = canvas size in device px, t = seconds, h = heat, d = pixel ratio, w = rib width in css px
const FRAGMENT = `precision highp float;uniform vec2 r;uniform float t,h,d,w;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 px=gl_FragCoord.xy/d;float H=r.y/d;
  // each rib of the glass bends what is behind it
  float f=fract(px.x/w),c=(floor(px.x/w)+.5)*w;
  vec2 p=vec2(c+(f-.5)*w*3.4,px.y)/H;
  float a=t*.16;
  p+=.13*vec2(sin(p.y*3.1+a*1.7),cos(p.x*2.7-a*1.3));
  p+=.06*vec2(sin(p.y*6.3-a*2.1),cos(p.x*5.1+a*1.9));
  float v=(p.y-.5-.17*sin(p.x*2.1+a+.6))/.44;
  float m=exp(-v*v*1.7);
  // blue to orange ramp, shifted by heat
  float k=clamp(.5+v*.62+(h-.5)*.92,0.,1.);
  vec3 q=mix(vec3(.03,.08,.42),vec3(.13,.38,1.),smoothstep(0.,.26,k));
  q=mix(q,vec3(.74,.87,1.),smoothstep(.26,.47,k));
  q=mix(q,vec3(1.,.86,.70),smoothstep(.47,.58,k));
  q=mix(q,vec3(1.,.42,.09),smoothstep(.58,.78,k));
  q=mix(q,vec3(.58,.09,.03),smoothstep(.80,1.,k));
  q*=.62+.5*f;q+=.16*pow(f,12.)*m;
  vec3 o=mix(vec3(.0314,.0314,.0392),q,m);
  gl_FragColor=vec4(o+(hash(gl_FragCoord.xy)-.5)*.05,1.);
}`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * A slow glow seen through ribbed glass.
 * heat 0 = the agent is working (blue), 1 = it is waiting for a human (orange). Changes ease over about a second.
 */
export function LightField({ heat, rib = 46, className }: { heat: number; rib?: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef(heat);
  const redraw = useRef<(() => void) | null>(null);

  useEffect(() => {
    target.current = heat;
    redraw.current?.();
  }, [heat]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false });
    const program = gl && createProgram(gl);
    if (!canvas || !gl || !program) return; // the CSS gradient stays as the fallback

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const [r, t, h, d, w] = ["r", "t", "h", "d", "w"].map((name) => gl.getUniformLocation(program, name));

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    let current = target.current;
    let visible = false;
    let frame = 0;
    let last = 0;

    const draw = (ms: number) => {
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (!width || !height) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      // Time-based easing, so the fade takes as long at 30 fps as at 120.
      const elapsed = Math.max(0, Math.min(ms - last, 1000));
      current += (target.current - current) * (still ? 1 : 1 - Math.exp(-elapsed / 480));
      last = ms;
      gl.uniform2f(r, width, height);
      gl.uniform1f(t, still ? 8 : 8 + ms / 1000);
      gl.uniform1f(h, current);
      gl.uniform1f(d, ratio);
      gl.uniform1f(w, rib);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (ms: number) => {
      frame = 0;
      draw(ms);
      if (visible && !still) frame = requestAnimationFrame(loop);
    };
    redraw.current = () => draw(performance.now());

    // Only animate while on screen.
    const onScreen = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    const onResize = new ResizeObserver(() => redraw.current?.());
    onScreen.observe(canvas);
    onResize.observe(canvas);

    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      onScreen.disconnect();
      onResize.disconnect();
      redraw.current = null;
    };
  }, [rib]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("light-field", className)} />;
}
