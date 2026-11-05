// // src/components/explore/ColonyScene3D.jsx
// import React, { useRef, useEffect, useMemo, useState } from 'react';
// import { Canvas, useThree, useFrame } from '@react-three/fiber';
// import { OrbitControls, Html, RoundedBox, ContactShadows } from '@react-three/drei';
// import * as THREE from 'three';
// import { MapPin, Compass, AlertTriangle } from 'lucide-react';

// // Brand & Status Palette matching the reference screenshot
// const STATUS_CONFIG = {
//   available: {
//     label: 'Available',
//     surfaceColor: '#22A447',
//     selectedColor: '#29C254',
//     badgeBg: '#22A447',
//     badgeText: '#FFFFFF',
//   },
//   booked: {
//     label: 'Booked',
//     surfaceColor: '#D4921A',
//     selectedColor: '#E9A321',
//     badgeBg: '#E9A321',
//     badgeText: '#1F1908',
//   },
//   sold: {
//     label: 'Sold',
//     surfaceColor: '#B83731',
//     selectedColor: '#E34B45',
//     badgeBg: '#E34B45',
//     badgeText: '#FFFFFF',
//   },
// };

// /**
//  * Properly disposes Three.js geometries and materials on unmount.
//  */
// function SceneCleanup() {
//   const { gl, scene } = useThree();
//   useEffect(() => {
//     return () => {
//       scene.traverse((object) => {
//         if (object.geometry) object.geometry.dispose();
//         if (object.material) {
//           if (Array.isArray(object.material)) {
//             object.material.forEach((mat) => mat.dispose());
//           } else {
//             object.material.dispose();
//           }
//         }
//       });
//       gl.renderLists.dispose();
//     };
//   }, [gl, scene]);
//   return null;
// }

// /**
//  * Handles smooth camera movements for Zoom In, Zoom Out, Reset View, and plot focus.
//  */
// function CameraRig({
//   controlsRef,
//   cameraAction,
//   focusedPlotPosition,
//   prefersReducedMotion,
// }) {
//   const { camera } = useThree();
//   const defaultCameraPos = useMemo(() => new THREE.Vector3(0, 34, 38), []);
//   const defaultTarget = useMemo(() => new THREE.Vector3(0, 0, 1.5), []);

//   useEffect(() => {
//     if (!cameraAction || !controlsRef.current) return;
//     const controls = controlsRef.current;

//     if (cameraAction.type === 'RESET') {
//       camera.position.copy(defaultCameraPos);
//       controls.target.copy(defaultTarget);
//       controls.update();
//     } else if (cameraAction.type === 'ZOOM_IN') {
//       const direction = new THREE.Vector3()
//         .subVectors(controls.target, camera.position)
//         .normalize();
//       if (camera.position.distanceTo(controls.target) > 16) {
//         camera.position.addScaledVector(direction, 5);
//         controls.update();
//       }
//     } else if (cameraAction.type === 'ZOOM_OUT') {
//       const direction = new THREE.Vector3()
//         .subVectors(controls.target, camera.position)
//         .normalize();
//       if (camera.position.distanceTo(controls.target) < 75) {
//         camera.position.addScaledVector(direction, -5);
//         controls.update();
//       }
//     }
//   }, [cameraAction, camera, controlsRef, defaultCameraPos, defaultTarget]);

//   useFrame((_, delta) => {
//     if (!focusedPlotPosition || !controlsRef.current) return;
//     const targetVec = new THREE.Vector3(
//       focusedPlotPosition[0],
//       0,
//       focusedPlotPosition[2]
//     );
//     if (prefersReducedMotion) {
//       controlsRef.current.target.copy(targetVec);
//     } else {
//       controlsRef.current.target.lerp(targetVec, Math.min(1, delta * 4.5));
//     }
//     controlsRef.current.update();
//   });

//   return null;
// }

// /**
//  * Colony roads, grand entrance portal gate, gazebo park, streetlights, and trees.
//  */
// function ColonyLandscaping({ environmentGeometry }) {
//   const trees = environmentGeometry?.trees || [];
//   const streetLights = environmentGeometry?.streetLights || [];

//   return (
//     <group>
//       {/* Surrounding Forest Terrain */}
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]} receiveShadow>
//         <planeGeometry args={[140, 110]} />
//         <meshStandardMaterial color="#153222" roughness={0.9} />
//       </mesh>

//       {/* Plotted Colony Compound Base */}
//       <RoundedBox
//         args={[62, 0.2, 40]}
//         position={[-2, -0.05, -1]}
//         radius={0.08}
//         receiveShadow
//       >
//         <meshStandardMaterial color="#254A33" roughness={0.85} />
//       </RoundedBox>

