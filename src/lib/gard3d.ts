// Gardul în 3D, văzut din față, construit din modelele Metallic Group și din cotele omului.
// Se încarcă doar în browser, la cerere (import dinamic), ca restul site-ului să rămână ușor.
//
// Modelele (public/models/gard) au câte un panou de 1,80 × ~1,20 m. Pentru alte cote:
// - lungimea: piesele lungi (lamelele, șinele) se întind pe orizontală, cele mici doar se mută;
// - înălțimea: NU întindem panoul (s-ar deforma lamelele); adăugăm sau scoatem lamele la pasul
//   real al modelului, ca MX 15, MX 25 și MX 60 să arate cum sunt.

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { cm, type Culoare, type Panou } from "@/lib/gard";

const FISIERE = ["mx15", "mx25", "mx60", "mc75", "mc105", "stalp", "fundatie"] as const;
/** Înălțimea soclului pe care stă panoul, în metri (din modelul „fundatie”). */
let SOCLU = 0.38;
/** Cât iese stâlpul peste panou. */
const PESTE = 0.06;
export const MAX_PANOURI_3D = 30;

type Piesa = { geo: THREE.BufferGeometry; box: THREE.Box3 };
type Sablon = {
  piese: Piesa[];
  L0: number;
  H0: number;
  /** Pasul lamelelor; 0 dacă modelul nu are lamele care se repetă. */
  pas: number;
  /** Linia (între două lamele) la care se adaugă sau se scot lamele. */
  taietura: number;
  /** Câte lamele sunt sub tăietură: nu scoatem mai multe. */
  subTaietura: number;
};
type Bloc = { geo: THREE.BufferGeometry; L: number; H: number; A: number };

let incarcare: Promise<{ sabloane: Map<string, Sablon>; stalp: Bloc; fundatie: Bloc; randuri: Bloc }> | null = null;

/** Încarcă o singură dată toate modelele; apelurile următoare primesc aceeași promisiune. */
export function incarca() {
  incarcare ??= (async () => {
    const L = new GLTFLoader();
    L.setMeshoptDecoder(MeshoptDecoder);
    const scene = await Promise.all(FISIERE.map((f) => L.loadAsync(`/models/gard/${f}.glb`).then((g) => g.scene)));
    const sabloane = new Map<string, Sablon>();
    FISIERE.slice(0, 5).forEach((f, i) => sabloane.set(f, sablon(piese(scene[i]!))));
    const stalp = bloc(piese(scene[5]!));
    const { fundatie, randuri } = soclu(piese(scene[6]!));
    SOCLU = fundatie.H;
    return { sabloane, stalp, fundatie, randuri };
  })();
  incarcare.catch(() => (incarcare = null));
  return incarcare;
}

const profile = new Map<string, Promise<Sablon>>();
/** Modelele DUO au nevoie de fișierul lor doar la vederea din profil; din față arată ca modelul cu o față. */
function sablonProfil(model: string): Promise<Sablon> {
  let p = profile.get(model);
  if (!p) {
    p = model.endsWith("-duo")
      ? new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(`/models/gard/${model}.glb`).then((g) => sablon(piese(g.scene)))
      : incarca().then(({ sabloane }) => sabloane.get(model)!);
    p.catch(() => profile.delete(model));
    profile.set(model, p);
  }
  return p;
}

