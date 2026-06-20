/** @resolution */
uniform vec2 u_resolution;

float rand(vec2 c) {
  return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 p = gl_FragCoord.xy;
  float n = rand(p);
  float n2 = rand(p * 1.7 + 3.1);
  float g = mix(n, n2, 0.5);
  gl_FragColor = vec4(vec3(g), 1.0);
}