//       {/* Front Highway & Internal Asphalt Roads */}
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 16.5]} receiveShadow>
//         <planeGeometry args={[72, 5.2]} />
//         <meshStandardMaterial color="#2A2E35" roughness={0.75} />
//       </mesh>
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-8.2, 0.03, 0.5]} receiveShadow>
//         <planeGeometry args={[3.6, 28]} />
//         <meshStandardMaterial color="#323741" roughness={0.7} />
//       </mesh>
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[10.5, 0.03, 0.5]} receiveShadow>
//         <planeGeometry args={[3.6, 28]} />
//         <meshStandardMaterial color="#323741" roughness={0.7} />
//       </mesh>
//       <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2, 0.03, -5.5]} receiveShadow>
//         <planeGeometry args={[52, 3.4]} />
//         <meshStandardMaterial color="#323741" roughness={0.7} />
//       </mesh>

//       {/* Landscaped Park & Gazebo (Bottom Left) */}
//       <group position={[-19.5, 0.08, 11.2]}>
//         <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
//           <circleGeometry args={[3.8, 32]} />
//           <meshStandardMaterial color="#337542" roughness={0.8} />
//         </mesh>
//         <mesh position={[0, 0.2, 0]} castShadow>
//           <cylinderGeometry args={[1.5, 1.7, 0.3, 8]} />
//           <meshStandardMaterial color="#DEC89C" />
//         </mesh>
//         <mesh position={[0, 1.5, 0]} castShadow>
//           <coneGeometry args={[1.9, 1.1, 8]} />
//           <meshStandardMaterial color="#8C4A27" roughness={0.6} />
//         </mesh>
//       </group>

//       {/* Manodhya Residency Entrance Gate (Bottom Center) */}
//       <group position={[1.2, 0, 13.5]}>
//         <mesh position={[-3.4, 1.6, 0]} castShadow receiveShadow>
//           <boxGeometry args={[1.6, 3.2, 1.3]} />
//           <meshStandardMaterial color="#DFD8C8" roughness={0.4} />
//         </mesh>
//         <mesh position={[3.6, 1.6, 0]} castShadow receiveShadow>
//           <boxGeometry args={[2.2, 3.2, 1.3]} />
//           <meshStandardMaterial color="#1E2224" roughness={0.4} />
//         </mesh>
//         <mesh position={[0.1, 3.3, 0]} castShadow receiveShadow>
//           <boxGeometry args={[9.8, 0.5, 1.6]} />
//           <meshStandardMaterial color="#C9A24A" metalness={0.35} roughness={0.3} />
//         </mesh>
//         <pointLight position={[0, 2.4, 1.2]} intensity={1.1} distance={9} color="#F5D076" />
//       </group>

//       {/* Trees */}
//       {trees.map((pos, idx) => (
//         <group key={`tree-${idx}`} position={pos}>
//           <mesh position={[0, 0.55, 0]} castShadow>
//             <cylinderGeometry args={[0.16, 0.24, 1.1, 7]} />
//             <meshStandardMaterial color="#5C4028" />
//           </mesh>
//           <mesh position={[0, 1.65, 0]} castShadow>
//             <sphereGeometry args={[1.05, 10, 10]} />
//             <meshStandardMaterial color="#2D6E36" roughness={0.8} />
//           </mesh>
//           <mesh position={[0.25, 2.2, 0.15]} castShadow>
//             <sphereGeometry args={[0.75, 8, 8]} />
//             <meshStandardMaterial color="#3F8C49" roughness={0.75} />
//           </mesh>
//         </group>
//       ))}

//       {/* Streetlights */}
//       {streetLights.map((pos, idx) => (
//         <group key={`light-${idx}`} position={pos}>
//           <mesh position={[0, 1.25, 0]}>
//             <cylinderGeometry args={[0.05, 0.07, 2.5, 6]} />
//             <meshStandardMaterial color="#4A525D" metalness={0.6} />
//           </mesh>
//           <mesh position={[0, 2.55, 0]}>
//             <sphereGeometry args={[0.15, 8, 8]} />
//             <meshBasicMaterial color="#FFF3C4" />
//           </mesh>
//         </group>
//       ))}
//     </group>
//   );
// }

// /**
//  * Individual interactive 3D plot mesh synchronized with its mock/backend record.
//  */
// function PlotMesh({ plot, isSelected, isDimmedByFilter, onSelectPlot }) {
//   const [hovered, setHovered] = useState(false);

//   const statusKey = String(plot.status || '').toLowerCase();
//   const config = STATUS_CONFIG[statusKey] || STATUS_CONFIG.available;