/** Piesele unui model, cu transformările aplicate, mutate ca să înceapă din (0, 0) și centrate în adâncime. */
function piese(root: THREE.Object3D): Piesa[] {
  root.updateMatrixWorld(true);
  const lista: THREE.BufferGeometry[] = [];
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    let g = m.geometry.clone();
    for (const nume of Object.keys(g.attributes)) if (nume !== "position" && nume !== "normal") g.deleteAttribute(nume);
    // Modelele comprimate țin pozițiile ca numere întregi normalizate; le trecem în float înainte de
    // transformare, altfel valorile se taie la ±1 m.
    for (const nume of ["position", "normal"]) {
      const at = g.getAttribute(nume) as THREE.BufferAttribute | undefined;
      if (!at || (at.array instanceof Float32Array && !at.normalized)) continue;
      const f = new Float32Array(at.count * 3);
      for (let i = 0; i < at.count; i++) {
        f[i * 3] = at.getX(i);
        f[i * 3 + 1] = at.getY(i);
        f[i * 3 + 2] = at.getZ(i);
      }
      g.setAttribute(nume, new THREE.BufferAttribute(f, 3));
    }
    g.applyMatrix4(m.matrixWorld);
    g = g.index ? g.toNonIndexed() : g;
    if (!g.attributes["normal"]) g.computeVertexNormals();
    else g.normalizeNormals();
    lista.push(g);
  });
  const tot = new THREE.Box3();
  lista.forEach((g) => {
    g.computeBoundingBox();
    tot.union(g.boundingBox!);
  });
  const c = tot.getCenter(new THREE.Vector3());
  return lista.map((g) => {
    g.translate(-tot.min.x, -tot.min.y, -c.z);
    g.computeBoundingBox();
    return { geo: g, box: g.boundingBox!.clone() };
  });
}

function bloc(p: Piesa[]): Bloc {
  const geo = mergeGeometries(p.map((x) => x.geo))!;
  geo.computeBoundingBox();
  const s = geo.boundingBox!.getSize(new THREE.Vector3());
  return { geo, L: s.x, H: s.y, A: s.z };
}

/**
 * Soclul: rândurile de boltari și capacul de deasupra. În model capacul nu ajunge până la stâlpi, așa că
 * îl întindem; rândurile rămân și separat, ca soclul să crească la panourile mai scunde.
 */
function soclu(p: Piesa[]) {
  const eCapac = (x: Piesa) => x.box.min.y > 0.3;
  const randuri = bloc(p.filter((x) => !eCapac(x)));
  const capac = bloc(p.filter(eCapac));
  const b = capac.geo.boundingBox!;
  capac.geo.translate(-b.min.x, 0, 0);
  capac.geo.scale(randuri.L / capac.L, 1, 1);
  const geo = mergeGeometries([randuri.geo, capac.geo])!;
  geo.computeBoundingBox();
  const s = geo.boundingBox!.getSize(new THREE.Vector3());
  return { randuri, fundatie: { geo, L: s.x, H: s.y, A: s.z } };
}

const centruY = (b: THREE.Box3) => (b.min.y + b.max.y) / 2;
const inaltime = (b: THREE.Box3) => b.max.y - b.min.y;
const latime = (b: THREE.Box3) => b.max.x - b.min.x;

/** Găsește lamelele (piese lungi, la fel de înalte, care se repetă) și pasul lor. */
function sablon(p: Piesa[]): Sablon {
  const tot = new THREE.Box3();
  p.forEach((x) => tot.union(x.box));
  const L0 = tot.max.x;
  const H0 = tot.max.y;
  const lungi = p.filter((x) => latime(x.box) > 0.7 * L0 && inaltime(x.box) < 0.3 * H0);
  const grupe = new Map<number, Piesa[]>();
  for (const x of lungi) {
    const k = Math.round(inaltime(x.box) * 200); // grupe de 5 mm
    grupe.set(k, [...(grupe.get(k) ?? []), x]);
  }
  const lamele = [...grupe.values()].sort((a, b) => b.length - a.length)[0] ?? [];
  const y = lamele.map((x) => centruY(x.box)).sort((a, b) => a - b);
  const pasi = y.slice(1).map((v, i) => v - y[i]!).filter((d) => d > 0.005).sort((a, b) => a - b);
  const pas = lamele.length >= 3 && pasi.length ? pasi[Math.floor(pasi.length / 2)]! : 0;
  const mijloc = y.length ? y.reduce((a, b) => (Math.abs(b - H0 / 2) < Math.abs(a - H0 / 2) ? b : a)) : H0 / 2;
  const taietura = mijloc + pas / 2;
  return { piese: p, L0, H0, pas, taietura, subTaietura: y.filter((v) => v < taietura).length };
}

