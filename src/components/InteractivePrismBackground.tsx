"use client";

import { useEffect, useRef } from "react";

interface InteractivePrismBackgroundProps {
  theme: "dark" | "light";
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Raycast-exact sculpted diagonal ribbed volumetric light-blades GLSL shader:
 * - Clustered central tapered diagonal blades (pure pitch black outer edges)
 * - Sharp luminous cyan/ice-blue leading edge + royal cobalt core + deep indigo shadow
 * - Signature analog film grain across the glowing fade transitions
 * - Real-time smooth mouse-reactive refraction & subtle breathing animation
 */
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_isDark;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float rayBlade(vec2 p, float cx, float halfW, float halfH, float offsetY, float softness) {
    vec2 q = p - vec2(cx, offsetY);
    // Asymmetric blade profile: sharp glowing right edge, grainy tapered left falloff
    float dx = q.x / halfW;
    float sharpEdge = smoothstep(1.0, 0.72, dx) * smoothstep(-1.0, 0.55, dx);
    // Tapered pill length along the diagonal axis
    float dy = abs(q.y) / halfH;
    float lengthMask = smoothstep(1.0, 0.15, dy);
    return pow(max(sharpEdge * lengthMask, 0.0), softness);
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Subtle mouse parallax & refraction angle shift
    vec2 m = (u_mouse - 0.5);
    float angle = -0.64 + m.x * 0.055;
    float c = cos(angle);
    float s = sin(angle);
    vec2 rp = mat2(c, -s, s, c) * (p - vec2(m.x * 0.07, -m.y * 0.05));

    float t = u_time * 0.35;

    // 7 sculpted Raycast-like diagonal ribbed blades clustered around center
    float b1 = rayBlade(rp, -0.52 + sin(t * 0.8) * 0.015, 0.045, 0.62, -0.05, 1.15) * 0.48;
    float b2 = rayBlade(rp, -0.34 + cos(t * 0.7) * 0.018, 0.072, 0.72,  0.04, 1.05) * 0.78;
    float b3 = rayBlade(rp, -0.15 + sin(t * 0.9) * 0.016, 0.095, 0.78, -0.03, 0.95) * 1.05;
    float b4 = rayBlade(rp,  0.05 + cos(t * 0.6) * 0.018, 0.105, 0.76,  0.05, 0.95) * 1.12;
    float b5 = rayBlade(rp,  0.24 + sin(t * 0.75)* 0.015, 0.088, 0.70, -0.06, 1.05) * 0.92;
    float b6 = rayBlade(rp,  0.42 + cos(t * 0.85)* 0.014, 0.055, 0.60,  0.02, 1.15) * 0.62;
    float b7 = rayBlade(rp,  0.58 + sin(t * 0.65)* 0.012, 0.030, 0.52, -0.04, 1.25) * 0.36;

    float field = b1 + b2 + b3 + b4 + b5 + b6 + b7;

    // Sharp chromatic cyan specular rim along leading edge of blades
    float rim =
      rayBlade(rp - vec2(0.014, 0.0), -0.34 + cos(t * 0.7) * 0.018, 0.022, 0.70,  0.04, 1.4) * 0.7 +
      rayBlade(rp - vec2(0.018, 0.0), -0.15 + sin(t * 0.9) * 0.016, 0.026, 0.75, -0.03, 1.4) * 0.95 +
      rayBlade(rp - vec2(0.020, 0.0),  0.05 + cos(t * 0.6) * 0.018, 0.028, 0.74,  0.05, 1.4) * 1.0 +
      rayBlade(rp - vec2(0.016, 0.0),  0.24 + sin(t * 0.75)* 0.015, 0.024, 0.68, -0.06, 1.4) * 0.85 +
      rayBlade(rp - vec2(0.012, 0.0),  0.42 + cos(t * 0.85)* 0.014, 0.018, 0.58,  0.02, 1.4) * 0.55;

    // Cursor proximity glow boost
    float distMouse = length(p - vec2(m.x * aspect, -m.y));
    float cursorBoost = 1.0 + smoothstep(0.65, 0.0, distMouse) * 0.32;
    field *= cursorBoost;
    rim *= cursorBoost;

    // Signature Raycast tactile analog film-grain noise inside the glowing transitions
    float grain = (hash(gl_FragCoord.xy + fract(u_time) * 10.0) - 0.5);
    float grainMask = smoothstep(0.04, 0.45, field) * (1.0 - smoothstep(0.55, 1.15, field));
    field = max(0.0, field + grain * 0.16 * grainMask);

    // Vignette to keep far left/right pure obsidian black just like Raycast
    float centerMask = smoothstep(1.05, 0.28, length(p * vec2(0.88, 1.0)));
    field *= centerMask;
    rim *= centerMask;

    // Bottom fade into canvas
    float bottomFade = smoothstep(0.0, 0.22, uv.y);
    field *= bottomFade;
    rim *= bottomFade;

    vec3 col;
    if (u_isDark > 0.5) {
      vec3 bg = vec3(0.0196, 0.0235, 0.0314); // #050608
      vec3 deepIndigo = vec3(0.02, 0.10, 0.34);
      vec3 royalBlue  = vec3(0.11, 0.36, 0.92);
      vec3 brightBlue = vec3(0.36, 0.65, 1.00);
      vec3 iceCyan    = vec3(0.56, 0.88, 1.00);

      vec3 bladeColor = mix(deepIndigo, royalBlue, smoothstep(0.05, 0.55, field));
      bladeColor = mix(bladeColor, brightBlue, smoothstep(0.45, 1.05, field));

      col = bg + bladeColor * min(field, 1.25) * 0.92 + iceCyan * rim * 0.42;
      col += grain * 0.018 * smoothstep(0.02, 0.3, field);
    } else {
      // Refined Apple/Linear Light-Mode Architectural Mist (crisp, whisper-soft, zero muddy stripes)
      vec3 bg = vec3(0.9765, 0.9804, 0.9922); // #f9fafd
      vec3 mistBlue = vec3(0.24, 0.51, 0.96);
      vec3 crispSky = vec3(0.38, 0.65, 0.98);
      float softField = smoothstep(0.08, 1.15, field);
      col = mix(bg, mistBlue, softField * 0.085);
      col = mix(col, crispSky, min(rim, 1.0) * 0.075);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function InteractivePrismBackground({ theme }: InteractivePrismBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.48, tx: 0.5, ty: 0.48 });
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: true, alpha: false });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");
    const darkLoc = gl.getUniformLocation(program, "u_isDark");

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseRef.current.tx = (e.clientX - rect.left) / rect.width;
      mouseRef.current.ty = (e.clientY - rect.top) / rect.height;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let animId = 0;
    let isVisible = true;
    const start = performance.now();

    const loop = (now: number) => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }
      const m = mouseRef.current;
      m.x += (m.tx - m.x) * 0.06;
      m.y += (m.ty - m.y) * 0.06;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.uniform2f(mouseLoc, m.x, m.y);
      gl.uniform1f(darkLoc, themeRef.current === "dark" ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      animId = requestAnimationFrame(loop);
    };

    const resumeLoop = () => {
      if (!animId && isVisible && !document.hidden) {
        animId = requestAnimationFrame(loop);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) resumeLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) resumeLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
