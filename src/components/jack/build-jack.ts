import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * Procedural model of a 20-ton long-chassis hydraulic floor jack, authored in
 * assembled world coordinates (x = front/saddle end, y = up, z = width) and
 * split into assemblies that each know how far to travel when exploded.
 */

export type JackPart = {
  key: string;
  group: THREE.Group;
  home: THREE.Vector3;
  explode: THREE.Vector3;
  spin: THREE.Vector3;
  start: number;
  end: number;
  anchor: THREE.Vector3;
  phase: number;
  /** Eased explode progress 0..1, refreshed every frame by updateJack. */
  t: number;
};

type Vec3 = [number, number, number];

function createMaterials() {
  const paint = new THREE.MeshPhysicalMaterial({
    color: 0xb81f16,
    metalness: 0.12,
    roughness: 0.46,
    clearcoat: 0.7,
    clearcoatRoughness: 0.25,
  });
  const saddlePaint = paint.clone();
  saddlePaint.side = THREE.DoubleSide;

  return {
    paint,
    saddlePaint,
    black: new THREE.MeshPhysicalMaterial({
      color: 0x16181d,
      metalness: 0.55,
      roughness: 0.42,
      clearcoat: 0.4,
      clearcoatRoughness: 0.35,
    }),
    steel: new THREE.MeshStandardMaterial({ color: 0x5b6472, metalness: 0.9, roughness: 0.38 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2a2e36, metalness: 0.85, roughness: 0.48 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xf0f3f8, metalness: 1, roughness: 0.08 }),
    zinc: new THREE.MeshStandardMaterial({ color: 0xbcc3cf, metalness: 0.9, roughness: 0.3 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x101114, metalness: 0, roughness: 0.88 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xd9a845, metalness: 1, roughness: 0.28 }),
    spring: new THREE.MeshStandardMaterial({ color: 0xffb020, metalness: 0.55, roughness: 0.32 }),
    tank: new THREE.MeshPhysicalMaterial({
      color: 0x20242c,
      metalness: 0.7,
      roughness: 0.35,
      clearcoat: 0.6,
      clearcoatRoughness: 0.3,
    }),
  };
}

class HelixCurve extends THREE.Curve<THREE.Vector3> {
  private readonly start: THREE.Vector3;
  private readonly dir: THREE.Vector3;
  private readonly length: number;
  private readonly u: THREE.Vector3;
  private readonly v: THREE.Vector3;

  constructor(
    a: THREE.Vector3,
    b: THREE.Vector3,
    private readonly radius: number,
    private readonly turns: number,
  ) {
    super();
    this.start = a.clone();
    const axis = b.clone().sub(a);
    this.length = axis.length();
    this.dir = axis.normalize();
    const helper =
      Math.abs(this.dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    this.u = new THREE.Vector3().crossVectors(this.dir, helper).normalize();
    this.v = new THREE.Vector3().crossVectors(this.dir, this.u).normalize();
  }

  getPoint(t: number, optionalTarget = new THREE.Vector3()) {
    const angle = t * this.turns * Math.PI * 2;
    return optionalTarget
      .copy(this.start)
      .addScaledVector(this.dir, t * this.length)
      .addScaledVector(this.u, Math.cos(angle) * this.radius)
      .addScaledVector(this.v, Math.sin(angle) * this.radius);
  }
}

function decalTexture(text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "middle";
    ctx.textAlign = "right";
    // برچسب فارسی است؛ جهت متن را راست‌به‌چپ می‌گذاریم تا شکل‌دهی حروف درست باشد.
    (ctx as unknown as { direction: string }).direction = "rtl";
    ctx.font = "800 72px Vazirmatn, 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText(text, canvas.width - 28, 68);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function buildJack() {
  const M = createMaterials();
  const root = new THREE.Group();
  const parts: JackPart[] = [];

  /* ------------------------------------------------------------ helpers */
  const shadow = <T extends THREE.Mesh>(mesh: T) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  const rbox = (
    w: number,
    h: number,
    d: number,
    r: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
  ) => {
    const radius = Math.max(0.004, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
    const mesh = shadow(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, radius), mat));
    mesh.position.set(x, y, z);
    return mesh;
  };

