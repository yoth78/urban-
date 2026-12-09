'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, MeshReflectorMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Product } from '@/data/mockData';

interface ShopGallery3DProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  reducedMotion?: boolean;
  /** Called whenever the visitor drags, scrolls, clicks or uses the keyboard in the scene. */
  onUserInteract?: () => void;
}

/** Shared, mutable ring state read every frame (kept out of React state on purpose). */
interface RingRig {
  /** Current ring position in "item" units (continuous, may go beyond 0..n). */
  pos: number;
  /** Where the ring is easing towards. Whole numbers are resting positions. */
  target: number;
  dragging: boolean;
}

// Largest box a frameless piece may occupy (world units); the image keeps its aspect ratio.
const MAX_W = 2.3;
const MAX_H = 2.7;
const ARC_SPACING = 3.1; // distance between neighbouring pieces along the ring
const FLOOR_Y = -1.75;
const FOCUS_PUSH = 0.9; // how far the focused piece steps out of the ring

const ringRadius = (n: number) => Math.max(4.2, (n * ARC_SPACING) / (Math.PI * 2));
const mod = (a: number, n: number) => ((a % n) + n) % n;
/** Shortest signed distance (in items) from ring position `pos` to item `i` on a ring of `n`. */
const wrapDelta = (i: number, pos: number, n: number) => {
  if (n <= 1) return 0;
  let d = mod(i - pos, n);
  if (d > n / 2) d -= n;
  return d;
};

function useSafeTexture(url: string) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    // Query param so the browser doesn't serve a non-CORS cached <img> response
    const corsUrl = `${url}${url.includes('?') ? '&' : '?'}uf3d=1`;
    loader.load(
      corsUrl,
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.minFilter = THREE.LinearFilter;
        loaded.magFilter = THREE.LinearFilter;
        loaded.needsUpdate = true;
        setTexture(loaded);
      },
      undefined,
      () => {
        if (active) setTexture(null);
      }
    );
    return () => {
      active = false;
    };
  }, [url]);

  return texture;
}

interface RingPieceProps {
  product: Product;
  index: number;
  count: number;
  radius: number;
  rig: React.MutableRefObject<RingRig>;
  reducedMotion: boolean;
  onFocusPiece: (index: number) => void;
  onSelect: (product: Product) => void;
  canClick: () => boolean;
}

/**
 * A frameless product floating on the ring. Its pose (step-out, scale, lean, fade)
 * is derived every frame from its distance to the ring position, so every movement
 * of the ring is a continuous, smooth 3D transition.
 */
