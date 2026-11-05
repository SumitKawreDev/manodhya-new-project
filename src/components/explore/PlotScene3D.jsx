// src/components/explore/PlotScene3D.jsx
import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import {
  OrbitControls,
  Html,
  ContactShadows,
  Sky,
} from '@react-three/drei';
import * as THREE from 'three';
import { Plus, Minus, RotateCcw, Maximize2 } from 'lucide-react';
import PlotMesh from './PlotMesh';
import { COLONY_SECTIONS } from '../../data/mockPlots';

// Simple 3D Tree Component
function ColonyTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 0.9, 6]} />
        <meshStandardMaterial color="#5C4033" roughness={0.9} />
      </mesh>
      {/* Lower Canopy */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <dodecahedronGeometry args={[0.65, 1]} />
        <meshStandardMaterial color="#2D5A27" roughness={0.8} />
      </mesh>
      {/* Upper Canopy */}
      <mesh position={[0.15, 1.6, -0.1]} castShadow>
        <dodecahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#3B7032" roughness={0.75} />
      </mesh>
    </group>
  );
}

// Simple 3D Streetlight Component
function StreetLight({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.06, 2.2, 6]} />
        <meshStandardMaterial color="#1F2924" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.25, 0]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial
          color="#FFE599"
          emissive="#FFAE00"
          emissiveIntensity={1.6}
        />
      </mesh>
    </group>
  );
}

// Central Landscaped Park + Gazebo Placeholder
function CentralGardenPark() {
  return (
    <group position={[0, 0.05, -5]}>
      {/* Park Lawn Base */}
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[8.5, 0.14, 9.5]} />
        <meshStandardMaterial color="#3E7637" roughness={0.8} />
      </mesh>
      {/* Circular Stone Pathway */}
      <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[1.8, 2.4, 24]} />
        <meshStandardMaterial color="#DFD6C3" roughness={0.85} />
      </mesh>
      {/* Gazebo Base */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.4, 1.5, 0.25, 8]} />
        <meshStandardMaterial color="#D2B48C" roughness={0.7} />
      </mesh>
      {/* Gazebo Pillars */}
      {[
        [-0.9, -0.9],
        [0.9, -0.9],
        [-0.9, 0.9],
        [0.9, 0.9],
      ].map(([px, pz], idx) => (
        <mesh key={idx} position={[px, 0.9, pz]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 1.2, 6]} />
          <meshStandardMaterial color="#6E4726" />
        </mesh>
      ))}
      {/* Gazebo Terracotta Roof */}
      <mesh position={[0, 1.75, 0]} castShadow>
        <coneGeometry args={[1.85, 0.9, 8]} />
        <meshStandardMaterial color="#8B3A2B" roughness={0.65} />
      </mesh>
    </group>
  );
}

