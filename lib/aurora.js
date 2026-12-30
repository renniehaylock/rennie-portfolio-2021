// The site's animated background: an aurora drawn in tiny ASCII characters with
// WebGL2, adapted from an "Aurora, water, type" shader export. Themes (palette,
// character size, ...) live in lib/auroraThemes.js; components/auroraBackdrop.js
// mounts it on the page.
//
// Changes from the original export:
// - The canvas is transparent: only the lit character pixels are drawn, so the page's
//   own background shows everywhere else.
// - Only bright characters are drawn (see theme.keep). The water lighting can dim
//   characters, and dim ones read as dark specks on the page.
// - The pointer trail only strengthens characters inside the aurora. On empty space it
//   would draw characters in the field's "no colour", which is near-black.
// - The aurora's lower edge (its "hem") can be placed above a page element, so it
//   never covers the content.
// - The shader is trimmed to the aurora, water, type and trail stages it uses.

const VERT = '#version 300 es\nvoid main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p*2. - 1., 0, 1); }'

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uR;        // canvas size in pixels
uniform float uT, uD;   // time, device pixel ratio
uniform vec2 uG;        // zoom, strength
uniform vec3 uC[5];     // palette in OKLab
uniform int uN;         // how many palette colours are in use
uniform vec4 uA;        // aurora: height, rays, curl, hem
uniform vec4 uL;        // water: amount, swell, pace, light
uniform vec2 uP;        // type: character size, contrast
uniform vec2 uI;        // pointer trail: amount, reach
uniform vec3 uK[8];     // pointer trail points: x, y, strength
uniform vec2 uKeep;     // lightness range over which characters fade in
out vec4 o;
vec2 cF;                // position inside the current character cell (0-1)