const panouriCache = new Map<string, { geo: THREE.BufferGeometry; H: number }>();

/** Piesele unui panou la lungimea și înălțimea cerute (metri), de la șablonul modelului. */
function piesePanou(s: Sablon, L: number, H: number) {
  let K = s.pas ? Math.round((H - s.H0) / s.pas) : 0;
  K = Math.max(K, -(s.subTaietura - 1));
  const Hn = s.pas ? s.H0 + K * s.pas : H;
  const sx = L / s.L0;
  const out: THREE.BufferGeometry[] = [];
  const pune = (x: Piesa, dy: number) => {
    const g = x.geo.clone();
    const m = new THREE.Matrix4();
    if (inaltime(x.box) > 0.5 * s.H0) {
      // Rama verticală: își păstrează grosimea, se lungește pe înălțime.
      const cx = (x.box.min.x + x.box.max.x) / 2;
      m.makeTranslation(cx * sx - cx, 0, 0).multiply(new THREE.Matrix4().makeScale(1, Hn / s.H0, 1));
    } else if (latime(x.box) > 0.5 * s.L0) {
      m.makeTranslation(0, dy, 0).multiply(new THREE.Matrix4().makeScale(sx, 1, 1));
    } else {
      const cx = (x.box.min.x + x.box.max.x) / 2;
      m.makeTranslation(cx * sx - cx, dy, 0);
    }
    g.applyMatrix4(m);
    out.push(g);
  };
  for (const x of s.piese) {
    const cy = centruY(x.box);
    if (inaltime(x.box) > 0.5 * s.H0) pune(x, 0);
    else if (cy >= s.taietura) pune(x, K * s.pas);
    else if (K < 0 && cy >= s.taietura + K * s.pas) continue; // lamelele scoase
    else {
      pune(x, 0);
      // Felia de un pas de sub tăietură se repetă de K ori.
      if (K > 0 && cy >= s.taietura - s.pas) for (let k = 1; k <= K; k++) pune(x, k * s.pas);
    }
  }
  return { out, H: Hn };
}

/** Un panou la lungimea și înălțimea cerute (metri), ca o singură geometrie. */
function panou(familie: string, s: Sablon, L: number, H: number) {
  const cheie = `${familie}|${L.toFixed(3)}|${H.toFixed(3)}`;
  const gata = panouriCache.get(cheie);
  if (gata) return gata;
  const { out, H: Hn } = piesePanou(s, L, H);
  const geo = mergeGeometries(out)!;
  out.forEach((g) => g.dispose());
  const rez = { geo, H: Hn };
  if (panouriCache.size > 60) panouriCache.clear();
  panouriCache.set(cheie, rez);
  return rez;
}

/** Panoul desfăcut pentru montajul animat: rama, lamelele de jos în sus și șina de sus. */
export async function panouDesfacut(familie: string, L: number, H: number) {
  const { sabloane, stalp, fundatie } = await incarca();
  const { out, H: Hn } = piesePanou(sabloane.get(familie)!, L, H);
  const rama: THREE.BufferGeometry[] = [];
  const sina: THREE.BufferGeometry[] = [];
  const mici: { g: THREE.BufferGeometry; y: number }[] = [];
  const lamele: { y: number; g: THREE.BufferGeometry[] }[] = [];
  for (const g of out) {
    g.computeBoundingBox();
    const b = g.boundingBox!;
    if (inaltime(b) > 0.5 * Hn) rama.push(g);
    else if (b.max.y > Hn - 0.03) sina.push(g);
    else if (latime(b) > 0.5 * L) lamele.push({ y: centruY(b), g: [g] });
    else mici.push({ g, y: centruY(b) });
  }
  lamele.sort((a, b) => a.y - b.y);
  // Șuruburile și capetele merg cu lamela lor.
  for (const m of mici) lamele.reduce((a, b) => (Math.abs(b.y - m.y) < Math.abs(a.y - m.y) ? b : a)).g.push(m.g);
  const uneste = (l: THREE.BufferGeometry[]) => mergeGeometries(l)!;
  return { rama: uneste(rama), lamele: lamele.map((l) => uneste(l.g)), sina: uneste(sina), H: Hn, stalp, fundatie, SOCLU, PESTE };
}

