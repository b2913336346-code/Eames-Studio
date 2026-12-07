import * as THREE from './vendor/three/build/three.module.js';
// The same flame-wash shader and colors used by the homepage.
const canvas = document.getElementById('reading-backdrop');
if (canvas) {
  try {
    const renderer = new THREE.WebGLRenderer({canvas, antialias:false, powerPreference:'low-power'});
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const uniforms = {iTime:{value:0},uBg:{value:new THREE.Color('#000000')},uFlameA:{value:new THREE.Color('#8b98fe')},uFlameB:{value:new THREE.Color('#6bfdff')},uFlameAmt:{value:.5}};
    const backdropMat = new THREE.ShaderMaterial({
      uniforms: uniforms,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      vertexShader: /* glsl */`
        varying vec2 vUv;
        void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }
      `,
      fragmentShader: /* glsl */`
        uniform float iTime;
        uniform vec3  uBg;
        uniform vec3  uFlameA;
        uniform vec3  uFlameB;
        uniform float uFlameAmt;
        varying vec2 vUv;
        vec3 warp3d(vec3 pos, float t){
          float curv = 0.8, a = 1.9, b = 0.7;
          pos *= 2.0;
          pos.x += curv*sin(t + a*pos.y) + t*b; pos.y += curv*cos(t + a*pos.x);
          pos.y += curv*sin(t + a*pos.z) + t*b; pos.z += curv*cos(t + a*pos.y);
          pos.z += curv*sin(t + a*pos.x) + t*b; pos.x += curv*cos(t + a*pos.z);
          return 0.5 + 0.5*cos(pos.xyz + vec3(1, 2, 4));
        }
        void main(){
          vec2 uv = 2.0 * vUv - 1.0;
          vec3 w = pow(warp3d(vec3(uv.x, sin(uv.y), uv.y), iTime * 1.5), vec3(1.5));
          vec3 flame = 1.5 * uFlameA * w.x;
          flame *= w.y;
          flame += uFlameB * w.z;
          flame *= smoothstep(0.25, 1.0, abs(uv.y));
          float md = smoothstep(-0.7, 1.0, -uv.y * uv.x);
          flame *= md * md;
          vec3 bg = uBg * (1.0 - 0.4 * length(uv));
          gl_FragColor = vec4(bg + flame * uFlameAmt, 1.0);
        }
      `
    });

    const scene = new THREE.Scene();
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),backdropMat));
    const camera = new THREE.Camera();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, last = 0;
    const start = performance.now();
    function draw(now) { uniforms.iTime.value = reduced.matches ? 0 : (now-start)/1000; renderer.render(scene,camera); }
    function resize() {renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(innerWidth,innerHeight,false);draw(performance.now());}
    function tick(now) {frame=0;if(document.hidden||reduced.matches)return;if(now-last>33){draw(now);last=now;}frame=requestAnimationFrame(tick);}
    function resume() {cancelAnimationFrame(frame);frame=0;if(!document.hidden){draw(performance.now());if(!reduced.matches)frame=requestAnimationFrame(tick);}}
    addEventListener('resize',resize,{passive:true});
    document.addEventListener('visibilitychange',resume);
    reduced.addEventListener('change',resume);
    addEventListener('pagehide',()=>{cancelAnimationFrame(frame);renderer.dispose();},{once:true});
    resize();resume();
  } catch { canvas.remove(); }
}
