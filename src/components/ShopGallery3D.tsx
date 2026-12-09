'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, Text } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { Product } from '@/data/mockData';

interface ShopGallery3DProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  reducedMotion?: boolean;
}

const ITEM_SPACING = 4.4;

function useSafeTexture(url: string) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    // Append query param so browser doesn't serve a non-CORS cached <img> response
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

interface GalleryPieceProps {
  product: Product;
  index: number;
  positionX: number;
  onSelect: (product: Product) => void;
  isActive: boolean;
  reducedMotion: boolean;
}

// Largest box a frameless piece may occupy (world units); the image keeps its own aspect ratio.
const MAX_W = 2.35;
const MAX_H = 2.7;

/**
 * A frameless product "print" floating in space. Every frame it eases toward a
 * cover-flow pose derived from its distance to the camera, so moving through the
 * gallery produces a continuous, smooth 3D transition instead of discrete jumps.
 */
function GalleryPiece({
  product,
  index,
  positionX,
  onSelect,
  isActive,
  reducedMotion,
}: GalleryPieceProps) {
  const groupRef = useRef<THREE.Group>(null);
  const tiltRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);
  const [hovered, setHovered] = useState(false);
  const hoveredRef = useRef(false);
  const tiltTarget = useRef({ x: 0, y: 0 });
  const mountedAt = useRef<number | null>(null);
  const reveal = useRef(reducedMotion ? 1 : 0);
  const texture = useSafeTexture(product.image);

  const baseY = 0.22;
  const entranceDelay = Math.min(index * 0.07, 0.5);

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
    const group = groupRef.current;
    const tilt = tiltRef.current;
    if (!group || !tilt) return;

    const time = state.clock.elapsedTime;
    if (mountedAt.current === null) mountedAt.current = time;

    // Entrance: each piece fades in and swings up from a tilted, recessed pose.
    const started = time - mountedAt.current > entranceDelay;
    reveal.current = reducedMotion
      ? 1
      : THREE.MathUtils.damp(reveal.current, started ? 1 : 0, 3.2, delta);
    const hidden = 1 - reveal.current;

    // Cover-flow pose from distance to the camera (in "items").
    const offset = (positionX - state.camera.position.x) / ITEM_SPACING;
    const dist = Math.min(Math.abs(offset), 2);
    const near = Math.min(dist, 1);
    const isHovered = hoveredRef.current;

    const targetRotY = reducedMotion ? 0 : -Math.sign(offset) * near * 0.62;
    const targetZ = -dist * 0.75 + (isHovered ? 0.35 : 0) - hidden * 1.6;
    const targetScale = (1 - near * 0.12) * (isHovered ? 1.04 : 1);
    const bob = reducedMotion ? 0 : Math.sin(time * 0.9 + index * 1.3) * 0.035;
    const targetY = baseY + bob - hidden * 0.7;

    const k = reducedMotion ? 1000 : 6;
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, k, delta);
    group.rotation.x = hidden * 0.55;
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, k, delta);
    group.position.z = THREE.MathUtils.damp(group.position.z, targetZ, k, delta);
    const scale = THREE.MathUtils.damp(group.scale.x, targetScale, k, delta);
    group.scale.setScalar(scale);

    // Pointer-follow tilt while hovered.
    const tx = isHovered && !reducedMotion ? tiltTarget.current.x : 0;
    const ty = isHovered && !reducedMotion ? tiltTarget.current.y : 0;
    tilt.rotation.x = THREE.MathUtils.damp(tilt.rotation.x, tx, 8, delta);
    tilt.rotation.y = THREE.MathUtils.damp(tilt.rotation.y, ty, 8, delta);

    // Fade distant pieces slightly so the focused one reads first.
    if (materialRef.current) {
      materialRef.current.opacity = reveal.current * (1 - Math.max(0, dist - 1) * 0.35);
    }
  });

  return (
    <group ref={groupRef} position={[positionX, baseY - 0.7, -1.6]}>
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
          tiltTarget.current = {
            x: -(e.uv.y - 0.5) * 0.3,
            y: (e.uv.x - 0.5) * 0.3,
          };
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(product);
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

        {/* Floating caption, no placard or mat */}
        <Suspense fallback={null}>
          <Text
            position={[-width / 2, height / 2 + 0.14, 0]}
            anchorX="left"
            anchorY="middle"
            fontSize={0.065}
            color={isActive ? '#C4622D' : '#8A9690'}
            letterSpacing={0.08}
          >
            {`NO. ${String(index + 1).padStart(2, '0')}`}
          </Text>
          <group position={[0, -height / 2 - 0.22, 0]}>
            <Text
              position={[-width / 2, 0.06, 0]}
              anchorX="left"
              anchorY="middle"
              fontSize={0.095}
              maxWidth={width * 0.68}
              color="#1E3A2F"
              letterSpacing={0.01}
            >
              {product.name}
            </Text>
            <Text
              position={[-width / 2, -0.1, 0]}
              anchorX="left"
              anchorY="middle"
              fontSize={0.062}
              color="#C4622D"
              letterSpacing={0.06}
            >
              {product.brand.toUpperCase()}
            </Text>
            <Text
              position={[width / 2, 0.06, 0]}
              anchorX="right"
              anchorY="middle"
              fontSize={0.085}
              color="#1E3A2F"
            >
              {`${product.price.toLocaleString()} ${product.currency}`}
            </Text>
          </group>
        </Suspense>

        {/* Subtle Hover CTA Pill */}
        {hovered && (
          <Html
            position={[0, -height / 2 - 0.62, 0.1]}
            center
            distanceFactor={5}
            style={{ pointerEvents: 'none' }}
          >
            <div className="px-3.5 py-1.5 rounded-full bg-[#1E3A2F] text-[#F7F3EE] text-[11px] font-semibold tracking-wider uppercase shadow-lg whitespace-nowrap border border-[#F8D580]/30 animate-fade-in">
              Inspect Piece &rarr;
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

interface GalleryCameraRigProps {
  totalItems: number;
  targetXRef: React.MutableRefObject<number>;
  onActiveIndexChange: (index: number) => void;
  reducedMotion: boolean;
}

function GalleryCameraRig({
  totalItems,
  targetXRef,
  onActiveIndexChange,
  reducedMotion,
}: GalleryCameraRigProps) {
  const { camera, size } = useThree();
  const lastReportedIdx = useRef<number>(0);

  // Responsive camera Z distance so pieces fit cleanly on narrower viewports
  const idealZ = size.width < 640 ? 6.6 : size.width < 1024 ? 5.6 : 4.9;

  useFrame((_, delta) => {
    const maxX = Math.max(0, (totalItems - 1) * ITEM_SPACING);
    targetXRef.current = THREE.MathUtils.clamp(targetXRef.current, 0, maxX);

    const smoothFactor = reducedMotion ? 1 : Math.min(1, delta * 6.5);
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      targetXRef.current,
      smoothFactor
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      idealZ,
      smoothFactor
    );
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.12, smoothFactor);

    camera.lookAt(camera.position.x, 0.06, 0);

    const nearest = Math.round(camera.position.x / ITEM_SPACING);
    const clampedNearest = THREE.MathUtils.clamp(
      nearest,
      0,
      Math.max(0, totalItems - 1)
    );
    if (clampedNearest !== lastReportedIdx.current) {
      lastReportedIdx.current = clampedNearest;
      onActiveIndexChange(clampedNearest);
    }
  });

  return null;
}

export default function ShopGallery3D({
  products,
  onSelectProduct,
  activeIndex,
  onActiveIndexChange,
  reducedMotion = false,
}: ShopGallery3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetXRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartTargetRef = useRef<number>(0);
  const hasDraggedRef = useRef<boolean>(false);

  const maxX = Math.max(0, (products.length - 1) * ITEM_SPACING);

  // Sync external activeIndex clicks (e.g. from navigation buttons or scrub bar)
  useEffect(() => {
    const desiredX = THREE.MathUtils.clamp(activeIndex * ITEM_SPACING, 0, maxX);
    if (Math.abs(targetXRef.current - desiredX) > 0.2) {
      if (reducedMotion) {
        targetXRef.current = desiredX;
      } else {
        gsap.to(targetXRef, {
          current: desiredX,
          duration: 0.7,
          ease: 'power3.out',
        });
      }
    }
  }, [activeIndex, maxX, reducedMotion]);

  // Reset camera to start when product list changes (search/filter)
  useEffect(() => {
    targetXRef.current = 0;
  }, [products.length]);

  // Mouse wheel & trackpad horizontal/vertical scroll inside gallery
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      // Allow vertical page scroll only if user is not scrolling horizontally or if Shift isn't held?
      // Better: capture wheel inside the gallery viewport so trackpad/wheel glides smoothly left/right!
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      targetXRef.current = THREE.MathUtils.clamp(
        targetXRef.current + delta * 0.0085,
        0,
        maxX
      );
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [maxX]);

  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        targetXRef.current = THREE.MathUtils.clamp(
          targetXRef.current + ITEM_SPACING,
          0,
          maxX
        );
      } else if (e.key === 'ArrowLeft') {
        targetXRef.current = THREE.MathUtils.clamp(
          targetXRef.current - ITEM_SPACING,
          0,
          maxX
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [maxX]);

  // Pointer & touch drag navigation
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartTargetRef.current = targetXRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      hasDraggedRef.current = true;
    }
    targetXRef.current = THREE.MathUtils.clamp(
      dragStartTargetRef.current - dx * 0.015,
      0,
      maxX
    );
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const galleryWidth = useMemo(
    () => Math.max(24, products.length * ITEM_SPACING + 16),
    [products.length]
  );

  const wallCenterX = useMemo(
    () => ((products.length - 1) * ITEM_SPACING) / 2,
    [products.length]
  );

  if (products.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="relative w-full h-[66vh] min-h-[460px] max-h-[680px] bg-[#F4EFE6] select-none touch-pan-y cursor-grab active:cursor-grabbing overflow-hidden"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.12, 4.9], fov: 42, near: 0.1, far: 60 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <color attach="background" args={['#F4EFE6']} />
        <fog attach="fog" args={['#F4EFE6', 11, 26]} />

        {/* Soft Architectural Lighting */}
        <ambientLight intensity={0.75} color="#FFFBF4" />
        <directionalLight
          position={[8, 12, 8]}
          intensity={0.95}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          color="#FFF8EC"
        />

        {/* Minimalist Gallery Back Wall */}
        <mesh position={[wallCenterX, 0.5, -2.6]} receiveShadow>
          <planeGeometry args={[galleryWidth, 8]} />
          <meshStandardMaterial color="#F7F3EE" roughness={0.92} />
        </mesh>

        {/* Architectural Baseboard Trim */}
        <mesh position={[wallCenterX, -2.05, -2.55]}>
          <boxGeometry args={[galleryWidth, 0.18, 0.08]} />
          <meshStandardMaterial color="#DDD5C8" roughness={0.8} />
        </mesh>

        {/* Travertine Gallery Floor */}
        <mesh
          position={[wallCenterX, -2.14, 2.5]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[galleryWidth, 12]} />
          <meshStandardMaterial color="#EAE3D8" roughness={0.75} metalness={0.04} />
        </mesh>

        {/* Soft Ground Contact Shadows */}
        <ContactShadows
          position={[wallCenterX, -2.13, 0.3]}
          opacity={0.35}
          scale={galleryWidth}
          blur={2.2}
          far={4}
          color="#1E3A2F"
        />

        {/* Frameless Exhibition Pieces */}
        {products.map((product, idx) => (
          <GalleryPiece
            key={product.id}
            product={product}
            index={idx}
            positionX={idx * ITEM_SPACING}
            isActive={idx === activeIndex}
            reducedMotion={reducedMotion}
            onSelect={(p) => {
              if (!hasDraggedRef.current) {
                onSelectProduct(p);
              }
            }}
          />
        ))}

        {/* Smooth Horizontal Camera Rig */}
        <GalleryCameraRig
          totalItems={products.length}
          targetXRef={targetXRef}
          onActiveIndexChange={onActiveIndexChange}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
