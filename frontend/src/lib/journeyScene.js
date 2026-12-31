import * as THREE from 'three';

const GOLD = 0xd7b984;
export const STATION_GAP = 60;

// Draws the camera path. `progressRef` holds scroll progress from 0 to 1.
export function createJourneyScene(host, progressRef) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x100f0d);
  scene.fog = new THREE.Fog(0x100f0d, 20, 85);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
  scene.add(new THREE.AmbientLight(0xffffff, 0.45));
  const lamp = new THREE.PointLight(0xffd9a0, 900, 60);
  scene.add(lamp);

  const metal = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.75, roughness: 0.35 });
  const wire = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.45 });
  const outline = (geometry) => new THREE.LineSegments(new THREE.EdgesGeometry(geometry), wire);
  const place = (object, x, y, z) => { object.position.set(x, y, z); scene.add(object); return object; };

  const frame = new THREE.BoxGeometry(22, 14, 0.1);
  for (let z = -8; z > -STATION_GAP * 4.4; z -= 9) {
    place(outline(frame), 0, 0, z).rotation.z = Math.sin(z * 0.02) * 0.25;
  }

  const dustPositions = new Float32Array(2400 * 3).map((_, i) =>
    (i % 3 === 2 ? -Math.random() * STATION_GAP * 4.5 : (Math.random() - 0.5) * 44));
  const dust = new THREE.BufferGeometry();
  dust.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  scene.add(new THREE.Points(dust, new THREE.PointsMaterial({ color: GOLD, size: 0.07 })));

  // Veloce: a gateway of rings the camera flies through.
  const spinners = [0, 1, 2, 3].map((i) => ({
    object: place(new THREE.Mesh(new THREE.TorusGeometry(6 - i * 0.7, 0.16, 12, 90), metal), 0, 0, -STATION_GAP - i * 4),
    axis: 'z',
    speed: (i % 2 ? -1 : 1) * 0.25,
  }));

  // Forge: a core with tools circling it.
  const forge = place(new THREE.Group(), 0, 0, -STATION_GAP * 2);
  forge.add(new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 0), metal), outline(new THREE.IcosahedronGeometry(4.2, 1)));
  for (let i = 0; i < 6; i += 1) {
    const tool = new THREE.Mesh(new THREE.OctahedronGeometry(0.6), metal);
    tool.position.set(Math.cos(i * Math.PI / 3) * 5.6, Math.sin(i * Math.PI / 3) * 5.6, 0);
    forge.add(tool);
  }

  // Studio: stacked pages.
  const studio = place(new THREE.Group(), 0, 0, -STATION_GAP * 3);
  for (let i = 0; i < 7; i += 1) {
    const page = new THREE.Mesh(new THREE.BoxGeometry(6, 0.18, 4), metal);
    page.position.y = i * 0.85 - 2.5;
    page.rotation.y = i * 0.18;
    studio.add(page);
  }

  // Growth: a rising spiral of bars.
  const growth = place(new THREE.Group(), 0, 0, -STATION_GAP * 4);
  for (let i = 0; i < 16; i += 1) {
    const height = 0.6 + i * 0.4;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.55, height, 0.55), metal);
    bar.position.set(Math.cos(i * 0.55) * 3.4, height / 2 - 3, Math.sin(i * 0.55) * 3.4);
    growth.add(bar);
  }
  spinners.push({ object: forge, axis: 'z', speed: 0.3 }, { object: studio, axis: 'y', speed: 0.3 }, { object: growth, axis: 'y', speed: 0.35 });

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = host;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    // Beside the text on wide screens, above it on tall ones.
    const narrow = width < height;
    [forge, studio, growth].forEach((station) => {
      station.position.x = narrow ? 0 : 5;
      station.position.y = narrow ? 3.5 : 0;
    });
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(host);

  const clock = new THREE.Clock();
  let progress = progressRef.current;
  const tick = () => {
    const delta = Math.min(clock.getDelta(), 0.05);
    progress += (progressRef.current - progress) * Math.min(1, delta * 5);
    // The camera stops short of each station, so the object sits in front of it.
    camera.position.set(Math.sin(progress * Math.PI * 4) * 1.2, 0.3, 14 - progress * STATION_GAP * 4);
    lamp.position.set(-4, 6, camera.position.z - 8);
    spinners.forEach(({ object, axis, speed }) => { object.rotation[axis] += speed * delta; });
    renderer.render(scene, camera);
  };

  // Only animate while the journey is on screen.
  const visibility = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? tick : null));
  visibility.observe(host);

  return () => {
    renderer.setAnimationLoop(null);
    visibility.disconnect();
    observer.disconnect();
    scene.traverse((object) => object.geometry?.dispose());
    metal.dispose();
    wire.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
