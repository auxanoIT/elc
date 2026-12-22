import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
export function mountRings(host: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene(),
    camera = new THREE.OrthographicCamera(-2.2, 2.2, 2.15, -2.15, 0.1, 30);
  camera.position.z = 9;
  const generator = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = generator.fromScene(room, 0.04);
  room.dispose();
  generator.dispose();
  scene.environment = env.texture;
  const group = new THREE.Group();
  scene.add(group);
  const geometry = new THREE.TorusGeometry(1, 0.227, 48, 112);
  const materials = [0xff6418, 0xc9d5ed, 0x2263c1].map((color, i) => {
    const material = new THREE.MeshStandardMaterial({
      color,
      metalness: 0.76,
      roughness: 0.33,
    });
    const pivot = new THREE.Group();
    pivot.rotation.z = (i * 2 * Math.PI) / 3;
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.y = 0.92;
    mesh.position.y = 0.68;
    pivot.add(mesh);
    group.add(pivot);
    return material;
  });
  const lamp = new THREE.DirectionalLight(0xfff3de, 2.6);
  lamp.position.set(-3, 5, 4);
  scene.add(lamp);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    visible = false,
    x = 0,
    y = 0;
  function render(t: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    group.rotation.x +=
      ((motion.matches ? 0 : y + 0.13 * Math.sin(t / 2200)) -
        group.rotation.x) *
      0.09;
    group.rotation.y +=
      ((motion.matches ? 0 : x + 0.29 * Math.sin(t / 3200)) -
        group.rotation.y) *
      0.09;
    group.rotation.z = motion.matches ? 0 : 0.15 * Math.sin(t / 3800);
    renderer.render(scene, camera);
    if (!motion.matches) frame = requestAnimationFrame(render);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(render);
  }
  const resize = new ResizeObserver(() => {
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.render(scene, camera);
    refresh();
  });
  resize.observe(host);
  const watch = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    refresh();
  });
  watch.observe(host);
  function move(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const rect = host.getBoundingClientRect();
    x = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
    y = (0.5 - (e.clientY - rect.top) / rect.height) * 0.6;
  }
  function reset() {
    x = y = 0;
  }
  host.append(renderer.domElement);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", reset);
  document.addEventListener("visibilitychange", refresh);
  motion.addEventListener("change", refresh);
  return () => {
    cancelAnimationFrame(frame);
    watch.disconnect();
    resize.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", reset);
    motion.removeEventListener("change", refresh);
    document.removeEventListener("visibilitychange", refresh);
    geometry.dispose();
    materials.forEach((m) => m.dispose());
    env.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