/** Vopseaua: culoarea RAL aleasă, cu luciul finisajului; imprimeurile lemn primesc fibră. */
export function vopsea(c: Culoare) {
  const FIN: Record<Culoare["finisaj"], [number, number]> = {
    mat: [0.25, 0.62],
    lucios: [0.3, 0.28],
    briliant: [0.55, 0.32],
    lemn: [0.05, 0.7],
  };
  const [metalness, roughness] = FIN[c.finisaj];
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(c.hex), metalness, roughness });
  if (c.lemn) {
    const cv = document.createElement("canvas");
    cv.width = 512;
    cv.height = 64;
    const x = cv.getContext("2d")!;
    x.fillStyle = "#fff";
    x.fillRect(0, 0, 512, 64);
    for (let i = 0; i < 90; i++) {
      x.strokeStyle = `rgba(0,0,0,${0.05 + Math.random() * 0.12})`;
      x.lineWidth = 0.5 + Math.random() * 1.6;
      const y = Math.random() * 64;
      x.beginPath();
      x.moveTo(0, y);
      x.bezierCurveTo(170, y + Math.random() * 6 - 3, 340, y + Math.random() * 6 - 3, 512, y + Math.random() * 4 - 2);
      x.stroke();
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    mat.map = t;
    // Geometria nu are coordonate de textură: le punem din poziție, pe orizontală.
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vLemn;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLemn = vec2(position.x * 0.6, position.y * 3.0);");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vLemn;")
        .replace("#include <map_fragment>", "diffuseColor *= texture2D(map, vLemn);");
    };
  }
  return mat;
}

export type Vedere = { familie: string; culoare: Culoare; elemente: Panou[]; maxPanouri?: number };
export type Cota = { x1: number; x2: number; y: number; text: string };

