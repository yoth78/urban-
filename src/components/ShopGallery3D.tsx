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

interface GalleryFrameProps {
  product: Product;
  index: number;
  positionX: number;
  onSelect: (product: Product) => void;
  isActive: boolean;
  reducedMotion: boolean;
}

function GalleryFrame({
  product,
  index,
  positionX,
  onSelect,
  isActive,
  reducedMotion,
}: GalleryFrameProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useSafeTexture(product.image);

  // Subtle vertical gallery stagger for editorial rhythm
  const positionY = index % 2 === 0 ? 0.18 : 0.02;

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useEffect(() => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.position.z = hovered ? 0.25 : 0;
      groupRef.current.scale.setScalar(hovered ? 1.03 : 1);
      return;
    }

    gsap.to(groupRef.current.position, {
      z: hovered ? 0.28 : 0,
      duration: 0.45,
      ease: 'power3.out',
    });
    gsap.to(groupRef.current.scale, {
      x: hovered ? 1.035 : 1,
      y: hovered ? 1.035 : 1,
      z: hovered ? 1.035 : 1,
      duration: 0.45,
      ease: 'power3.out',
    });
  }, [hovered, reducedMotion]);

  // Entrance stagger animation on mount or filter change
  useEffect(() => {
    if (!groupRef.current || reducedMotion) return;
    gsap.fromTo(
      groupRef.current.position,
      { y: positionY - 0.5 },
      {
        y: positionY,
        duration: 0.75,
        delay: Math.min(index * 0.05, 0.45),
        ease: 'power3.out',
      }
    );
  }, [product.id, index, positionY, reducedMotion]);

  return (
    <group
      ref={groupRef}
      position={[positionX, positionY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(product);
      }}
    >
      {/* Subtle overhead museum spotlight glow on frame */}
      <pointLight
        position={[0, 2.2, 1.3]}
        intensity={hovered || isActive ? 2.2 : 1.0}
        distance={5.5}
        color="#FFF4E0"
      />

      {/* Outer Architectural Frame (Dark Forest / Walnut Finish) */}
      <mesh castShadow receiveShadow position={[0, 0, -0.05]}>
        <boxGeometry args={[2.56, 3.06, 0.1]} />
        <meshStandardMaterial
          color={hovered ? '#1E3A2F' : '#2C2A27'}
          roughness={0.45}
          metalness={0.15}
        />
      </mesh>

      {/* Acid-Free Warm Gallery Matting */}
      <mesh position={[0, 0, 0.01]}>
        <boxGeometry args={[2.38, 2.88, 0.02]} />
        <meshStandardMaterial color="#FAF7F2" roughness={0.85} />
      </mesh>

      {/* Product Artwork / Photograph Plane */}
      <mesh position={[0, 0.14, 0.035]}>
        <planeGeometry args={[2.08, 2.22]} />
        {texture ? (
          <meshBasicMaterial
            key="tex-loaded"
            map={texture}
            toneMapped={false}
          />
        ) : (
          <meshStandardMaterial
            key="tex-loading"
            color="#E5DED2"
            roughness={0.8}
          />
        )}
      </mesh>

      {/* Museum Placard Bar Below Artwork */}
      <Suspense fallback={null}>
        <group position={[0, -1.16, 0.035]}>
          <Text
            position={[-0.98, 0.08, 0]}
            anchorX="left"
            anchorY="middle"
            fontSize={0.085}
            maxWidth={1.45}
            color="#1E3A2F"
            letterSpacing={0.01}
          >
            {product.name}
          </Text>
          <Text
            position={[-0.98, -0.06, 0]}
            anchorX="left"
            anchorY="middle"
            fontSize={0.06}
            color="#C4622D"
            letterSpacing={0.06}
          >
            {product.brand.toUpperCase()}
          </Text>
          <Text
            position={[0.98, 0.01, 0]}
            anchorX="right"
            anchorY="middle"
            fontSize={0.08}
            color="#1E3A2F"
          >
            {`${product.price.toLocaleString()} ${product.currency}`}
          </Text>
        </group>

        {/* Minimalist Exhibit Number Badge */}
        <mesh position={[-1.08, 1.56, -0.02]}>
          <planeGeometry args={[0.36, 0.16]} />
          <meshStandardMaterial color="#EFEAE2" roughness={0.9} />
        </mesh>
        <Text
          position={[-1.08, 1.56, 0]}
          anchorX="center"
          anchorY="middle"
          fontSize={0.065}
          color="#8A9690"
        >
          {`NO. ${String(index + 1).padStart(2, '0')}`}
        </Text>
      </Suspense>

      {/* Subtle Hover CTA Pill */}
      {hovered && (
        <Html
          position={[0, -1.68, 0.1]}
          center
          distanceFactor={5}
          style={{ pointerEvents: 'none' }}
        >
          <div className="px-3.5 py-1.5 rounded-full bg-[#1E3A2F] text-[#F7F3EE] text-[11px] font-semibold tracking-wider uppercase shadow-lg whitespace-nowrap border border-[#F8D580]/30">
            Inspect Piece &rarr;
          </div>
        </Html>
      )}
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

  // Responsive camera Z distance so frames fit cleanly on narrower viewports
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
        <mesh position={[wallCenterX, 0.5, -0.35]} receiveShadow>
          <planeGeometry args={[galleryWidth, 8]} />
          <meshStandardMaterial color="#F7F3EE" roughness={0.92} />
        </mesh>

        {/* Architectural Baseboard Trim */}
        <mesh position={[wallCenterX, -2.05, -0.3]}>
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

        {/* Exhibition Product Frames */}
        {products.map((product, idx) => (
          <GalleryFrame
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