function RingPiece({
  product,
  index,
  count,
  radius,
  rig,
  reducedMotion,
  onFocusPiece,
  onSelect,
  canClick,
}: RingPieceProps) {
  const innerRef = useRef<THREE.Group>(null);
  const tiltRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const hoveredRef = useRef(false);
  const tiltTarget = useRef({ x: 0, y: 0 });
  const mountedAt = useRef<number | null>(null);
  const reveal = useRef(reducedMotion ? 1 : 0);
  const [isFront, setIsFront] = useState(false);
  const texture = useSafeTexture(product.image);

  const angle = (index / count) * Math.PI * 2;
  const entranceDelay = Math.min(index * 0.05, 0.6);

  const [width, height] = useMemo(() => {
    const img = texture?.image as { width?: number; height?: number } | undefined;
    const aspect = img?.width && img?.height ? img.width / img.height : 0.85;
    return aspect > MAX_W / MAX_H ? [MAX_W, MAX_W / aspect] : [MAX_H * aspect, MAX_H];
  }, [texture]);

  useEffect(() => {
    hoveredRef.current = hovered;
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const inner = innerRef.current;
    const tilt = tiltRef.current;
    if (!inner || !tilt) return;

    const time = state.clock.elapsedTime;
    if (mountedAt.current === null) mountedAt.current = time;
    const started = time - mountedAt.current > entranceDelay;
    reveal.current = reducedMotion ? 1 : THREE.MathUtils.damp(reveal.current, started ? 1 : 0, 3, delta);
    const hidden = 1 - reveal.current;

    const d = wrapDelta(index, rig.current.pos, count);
    const ad = Math.abs(d);
    const focus = Math.max(0, 1 - ad); // 1 when centred, 0 one step away
    const isHovered = hoveredRef.current;
    const k = reducedMotion ? 1000 : 7;

    const bob = reducedMotion ? 0 : Math.sin(time * 0.9 + index * 1.7) * 0.05;
    inner.position.z = THREE.MathUtils.damp(
      inner.position.z,
      focus * FOCUS_PUSH + (isHovered ? 0.25 : 0) - hidden * 1.5,
      k,
      delta
    );
    inner.position.y = THREE.MathUtils.damp(inner.position.y, bob + focus * 0.12 - hidden * 0.8, k, delta);
    inner.rotation.y = THREE.MathUtils.damp(
      inner.rotation.y,
      reducedMotion ? 0 : -THREE.MathUtils.clamp(d, -1.5, 1.5) * 0.2,
      k,
      delta
    );
    inner.rotation.x = hidden * 0.6;
    const scale = THREE.MathUtils.damp(inner.scale.x, 0.84 + focus * 0.2 + (isHovered ? 0.03 : 0), k, delta);
    inner.scale.setScalar(scale);

    // Pointer-follow tilt on hover
    const tx = isHovered && !reducedMotion ? tiltTarget.current.x : 0;
    const ty = isHovered && !reducedMotion ? tiltTarget.current.y : 0;
    tilt.rotation.x = THREE.MathUtils.damp(tilt.rotation.x, tx, 8, delta);
    tilt.rotation.y = THREE.MathUtils.damp(tilt.rotation.y, ty, 8, delta);

    // Fade with distance; hide pieces on the far side of large rings
    inner.visible = count <= 6 || ad < Math.min(count / 2, 4.6);
    if (materialRef.current) {
      materialRef.current.opacity = reveal.current * THREE.MathUtils.clamp(1.25 - ad * 0.28, 0.12, 1);
    }

    const front = ad < 0.5;
    if (front !== isFront) setIsFront(front);
  });

  return (
    <group position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]} rotation={[0, angle, 0]}>
      <group ref={innerRef} position={[0, -0.8, -1.5]}>
        <group
          ref={tiltRef}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            setHovered(false);
          }}
          onPointerMove={(e) => {
            if (!e.uv) return;
            tiltTarget.current = { x: -(e.uv.y - 0.5) * 0.3, y: (e.uv.x - 0.5) * 0.3 };
          }}
          onClick={(e) => {
            e.stopPropagation();
            if (!canClick()) return;
            if (Math.abs(wrapDelta(index, rig.current.pos, count)) < 0.5) onSelect(product);
            else onFocusPiece(index);
          }}
        >
          {/* Frameless product image */}
          <mesh>
            <planeGeometry args={[width, height]} />
            {texture ? (
              <meshBasicMaterial
                key="tex-loaded"
                ref={materialRef}
                map={texture}
                toneMapped={false}
                transparent
                side={THREE.DoubleSide}
              />
            ) : (
              <meshBasicMaterial
                key="tex-loading"
                ref={materialRef}
                color="#E5DED2"
                transparent
                side={THREE.DoubleSide}
              />
            )}
          </mesh>

          {hovered && (
            <Html position={[0, height / 2 + 0.3, 0.1]} center distanceFactor={6} style={{ pointerEvents: 'none' }}>
              <div className="px-3.5 py-1.5 rounded-full bg-[#1E3A2F] text-[#F7F3EE] text-[11px] font-semibold tracking-wider uppercase shadow-lg whitespace-nowrap border border-[#F8D580]/30 animate-fade-in">
                {isFront ? 'View details' : 'Bring to front'} &rarr;
              </div>
            </Html>
          )}
        </group>
      </group>
    </group>
  );
}

interface RingControllerProps {
  count: number;
  radius: number;
  rig: React.MutableRefObject<RingRig>;
  ringRef: React.RefObject<THREE.Group | null>;
  onActiveIndexChange: (index: number) => void;
  reducedMotion: boolean;
}

/** Eases the ring toward its target, reports the active piece and moves the camera. */
function RingController({ count, radius, rig, ringRef, onActiveIndexChange, reducedMotion }: RingControllerProps) {
  const { camera, size } = useThree();
  const lastReported = useRef<number>(-1);
  const distance = size.width < 640 ? 6.9 : size.width < 1024 ? 6.1 : 5.4;

  useFrame((state, delta) => {
    const r = rig.current;
    if (reducedMotion) r.pos = r.target;
    else r.pos = THREE.MathUtils.damp(r.pos, r.target, r.dragging ? 14 : 4.2, delta);

    if (ringRef.current) ringRef.current.rotation.y = -(r.pos / count) * Math.PI * 2;

    // Report the destination so the UI updates immediately
    const active = mod(Math.round(r.target), count);
    if (active !== lastReported.current) {
      lastReported.current = active;
      onActiveIndexChange(active);
    }

    // Gentle pointer parallax
    const px = reducedMotion ? 0 : state.pointer.x * 0.55;
    const py = reducedMotion ? 0 : state.pointer.y * 0.25;
    const k = reducedMotion ? 1000 : 2.5;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, px, k, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.35 + py, k, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, radius + FOCUS_PUSH + distance, k, delta);
    camera.lookAt(0, 0.05, radius - 1.5);
  });

  return null;
}

