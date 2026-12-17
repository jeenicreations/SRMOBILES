import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type PhoneFacing = 'front' | 'back';

interface PhoneShowcase3DProps {
  facing: PhoneFacing;
  onFacingChange: (facing: PhoneFacing) => void;
  onReady: () => void;
  onError: () => void;
  viewerLabel: string;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createWallpaperTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Deep midnight base
    const grad = ctx.createLinearGradient(0, 0, 512, 1024);
    grad.addColorStop(0, '#0E1B36');
    grad.addColorStop(0.48, '#1B3F9E');
    grad.addColorStop(1, '#080E1B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Soft abstract orbital light ribbons
    const glow1 = ctx.createRadialGradient(350, 340, 20, 350, 340, 290);
    glow1.addColorStop(0, 'rgba(130, 174, 255, 0.55)');
    glow1.addColorStop(0.55, 'rgba(33, 77, 206, 0.22)');
    glow1.addColorStop(1, 'rgba(11, 20, 36, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, 512, 1024);

    const glow2 = ctx.createRadialGradient(130, 720, 10, 130, 720, 260);
    glow2.addColorStop(0, 'rgba(194, 202, 214, 0.26)');
    glow2.addColorStop(1, 'rgba(11, 20, 36, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, 512, 1024);

    // Subtle geometric arc echoing the clock tower motif
    ctx.strokeStyle = 'rgba(246, 247, 250, 0.16)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(256, 520, 175, Math.PI * 0.9, Math.PI * 2.1);
    ctx.stroke();

    // Minimalist lock-screen time readout
    ctx.fillStyle = 'rgba(246, 247, 250, 0.92)';
    ctx.font = '600 84px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('10:12', 256, 248);

    // Home indicator bar
    ctx.fillStyle = 'rgba(246, 247, 250, 0.55)';
    ctx.beginPath();
    ctx.roundRect(186, 976, 140, 8, 4);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const BACK_DEFAULT_Y = Math.PI + 0.34;
const BACK_INTRO_START_Y = Math.PI + 0.68;
const FRONT_DEFAULT_Y = -0.18;

const PhoneShowcase3D: React.FC<PhoneShowcase3DProps> = ({
  facing,
  onFacingChange,
  onReady,
  onError,
  viewerLabel,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const targetRotYRef = useRef<number>(BACK_DEFAULT_Y);
  const currentRotYRef = useRef<number>(BACK_INTRO_START_Y);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartRotYRef = useRef(BACK_DEFAULT_Y);
  const isVisibleRef = useRef(true);
  const requestRenderRef = useRef<() => void>(() => {});
  const [cursorGrabbing, setCursorGrabbing] = useState(false);

  // Sync button-driven Front / Back target rotation
  useEffect(() => {
    const target = facing === 'front' ? FRONT_DEFAULT_Y : BACK_DEFAULT_Y;
    // Pick nearest equivalent angle so rotation feels natural
    const current = currentRotYRef.current;
    const twoPi = Math.PI * 2;
    let diff = ((target - current + Math.PI) % twoPi) - Math.PI;
    if (diff < -Math.PI) diff += twoPi;
    targetRotYRef.current = current + diff;
    requestRenderRef.current();
  }, [facing]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId: number | null = null;
    let disposed = false;
    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];
    let envRT: THREE.WebGLRenderTarget | null = null;

    try {
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 420;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 30);
      camera.position.set(0, 0.08, 4.95);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();
      pmrem.dispose();

      // Studio lighting: crisp key, gentle fill, subtle sapphire rim
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
      keyLight.position.set(2.8, 3.6, 4.2);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xd9e3f5, 0.75);
      fillLight.position.set(-3.2, 1.1, 2.5);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0x6d96ff, 0.65);
      rimLight.position.set(-1.5, 2.5, -3.5);
      scene.add(rimLight);

      // Build unbranded handset group
      const phoneGroup = new THREE.Group();
      phoneGroup.rotation.x = 0.06;
      phoneGroup.rotation.z = -0.035;
      phoneGroup.rotation.y = currentRotYRef.current;
      scene.add(phoneGroup);

      // 1. Brushed silver titanium frame
      const frameShape = createRoundedRectShape(1.16, 2.34, 0.18);
      const frameGeo = new THREE.ExtrudeGeometry(frameShape, {
        depth: 0.095,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.016,
        bevelSegments: 4,
        curveSegments: 24,
      });
      frameGeo.center();
      disposableGeometries.push(frameGeo);

      const metalMat = new THREE.MeshStandardMaterial({
        color: 0xc2cad6,
        metalness: 0.88,
        roughness: 0.24,
      });
      disposableMaterials.push(metalMat);
      phoneGroup.add(new THREE.Mesh(frameGeo, metalMat));

      // 2. Front screen glass + subtle abstract wallpaper
      const wallpaperTex = createWallpaperTexture();
      disposableTextures.push(wallpaperTex);

      const screenBezelShape = createRoundedRectShape(1.11, 2.29, 0.155);
      const screenBezelGeo = new THREE.ShapeGeometry(screenBezelShape, 20);
      disposableGeometries.push(screenBezelGeo);
      const bezelMat = new THREE.MeshStandardMaterial({
        color: 0x070b14,
        metalness: 0.1,
        roughness: 0.15,
      });
      disposableMaterials.push(bezelMat);
      const bezelMesh = new THREE.Mesh(screenBezelGeo, bezelMat);
      bezelMesh.position.z = 0.0665;
      phoneGroup.add(bezelMesh);

      const displayShape = createRoundedRectShape(1.045, 2.22, 0.13);
      const displayGeo = new THREE.ShapeGeometry(displayShape, 20);
      // Normalize UVs to 0..1 across the screen shape
      const posAttr = displayGeo.attributes.position;
      const uvs = new Float32Array(posAttr.count * 2);
      for (let i = 0; i < posAttr.count; i += 1) {
        uvs[i * 2] = (posAttr.getX(i) + 1.045 / 2) / 1.045;
        uvs[i * 2 + 1] = (posAttr.getY(i) + 2.22 / 2) / 2.22;
      }
      displayGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      disposableGeometries.push(displayGeo);

      const displayMat = new THREE.MeshPhysicalMaterial({
        map: wallpaperTex,
        emissive: new THREE.Color(0x132656),
        emissiveMap: wallpaperTex,
        emissiveIntensity: 0.38,
        roughness: 0.12,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      });
      disposableMaterials.push(displayMat);
      const displayMesh = new THREE.Mesh(displayGeo, displayMat);
      displayMesh.position.z = 0.068;
      phoneGroup.add(displayMesh);

      // Front camera pill
      const pillGeo = new THREE.CapsuleGeometry(0.018, 0.12, 4, 12);
      disposableGeometries.push(pillGeo);
      const pillMesh = new THREE.Mesh(pillGeo, bezelMat);
      pillMesh.rotation.z = Math.PI / 2;
      pillMesh.position.set(0, 1.01, 0.0695);
      phoneGroup.add(pillMesh);

      // 3. Rear frosted midnight-blue glass
      const backShape = createRoundedRectShape(1.11, 2.29, 0.155);
      const backGeo = new THREE.ShapeGeometry(backShape, 20);
      disposableGeometries.push(backGeo);
      const backGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x0f1b30,
        metalness: 0.18,
        roughness: 0.32,
        clearcoat: 0.72,
        clearcoatRoughness: 0.18,
      });
      disposableMaterials.push(backGlassMat);
      const backMesh = new THREE.Mesh(backGeo, backGlassMat);
      backMesh.rotation.y = Math.PI;
      backMesh.position.z = -0.0665;
      phoneGroup.add(backMesh);

      // 4. Camera plateau (rear)
      const islandShape = createRoundedRectShape(0.49, 0.51, 0.11);
      const islandGeo = new THREE.ExtrudeGeometry(islandShape, {
        depth: 0.022,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 3,
      });
      disposableGeometries.push(islandGeo);
      const islandMat = new THREE.MeshPhysicalMaterial({
        color: 0x15243e,
        metalness: 0.35,
        roughness: 0.2,
        clearcoat: 0.9,
      });
      disposableMaterials.push(islandMat);
      const islandMesh = new THREE.Mesh(islandGeo, islandMat);
      islandMesh.rotation.y = Math.PI;
      islandMesh.position.set(0.24, 0.79, -0.068);
      phoneGroup.add(islandMesh);

      // 3 Camera lens rings
      const outerRingGeo = new THREE.CylinderGeometry(0.088, 0.092, 0.022, 32);
      const lensCoreGeo = new THREE.CylinderGeometry(0.062, 0.062, 0.025, 32);
      const lensGlassGeo = new THREE.SphereGeometry(0.056, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.45);
      disposableGeometries.push(outerRingGeo, lensCoreGeo, lensGlassGeo);

      const lensHousingMat = new THREE.MeshStandardMaterial({
        color: 0x0a0e18,
        metalness: 0.5,
        roughness: 0.25,
      });
      const lensOpticMat = new THREE.MeshPhysicalMaterial({
        color: 0x1a3878,
        metalness: 0.2,
        roughness: 0.06,
        clearcoat: 1.0,
      });
      disposableMaterials.push(lensHousingMat, lensOpticMat);

      const lensCoords: [number, number][] = [
        [0.34, 0.9],
        [0.34, 0.68],
        [0.14, 0.79],
      ];
      for (const [lx, ly] of lensCoords) {
        const ring = new THREE.Mesh(outerRingGeo, metalMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(lx, ly, -0.098);
        phoneGroup.add(ring);

        const core = new THREE.Mesh(lensCoreGeo, lensHousingMat);
        core.rotation.x = -Math.PI / 2;
        core.position.set(lx, ly, -0.1);
        phoneGroup.add(core);

        const optic = new THREE.Mesh(lensGlassGeo, lensOpticMat);
        optic.rotation.x = -Math.PI / 2;
        optic.position.set(lx, ly, -0.106);
        phoneGroup.add(optic);
      }

      // Flash + sensor
      const flashGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.012, 20);
      const flashMat = new THREE.MeshStandardMaterial({
        color: 0xf4e8c8,
        roughness: 0.3,
        metalness: 0.1,
      });
      disposableGeometries.push(flashGeo);
      disposableMaterials.push(flashMat);
      const flash = new THREE.Mesh(flashGeo, flashMat);
      flash.rotation.x = -Math.PI / 2;
      flash.position.set(0.14, 0.93, -0.092);
      phoneGroup.add(flash);

      const sensor = new THREE.Mesh(flashGeo, lensHousingMat);
      sensor.scale.set(0.85, 1, 0.85);
      sensor.rotation.x = -Math.PI / 2;
      sensor.position.set(0.14, 0.65, -0.092);
      phoneGroup.add(sensor);

      // 5. Side buttons (power + volume)
      const btnGeo = new THREE.BoxGeometry(0.024, 0.2, 0.036);
      const volGeo = new THREE.BoxGeometry(0.024, 0.15, 0.036);
      disposableGeometries.push(btnGeo, volGeo);

      const powerBtn = new THREE.Mesh(btnGeo, metalMat);
      powerBtn.position.set(0.602, 0.36, 0);
      phoneGroup.add(powerBtn);

      const volUp = new THREE.Mesh(volGeo, metalMat);
      volUp.position.set(-0.602, 0.44, 0);
      phoneGroup.add(volUp);

      const volDown = new THREE.Mesh(volGeo, metalMat);
      volDown.position.set(-0.602, 0.22, 0);
      phoneGroup.add(volDown);

      // Gentle single intro turn to settle at rear 3/4 angle
      targetRotYRef.current = BACK_DEFAULT_Y;

      const renderFrame = () => {
        if (disposed || !renderer) return;
        const target = targetRotYRef.current;
        const current = currentRotYRef.current;
        const delta = target - current;

        if (isDraggingRef.current) {
          currentRotYRef.current = target;
        } else if (Math.abs(delta) > 0.0012) {
          currentRotYRef.current = current + delta * 0.1;
        } else {
          currentRotYRef.current = target;
        }

        phoneGroup.rotation.y = currentRotYRef.current;
        renderer.render(scene, camera);

        const stillMoving = !isDraggingRef.current && Math.abs(targetRotYRef.current - currentRotYRef.current) > 0.0012;
        if (stillMoving && isVisibleRef.current) {
          rafId = window.requestAnimationFrame(renderFrame);
        } else {
          rafId = null;
        }
      };

      const ensureRenderLoop = () => {
        if (disposed || !isVisibleRef.current) return;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      requestRenderRef.current = ensureRenderLoop;

      // Resize observer
      const resizeObserver = new ResizeObserver((entries) => {
        if (disposed || !renderer) return;
        for (const entry of entries) {
          const { width: w, height: h } = entry.contentRect;
          if (w > 0 && h > 0) {
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
            ensureRenderLoop();
          }
        }
      });
      resizeObserver.observe(container);

      // IntersectionObserver to stop rendering off-screen
      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((e) => e.isIntersecting);
          isVisibleRef.current = visible;
          if (visible) {
            ensureRenderLoop();
          } else if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
        },
        { threshold: 0.05 },
      );
      intersectionObserver.observe(container);