vec2 h2(vec2 p){
  uvec2 v = uvec2(ivec2(floor(p)));
  v = v*1664525u + 1013904223u;
  v.x += v.y*1664525u; v.y += v.x*1664525u; v ^= v>>16u;
  v.x += v.y*1664525u; v.y += v.x*1664525u; v ^= v>>16u;
  return vec2(v)*2.3283064365386963e-10;
}
// Gradient noise whose gradients turn over time, so it evolves without sliding.
float gr(vec2 i, vec2 f, float t){ vec2 h = h2(i); float a = 6.2832*h.x + t*(.5 + h.y); return dot(vec2(cos(a), sin(a)), f); }
float ns(vec2 p, float t){
  vec2 i = floor(p), f = p - i, u = f*f*f*(f*(f*6. - 15.) + 10.);
  return 1.45*mix(
    mix(gr(i, f, t), gr(i + vec2(1,0), f - vec2(1,0), t), u.x),
    mix(gr(i + vec2(0,1), f - vec2(0,1), t), gr(i + vec2(1), f - vec2(1), t), u.x), u.y);
}
vec3 ramp(float h){
  h = clamp(h, 0., 1.)*float(uN - 1);
  int i = int(min(floor(h), float(uN - 2)));
  return mix(uC[i], uC[i + 1], smoothstep(0., 1., h - float(i)));
}
vec3 srgb(vec3 c){
  vec3 m = vec3(c.x + .3963377774*c.y + .2158037573*c.z, c.x - .1055613458*c.y - .0638541728*c.z, c.x - .0894841775*c.y - 1.291485548*c.z);
  m = m*m*m;
  c = clamp(vec3(4.0767416621*m.x - 3.3077115913*m.y + .2309699292*m.z, -1.2684380046*m.x + 2.6097574011*m.y - .3413193965*m.z, -.0041960863*m.x - .7034186147*m.y + 1.707614701*m.z), 0., 1.);
  return mix(12.92*c, 1.055*pow(c, vec3(1./2.4)) - .055, step(.0031308, c));
}
// Recent pointer positions push the field aside and strengthen it.
vec2 pointer_trail(vec2 s, inout float add){
  float m = 0.; vec2 push = vec2(0);
  for (int i = 0; i < 8; i++) { vec2 d = s - uK[i].xy; float g = exp(-dot(d, d)/(uI.y*uI.y))*uK[i].z; m = max(m, g); push += d*g; }
  add += m*uI.x; return s - push*uI.x*.35;
}
// Three curtains of light above the hem, returned as OKLab colour and strength.
vec4 field_aurora(vec2 p, float t){
  float a = 0.; vec3 c = vec3(0);
  for (int i = 0; i < 3; i++) {
    float k = float(i), x = p.x*(1. + .25*k) + k*4. + uA.z*.4*ns(vec2(p.x*1.1 + k*7., p.y*.5), t*.3);
    float y = p.y - uA.w - .22*ns(vec2(x*.9, k*3.), t*.25) - .12*k + .1;
    float ray = .55 + .45*ns(vec2(x*uA.y, k + t*.05), t*.8);
    float v = smoothstep(-.05, .05, y)*exp(-max(y, 0.)/(uA.x*(.35 + .8*ray)));
    v *= ray*smoothstep(-.45, .4, ns(vec2(x*.7 - t*.05, k*5. + 2.), t*.2));
    c += ramp(y/uA.x*.8 + .14*k)*v; a += v;
  }
  return vec4(c/max(a, 1e-3), 1. - exp(-1.9*a));
}
// Ripples the lookup position and adds a little light and shade.
vec2 lens_water(vec2 p, inout float sh){
  vec2 w = vec2(ns(p*uL.y, uT*uL.z), ns(p*uL.y + 5.3, uT*uL.z));
  sh += uL.w*.14*(w.x + w.y);
  return p + uL.x*w;
}
// 5x5 bitmaps for " .:-+*o%#@"-style characters, from sparse to dense.
const uint GLYPH[10] = uint[](0u,4u,131200u,14336u,145536u,703136u,15255086u,20288345u,11512810u,33226431u);
vec2 cell_centre(vec2 px){
  vec2 s = vec2(.82, 1.)*uP.x*uD, i = floor(px/s);
  cF = px/s - i; return (i + .5)*s;
}
bool glyph_on(float a){
  int k = int(pow(a, uP.y)*9.99);
  vec2 g = floor((cF - .5)*vec2(6.4, 7.) + 2.5);
  return all(greaterThanEqual(g, vec2(0))) && all(lessThan(g, vec2(5))) && ((GLYPH[k] >> uint(g.y*5. + g.x)) & 1u) == 1u;
}
void main(){
  float U = min(uR.x*.9, uR.y);
  vec2 s = (cell_centre(gl_FragCoord.xy) - .5*uR)/U;
  float add = 0., sh = 0.;
  vec2 q = lens_water(pointer_trail(s, add), sh);
  vec4 c = field_aurora(q/uG.x, uT);
  c.x += sh;
  add *= smoothstep(.02, .2, c.a);
  float keep = glyph_on(clamp(c.a*uG.y + add, 0., 1.)) ? smoothstep(uKeep.x, uKeep.y, c.x) : 0.;
  o = vec4(srgb(c.xyz)*keep, keep); // premultiplied alpha, the canvas default
}`

function hexToLab(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

// If the GPU drops the WebGL context we ask for it back once. If it's lost again (on
// any canvas, during this page load) we stop for good: asking for a restore over and
// over can loop, with Safari restoring, losing again and logging "WebGL: context
// lost." each time.
const MAX_LOSSES = 2
let losses = 0

// Starts the aurora on `canvas` and returns a cleanup function.
// - avoidEl: keep the aurora's lower edge above this element's top, plus the element's
//   --aurora-gap (CSS px) if it sets one.
// - onFail(canRetry): WebGL is unavailable or was lost. With canRetry the caller may
//   try once more on a fresh canvas; otherwise it should give up and remove it.
export function mountAurora(canvas, theme, { avoidEl, onFail } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' })
  if (!gl || losses >= MAX_LOSSES) { onFail?.(false); return () => {} }

  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const stops = theme.colors.slice(0, 5)
  while (stops.length < 5) stops.push(stops[stops.length - 1])
  const palette = stops.flatMap(hexToLab)
  const marks = new Float32Array(24) // pointer trail: 8 points of x, y, strength
  let width = 1, height = 1, dpr = 1, unit = 1, hem = theme.hem
  let time = 20 + theme.seed * 13.7, last = 0, next = 0, target = [0, 0, 0]
  let at, raf = 0, frames = 0, lostTimer = 0, gone = false, playing = !motion.matches, onScreen = true
  const started = performance.now()

  function compile() {
    const program = gl.createProgram()
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(shader))
    }
    gl.linkProgram(program)
    gl.useProgram(program)
    const spots = {}
    at = name => (name in spots ? spots[name] : (spots[name] = gl.getUniformLocation(program, name)))
  }

  function measure() {
    const box = canvas.getBoundingClientRect()
    if (!box.width || !box.height) return
    dpr = Math.min(devicePixelRatio || 1, theme.maxDpr)
    width = canvas.width = Math.max(1, Math.round(box.width * dpr))
    height = canvas.height = Math.max(1, Math.round(box.height * dpr))
    unit = Math.min(box.width * 0.9, box.height)
    if (avoidEl) {
      // The element's top edge in field units (up from the canvas centre), plus clearance.
      // A page can add extra space in CSS with --aurora-gap on that element (in px).
      const gap = parseFloat(getComputedStyle(avoidEl).getPropertyValue('--aurora-gap')) || 0
      const top = avoidEl.getBoundingClientRect().top - gap
      hem = (box.top + box.height / 2 - top) / unit / theme.zoom + theme.clearance
    }
    draw()
  }

  function draw() {
    if (gone || gl.isContextLost() || !at) return
    gl.viewport(0, 0, width, height)
    gl.uniform2f(at('uR'), width, height)
    gl.uniform1f(at('uT'), time)
    gl.uniform1f(at('uD'), dpr)
    gl.uniform2f(at('uG'), theme.zoom, theme.strength)
    gl.uniform3fv(at('uC[0]'), palette)
    gl.uniform1i(at('uN'), Math.min(theme.colors.length, 5))
    gl.uniform4f(at('uA'), ...theme.aurora, hem)
    gl.uniform4f(at('uL'), ...theme.water)
    gl.uniform2f(at('uP'), theme.charSize, theme.contrast)
    gl.uniform2f(at('uI'), ...theme.trail)
    gl.uniform3fv(at('uK[0]'), marks)
    gl.uniform2f(at('uKeep'), ...theme.keep)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    frames++
  }

  function frame(now) {
    raf = 0
    // Skip frames to hold the fps cap (with 1ms slack so a 60Hz display alternates evenly).
    if (now - last < 1000 / theme.fps - 1) return wake()
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    time += dt * theme.speed
    // Drop a trail point each time the pointer moves far enough; all points fade.
    const i = ((next + 7) % 8) * 3
    if (target[2] && Math.hypot(target[0] - marks[i], target[1] - marks[i + 1]) > 0.035) {
      marks.set(target, next * 3)
      next = (next + 1) % 8
    }
    for (let j = 2; j < 24; j += 3) marks[j] *= Math.exp(-dt * 1.6)
    draw()
    wake()
  }
  function wake() {
    if (!raf && playing && onScreen && !document.hidden && !gone) raf = requestAnimationFrame(frame)
  }

  // The canvas sits behind the page content, so track the pointer on the window.
  const move = e => {
    const b = canvas.getBoundingClientRect()
    const inside = e.clientY >= b.top && e.clientY <= b.bottom
    target = [(e.clientX - b.left - b.width / 2) / unit, (b.top + b.height / 2 - e.clientY) / unit, inside ? 1 : 0]
  }
  const leave = e => { if (!e.relatedTarget) target[2] = 0 }
  const restore = () => { clearTimeout(lostTimer); compile(); measure(); wake() }
  const lost = e => {
    if (gone) return
    losses++
    console.warn(`Aurora: WebGL context lost (#${losses}) after ${frames} frames, ${Math.round(performance.now() - started)}ms`)
    clearTimeout(lostTimer)
    if (losses >= MAX_LOSSES) {
      console.warn('Aurora: giving up, falling back to the plain background')
      onFail?.(false)
      return
    }
    e.preventDefault() // ask for the context back, once
    lostTimer = setTimeout(() => { if (!gone && gl.isContextLost()) onFail?.(true) }, 1000)
  }
  const motionChange = () => { playing = !motion.matches; wake() }

  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerdown', move, { passive: true })
  document.addEventListener('pointerout', leave)
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', restore)
  document.addEventListener('visibilitychange', wake)
  motion.addEventListener('change', motionChange)
  const sizes = new ResizeObserver(measure)
  sizes.observe(canvas)
  if (avoidEl) sizes.observe(avoidEl)
  const seen = new IntersectionObserver(all => { onScreen = all[all.length - 1].isIntersecting; wake() })
  seen.observe(canvas)

  compile()
  measure()
  wake()

  return () => {
    gone = true
    cancelAnimationFrame(raf)
    clearTimeout(lostTimer)
    sizes.disconnect()
    seen.disconnect()
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerdown', move)
    document.removeEventListener('pointerout', leave)
    canvas.removeEventListener('webglcontextlost', lost)
    canvas.removeEventListener('webglcontextrestored', restore)
    document.removeEventListener('visibilitychange', wake)
    motion.removeEventListener('change', motionChange)
    // Hand the GPU context back now rather than whenever the canvas is garbage
    // collected (Safari caps live contexts per page). Listeners are already off, so
    // this deliberate loss isn't counted as a failure.
    if (!gl.isContextLost()) gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}