/** O scenă cu gardul văzut din față, randată pe un canvas. */
export class Scena {
  readonly renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(18, 1, 0.1, 400);
  private gard = new THREE.Group();
  private soare: THREE.DirectionalLight;
  private sol: THREE.Mesh;
  private beton = new THREE.MeshStandardMaterial({ color: "#cdc8be", roughness: 0.92, metalness: 0, clippingPlanes: [new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)] });
  private material: THREE.MeshStandardMaterial | null = null;
  private cote3d: { x1: number; x2: number; y: number; text: string }[] = [];

  constructor(canvas: HTMLCanvasElement | OffscreenCanvas, opt: { fundal?: string; pastreaza?: boolean } = {}) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: !opt.fundal, preserveDrawingBuffer: opt.pastreaza ?? false });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.localClippingEnabled = true;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (opt.fundal) this.scene.background = new THREE.Color(opt.fundal);
    const pm = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.55;
    pm.dispose();
    // Lumina vine de sus, din stânga-față: scoate în evidență forma lamelelor.
    this.soare = new THREE.DirectionalLight("#fffaf0", 2.4);
    this.soare.castShadow = true;
    this.soare.shadow.mapSize.set(2048, 2048);
    this.soare.shadow.bias = -0.0004;
    this.soare.shadow.normalBias = 0.02;
    this.scene.add(this.soare, this.soare.target);
    this.sol = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.2 }));
    this.sol.rotation.x = -Math.PI / 2;
    this.sol.receiveShadow = true;
    this.scene.add(this.sol, this.gard);
  }

  /** Construiește gardul; întoarce false dacă nu e nimic de arătat. */
  async seteaza(v: Vedere) {
    const { sabloane, stalp, fundatie, randuri } = await incarca();
    const s = sabloane.get(v.familie) ?? sabloane.get("mx25")!;
    this.gard.clear();
    this.material?.map?.dispose();
    this.material?.dispose();
    this.material = vopsea(v.culoare);
    this.cote3d = [];
    const max = v.maxPanouri ?? MAX_PANOURI_3D;
    let x = 0;
    let n = 0;
    // Panourile sunt aliniate sus, cum se montează; diferența de înălțime rămâne jos, în soclu.
    const inalte: number[] = [];
    for (const e of v.elemente) {
      if (inalte.length >= max) break;
      const h = panou(v.familie, s, e.lungime, e.inaltime).H;
      for (let k = 0; k < e.bucati && inalte.length < max; k++) inalte.push(h);
    }
    const hMax = Math.max(0, ...inalte);
    const sus = SOCLU + hMax;
    const stalpLa = () => {
      const m = new THREE.Mesh(stalp.geo, this.beton);
      m.scale.y = (sus + PESTE) / stalp.H;
      m.position.set(x, 0, 0);
      m.castShadow = m.receiveShadow = true;
      this.gard.add(m);
      x += stalp.L;
    };
    for (const e of v.elemente) {
      const x1 = x + stalp.L;
      for (let k = 0; k < e.bucati && n < max; k++, n++) {
        const p = panou(v.familie, s, e.lungime, e.inaltime);
        stalpLa();
        const jos = sus - p.H;
        const f = new THREE.Mesh(fundatie.geo, this.beton);
        f.scale.x = e.lungime / fundatie.L;
        f.position.set(x, jos - fundatie.H, 0);
        f.castShadow = f.receiveShadow = true;
        const m = new THREE.Mesh(p.geo, this.material);
        m.position.set(x, jos, 0);
        m.castShadow = m.receiveShadow = true;
        this.gard.add(f, m);
        // Sub un panou mai scund mai vin rânduri de boltari, la mărimea lor; ce trece de sol e tăiat.
        for (let y = jos - fundatie.H; y > 0.005; y -= randuri.H) {
          const b = new THREE.Mesh(randuri.geo, this.beton);
          b.scale.x = e.lungime / randuri.L;
          b.position.set(x, y - randuri.H, 0);
          b.castShadow = b.receiveShadow = true;
          this.gard.add(b);
        }
        x += e.lungime;
      }
      if (x > x1) this.cote3d.push({ x1, x2: x, y: sus + PESTE, text: `${e.bucati > 1 ? `${e.bucati} × ` : ""}${cm(e.lungime)} × ${cm(e.inaltime)} cm` });
      if (n >= max) break;
    }
    if (!n) return false;
    stalpLa();
    return true;
  }

  /**
   * O bucată de panou văzută din profil, fără rama din capăt: se vede forma lamelei, distanța dintre
   * lamele și, la DUO, a doua față. Toate modelele sunt la aceeași scară, ca să se poată compara.
   */
  async seteazaProfil(model: string, culoare: Culoare) {
    const s = await sablonProfil(model);
    this.gard.clear();
    this.material?.map?.dispose();
    this.material?.dispose();
    this.material = vopsea(culoare);
    this.material.side = THREE.DoubleSide;
    this.cote3d = [];
    const L = 1.1;
    const out: THREE.BufferGeometry[] = [];
    for (const x of s.piese) {
      if (latime(x.box) < 0.5 * s.L0) continue; // rama verticală și șuruburile
      const g = x.geo.clone();
      g.applyMatrix4(new THREE.Matrix4().makeScale(L / s.L0, 1, 1));
      out.push(g);
    }
    const geo = mergeGeometries(out)!;
    out.forEach((g) => g.dispose());
    geo.translate(-L, -s.H0, 0); // capătul tăiat e în x = 0
    this.gard.add(new THREE.Mesh(geo, this.material));
  }

  /** Randează bucata din profil: camera stă aproape de capătul panoului, puțin spre față. */
  randeazaProfil(w: number, h: number, unghi = 56, inaltScena = 0.36) {
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h, false);
    const cam = this.camera;
    cam.aspect = w / h;
    const dist = inaltScena / 2 / Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2);
    const a = THREE.MathUtils.degToRad(unghi);
    const y = -inaltScena * 0.42;
    // Capătul tăiat stă în dreapta cadrului, fața gardului pleacă spre stânga.
    const x = -0.13;
    cam.position.set(x + Math.sin(a) * dist, y + dist * 0.14, Math.cos(a) * dist);
    cam.lookAt(x, y, 0);
    cam.near = dist / 20;
    cam.far = dist * 4;
    cam.updateProjectionMatrix();
    this.soare.position.set(1.2, 2.2, 2.6);
    this.soare.target.position.set(0, y, 0);
    this.sol.visible = false;
    this.renderer.render(this.scene, cam);
    this.sol.visible = true;
  }

  /** Încadrează gardul în cadru, din față, și randează; întoarce cotele în pixeli CSS. */
  randeaza(w: number, h: number, dpr = 1, margine = 0.08, locCote = true): Cota[] {
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    const box = new THREE.Box3().setFromObject(this.gard);
    box.min.y = Math.max(0, box.min.y); // boltarii tăiați la sol nu contează la încadrare
    const size = box.getSize(new THREE.Vector3());
    const c = box.getCenter(new THREE.Vector3());
    const cam = this.camera;
    cam.aspect = w / h;
    const vfov = THREE.MathUtils.degToRad(cam.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * cam.aspect);
    // Loc deasupra pentru cote.
    const sus = locCote ? 0.35 : 0;
    const inaltScena = size.y + sus;
    const dist = Math.max(size.x / 2 / Math.tan(hfov / 2), inaltScena / 2 / Math.tan(vfov / 2)) * (1 + margine) + size.z;
    cam.position.set(c.x, c.y + sus / 3, c.z + dist);
    cam.lookAt(c.x, c.y + sus / 3, c.z);
    cam.near = dist / 20;
    cam.far = dist * 4;
    cam.updateProjectionMatrix();
    // Soarele și umbra urmăresc gardul.
    const r = Math.max(size.x, size.y) * 0.6 + 2;
    this.soare.position.set(c.x - r * 0.25, size.y + r * 1.2, c.z + r * 0.8);
    this.soare.target.position.copy(c);
    const sc = this.soare.shadow.camera;
    sc.left = -r * 1.2;
    sc.right = r * 1.2;
    sc.top = r * 1.2;
    sc.bottom = -r * 1.2;
    sc.near = 0.1;
    sc.far = r * 6;
    sc.updateProjectionMatrix();
    this.sol.scale.set(size.x + 20, 20, 1);
    this.sol.position.set(c.x, 0.001, c.z);
    this.renderer.render(this.scene, cam);
    const ecran = (px: number, py: number) => {
      const v = new THREE.Vector3(px, py, box.max.z).project(cam);
      return { x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h };
    };
    return this.cote3d.map((k) => {
      const a = ecran(k.x1, k.y);
      const b = ecran(k.x2, k.y);
      return { x1: a.x, x2: b.x, y: a.y, text: k.text };
    });
  }

  dispose() {
    this.gard.clear();
    this.material?.dispose();
    this.beton.dispose();
    this.renderer.dispose();
  }
}

/** Ce se randează pentru PDF: un gard văzut din față sau o bucată de panou văzută din profil. */
export type CerereImagine = { w: number; h: number } & (Vedere | { profil: string; culoare: Culoare });

/** Imagini JPEG pentru oferta PDF. */
export async function imagini(cereri: CerereImagine[], fundal = "#ece8e1") {
  const cv = document.createElement("canvas");
  const sc = new Scena(cv, { fundal, pastreaza: true });
  try {
    const rez: Uint8Array[] = [];
    for (const c of cereri) {
      if ("profil" in c) {
        await sc.seteazaProfil(c.profil, c.culoare);
        sc.randeazaProfil(c.w, c.h);
      } else {
        await sc.seteaza(c);
        sc.randeaza(c.w, c.h, 1, 0.07, false);
      }
      const blob = await new Promise<Blob | null>((ok) => cv.toBlob(ok, "image/jpeg", 0.9));
      if (!blob) throw new Error("Imaginea 3D nu s-a putut face");
      rez.push(new Uint8Array(await blob.arrayBuffer()));
    }
    return rez;
  } finally {
    sc.dispose();
  }
}
