/**
 * The hero pendant as an object in space. The photograph is cut out, given a domed relief and a
 * stack of gold edges behind it, then hung from a chain, so it can swing, turn and be dived into.
 * Positions are in screen heights with y up; inside the pendant, 1 is the height of its picture.
 */
export const pendantShader = `#version 300 es
precision highp float;
uniform sampler2D uEmpty, uRuby;
uniform vec2 uRes, uAt, uMouse, uTurn;
uniform float uSize, uSwing, uTime, uDrop, uLock, uRing, uDive, uZoom;
out vec4 color;

const float ASPECT = .7515;
const vec2 GEM = vec2(.5065, .5731), GEM_R = vec2(.1274, .1177);
const float EYE = 2.6, THICK = .034;

vec2 toUv(vec2 q){ return GEM + vec2(q.x / ASPECT, -q.y); }
vec4 pick(sampler2D t, vec2 uv){ return all(equal(uv, clamp(uv, 0., 1.))) ? texture(t, uv) : vec4(0.); }
float lum(vec3 c){ return dot(c, vec3(.3, .59, .11)); }
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
vec4 over(vec4 top, vec4 under){ return top + under * (1. - top.a); }
float dome(vec2 q){ return .075 * max(0., 1. - dot(q, q) * 4.4) + .05 * smoothstep(.135, .02, length(q * vec2(1.22, 1.))); }

/** A chain of round links seen alternately from the front and from the side. */
vec4 chain(vec2 q){
  float from = .537;
  if (q.y < from || abs(q.x) > .04) return vec4(0.);
  float pitch = .034, i = floor((q.y - from) / pitch), y = mod(q.y - from, pitch) - pitch * .5;
  bool side = mod(i, 2.) > .5;
  vec2 e = vec2(q.x / (side ? .0045 : .0125), y / .0235);
  float ring = side ? 1. - smoothstep(.8, 1., length(e)) : smoothstep(.42, .56, length(e)) * (1. - smoothstep(.86, 1., length(e)));
  float shine = .5 + .5 * sin(q.x * 260. + y * 120. + 1.2);
  vec3 gold = mix(vec3(.36, .2, .05), vec3(1., .84, .5), shine * shine);
  return vec4(gold, 1.) * ring;
}

void main(){
  vec2 p = (gl_FragCoord.xy - .5 * uRes) / uRes.y;
  float dive = uDive * uDive * (3. - 2. * uDive);
  vec2 centre = mix(uAt, vec2(0.), dive);
  vec2 q = (p - centre) / (uSize * uZoom);

  // Swing from a hook far above.
  vec2 hook = vec2(0., 1.9);
  q = rot(uSwing) * (q - hook) + hook;
  vec4 link = chain(q);

  // Turn: send a ray into the pendant's own space.
  float cy = cos(uTurn.x), sy = sin(uTurn.x), cp = cos(uTurn.y), sp = sin(uTurn.y);
  mat3 yaw = mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy), pitch = mat3(1., 0., 0., 0., cp, sp, 0., -sp, cp);
  mat3 back = transpose(yaw * pitch);
  vec3 eye = back * vec3(0., 0., EYE), ray = back * vec3(q, -EYE);
  vec2 hit = q; float depth = .06;
  for (int i = 0; i < 4; i++) { hit = (eye + ray * ((depth - eye.z) / ray.z)).xy; depth = dome(hit); }
  vec2 uv = toUv(hit);

  vec4 c = mix(pick(uEmpty, uv), pick(uRuby, uv), uLock);

  // The stone on its way down.
  if (uLock < 1.) {
    float h = 1. - uDrop;
    vec2 at = vec2(sin(h * 9.) * .012 * h, h * 1.25);
    vec2 d = (hit - at) / (1. + h * .5);
    float under = 1. - smoothstep(.5, 1.5, length(vec2(hit.x / ASPECT, hit.y) / GEM_R));
    c.rgb *= 1. - under * .6 * smoothstep(.45, 0., h);
    c.rgb += vec3(.62, .02, .1) * exp(-length(hit - at) * 6.5) * (lum(c.rgb) * 1.8 + .1) * c.a;
    vec2 g = GEM + rot(h * 1.3) * d * vec2(1. / ASPECT, -1.);
    float inside = 1. - smoothstep(.94, 1., length((g - GEM) / GEM_R));
    c = mix(c, vec4(texture(uRuby, g).rgb * (1. + .4 * h), 1.), inside);
  }

  // Light: the cursor carries a warm lamp, and turning sweeps a second one across the carving.
  float gold = smoothstep(.1, .4, c.r - c.b * .9) * smoothstep(.16, .45, lum(c.rgb));
  vec2 px = vec2(1.6) / vec2(textureSize(uRuby, 0));
  float dx = lum(pick(uRuby, uv + vec2(px.x, 0.)).rgb) - lum(pick(uRuby, uv - vec2(px.x, 0.)).rgb);
  float dy = lum(pick(uRuby, uv + vec2(0., px.y)).rgb) - lum(pick(uRuby, uv - vec2(0., px.y)).rgb);
  vec3 n = normalize(vec3(-dx + hit.x * .5, dy + hit.y * .4, .22));
  vec2 lamp = (uMouse * vec2(.5 * uRes.x / uRes.y, -.5) - centre) / uSize;
  vec3 l = normalize(vec3(lamp - hit, .3));
  float spec = pow(max(dot(n, normalize(l + vec3(0., 0., 1.))), 0.), 24.) * exp(-length(lamp - hit) * 2.6);
  vec3 l2 = normalize(vec3(uTurn.x * 2.4 + .35, .7, .7));
  spec += .55 * pow(max(dot(n, normalize(l2 + vec3(0., 0., 1.))), 0.), 30.);
  c.rgb += vec3(1., .78, .42) * spec * gold * c.a * (.95 - .45 * dive);
  c.rgb *= 1. + (dot(n.xy, vec2(uTurn.x, -uTurn.y)) * .7);

  // When the stone seats, light runs outward through the gold.
  float dist = length(hit), band = exp(-pow((dist - uRing * .95) * 13., 2.)) * (1. - uRing) * step(.001, uRing);
  c.rgb += vec3(1., .8, .46) * band * gold * 1.5 * c.a;
  vec2 star = hit - vec2(-.032, .054);
  float flare = exp(-abs(star.y) * 900.) * exp(-abs(star.x) * 26.) + exp(-abs(star.x) * 900.) * exp(-abs(star.y) * 26.) + exp(-dot(star, star) * 9000.);
  c.rgb += vec3(1., .93, .85) * flare * smoothstep(0., .08, uRing) * (1. - smoothstep(.1, .7, uRing)) * c.a;

  // Cast edges: darker gold showing behind the face as it turns.
  if (c.a < .99 && dive < .98) {
    for (int i = 1; i <= 12; i++) {
      float z = -THICK * float(i) / 12.;
      vec2 side = toUv((eye + ray * ((z - eye.z) / ray.z)).xy);
      vec4 e = pick(uRuby, side);
      c = over(c, vec4(e.rgb * mix(.62, .26, float(i) / 12.) * vec3(1., .86, .62), e.a));
      if (c.a > .99) break;
    }
  }
  c = over(c, link);

  // Gold dust, in front and behind.
  float ink = 0.;
  for (int i = 0; i < 2; i++) {
    float k = float(i);
    vec2 g = p * (6. + 5. * k) + vec2(-uMouse.x * .25 * (k + 1.), -uTime * .05 * (k + 1.) + uMouse.y * .2 - uDive * 5.);
    vec2 cell = floor(g);
    float r = hash(cell + k * 17.);
    vec2 off = (vec2(hash(cell + 3.1), hash(cell + 7.7)) - .5) * .7;
    float d = length(fract(g) - .5 - off);
    ink += step(.72, r) * (.5 + .5 * sin(uTime * 1.2 + r * 60.)) * exp(-d * d * 1400.) * .7;
  }
  c = over(c, vec4(1., .76, .4, 1.) * min(ink, 1.) * (1. - dive));
  color = vec4(min(c.rgb, vec3(c.a)), c.a);
}`;
