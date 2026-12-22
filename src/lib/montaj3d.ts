// Gardul de pe prima pagină, care se montează pe măsură ce omul derulează: soclu și stâlpi, apoi
// ramele, lamelele de jos în sus și șina. Aceleași modele ca în configurator (src/lib/gard3d.ts).

import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { CULOARE_IMPLICITA, culoare } from "@/lib/gard";
import { panouDesfacut, vopsea } from "@/lib/gard3d";

const MODEL = "mx60";
const LUNGIME = 2.1;
const INALTIME = 1.5;
/** De unde coboară piesele: deasupra cadrului. */
const CADERE = 2.6;
const UNGHI = -0.44;
export const ROTIRE_MAX = 0.75;

type Piesa = { m: THREE.Mesh; y: number; start: number; durata: number };

const lin = (p: number, a: number, d: number) => Math.min(1, Math.max(0, (p - a) / d));
const usor = (t: number) => 1 - (1 - t) ** 3;

export class Montaj {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(22, 1, 0.1, 100);
  private gard = new THREE.Group();
  private piese: Piesa[] = [];
  private beton = new THREE.MeshStandardMaterial({ color: "#cfc9bd", roughness: 0.92, metalness: 0 });
  private metal = vopsea(culoare(CULOARE_IMPLICITA));
  private soare = new THREE.DirectionalLight("#fffaf0", 2.6);
  private sol: THREE.Mesh;
  private panouri = 0;
  private L = 1;
  private H = 1;

  private constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.6;
    pm.dispose();
    this.soare.castShadow = true;
    this.soare.shadow.mapSize.set(2048, 2048);
    this.soare.shadow.bias = -0.0004;
    this.soare.shadow.normalBias = 0.02;
    const c = this.soare.shadow.camera;
    c.left = c.bottom = -4;
    c.right = c.top = 4;
    c.far = 16;
    this.soare.position.set(-2.4, 5.2, 4.2);
    this.sol = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.22 }));
    this.sol.rotation.x = -Math.PI / 2;
    this.sol.receiveShadow = true;
    this.scene.add(this.soare, this.soare.target, this.sol, this.gard);
  }

  static async porneste(canvas: HTMLCanvasElement) {
    const p = await panouDesfacut(MODEL, LUNGIME, INALTIME);
    const m = new Montaj(canvas);
    m.date = p;
    return m;
  }
  private date!: Awaited<ReturnType<typeof panouDesfacut>>;

  /** Două panouri pe ecran lat, unul pe telefon, ca lamelele să se vadă. */
  private construieste(n: number) {
    if (n === this.panouri) return;
    this.panouri = n;
    this.gard.clear();
    this.piese = [];
    const { rama, lamele, sina, stalp, fundatie, SOCLU, PESTE, H } = this.date;
    const pune = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, 0);
      m.castShadow = m.receiveShadow = true;
      this.gard.add(m);
      return m;
    };
    const total = n * LUNGIME + (n + 1) * stalp.L;
    let x = -total / 2;
    const st = () => {
      pune(stalp.geo, this.beton, x, 0).scale.y = (SOCLU + H + PESTE) / stalp.H;
      x += stalp.L;
    };
    for (let i = 0; i < n; i++) {
      st();
      pune(fundatie.geo, this.beton, x, 0).scale.x = LUNGIME / fundatie.L;
      const tura = i * 0.1; // al doilea panou pornește puțin mai târziu
      const cade = (g: THREE.BufferGeometry, start: number, durata: number) =>
        this.piese.push({ m: pune(g, this.metal, x, SOCLU), y: SOCLU, start: start + tura, durata });
      cade(rama, 0, 0.16);
      lamele.forEach((g, k) => cade(g, 0.1 + (0.52 * k) / lamele.length, 0.18));
      cade(sina, 0.7, 0.18);
      x += LUNGIME;
    }
    st();
    this.L = total;
    this.H = SOCLU + H + PESTE;
  }

  randeaza(w: number, h: number, progres: number, rotire: number) {
    this.construieste(w < 700 ? 1 : 2);
    for (const p of this.piese) {
      const t = usor(lin(progres, p.start, p.durata));
      p.m.visible = t > 0;
      p.m.position.y = p.y + (1 - t) * CADERE;
    }
    this.gard.rotation.y = UNGHI + 0.16 * (1 - progres) + rotire;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const s = this.renderer.getSize(new THREE.Vector2());
    if (s.x !== w || s.y !== h) this.renderer.setSize(w, h, false);
    const cam = this.camera;
    cam.aspect = w / h;
    const tv = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    // Cadrul rămâne același la rotire: încape gardul văzut drept din față.
    const dist = Math.max((this.L * 1.12) / 2 / (tv * cam.aspect), (this.H * 1.5) / 2 / tv) + 0.6;
    const y = this.H * 0.5;
    cam.position.set(0, y + dist * 0.12, dist);
    cam.lookAt(0, y, 0);
    cam.updateProjectionMatrix();
    this.renderer.render(this.scene, cam);
  }

  dispose() {
    this.metal.dispose();
    this.beton.dispose();
    this.renderer.dispose();
  }
}
