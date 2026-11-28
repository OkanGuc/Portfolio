import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * Médaillon 3D : l'avatar sur la face avant, « OG. » au dos.
 * Suit la souris, flotte doucement, se retourne au clic sur le badge.
 * Chargé à la demande (React.lazy) pour ne pas alourdir le premier affichage.
 */

const RADIUS = 1;
const THICKNESS = 0.14;

function cssVar(name, fallback) {
  const value = getComputedStyle(document.body).getPropertyValue(name).trim();
  return value || fallback;
}

// Texture du dos : « OG. » sur fond dégradé, aux couleurs du thème
function makeBackTexture(accent, text, surface, font) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createRadialGradient(size * 0.35, size * 0.3, 0, size / 2, size / 2, size * 0.7);
  gradient.addColorStop(0, surface);
  gradient.addColorStop(1, accent);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // « OG » + point accent, centrés ensemble
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = `700 330px ${font}`;
  const ogWidth = ctx.measureText('OG').width;
  const dotWidth = ctx.measureText('.').width;
  const startX = (size - ogWidth - dotWidth) / 2;
  ctx.fillStyle = text;
  ctx.fillText('OG', startX, size / 2 - 40);
  ctx.fillStyle = accent;
  ctx.fillText('.', startX + ogWidth, size / 2 - 40);

  ctx.textAlign = 'center';
  ctx.fillStyle = text;
  ctx.font = `600 64px ${font}`;
  ctx.fillText('FULL-STACK', size / 2, size / 2 + 190);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Bande lumineuse diagonale. La face n'en affiche qu'une moitié (repeat 0.5),
// ce qui laisse de la marge pour la faire glisser sans sortir de la texture.
function makeGlareTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0.38, 'rgba(255,255,255,0)');
  gradient.addColorStop(0.47, 'rgba(255,255,255,0.9)');
  gradient.addColorStop(0.5, 'rgba(255,255,255,0.4)');
  gradient.addColorStop(0.58, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.repeat.set(0.5, 0.5);
  return texture;
}