//   const position = plot.geometryReference?.position || [0, 0, 0];
//   const size = plot.geometryReference?.size || [4.5, 4.5];
//   const rotationY = plot.geometryReference?.rotationY || 0;
//   const [width, depth] = size;

//   const surfaceColor = useMemo(() => {
//     if (isSelected || (hovered && !isDimmedByFilter)) {
//       return config.selectedColor;
//     }
//     return config.surfaceColor;
//   }, [isSelected, hovered, isDimmedByFilter, config]);

//   const opacity = isDimmedByFilter ? 0.25 : 1;

//   return (
//     <group
//       position={[position[0], 0.08, position[2]]}
//       rotation={[0, rotationY, 0]}
//     >
//       {/* Plot Outer Boundary Curb */}
//       <mesh
//         position={[0, isSelected ? 0.14 : 0.05, 0]}
//         receiveShadow
//         castShadow
//         onClick={(e) => {
//           e.stopPropagation();
//           onSelectPlot(plot);
//         }}
//         onPointerOver={(e) => {
//           e.stopPropagation();
//           setHovered(true);
//           document.body.style.cursor = 'pointer';
//         }}
//         onPointerOut={(e) => {
//           e.stopPropagation();
//           setHovered(false);
//           document.body.style.cursor = 'auto';
//         }}
//       >
//         <boxGeometry args={[width, isSelected ? 0.28 : 0.12, depth]} />
//         <meshStandardMaterial
//           color={isSelected ? '#B4FFCA' : '#EAE2CE'}
//           emissive={isSelected ? '#22A447' : '#000000'}
//           emissiveIntensity={isSelected ? 0.5 : 0}
//           transparent={isDimmedByFilter}
//           opacity={opacity}
//           roughness={0.35}
//         />
//       </mesh>

//       {/* Plot Status Colored Surface */}
//       <mesh
//         position={[0, isSelected ? 0.29 : 0.12, 0]}
//         receiveShadow
//         onClick={(e) => {
//           e.stopPropagation();
//           onSelectPlot(plot);
//         }}
//       >
//         <boxGeometry args={[width - 0.26, 0.04, depth - 0.26]} />
//         <meshStandardMaterial
//           color={surfaceColor}
//           emissive={isSelected ? '#1E9E40' : hovered ? surfaceColor : '#000000'}
//           emissiveIntensity={isSelected ? 0.35 : hovered ? 0.15 : 0}
//           transparent={isDimmedByFilter}
//           opacity={opacity}
//           roughness={0.65}
//         />
//       </mesh>

//       {/* Plot Number & Status Text Badge */}
//       <Html
//         position={[0, isSelected ? 0.65 : 0.3, 0]}
//         center
//         distanceFactor={34}
//         zIndexRange={[10, 0]}
//         style={{
//           pointerEvents: 'none',
//           opacity: isDimmedByFilter ? 0.3 : 1,
//           transition: 'opacity 0.2s ease',
//         }}
//       >
//         <div className="flex flex-col items-center select-none">
//           {isSelected && (
//             <div className="mb-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#22A447] text-white shadow-lg ring-2 ring-white animate-bounce">
//               <MapPin className="h-4 w-4 fill-white text-[#22A447]" />
//             </div>
//           )}

//           <span
//             className={`font-sans tracking-tight font-bold text-white drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.9)] ${
//               isSelected ? 'text-base' : 'text-xs'
//             }`}
//           >
//             {plot.plotNumber}
//           </span>

//           <span
//             className="mt-0.5 rounded-full px-2 py-0.5 text-[10px] font-semibold leading-none shadow-sm border border-white/40 whitespace-nowrap"
//             style={{
//               backgroundColor: config.badgeBg,
//               color: config.badgeText,
//             }}
//           >
//             {config.label}
//           </span>
//         </div>
//       </Html>
//     </group>
//   );
// }

// /**
//  * Floating Section Markers (Section A, Section B, Section C)
//  */
// function SectionMarkers({ sections }) {
//   if (!Array.isArray(sections) || sections.length === 0) return null;

//   return (
//     <group>
//       {sections.map((section) => (
//         <Html
//           key={section.id || section.name}
//           position={section.position || [0, 1.8, 0]}
//           center
//           distanceFactor={38}
//           zIndexRange={[20, 0]}
//           style={{ pointerEvents: 'none' }}
//         >
//           <div className="flex items-center gap-1.5 rounded-full bg-[#0B211C]/95 px-3 py-1 text-xs font-semibold text-white shadow-md border border-[#C9A24A]/60 whitespace-nowrap">
//             <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#E9A321] text-[#0B211C]">
//               <MapPin className="h-2.5 w-2.5 fill-current" />
//             </span>
//             <span>{section.name}</span>
//           </div>
//         </Html>
//       ))}
//     </group>
//   );
// }

