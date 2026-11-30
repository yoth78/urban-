"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Sparkles, RotateCw } from "lucide-react";

interface GiftBox3DProps {
  ribbonColor?: string;
  itemCount?: number;
  hasWrapping?: boolean;
  hasGreetingCard?: boolean;
}

// Map ribbon name or hex to valid 3D color hex
function getRibbonHex(name?: string): string {
  if (!name) return "#C4622D";
  const map: Record<string, string> = {
    "Olive Green": "#2D5A27",
    "Burnt Orange": "#C4622D",
    "Warm Gold": "#E5B869",
    "Burgundy Wine": "#722F37",
    "Blush Rose": "#DCAE96",
    "Royal Navy": "#1B365D",
  };
  return map[name] || (name.startsWith("#") ? name : "#C4622D");
}

function ArtisanBoxScene({
  ribbonHex,
  itemCount,
  hasGreetingCard,
}: {
  ribbonHex: string;
  itemCount: number;
  hasGreetingCard?: boolean;
}) {
  const boxGroupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);

  // Gentle ambient rotation
  useFrame((state, delta) => {
    if (boxGroupRef.current) {
      boxGroupRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={boxGroupRef} position={[0, -0.2, 0]}>
      {/* --- BOX BOTTOM BASKET / CONTAINER --- */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 1.2, 2.2]} />
        <meshStandardMaterial
          color="#E8DFD0"
          roughness={0.65}
          metalness={0.05}
        />
      </mesh>

      {/* Interior bottom liner (terracotta velvet lining) */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[2.1, 0.2, 2.1]} />
        <meshStandardMaterial color="#9E471E" roughness={0.9} />
      </mesh>

      {/* --- HORIZONTAL & VERTICAL RIBBON BANDS (AROUND BASE) --- */}
      <mesh position={[0, 0.01, 0]}>
        <boxGeometry args={[2.22, 1.22, 0.3]} />
        <meshStandardMaterial
          color={ribbonHex}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[0, 0.01, 0]}>
        <boxGeometry args={[0.3, 1.22, 2.22]} />
        <meshStandardMaterial
          color={ribbonHex}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>

      {/* --- TILTED OPEN LID (Resting gracefully behind/beside the box) --- */}
      <group
        ref={lidRef}
        position={[1.5, 0.2, -0.6]}
        rotation={[0.35, 0.4, -0.25]}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.35, 2.3]} />
          <meshStandardMaterial
            color="#DFC8AB"
            roughness={0.6}
            metalness={0.05}
          />
        </mesh>
        {/* Lid Ribbon Cross */}
        <mesh position={[0, 0.01, 0]}>
          <boxGeometry args={[2.32, 0.37, 0.3]} />
          <meshStandardMaterial
            color={ribbonHex}
            roughness={0.3}
            metalness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.01, 0]}>
          <boxGeometry args={[0.3, 0.37, 2.32]} />
          <meshStandardMaterial
            color={ribbonHex}
            roughness={0.3}
            metalness={0.2}
          />
        </mesh>

        {/* Sculpted 3D Satin Ribbon Bow on Lid */}
        <group position={[0, 0.25, 0]}>
          {/* Bow Knot */}
          <mesh castShadow>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial
              color={ribbonHex}
              roughness={0.25}
              metalness={0.3}
            />
          </mesh>
          {/* Left Ribbon Loop */}
          <mesh
            castShadow
            position={[-0.32, 0.12, 0]}
            rotation={[0, 0, Math.PI / 4]}
          >
            <torusGeometry args={[0.22, 0.07, 16, 32]} />
            <meshStandardMaterial
              color={ribbonHex}
              roughness={0.25}
              metalness={0.3}
            />
          </mesh>
          {/* Right Ribbon Loop */}
          <mesh
            castShadow
            position={[0.32, 0.12, 0]}
            rotation={[0, 0, -Math.PI / 4]}
          >
            <torusGeometry args={[0.22, 0.07, 16, 32]} />
            <meshStandardMaterial
              color={ribbonHex}
              roughness={0.25}
              metalness={0.3}
            />
          </mesh>
          {/* Ribbon Tails */}
          <mesh
            castShadow
            position={[-0.25, -0.15, 0.1]}
            rotation={[0.3, 0, 0.5]}
          >
            <boxGeometry args={[0.14, 0.55, 0.02]} />
            <meshStandardMaterial color={ribbonHex} roughness={0.3} />
          </mesh>
          <mesh
            castShadow
            position={[0.25, -0.15, 0.1]}
            rotation={[0.3, 0, -0.5]}
          >
            <boxGeometry args={[0.14, 0.55, 0.02]} />
            <meshStandardMaterial color={ribbonHex} roughness={0.3} />
          </mesh>
        </group>
      </group>

      {/* --- 3D ARTISAN ITEMS NESTLED INSIDE BOX (BASED ON ITEM COUNT) --- */}
      {itemCount > 0 && (
        <group position={[0, 0.55, 0]}>
          {/* 1. Ethiopian Ceramic Finjal / Clay Coffee Cup */}
          <group position={[-0.5, 0.1, -0.4]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.32, 0.22, 0.45, 24]} />
              <meshStandardMaterial
                color="#5C2E1F"
                roughness={0.4}
                metalness={0.1}
              />
            </mesh>
            {/* Gold Rim */}
            <mesh position={[0, 0.23, 0]}>
              <torusGeometry args={[0.32, 0.02, 16, 32]} />
              <meshStandardMaterial
                color="#F8D580"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </group>

          {/* 2. Artisanal Beeswax Candle with Flame Glow */}
          {itemCount >= 2 && (
            <group position={[0.5, 0.2, -0.3]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.24, 0.24, 0.6, 20]} />
                <meshStandardMaterial
                  color="#EAD6A6"
                  roughness={0.7}
                  metalness={0.05}
                />
              </mesh>
              {/* Flame wick */}
              <mesh position={[0, 0.35, 0]}>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial
                  color="#FF9900"
                  emissive="#FFAA00"
                  emissiveIntensity={1.2}
                />
              </mesh>
              <pointLight
                position={[0, 0.45, 0]}
                intensity={0.8}
                distance={1.5}
                color="#FFB347"
              />
            </group>
          )}

          {/* 3. Handwoven Shemma / Textile Roll */}
          {itemCount >= 3 && (
            <group position={[-0.4, 0.05, 0.4]} rotation={[0, 0.6, Math.PI / 2]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.22, 0.22, 0.7, 24]} />
                <meshStandardMaterial
                  color="#F2EFE9"
                  roughness={0.9}
                  metalness={0.0}
                />
              </mesh>
              {/* Border Embroidery stripe (Ethiopian Tilet) */}
              <mesh position={[0, 0.15, 0]}>
                <cylinderGeometry args={[0.225, 0.225, 0.1, 24]} />
                <meshStandardMaterial color="#B83A24" roughness={0.8} />
              </mesh>
              <mesh position={[0, -0.15, 0]}>
                <cylinderGeometry args={[0.225, 0.225, 0.1, 24]} />
                <meshStandardMaterial color="#2D5A27" roughness={0.8} />
              </mesh>
            </group>
          )}

          {/* 4. Handcrafted Botanical Soap / Tin */}
          {itemCount >= 4 && (
            <group position={[0.45, 0.0, 0.45]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.28, 0.28, 0.22, 24]} />
                <meshStandardMaterial
                  color="#B08D57"
                  metalness={0.6}
                  roughness={0.3}
                />
              </mesh>
            </group>
          )}

          {/* 5. Natural Wood or Leather Accessory */}
          {itemCount >= 5 && (
            <group position={[0.05, 0.05, 0.05]}>
              <mesh castShadow>
                <boxGeometry args={[0.4, 0.15, 0.4]} />
                <meshStandardMaterial
                  color="#63391C"
                  roughness={0.8}
                  metalness={0.0}
                />
              </mesh>
            </group>
          )}

          {/* 6+ Additional Artisan Spices / Coffee Bag */}
          {itemCount >= 6 && (
            <group position={[0, 0.28, -0.15]}>
              <mesh castShadow>
                <boxGeometry args={[0.38, 0.5, 0.24]} />
                <meshStandardMaterial
                  color="#8A5A36"
                  roughness={0.9}
                  metalness={0.0}
                />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* --- PERSONALIZED GREETING CARD (If selected) --- */}
      {hasGreetingCard && (
        <group
          position={[-0.85, 0.35, 0.7]}
          rotation={[-0.3, -0.4, 0.15]}
        >
          <mesh castShadow>
            <boxGeometry args={[0.65, 0.45, 0.02]} />
            <meshStandardMaterial color="#FAF7F2" roughness={0.8} />
          </mesh>
          {/* Gold seal accent */}
          <mesh position={[0, 0, 0.015]}>
            <circleGeometry args={[0.08, 16]} />
            <meshStandardMaterial
              color="#D4AF37"
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

export default function GiftBox3D({
  ribbonColor = "Burnt Orange",
  itemCount = 0,
  hasWrapping = true,
  hasGreetingCard = true,
}: GiftBox3DProps) {
  const ribbonHex = getRibbonHex(ribbonColor);

  return (
    <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F4EFE6] to-[#E9E1D3] border border-[#E5DAC6] shadow-inner select-none">
      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [3.2, 2.4, 4.0], fov: 42 }}
        className="cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={0.85} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.4}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight
          position={[-5, 4, -4]}
          intensity={0.4}
          color="#FFE9D6"
        />

        <Float
          speed={1.2}
          rotationIntensity={0.2}
          floatIntensity={0.3}
          floatingRange={[-0.05, 0.05]}
        >
          <ArtisanBoxScene
            ribbonHex={ribbonHex}
            itemCount={itemCount}
            hasGreetingCard={hasGreetingCard}
          />
        </Float>

        {/* Soft realistic ground shadow */}
        <ContactShadows
          position={[0, -0.85, 0]}
          opacity={0.5}
          scale={7}
          blur={2.4}
          far={3.5}
        />

        <OrbitControls
          enableZoom={true}
          minDistance={2.5}
          maxDistance={6.5}
          maxPolarAngle={Math.PI / 2.05}
          minPolarAngle={Math.PI / 8}
          autoRotate={false}
        />
      </Canvas>

      {/* Floating UI Badges */}
      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#1E3A2F]/90 text-white shadow backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#F8D580]" />
          3D Live Artisan Box
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/80 text-[#1E3A2F] border border-[#1E3A2F]/10 backdrop-blur-sm">
          {itemCount === 0
            ? "Box ready for your finds"
            : `${itemCount} artisan find${itemCount > 1 ? "s" : ""} nestled`}
        </span>
      </div>

      <div className="absolute bottom-3 right-3 flex items-center gap-2 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/85 text-[#1E3A2F]/80 border border-[#1E3A2F]/10 backdrop-blur-sm shadow-sm">
          <RotateCw className="w-3 h-3 text-[#C4622D]" />
          Drag 360° to inspect box
        </span>
      </div>
    </div>
  );
}