export default function AvatarBadge3D({ src, theme, onReady, flipRef }) {
  const hostRef = useRef(null);
  const sceneRef = useRef(null);

  // Mise en place de la scène (une seule fois)
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return; // pas de WebGL : l'image classique reste affichée
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.NeutralToneMapping;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0, 4.65);

    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(2, 3, 4);
    scene.add(key);

    // Pivot : inclinaison souris + flottaison ; badge : retournement
    const pivot = new THREE.Group();
    const badge = new THREE.Group();
    pivot.add(badge);
    scene.add(pivot);

    const metal = new THREE.MeshStandardMaterial({ metalness: 0.9, roughness: 0.28, envMapIntensity: 1.1 });

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(RADIUS, RADIUS, THICKNESS, 128, 1, true), metal);
    rim.rotation.x = Math.PI / 2;
    badge.add(rim);

    const bevelGeometry = new THREE.TorusGeometry(RADIUS, 0.045, 24, 128);
    const frontBevel = new THREE.Mesh(bevelGeometry, metal);
    frontBevel.position.z = THICKNESS / 2;
    const backBevel = new THREE.Mesh(bevelGeometry, metal);
    backBevel.position.z = -THICKNESS / 2;
    badge.add(frontBevel, backBevel);

    const faceGeometry = new THREE.CircleGeometry(RADIUS * 0.98, 128);

    // disposed : ignore le chargement d'une scène déjà démontée (double montage StrictMode)
    let disposed = false;
    const avatarTexture = new THREE.TextureLoader().load(src, () => {
      if (disposed) return;
      render();
      onReady?.();
    });
    avatarTexture.colorSpace = THREE.SRGBColorSpace;
    avatarTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    // Couleurs de l'illustration rendues telles quelles (pas d'éclairage ni de tone mapping)
    const frontMaterial = new THREE.MeshBasicMaterial({ map: avatarTexture, toneMapped: false });
    const front = new THREE.Mesh(faceGeometry, frontMaterial);
    front.position.z = THICKNESS / 2;
    badge.add(front);

    // Reflet brillant par-dessus l'avatar, déplacé selon l'inclinaison
    const glareTexture = makeGlareTexture();
    const glareMaterial = new THREE.MeshBasicMaterial({
      map: glareTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.35,
      toneMapped: false,
    });
    const glare = new THREE.Mesh(faceGeometry, glareMaterial);
    glare.position.z = THICKNESS / 2 + 0.002;
    badge.add(glare);

    const backMaterial = new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: 0.8, envMapIntensity: 0.5 });
    const back = new THREE.Mesh(faceGeometry, backMaterial);
    back.position.z = -THICKNESS / 2;
    back.rotation.y = Math.PI;
    badge.add(back);

    // Anneau en orbite autour du médaillon
    const orbitMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.55 });
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(RADIUS * 1.22, 0.008, 8, 160), orbitMaterial);
    orbit.rotation.set(1.15, 0.35, 0);
    scene.add(orbit);

    const dotMaterial = new THREE.MeshBasicMaterial();
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), dotMaterial);
    orbit.add(dot);

    // État de l'animation
    const pointer = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    const flip = { current: 0, target: 0 };
    let visible = true;
    let frame = 0;
    const start = performance.now();

    function resize() {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      render();
    }

    function render() {
      renderer.render(scene, camera);
    }

    function tick() {
      frame = requestAnimationFrame(tick);
      if (!visible) return;
      const t = (performance.now() - start) / 1000;
      const ease = reduced ? 1 : 0.08;

      tilt.x += (pointer.y * 0.35 - tilt.x) * ease;
      tilt.y += (pointer.x * 0.5 - tilt.y) * ease;
      flip.current += (flip.target - flip.current) * (reduced ? 1 : 0.09);

      const idle = reduced ? 0 : Math.sin(t * 0.6) * 0.12;
      pivot.rotation.set(tilt.x, tilt.y + idle, 0);
      pivot.position.y = reduced ? 0 : Math.sin(t * 1.1) * 0.05;
      badge.rotation.y = flip.current;
      const shift = THREE.MathUtils.clamp(-(tilt.y + idle) * 0.4 + tilt.x * 0.4, -0.24, 0.24);
      glareTexture.offset.set(0.25 + shift, 0.25 + shift);

      if (!reduced) {
        const angle = t * 0.7;
        dot.position.set(Math.cos(angle) * RADIUS * 1.22, Math.sin(angle) * RADIUS * 1.22, 0);
      }
      render();
    }

    function onPointerMove(event) {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    }

    // Retournement déclenché depuis le parent (clic ou clavier sur le badge)
    flipRef.current = () => {
      flip.target += Math.PI;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersectionObserver.observe(host);
    window.addEventListener('pointermove', onPointerMove);

    sceneRef.current = { metal, backMaterial, orbitMaterial, dotMaterial, render };
    resize();
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      flipRef.current = null;
      sceneRef.current = null;
      scene.traverse((object) => {
        if (object.isMesh) object.geometry.dispose();
      });
      [metal, frontMaterial, glareMaterial, backMaterial, orbitMaterial, dotMaterial].forEach((m) => m.dispose());
      avatarTexture.dispose();
      glareTexture.dispose();
      backMaterial.map?.dispose();
      envTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [src, onReady, flipRef]);

  // Couleurs reprises du thème clair / sombre
  // Attend la frame suivante : le ThemeProvider pose data-theme sur <body> après nos effets,
  // et la police doit être chargée avant de dessiner le dos.
  useEffect(() => {
    let cancelled = false;
    const id = requestAnimationFrame(async () => {
      await document.fonts?.ready;
      const s = sceneRef.current;
      if (cancelled || !s) return;
      const accent = cssVar('--accent', '#d35f26');
      const text = cssVar('--text', '#1d1a17');
      const surface = cssVar('--surface', '#ffffff');
      const font = cssVar('--font-display', 'system-ui, sans-serif');

      s.metal.color.set(accent);
      s.orbitMaterial.color.set(accent);
      s.dotMaterial.color.set(accent);
      s.backMaterial.map?.dispose();
      s.backMaterial.map = makeBackTexture(accent, text, surface, font);
      s.backMaterial.needsUpdate = true;
      s.render();
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
    };
  }, [theme]);

  return <div ref={hostRef} className="avatar3d" aria-hidden="true" />;
}