// export default function ColonyScene3D({
//   plots,
//   sections,
//   environmentGeometry,
//   selectedPlotId,
//   activeStatusFilter,
//   onSelectPlot,
//   cameraAction,
//   focusedPlotPosition,
//   onWebGLError,
//   prefersReducedMotion,
// }) {
//   const controlsRef = useRef(null);

//   const plotsWithGeometry = useMemo(
//     () =>
//       plots.filter(
//         (p) =>
//           p.geometryReference &&
//           Array.isArray(p.geometryReference.position) &&
//           Array.isArray(p.geometryReference.size)
//       ),
//     [plots]
//   );

//   if (plots.length > 0 && plotsWithGeometry.length === 0) {
//     return (
//       <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B211C]/95 p-8 text-center text-[#F8F4EA]">
//         <AlertTriangle className="mb-3 h-10 w-10 text-[#E6C56A]" />
//         <h3 className="font-serif text-xl font-semibold text-white">
//           Plot 3D Geometry Coordinates Required
//         </h3>
//         <p className="mt-2 max-w-md text-sm text-[#F8F4EA]/80">
//           Plot records were loaded, but their 3D coordinates are missing.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="relative h-full w-full select-none">
//       {/* North Compass Indicator */}
//       <div
//         aria-label="Compass North Indicator"
//         className="pointer-events-none absolute right-6 top-20 z-10 hidden lg:flex h-11 w-11 flex-col items-center justify-center rounded-full bg-[#0B211C]/85 text-white shadow-lg border border-white/25 backdrop-blur-sm xl:right-[360px]"
//       >
//         <span className="-mt-1 text-[9px] font-bold tracking-wider text-[#E6C56A]">
//           N
//         </span>
//         <Compass className="h-5 w-5 text-white/90" />
//       </div>

//       <Canvas
//         shadows
//         dpr={[1, 2]}
//         camera={{ position: [0, 34, 38], fov: 36, near: 0.5, far: 220 }}
//         onCreated={({ gl }) => {
//           gl.setClearColor('#143022');
//         }}
//         onError={(err) => {
//           console.error('WebGL error:', err);
//           if (onWebGLError) onWebGLError(err);
//         }}
//       >
//         <SceneCleanup />

//         <ambientLight intensity={0.78} color="#FFFDF7" />
//         <directionalLight
//           castShadow
//           position={[25, 42, 22]}
//           intensity={1.35}
//           color="#FFF3D6"
//           shadow-mapSize-width={2048}
//           shadow-mapSize-height={2048}
//           shadow-camera-far={110}
//           shadow-camera-left={-38}
//           shadow-camera-right={38}
//           shadow-camera-top={38}
//           shadow-camera-bottom={-38}
//         />
//         <hemisphereLight args={['#E6F2FF', '#183625', 0.45]} />

//         <ColonyLandscaping environmentGeometry={environmentGeometry} />
//         <SectionMarkers sections={sections} />

//         <group>
//           {plotsWithGeometry.map((plot) => {
//             const statusNormalized = String(plot.status || '').toLowerCase();
//             const isDimmedByFilter =
//               activeStatusFilter !== 'all' &&
//               statusNormalized !== activeStatusFilter;

//             return (
//               <PlotMesh
//                 key={plot.id}
//                 plot={plot}
//                 isSelected={selectedPlotId === plot.id}
//                 isDimmedByFilter={isDimmedByFilter}
//                 onSelectPlot={onSelectPlot}
//               />
//             );
//           })}
//         </group>

//         <ContactShadows
//           position={[0, 0.01, 0]}
//           opacity={0.35}
//           scale={70}
//           blur={1.8}
//           far={14}
//         />

//         <OrbitControls
//           ref={controlsRef}
//           makeDefault
//           enableDamping={!prefersReducedMotion}
//           dampingFactor={0.08}
//           minDistance={16}
//           maxDistance={75}
//           minPolarAngle={Math.PI / 6}
//           maxPolarAngle={Math.PI / 2.35}
//           minAzimuthAngle={-Math.PI / 3}
//           maxAzimuthAngle={Math.PI / 3}
//           maxPanSpeed={1.2}
//           touches={{
//             ONE: THREE.TOUCH.ROTATE,
//             TWO: THREE.TOUCH.DOLLY_PAN,
//           }}
//         />

//         <CameraRig
//           controlsRef={controlsRef}
//           cameraAction={cameraAction}
//           focusedPlotPosition={focusedPlotPosition}
//           prefersReducedMotion={prefersReducedMotion}
//         />
//       </Canvas>
//     </div>
//   );
// }