// Grand Architectural Entrance Gate at Front of Colony
function EntranceGateArch() {
  return (
    <group position={[0, 0, 21.5]}>
      {/* Left Pillar */}
      <mesh position={[-3.6, 1.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 3.2, 1.2]} />
        <meshStandardMaterial color="#C8B696" roughness={0.6} />
      </mesh>
      {/* Right Feature Wall with Branding */}
      <mesh position={[4.2, 1.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 3.2, 1.2]} />
        <meshStandardMaterial color="#1B2823" roughness={0.5} />
      </mesh>
      {/* Top Overhead Beam */}
      <mesh position={[0, 3.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[10.5, 0.55, 1.6]} />
        <meshStandardMaterial color="#8A6621" metalness={0.3} roughness={0.5} />
      </mesh>
      {/* Gate Branding Sign */}
      <Html position={[4.2, 1.7, 0.65]} center distanceFactor={38}>
        <div className="pointer-events-none select-none rounded border border-[#C9A24A]/60 bg-[#0B211C]/90 px-2 py-0.5 text-center shadow">
          <span className="block font-serif text-[9px] font-bold tracking-widest text-[#E6C56A]">
            MANODHYA
          </span>
          <span className="block text-[7px] uppercase tracking-wider text-white/80">
            Residency
          </span>
        </div>
      </Html>
    </group>
  );
}

// Camera Controller for Smooth Plot Focus & Zoom/Reset Actions
function CameraRig({ selectedPlot, controlsRef, cameraAction }) {
  const { camera } = useThree();

  useEffect(() => {
    if (!controlsRef.current) return;
    if (selectedPlot) {
      const { x, z } = selectedPlot.geometry;
      controlsRef.current.target.lerp(new THREE.Vector3(x, 0, z), 0.45);
      controlsRef.current.update();
    }
  }, [selectedPlot, controlsRef]);

  useEffect(() => {
    if (!controlsRef.current || !cameraAction) return;
    if (cameraAction.type === 'ZOOM_IN') {
      camera.position.multiplyScalar(0.85);
      controlsRef.current.update();
    } else if (cameraAction.type === 'ZOOM_OUT') {
      camera.position.multiplyScalar(1.18);
      controlsRef.current.update();
    } else if (cameraAction.type === 'RESET') {
      camera.position.set(0, 34, 42);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [cameraAction, camera, controlsRef]);

  return null;
}

export default function PlotScene3D({
  plots,
  selectedPlot,
  onSelectPlot,
  selectedAvailability,
  onResetView,
}) {
  const controlsRef = useRef(null);
  const containerRef = useRef(null);
  const [cameraAction, setCameraAction] = React.useState(null);

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  // Tree coordinates around the perimeter and avenues
  const treePositions = [
    [-31, 0, -22], [-31, 0, -12], [-31, 0, -2], [-31, 0, 8], [-31, 0, 18],
    [35, 0, -22], [35, 0, -12], [35, 0, -2], [35, 0, 8], [35, 0, 18],
    [-22, 0, -25], [-12, 0, -25], [0, 0, -25], [12, 0, -25], [24, 0, -25],
    [-4.5, 0, -18], [-4.5, 0, -10], [-4.5, 0, 6], [-4.5, 0, 14],
    [4.5, 0, -18], [4.5, 0, -10], [4.5, 0, 6], [4.5, 0, 14],
  ];

  // Streetlight coordinates along internal roads
  const lightPositions = [
    [-3.8, 0, -15], [3.8, 0, -15],
    [-3.8, 0, -4], [3.8, 0, -4],
    [-3.8, 0, 5], [3.8, 0, 5],
    [-3.8, 0, 15], [3.8, 0, 15],
    [-16, 0, -1.8], [-8, 0, -1.8], [10, 0, -1.8], [18, 0, -1.8],
  ];

  return (
    <div
      ref={containerRef}
      className="relative h-[500px] w-full overflow-hidden rounded-[22px] border-2 border-[#C9A24A]/55 bg-[#10261E] shadow-[0_20px_50px_rgba(11,33,28,0.2)] sm:h-[580px] lg:h-[640px]"
    >
      {/* Top-Right North Compass Badge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 z-20 flex h-11 w-11 flex-col items-center justify-center rounded-full border border-[#E6C56A] bg-[#0B211C]/90 text-[#E6C56A] shadow-md"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M12 2L16 14L12 11.5L8 14L12 2Z" />
        </svg>
        <span className="text-[10px] font-bold leading-none text-white">N</span>
      </div>

      {/* Top-Left Prototype Notice Pill */}
      <div className="pointer-events-none absolute left-1/2 top-4 z-20 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 rounded-full border border-[#C9A24A]/50 bg-[#0B211C]/85 px-3.5 py-2 text-center text-[11px] font-medium leading-relaxed text-[#F8F4EA] backdrop-blur-sm">
        Interactive 3D Colony Prototype • Click any plot to inspect
      </div>

      {/* Bottom-Left Floating Camera Controls (+ / - / Reset / Fit) matching Screenshot */}
      <div className="absolute bottom-5 left-4 z-20 flex flex-col gap-1.5 rounded-2xl border border-[#C9A24A]/40 bg-[#FDFBF6]/95 p-1.5 shadow-lg backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setCameraAction({ type: 'ZOOM_IN', ts: Date.now() })}
          title="Zoom In"
          aria-label="Zoom In"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-[#0B211C] transition-colors hover:bg-[#C9A24A]/20"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setCameraAction({ type: 'ZOOM_OUT', ts: Date.now() })}
          title="Zoom Out"
          aria-label="Zoom Out"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-[#0B211C] transition-colors hover:bg-[#C9A24A]/20"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            setCameraAction({ type: 'RESET', ts: Date.now() });
            onResetView();
          }}
          title="Reset Camera View"
          aria-label="Reset Camera View"
          className="flex h-8 w-8 items-center justify-center rounded-xl text-[#0B211C] transition-colors hover:bg-[#C9A24A]/20"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom-Right Fullscreen Button */}
      <button
        type="button"
        onClick={handleFullscreen}
        title="Toggle Fullscreen"
        aria-label="Toggle Fullscreen"
        className="absolute bottom-5 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A24A]/40 bg-[#FDFBF6]/95 text-[#0B211C] shadow-lg transition-colors hover:bg-[#F3E8CE]"
      >
        <Maximize2 className="h-4 w-4" />
      </button>

      {/* REAL-TIME 3D REACT THREE FIBER CANVAS */}
      <Canvas
        shadows
        camera={{ position: [0, 34, 42], fov: 40, near: 0.5, far: 250 }}
        gl={{ antialias: true }}
      >
        <Suspense
          fallback={
            <Html center>
              <div className="rounded-2xl border border-[#C9A24A] bg-[#0B211C] px-6 py-4 text-sm font-semibold text-[#F8F4EA] shadow-xl">
                Loading 3D Colony Scene...
              </div>
            </Html>
          }
        >
          {/* Warm Golden-Hour Sky & Ambient Lighting */}
          <Sky sunPosition={[60, 25, 40]} turbidity={6} rayleigh={1.2} />
          <ambientLight intensity={0.65} color="#FFF8E7" />
          <directionalLight
            castShadow
            position={[35, 45, 25]}
            intensity={1.35}
            color="#FFE6B8"
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-left={-45}
            shadow-camera-right={45}
            shadow-camera-top={45}
            shadow-camera-bottom={-45}
          />

          {/* Outer Surrounding Greenery Ground Plane */}
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.05, 0]}
            receiveShadow
          >
            <planeGeometry args={[160, 160]} />
            <meshStandardMaterial color="#1F4428" roughness={0.95} />
          </mesh>

          {/* Developed Colony Base Pad */}
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[2, 0.01, -2]}
            receiveShadow
          >
            <planeGeometry args={[72, 52]} />
            <meshStandardMaterial color="#2D5734" roughness={0.9} />
          </mesh>

          {/* INTERNAL ASPHALT ROAD NETWORK */}
          {/* Main North-South Boulevard */}
          <mesh position={[0, 0.04, 0]} receiveShadow>
            <boxGeometry args={[6.2, 0.06, 48]} />
            <meshStandardMaterial color="#2B3033" roughness={0.8} />
          </mesh>
          {/* East-West Cross Road */}
          <mesh position={[2, 0.045, 1.2]} receiveShadow>
            <boxGeometry args={[68, 0.06, 4.8]} />
            <meshStandardMaterial color="#2B3033" roughness={0.8} />
          </mesh>
          {/* Front Main Highway / Bhatera Road Approach */}
          <mesh position={[2, 0.05, 24.5]} receiveShadow>
            <boxGeometry args={[86, 0.07, 6.5]} />
            <meshStandardMaterial color="#222629" roughness={0.75} />
          </mesh>

          {/* Central Landscaped Park & Gazebo */}
          <CentralGardenPark />

          {/* Main Architectural Entrance Gate */}
          <EntranceGateArch />

          {/* Section Floating Labels (A Section - F Section) matching Screenshot */}
          {COLONY_SECTIONS.map((sec) => (
            <Html
              key={sec.id}
              position={sec.center}
              center
              distanceFactor={48}
              zIndexRange={[10, 0]}
            >
              <div className="pointer-events-none select-none rounded-lg border border-[#E6C56A]/70 bg-[#0B211C]/90 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-md whitespace-nowrap">
                {sec.label}
              </div>
            </Html>
          ))}

          {/* ALL INDIVIDUAL CLICKABLE 3D PLOTS */}
          {plots.map((plot) => {
            const isSelected = selectedPlot?.id === plot.id;
            const isDimmed =
              selectedAvailability !== 'All' &&
              plot.availability !== selectedAvailability;

            return (
              <PlotMesh
                key={plot.id}
                plot={plot}
                isSelected={isSelected}
                isDimmed={isDimmed}
                onSelectPlot={onSelectPlot}
              />
            );
          })}

          {/* Trees & Streetlights */}
          {treePositions.map((pos, i) => (
            <ColonyTree key={i} position={pos} scale={0.9 + (i % 3) * 0.15} />
          ))}
          {lightPositions.map((pos, i) => (
            <StreetLight key={i} position={pos} />
          ))}

          <ContactShadows
            position={[0, 0.02, 0]}
            opacity={0.35}
            scale={90}
            blur={2}
            far={20}
          />

          <OrbitControls
            ref={controlsRef}
            enableDamping
            dampingFactor={0.08}
            maxPolarAngle={Math.PI / 2.25}
            minPolarAngle={Math.PI / 6}
            minDistance={14}
            maxDistance={75}
          />

          <CameraRig
            selectedPlot={selectedPlot}
            controlsRef={controlsRef}
            cameraAction={cameraAction}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}