/** Pulsing marker on the floor beneath the piece in focus. */
function FocusMarker({ radius, reducedMotion }: { radius: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  useFrame((state) => {
    if (!ref.current || !matRef.current) return;
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    ref.current.scale.setScalar(1 + Math.sin(t * 2) * 0.06);
    matRef.current.opacity = 0.55 + Math.sin(t * 2) * 0.2;
  });
  return (
    <mesh ref={ref} position={[0, FLOOR_Y + 0.01, radius + FOCUS_PUSH]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[1.15, 1.22, 96]} />
      <meshBasicMaterial ref={matRef} color="#C4622D" transparent toneMapped={false} />
    </mesh>
  );
}

export default function ShopGallery3D({
  products,
  onSelectProduct,
  activeIndex,
  onActiveIndexChange,
  reducedMotion = false,
  onUserInteract,
}: ShopGallery3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<THREE.Group>(null);
  const rig = useRef<RingRig>({ pos: 0, target: 0, dragging: false });
  const drag = useRef({ startX: 0, startTarget: 0, lastX: 0, lastT: 0, velocity: 0, moved: false });
  const wheelSnapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const interactRef = useRef(onUserInteract);
  interactRef.current = onUserInteract;

  const count = products.length;
  const radius = ringRadius(count);
  const productKey = products.map((p) => p.id).join(',');

  const interact = () => interactRef.current?.();

  // New product set (filter/sort): reset and spin the ring in
  useEffect(() => {
    rig.current.target = 0;
    rig.current.pos = reducedMotion ? 0 : -2.5;
  }, [productKey, reducedMotion]);

  // External navigation (buttons, scrubber, autoplay) → move along the shortest path
  useEffect(() => {
    if (count === 0) return;
    const r = rig.current;
    if (mod(Math.round(r.target), count) !== activeIndex) {
      r.target = Math.round(r.target + wrapDelta(activeIndex, r.target, count));
    }
  }, [activeIndex, count]);

  // Wheel / trackpad spins the ring, then snaps to the nearest piece
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      rig.current.target += THREE.MathUtils.clamp(delta, -120, 120) * 0.0045;
      interactRef.current?.();
      if (wheelSnapTimer.current) clearTimeout(wheelSnapTimer.current);
      wheelSnapTimer.current = setTimeout(() => {
        rig.current.target = Math.round(rig.current.target);
      }, 140);
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [count]);

  // Keyboard arrows step the ring (not while typing or while a dialog is open)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowRight') rig.current.target = Math.round(rig.current.target) + 1;
      else if (e.key === 'ArrowLeft') rig.current.target = Math.round(rig.current.target) - 1;
      else return;
      interactRef.current?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Drag with momentum
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const now = performance.now();
    drag.current = { startX: e.clientX, startTarget: rig.current.target, lastX: e.clientX, lastT: now, velocity: 0, moved: false };
    rig.current.dragging = true;
    interact();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!rig.current.dragging) return;
    const width = containerRef.current?.clientWidth || 1000;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) drag.current.moved = true;
    rig.current.target = drag.current.startTarget - (dx / width) * 3.4;

    const now = performance.now();
    const dt = Math.max(1, now - drag.current.lastT) / 1000;
    const instant = ((-(e.clientX - drag.current.lastX) / width) * 3.4) / dt;
    drag.current.velocity = drag.current.velocity * 0.7 + instant * 0.3;
    drag.current.lastX = e.clientX;
    drag.current.lastT = now;
  };

  const handlePointerUp = () => {
    if (!rig.current.dragging) return;
    rig.current.dragging = false;
    const fling = drag.current.moved ? THREE.MathUtils.clamp(drag.current.velocity * 0.22, -3, 3) : 0;
    rig.current.target = Math.round(rig.current.target + fling);
  };

  if (count === 0) return null;

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="region"
      aria-label="3D product showroom. Drag, scroll or use the arrow keys to turn the ring."
      className="absolute inset-0 select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, radius + FOCUS_PUSH + 5.4], fov: 42, near: 0.1, far: 80 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <color attach="background" args={['#F1EBE1']} />
        <fog attach="fog" args={['#F1EBE1', radius + 2, radius * 2 + 10]} />

        <ambientLight intensity={0.95} color="#FFFBF4" />
        <directionalLight position={[6, 10, 8]} intensity={0.9} color="#FFF3E0" />

        {/* Rotating product ring */}
        <group ref={ringRef}>
          {products.map((product, idx) => (
            <RingPiece
              key={product.id}
              product={product}
              index={idx}
              count={count}
              radius={radius}
              rig={rig}
              reducedMotion={reducedMotion}
              canClick={() => !drag.current.moved}
              onSelect={(p) => {
                interact();
                onSelectProduct(p);
              }}
              onFocusPiece={(i) => {
                interact();
                rig.current.target = Math.round(rig.current.target + wrapDelta(i, rig.current.target, count));
              }}
            />
          ))}
        </group>

        <FocusMarker radius={radius} reducedMotion={reducedMotion} />

        {/* Soft reflective floor */}
        <mesh position={[0, FLOOR_Y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[radius + 14, 64]} />
          <MeshReflectorMaterial
            blur={[300, 80]}
            resolution={512}
            mixBlur={1}
            mixStrength={12}
            roughness={0.9}
            depthScale={1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#E7DFD2"
            metalness={0.3}
            mirror={0}
          />
        </mesh>

        {!reducedMotion && (
          <Sparkles
            count={60}
            scale={[radius * 2.4, 4.5, radius * 2.4]}
            position={[0, 0.6, 0]}
            size={2.6}
            speed={0.25}
            opacity={0.55}
            color="#D4AF37"
          />
        )}

        <RingController
          count={count}
          radius={radius}
          rig={rig}
          ringRef={ringRef}
          onActiveIndexChange={onActiveIndexChange}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