  const cylY = (
    rTop: number,
    rBottom: number,
    h: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    seg = 48,
  ) => {
    const mesh = shadow(new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, seg), mat));
    mesh.position.set(x, y, z);
    return mesh;
  };

  const cylX = (
    r: number,
    len: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    seg = 48,
  ) => {
    const geometry = new THREE.CylinderGeometry(r, r, len, seg);
    geometry.rotateZ(Math.PI / 2);
    const mesh = shadow(new THREE.Mesh(geometry, mat));
    mesh.position.set(x, y, z);
    return mesh;
  };

  const cylZ = (
    r: number,
    len: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    seg = 48,
  ) => {
    const geometry = new THREE.CylinderGeometry(r, r, len, seg);
    geometry.rotateX(Math.PI / 2);
    const mesh = shadow(new THREE.Mesh(geometry, mat));
    mesh.position.set(x, y, z);
    return mesh;
  };

  const ringY = (
    radius: number,
    tube: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
  ) => {
    const geometry = new THREE.TorusGeometry(radius, tube, 10, 48);
    geometry.rotateX(Math.PI / 2);
    const mesh = shadow(new THREE.Mesh(geometry, mat));
    mesh.position.set(x, y, z);
    return mesh;
  };

  const bar = (
    a: THREE.Vector2,
    b: THREE.Vector2,
    width: number,
    depth: number,
    z: number,
    mat: THREE.Material,
  ) => {
    const mesh = rbox(
      a.distanceTo(b) + width,
      width,
      depth,
      Math.min(width, depth) * 0.4,
      mat,
      (a.x + b.x) / 2,
      (a.y + b.y) / 2,
      z,
    );
    mesh.rotation.z = Math.atan2(b.y - a.y, b.x - a.x);
    return mesh;
  };

  const alongDir = (
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    start: number,
    length: number,
    radius: number,
    mat: THREE.Material,
    seg = 40,
  ) => {
    const mesh = shadow(new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, seg), mat));
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    mesh.position.copy(origin).addScaledVector(dir, start + length / 2);
    return mesh;
  };

  let phaseCounter = 0;
  const register = (
    key: string,
    group: THREE.Group,
    explode: Vec3,
    window: [number, number],
    options?: { spin?: Vec3; anchor?: Vec3 },
  ) => {
    group.updateMatrixWorld(true);
    const center = new THREE.Box3().setFromObject(group).getCenter(new THREE.Vector3());
    group.children.forEach((child) => child.position.sub(center));
    group.position.copy(center);
    phaseCounter += 1;
    parts.push({
      key,
      group,
      home: center.clone(),
      explode: new THREE.Vector3(...explode),
      spin: new THREE.Vector3(...(options?.spin ?? [0, 0, 0])),
      start: window[0],
      end: window[1],
      anchor: new THREE.Vector3(...(options?.anchor ?? [0, 0, 0])),
      phase: phaseCounter * 1.7,
      t: 0,
    });
    root.add(group);
  };

  const grp = (...children: THREE.Object3D[]) => {
    const g = new THREE.Group();
    if (children.length > 0) g.add(...children);
    return g;
  };

  /* ---------------------------------------------------------- chassis */
  {
    const railDecal = decalTexture("آپکس‌فورج  JX-20  ·  ۲۰ تن");
    const decalMat = new THREE.MeshBasicMaterial({
      map: railDecal,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    const decalGeo = new THREE.PlaneGeometry(1.7, 0.2125);
    const decalFront = new THREE.Mesh(decalGeo, decalMat);
    decalFront.position.set(0.1, 0.31, 0.5515);
    const decalBack = new THREE.Mesh(decalGeo, decalMat);
    decalBack.position.set(0.1, 0.31, -0.5515);
    decalBack.rotation.y = Math.PI;

    register(
      "chassis",
      grp(
        rbox(2.9, 0.42, 0.1, 0.04, M.paint, 0.05, 0.31, 0.5),
        rbox(2.9, 0.42, 0.1, 0.04, M.paint, 0.05, 0.31, -0.5),
        rbox(2.3, 0.07, 1.0, 0.03, M.paint, 0, 0.16, 0),
        rbox(0.12, 0.42, 1.1, 0.04, M.paint, 1.45, 0.31, 0),
        rbox(0.12, 0.42, 1.1, 0.04, M.paint, -1.35, 0.31, 0),
        rbox(0.5, 0.07, 1.7, 0.03, M.black, -1.15, 0.56, 0),
        // ram clevis ears
        rbox(0.22, 0.42, 0.06, 0.02, M.steel, -0.3, 0.38, 0.23),
        rbox(0.22, 0.42, 0.06, 0.02, M.steel, -0.3, 0.38, -0.23),
        // handle pivot ears
        rbox(0.14, 0.5, 0.06, 0.02, M.steel, -1.1, 0.77, 0.2),
        rbox(0.14, 0.5, 0.06, 0.02, M.steel, -1.1, 0.77, -0.2),
        decalFront,
        decalBack,
      ),
      [0, 0, 0],
      [0.78, 0.92],
      { anchor: [0.7, -0.05, 0.56] },
    );
  }

  /* ------------------------------------------------------ front rollers */
  const makeRoller = (z: number) =>
    grp(
      cylZ(0.2, 0.16, M.rubber, 1.1, 0.2, z, 56),
      cylZ(0.125, 0.18, M.zinc, 1.1, 0.2, z, 40),
      cylZ(0.055, 0.2, M.steel, 1.1, 0.2, z, 24),
    );
  register("rollerL", makeRoller(0.68), [1.5, 0.9, 1.6], [0.74, 0.9]);
  register("rollerR", makeRoller(-0.68), [1.5, 0.9, -1.6], [0.74, 0.9]);
  register(
    "axle",
    grp(
      cylZ(0.04, 1.7, M.chrome, 1.1, 0.2, 0, 24),
      cylZ(0.065, 0.05, M.dark, 1.1, 0.2, 0.82, 6),
      cylZ(0.065, 0.05, M.dark, 1.1, 0.2, -0.82, 6),
    ),
    [0.6, 1.3, 0],
    [0.76, 0.9],
  );

  /* -------------------------------------------------------- rear casters */
  const makeCaster = (z: number) => {
    const x = -1.15;
    return grp(
      cylZ(0.22, 0.14, M.rubber, x, 0.22, z, 56),
      cylZ(0.13, 0.15, M.zinc, x, 0.22, z, 40),
      cylZ(0.03, 0.34, M.steel, x, 0.22, z, 16),
      rbox(0.34, 0.34, 0.03, 0.01, M.zinc, x, 0.36, z + 0.1),
      rbox(0.34, 0.34, 0.03, 0.01, M.zinc, x, 0.36, z - 0.1),
      rbox(0.36, 0.05, 0.26, 0.015, M.zinc, x, 0.52, z),
    );
  };
  register("casterL", makeCaster(0.68), [-1.0, 0.8, 1.6], [0.7, 0.88]);
  register("casterR", makeCaster(-0.68), [-1.0, 0.8, -1.6], [0.7, 0.88]);

  /* ----------------------------------------------------------- ram parts */
  const RAM_ANGLE = Math.atan2(0.52, 1.0);
  const ramHolder = () => {
    const holder = new THREE.Group();
    holder.position.set(-0.3, 0.38, 0);
    holder.rotation.z = RAM_ANGLE;
    return holder;
  };

  {
    const holder = ramHolder();
    holder.add(
      cylX(0.17, 0.7, M.black, 0.4, 0, 0, 64),
      cylX(0.2, 0.1, M.paint, 0.05, 0, 0, 48),
      cylX(0.177, 0.04, M.paint, 0.3, 0, 0, 48),
      cylX(0.177, 0.04, M.paint, 0.55, 0, 0, 48),
      cylX(0.19, 0.12, M.zinc, 0.72, 0, 0, 6),
      cylZ(0.09, 0.3, M.zinc, -0.03, 0, 0, 32),
    );
    register("ramBody", grp(holder), [0, 1.0, 0], [0.56, 0.74]);
  }
  {
    const holder = ramHolder();
    holder.add(
      cylX(0.085, 0.6, M.chrome, 0.8, 0, 0, 48),
      cylX(0.09, 0.1, M.zinc, 1.05, 0, 0, 32),
      cylZ(0.1, 0.34, M.zinc, 1.127, 0, 0, 32),
    );
    register("ramRod", grp(holder), [1.24, 1.65, 0], [0.52, 0.7]);
  }

  /* ----------------------------------------------------------- lift arms */
  {
    const shape = new THREE.Shape();
    shape.moveTo(-0.95, 0.26);
    shape.lineTo(0.5, 0.78);
    shape.lineTo(1.65, 0.98);
    shape.lineTo(1.65, 1.25);
    shape.lineTo(0.5, 1.05);
    shape.lineTo(-0.2, 0.72);
    shape.lineTo(-0.95, 0.54);
    shape.quadraticCurveTo(-1.1, 0.4, -0.95, 0.26);
    const armGeometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
      curveSegments: 28,
    });
    armGeometry.translate(0, 0, -0.04);
    const armL = shadow(new THREE.Mesh(armGeometry, M.paint));
    armL.position.z = 0.26;
    const armR = shadow(new THREE.Mesh(armGeometry, M.paint));
    armR.position.z = -0.26;

    register(
      "arms",
      grp(
        armL,
        armR,
        cylZ(0.065, 0.5, M.dark, 0.35, 0.85, 0, 32),
        cylZ(0.085, 0.1, M.zinc, -0.95, 0.4, 0.26, 32),
        cylZ(0.085, 0.1, M.zinc, -0.95, 0.4, -0.26, 32),
        cylZ(0.07, 0.1, M.zinc, 0.7, 0.9, 0.26, 32),
        cylZ(0.07, 0.1, M.zinc, 0.7, 0.9, -0.26, 32),
        rbox(0.55, 0.07, 0.56, 0.02, M.paint, 1.4, 1.285, 0),
        cylY(0.15, 0.15, 0.2, M.dark, 1.4, 1.42, 0, 40),
        cylY(0.17, 0.17, 0.03, M.zinc, 1.4, 1.53, 0, 40),
      ),
      [0.4, 1.7, 0],
      [0.12, 0.36],
    );
  }

  /* -------------------------------------------------------------- saddle */
  {
    const profile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.14, 0.0),
      new THREE.Vector2(0.38, 0.03),
      new THREE.Vector2(0.44, 0.09),
      new THREE.Vector2(0.44, 0.15),
      new THREE.Vector2(0.4, 0.17),
      new THREE.Vector2(0.34, 0.13),
      new THREE.Vector2(0.0, 0.11),
    ];
    const cup = shadow(new THREE.Mesh(new THREE.LatheGeometry(profile, 72), M.saddlePaint));
    cup.position.set(1.4, 1.76, 0);

    const teeth = grp();
    const toothCount = 30;
    for (let i = 0; i < toothCount; i += 1) {
      const angle = (i / toothCount) * Math.PI * 2;
      const tooth = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.055, 0.075), M.zinc));
      tooth.position.set(1.4 + Math.cos(angle) * 0.425, 1.76 + 0.185, Math.sin(angle) * 0.425);
      tooth.rotation.y = -angle;
      teeth.add(tooth);
    }

    const threads = grp();
    for (let i = 0; i < 6; i += 1) {
      threads.add(ringY(0.1, 0.013, M.steel, 1.4, 1.56 + i * 0.045, 0));
    }

    register(
      "saddle",
      grp(
        cup,
        teeth,
        threads,
        cylY(0.27, 0.27, 0.024, M.rubber, 1.4, 1.895, 0, 48),
        cylY(0.1, 0.1, 0.58, M.zinc, 1.4, 1.49, 0, 40),
      ),
      [0.4, 3.5, 0],
      [0.06, 0.3],
      { spin: [0, 1.3, 0], anchor: [0, 0.1, 0] },
    );
  }

  /* ------------------------------------------------------- return springs */
  const makeSpring = (z: number) => {
    const sign = Math.sign(z);
    const a = new THREE.Vector3(1.15, 0.53, z);
    const b = new THREE.Vector3(0.35, 0.89, z);
    const coil = shadow(
      new THREE.Mesh(new THREE.TubeGeometry(new HelixCurve(a, b, 0.05, 11), 300, 0.014, 8, false), M.spring),
    );
    return grp(
      coil,
      rbox(0.05, 0.34, 0.05, 0.01, M.zinc, 1.15, 0.365, z),
      cylZ(0.022, 0.1, M.zinc, 0.35, 0.89, sign * 0.35, 16),
    );
  };
  register("springL", makeSpring(0.37), [0.5, 1.0, 2.0], [0.14, 0.38]);
  register("springR", makeSpring(-0.37), [0.5, 1.0, -2.0], [0.14, 0.38]);

  /* ---------------------------------------------------------- pump parts */
  register(
    "tank",
    grp(
      cylY(0.15, 0.15, 0.6, M.tank, -0.55, 0.5, 0, 56),
      cylY(0.17, 0.17, 0.05, M.paint, -0.55, 0.825, 0, 56),
      cylY(0.17, 0.17, 0.04, M.dark, -0.55, 0.22, 0, 56),
      ringY(0.152, 0.01, M.zinc, -0.55, 0.38, 0),
      ringY(0.152, 0.01, M.zinc, -0.55, 0.62, 0),
      cylY(0.045, 0.045, 0.05, M.brass, -0.47, 0.865, 0, 6),
    ),
    [-0.2, 0.7, 0],
    [0.48, 0.66],
  );
  register(
    "pumpCyl",
    grp(
      cylY(0.085, 0.085, 0.55, M.chrome, -0.55, 1.105, 0, 48),
      cylY(0.115, 0.115, 0.07, M.brass, -0.55, 1.415, 0, 6),
      cylY(0.12, 0.12, 0.05, M.dark, -0.55, 0.86, 0, 32),
    ),
    [-0.2, 1.5, 0],
    [0.38, 0.56],
  );
  register(
    "pumpPiston",
    grp(
      cylY(0.045, 0.045, 0.7, M.chrome, -0.55, 1.45, 0, 32),
      rbox(0.12, 0.14, 0.2, 0.03, M.zinc, -0.55, 1.8, 0),
    ),
    [-0.2, 2.8, 0],
    [0.34, 0.52],
  );
  register(
    "valve",
    grp(
      cylX(0.035, 0.42, M.steel, -0.92, 0.72, 0, 24),
      cylX(0.08, 0.14, M.brass, -1.18, 0.72, 0, 14),
      cylX(0.06, 0.05, M.zinc, -0.74, 0.72, 0, 6),
    ),
    [-1.4, 0.7, 0],
    [0.5, 0.68],
  );

  /* -------------------------------------------------------- lever + handle */
  const pivot = new THREE.Vector2(-1.1, 0.95);
  const clevis = new THREE.Vector2(-0.55, 1.8);
  const handleDir = new THREE.Vector3(-0.766, 0.643, 0).normalize();
  const pivot3 = new THREE.Vector3(pivot.x, pivot.y, 0);

  register(
    "lever",
    grp(
      bar(pivot, clevis, 0.14, 0.04, 0.14, M.dark),
      bar(pivot, clevis, 0.14, 0.04, -0.14, M.dark),
      cylZ(0.09, 0.3, M.zinc, pivot.x, pivot.y, 0, 32),
      cylZ(0.075, 0.34, M.zinc, clevis.x, clevis.y, 0, 32),
      alongDir(pivot3, handleDir, 0.05, 0.55, 0.075, M.black),
      alongDir(pivot3, handleDir, 0.55, 0.06, 0.088, M.zinc),
    ),
    [-0.5, 1.2, 0],
    [0.4, 0.6],
  );
  register(
    "handle",
    grp(
      alongDir(pivot3, handleDir, 0.3, 2.0, 0.045, M.zinc),
      alongDir(pivot3, handleDir, 1.75, 0.55, 0.062, M.rubber),
      alongDir(pivot3, handleDir, 1.72, 0.03, 0.068, M.paint),
      alongDir(pivot3, handleDir, 2.3, 0.025, 0.066, M.dark),
    ),
    [-1.38, 1.16, 0],
    [0.44, 0.66],
    { anchor: [0, 0, 0] },
  );

  /* ---------------------------------------------------------------- pins */
  const makePin = (x: number, y: number, length: number, radius: number) =>
    grp(
      cylZ(radius, length, M.zinc, x, y, 0, 24),
      cylZ(radius * 1.7, 0.05, M.dark, x, y, length / 2 + 0.02, 6),
      cylZ(radius * 1.3, 0.03, M.steel, x, y, -length / 2, 24),
    );
  register("pinA", makePin(-0.95, 0.4, 1.3, 0.05), [0, 0.9, 2.2], [0.62, 0.78]);
  register("pinB", makePin(-0.3, 0.38, 0.66, 0.05), [0, 0.5, -2.4], [0.64, 0.8]);
  register("pinC", makePin(0.7, 0.9, 0.7, 0.045), [0, 0.9, 2.2], [0.66, 0.82]);
  register("pinD", makePin(-1.1, 0.95, 0.56, 0.04), [0, 0.5, -2.4], [0.68, 0.84]);
  register("pinE", makePin(-0.55, 1.8, 0.5, 0.035), [0, 0.6, 2.2], [0.7, 0.86]);

  return { root, parts, materials: M };
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export function updateJack(parts: JackPart[], progress: number, time: number) {
  for (const part of parts) {
    const raw = clamp01((progress - part.start) / (part.end - part.start));
    const t = easeInOutCubic(raw);
    part.t = t;
    const moves = part.explode.lengthSq() > 0;
    const bob = moves ? Math.sin(time * 0.9 + part.phase) * 0.045 * t : 0;
    part.group.position.set(
      part.home.x + part.explode.x * t,
      part.home.y + part.explode.y * t + bob,
      part.home.z + part.explode.z * t,
    );
    part.group.rotation.set(
      part.spin.x * t,
      part.spin.y * t + (moves ? Math.sin(time * 0.5 + part.phase) * 0.025 * t : 0),
      part.spin.z * t,
    );
  }
}
