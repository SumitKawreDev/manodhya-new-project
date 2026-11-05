// src/components/explore/PlotMesh.jsx
import React, { useState } from 'react';
import { Edges, Html } from '@react-three/drei';

// Subtle, realistic land surface colors by availability status
const STATUS_SURFACE_COLORS = {
  Available: '#4F8A43', // Natural lush turf green
  Booked: '#C8963E',    // Warm amber earth tone
  Sold: '#A64B4B',      // Muted terracotta red
};

export default function PlotMesh({
  plot,
  isSelected,
  isDimmed,
  onSelectPlot,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const { x, z, width, depth } = plot.geometry;

  const baseColor =
    STATUS_SURFACE_COLORS[plot.availability] || STATUS_SURFACE_COLORS.Available;

  // Corner marker offsets
  const halfW = width / 2 - 0.14;
  const halfD = depth / 2 - 0.14;
  const corners = [
    [-halfW, -halfD],
    [halfW, -halfD],
    [-halfW, halfD],
    [halfW, halfD],
  ];

  return (
    <group position={[x, 0, z]}>
      {/* 1. Concrete / Stone Plot Foundation Curb */}
      <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
        <boxGeometry args={[width, 0.16, depth]} />
        <meshStandardMaterial
          color={isDimmed ? '#8A8E8B' : '#D8D2C5'}
          roughness={0.85}
        />
      </mesh>

      {/* 2. Raised Grassy Land Parcel Surface (Independently Clickable) */}
      <mesh
        position={[0, 0.2, 0]}
        receiveShadow
        castShadow
        onClick={(e) => {
          e.stopPropagation();
          onSelectPlot(plot);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setIsHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setIsHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <boxGeometry args={[width - 0.18, 0.12, depth - 0.18]} />
        <meshStandardMaterial
          color={isHovered ? '#66AD57' : baseColor}
          roughness={0.75}
          metalness={0.05}
          transparent={isDimmed}
          opacity={isDimmed ? 0.35 : 1}
          emissive={isSelected ? '#39FF14' : isHovered ? '#C9A24A' : '#000000'}
          emissiveIntensity={isSelected ? 0.28 : isHovered ? 0.15 : 0}
        />

        {/* Crisp Plot Boundary Line */}
        <Edges
          scale={1.002}
          threshold={15}
          color={isSelected ? '#5CFF5C' : isHovered ? '#FFF3D1' : '#E8E2D5'}
        />
      </mesh>

      {/* 3. Glowing Selection Border Frame when Selected */}
      {isSelected && (
        <mesh position={[0, 0.28, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.min(width, depth) * 0.52, Math.min(width, depth) * 0.58, 4]} />
          <meshBasicMaterial color="#4BFF36" side={2} />
        </mesh>
      )}

      {/* 4. Four Physical Corner Boundary Stones */}
      {corners.map(([cx, cz], idx) => (
        <mesh key={idx} position={[cx, 0.29, cz]} castShadow>
          <boxGeometry args={[0.12, 0.14, 0.12]} />
          <meshStandardMaterial
            color={isSelected ? '#E6C56A' : '#F5F2EB'}
            roughness={0.6}
          />
        </mesh>
      ))}

      {/* 5. Plot Number Label & Floating Selected Callout Pill */}
      {isSelected ? (
        <Html
          position={[0, 1.65, 0]}
          center
          distanceFactor={38}
          zIndexRange={[20, 0]}
        >
          <div className="pointer-events-none flex flex-col items-center">
            <div className="rounded-xl border-2 border-[#4BFF36] bg-white px-3 py-1 text-xs font-extrabold text-[#0B211C] shadow-[0_8px_20px_rgba(0,0,0,0.35)] whitespace-nowrap">
              {plot.plotNumber}
            </div>
            <div className="h-3 w-0.5 bg-[#4BFF36]" />
          </div>
        </Html>
      ) : (
        !isDimmed && (
          <Html
            position={[0, 0.35, 0]}
            center
            distanceFactor={45}
            zIndexRange={[5, 0]}
          >
            <span className="pointer-events-none select-none rounded bg-[#0B211C]/70 px-1.5 py-0.5 text-[9px] font-semibold text-white/95 backdrop-blur-[1px]">
              {plot.plotNumber}
            </span>
          </Html>
        )
      )}
    </group>
  );
}