      // Initial render + notify parent
      renderer.render(scene, camera);
      ensureRenderLoop();
      onReady();

      return () => {
        disposed = true;
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        disposableGeometries.forEach((g) => g.dispose());
        disposableMaterials.forEach((m) => m.dispose());
        disposableTextures.forEach((t) => t.dispose());
        envRT?.dispose();
        renderer?.dispose();
        if (renderer?.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      onError();
      return undefined;
    }
  }, [onError, onReady]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    setCursorGrabbing(true);
    dragStartXRef.current = e.clientX;
    dragStartRotYRef.current = currentRotYRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    targetRotYRef.current = dragStartRotYRef.current + dx * 0.011;
    requestRenderRef.current();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setCursorGrabbing(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    // Sync active Front/Back indicator based on normalized Y angle
    const twoPi = Math.PI * 2;
    const normalized = ((currentRotYRef.current % twoPi) + twoPi) % twoPi;
    const isFront = normalized < Math.PI / 2 || normalized > Math.PI * 1.5;
    onFacingChange(isFront ? 'front' : 'back');
    requestRenderRef.current();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      targetRotYRef.current -= 0.45;
      requestRenderRef.current();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      targetRotYRef.current += 0.45;
      requestRenderRef.current();
    }
  };

  return (
    <div
      ref={hostRef}
      className={`phone-3d-canvas-host ${cursorGrabbing ? 'is-grabbing' : ''}`}
      tabIndex={0}
      role="application"
      aria-label={viewerLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
    />
  );
};

export default PhoneShowcase3D;
