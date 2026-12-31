import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export function buildScene(canvas: HTMLCanvasElement, high: boolean) {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: high,
    powerPreference: "low-power",
  });
  if (!gl) throw Error("WebGL2");
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: high,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.1, 45);
  const root = new T.Group();
  scene.add(root);
  const layers = Array.from({ length: 4 }, () => {
    const g = new T.Group();
    root.add(g);
    return g;
  });
  const phase = { value: 0 };
  function metal(gray: number) {
    return new T.ShaderMaterial({
      uniforms: { phase, gray: { value: gray } },
      vertexShader: `
  varying vec3 N,P;
  void main(){
   vec4 p=vec4(position,1.);
   vec3 n=normal;
   #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    n=mat3(instanceMatrix)*n;
   #endif
   N=normalize(normalMatrix*n);
   vec4 v=modelViewMatrix*p; P=v.xyz; gl_Position=projectionMatrix*v;
  }`,
      fragmentShader: `
   varying vec3 N,P; uniform float gray,phase;
   void main(){
    vec3 n=normalize(N), v=normalize(-P), r=reflect(-v,n);
    float grazing=pow(1.-max(dot(n,v),0.),3.);
    float l=dot(n,normalize(vec3(-.7,.6,1.)))*.5+.5;
    float strip=1.-smoothstep(.015,.24,abs(r.x*.8+r.y*.37+sin(phase*3.)*.24-.22));
    float spec=pow(max(0.,dot(r,normalize(vec3(-1.,.87,.1)))),10.);
    float a=gray*(.14+.81*l*l)+.025+(.48*strip+.67*spec)*(.1+.8*l)+.44*grazing;
    ${high ? "a+=.022*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5);" : ""}
    gl_FragColor=vec4(vec3(a)*vec3(1.,.99,.967),1.);
   }`,
    });
  }
  const silver = metal(0.96),
    black = metal(0.095),
    steel = metal(0.45);
  function slab(i: number, w: number, h: number, y: number, m: T.Material) {
    const geo = new RoundedBoxGeometry(w, h, w, high ? 3 : 1, 0.024);
    const mesh = new T.Mesh(geo, m);
    mesh.position.y = y;
    layers[i].add(mesh);
    const edge = new T.LineSegments(
      new T.EdgesGeometry(new T.BoxGeometry(w, h, w)),
      new T.LineBasicMaterial({
        color: 0xd7d6d1,
        transparent: true,
        opacity: 0.52,
      }),
    );
    edge.position.y = y;
    layers[i].add(edge);
  }
  slab(0, 3.1, 0.13, 0, black);
  slab(0, 2.94, 0.025, -0.1, silver);
  slab(1, 3, 0.055, -0.1, black);
  slab(2, 3, 0.055, -0.14, steel);
  slab(3, 3.1, 0.15, -0.18, black);
  const ob = new T.Object3D();
  function batch(
    i: number,
    count: number,
    geom: T.BufferGeometry,
    mat: T.Material,
    place: (j: number) => void,
  ) {
    const mesh = new T.InstancedMesh(geom, mat, count);
    for (let j = 0; j < count; j++) {
      ob.position.set(0, 0, 0);
      ob.scale.set(1, 1, 1);
      ob.rotation.set(0, 0, 0);
      place(j);
      ob.updateMatrix();
      mesh.setMatrixAt(j, ob.matrix);
    }
    layers[i].add(mesh);
  }
  const unit = new T.BoxGeometry();
  batch(0, 39, unit, steel, (j) => {
    ob.position.set(-1.32 + j * 0.069, 0.069, 0);
    ob.scale.set(0.008, 0.004, 2.65);
  });
  batch(0, 8, unit, silver, (j) => {
    ob.position.set(
      j % 2 === 0 ? -1.38 : 1.38,
      0.069,
      -1.36 + Math.floor(j / 2) * 0.9,
    );
    ob.scale.set(0.085, 0.008, 0.032);
  });
  slab(0, 1.23, 0.095, 0.113, black);
  const rows = high ? 50 : 30;
  batch(1, rows, unit, silver, (j) => {
    ob.position.set((j / (rows - 1) - 0.5) * 2.86, 0.02, 0);
    ob.scale.set(1.5 / rows, 0.2, 2.85);
  });
  const k = high ? 22 : 14;
  batch(2, k * k, unit, silver, (j) => {
    const x = j % k,
      z = Math.floor(j / k),
      h = 0.1 + (0.19 * (1 + Math.sin(x * 0.52 + z * 0.41))) / 2;
    ob.position.set(
      ((x - (k - 1) / 2) * 2.9) / k,
      h / 2 - 0.1,
      ((z - (k - 1) / 2) * 2.9) / k,
    );
    ob.scale.set(2.22 / k, h, 2.22 / k);
  });
  const nodes: number[][] = [],
    edges: number[] = [];
  batch(3, 81, new T.IcosahedronGeometry(0.045, high ? 2 : 0), silver, (j) => {
    const x = j % 9,
      z = Math.floor(j / 9);
    ob.position.set(
      (x - 4) * 0.34,
      0.08 * Math.sin(x + z) + 0.095,
      (z - 4) * 0.34,
    );
    nodes.push(ob.position.toArray());
    for (const d of [8, 9, 10])
      if (z > 0 && Math.abs(x - ((j - d) % 9)) < 2 && nodes[j - d])
        edges.push(...nodes[j], ...nodes[j - d]);
  });
  function lines(g: T.Group, positions: number[], opacity: number) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    g.add(
      new T.LineSegments(
        geo,
        new T.LineBasicMaterial({
          color: 0xf5f2eb,
          transparent: true,
          opacity,
        }),
      ),
    );
  }
  lines(layers[3], edges, 0.72);
  const paths: number[] = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 12; j++) {
      const x = 0.106 * (j - 5.5),
        dir = (a: number, b: number) => [
          a * Math.cos((i * Math.PI) / 2) - b * Math.sin((i * Math.PI) / 2),
          0.078,
          a * Math.sin((i * Math.PI) / 2) + b * Math.cos((i * Math.PI) / 2),
        ];
      paths.push(
        ...dir(x, 0.62),
        ...dir(x, 0.8),
        ...dir(x, 0.8),
        ...dir(2 * x, 1.16),
        ...dir(2 * x, 1.16),
        ...dir(2 * x, 1.42),
      );
    }
  lines(layers[0], paths, 0.93);
  let ratio = Math.min(devicePixelRatio, high ? 1.6 : 1.1),
    slow = 0,
    prev = 0;
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  function draw(p: number) {
    const t = performance.now(),
      dt = t - prev;
    prev = t;
    if (dt < 180 && dt > 32) slow++;
    else if (dt < 22) slow = Math.max(0, slow - 1);
    if (slow >= 7 && ratio > 0.74) {
      ratio = Math.max(0.72, ratio * 0.75);
      slow = 0;
      resize();
      canvas.dataset.quality = "adaptive";
    }
    phase.value = p;
    const stage = p * 3;
    layers.forEach((g, i) => {
      const interest = Math.exp(-Math.pow((i - stage) * 1.65, 2));
      g.position.y =
        (1.5 - i) * (0.54 + 0.43 * Math.sin(p * 2.55)) + interest * 0.11;
      g.rotation.y = (1 - interest) * 0.07 * i;
      g.position.x = (i - stage) * 0.18;
      g.scale.setScalar(0.89 + interest * 0.13);
    });
    root.rotation.y = -0.66 + p * 2.6;
    const focus = T.MathUtils.smoothstep(p, 0.67, 1);
    layers[3].position.y += focus * 0.18;
    layers[3].position.x -= focus * 1.15;
    layers[3].position.z = -focus * 0.5;
    for (let j = 0; j < 3; j++) layers[j].position.y += focus * 0.18;
    const angle = 0.54 - 0.29 * Math.sin(p * Math.PI) + 0.1 * p;
    const radius =
      (10.4 + 1.58 * focus - 0.75 * Math.sin(p * Math.PI)) *
      Math.max(1, 1 / camera.aspect);
    camera.position.set(0, Math.sin(angle) * radius, Math.cos(angle) * radius);
    camera.lookAt(0, 0.25 - p * 0.5 + 0.12 * focus, 0);
    renderer.render(scene, camera);
  }
  return {
    draw,
    resize,
    dispose() {
      const materials = new Set<T.Material>(),
        geos = new Set<T.BufferGeometry>();
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.LineSegments) {
          geos.add(o.geometry);
          materials.add(o.material);
          if (o instanceof T.InstancedMesh) o.dispose();
        }
      });
      geos.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
