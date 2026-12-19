import { ComponentRef, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { HISTORICAL_ARCS } from '../data/prophets';
import { Language, Prophet } from '../types/atlas';
import {
  buildGreatCircleCurve,
  computeMarkerPositions,
  GLOBE_RADIUS,
  latLngToVector3,
  PositionedMarker,
  surfaceQuaternion,
} from '../three/geoMath';
import { createGlobeTextures } from '../three/globeTextures';

export interface GlobeSceneProps {
  prophets: Prophet[];
  selectedProphetId: string | null;
  onSelectProphet: (id: string) => void;
  language: Language;
  showArcs: boolean;
  showLabels: boolean;
  autoRotate: boolean;
  resetSignal: number;
  zoomSignal: { delta: number; seq: number };
  focusTarget: { lat: number; lng: number; seq: number } | null;
  onWebGLFail?: () => void;
  onWebGLRestore?: () => void;
}

const DEFAULT_CAMERA_POS = latLngToVector3(26, 36, 4.95);
const _targetVec = new THREE.Vector3();

function detectSoftwareGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function MuseumEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = new RoomEnvironment();
    const rt = pmrem.fromScene(env, 0.04);
    scene.environment = rt.texture;
    env.dispose();
    pmrem.dispose();
    return () => {
      scene.environment = null;
      rt.dispose();
    };
  }, [gl, scene]);

  return null;
}

function AmbientDust() {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6.5 + Math.random() * 9.0;
      const theta = Math.acos(2 * Math.random() - 1);
      const phi = Math.random() * Math.PI * 2;
      positions[i * 3] = r * Math.sin(theta) * Math.cos(phi);
      positions[i * 3 + 1] = r * Math.cos(theta);
      positions[i * 3 + 2] = r * Math.sin(theta) * Math.sin(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: '#D6AD60',
      size: 0.032,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      sizeAttenuation: true,
    });
    return { geometry: geo, material: mat };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.008;
    }
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function AstrolabeRings() {
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.015;
    if (ringBRef.current) ringBRef.current.rotation.y -= delta * 0.01;
  });

  return (
    <group>
      {/* Subtle museum meridian armillary ring */}
      <mesh ref={ringARef} rotation={[Math.PI / 2, 0.25, 0]}>
        <torusGeometry args={[GLOBE_RADIUS + 0.36, 0.0055, 8, 128]} />
        <meshStandardMaterial
          color="#9E8048"
          metalness={0.85}
          roughness={0.32}
          transparent
          opacity={0.45}
        />
      </mesh>
      <mesh ref={ringBRef} rotation={[0.45, 0.6, 0.2]}>
        <torusGeometry args={[GLOBE_RADIUS + 0.44, 0.004, 8, 128]} />
        <meshStandardMaterial
          color="#D6AD60"
          metalness={0.9}
          roughness={0.28}
          transparent
          opacity={0.24}
        />
      </mesh>
    </group>
  );
}

function StoneGlobe() {
  const { gl } = useThree();
  const textures = useMemo(() => {
    const aniso = Math.min(gl.capabilities.getMaxAnisotropy(), 8);
    return createGlobeTextures(aniso);
  }, [gl]);

  useEffect(() => {
    return () => {
      textures.dispose();
    };
  }, [textures]);

  return (
    <group>
      <mesh receiveShadow castShadow>
        <sphereGeometry args={[GLOBE_RADIUS, 96, 64]} />
        <meshStandardMaterial
          map={textures.albedoMap}
          bumpMap={textures.bumpMap}
          bumpScale={0.048}
          roughnessMap={textures.roughnessMap}
          roughness={1.0}
          metalness={0.14}
        />
      </mesh>

      {/* Subtle warm atmospheric rim shell */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS * 1.032, 64, 48]} />
        <meshBasicMaterial
          color="#C9A25B"
          side={THREE.BackSide}
          transparent
          opacity={0.07}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

interface ProphetMarkerProps {
  marker: PositionedMarker;
  isSelected: boolean;
  isHovered: boolean;
  showLabel: boolean;
  language: Language;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

function ProphetMarker({
  marker,
  isSelected,
  isHovered,
  showLabel,
  language,
  onSelect,
  onHover,
}: ProphetMarkerProps) {
  const { prophet, displayLat, displayLng, anchorLat, anchorLng, isClustered } = marker;
  const isConfirmed = prophet.certainty === 'confirmed';
  const groupRef = useRef<THREE.Group>(null);
  const crownRef = useRef<THREE.Mesh>(null);

  const position = useMemo(
    () => latLngToVector3(displayLat, displayLng, GLOBE_RADIUS + 0.008),
    [displayLat, displayLng],
  );
  const quaternion = useMemo(
    () => surfaceQuaternion(displayLat, displayLng),
    [displayLat, displayLng],
  );
  const regionRingPos = useMemo(
    () => latLngToVector3(anchorLat, anchorLng, GLOBE_RADIUS + 0.009),
    [anchorLat, anchorLng],
  );
  const regionRingQuat = useMemo(
    () => surfaceQuaternion(anchorLat, anchorLng),
    [anchorLat, anchorLng],
  );

  // Fine hairline link tying fanned cluster pins back to the authentic city anchor
  const anchorLinkGeo = useMemo(() => {
    if (!isClustered) return null;
    const pStart = latLngToVector3(anchorLat, anchorLng, GLOBE_RADIUS + 0.011);
    const pEnd = latLngToVector3(displayLat, displayLng, GLOBE_RADIUS + 0.011);
    const mid = new THREE.Vector3()
      .addVectors(pStart, pEnd)
      .multiplyScalar(0.5)
      .normalize()
      .multiplyScalar(GLOBE_RADIUS + 0.014);
    const curve = new THREE.QuadraticBezierCurve3(pStart, mid, pEnd);
    return new THREE.TubeGeometry(curve, 12, 0.0018, 4, false);
  }, [isClustered, anchorLat, anchorLng, displayLat, displayLng]);

  useEffect(() => {
    return () => {
      anchorLinkGeo?.dispose();
    };
  }, [anchorLinkGeo]);

  // Broad regional ring radius mapped modestly to sphere surface
  const regionRadius = useMemo(() => {
    const deg = prophet.location.regionRadiusDeg ?? 2.2;
    return Math.min(Math.max((deg / 180) * Math.PI * GLOBE_RADIUS * 0.65, 0.04), 0.24);
  }, [prophet.location.regionRadiusDeg]);

  const stemHeight = isConfirmed ? 0.075 : 0.045;
  const activeColor = isSelected ? '#F2D593' : isHovered ? '#E5C27D' : isConfirmed ? '#D6AD60' : '#9C8255';

  useFrame((_, delta) => {
    if (groupRef.current) {
      const targetScale = isSelected ? 1.32 : isHovered ? 1.18 : 1.0;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 10, delta),
      );
    }
    if (crownRef.current && (isSelected || isHovered)) {
      crownRef.current.rotation.y += delta * 1.4;
    }
  });

  const labelText = language === 'bn' ? prophet.nameBn : prophet.nameEn;

  return (
    <group>
      {/* Broad / Disputed regional ring oriented truly tangent to the curved globe surface */}
      {(!isConfirmed || isSelected) && prophet.location.regionRadiusDeg && (
        <group position={regionRingPos} quaternion={regionRingQuat}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[regionRadius * 0.9, regionRadius, 48]} />
            <meshBasicMaterial
              color={isSelected ? '#E5C27D' : isConfirmed ? '#D6AD60' : '#9C8255'}
              side={THREE.DoubleSide}
              transparent
              opacity={isSelected ? 0.55 : isHovered ? 0.42 : 0.24}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}

      {/* Subtle hairline stem tying clustered pins back to their shared city anchor */}
      {anchorLinkGeo && (
        <mesh geometry={anchorLinkGeo}>
          <meshBasicMaterial
            color={isSelected ? '#F2D593' : '#D6AD60'}
            transparent
            opacity={isSelected ? 0.72 : 0.34}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Composite Museum Pin (plinth + stem + faceted brass crown + raycastable hit proxy) */}
      <group
        ref={groupRef}
        position={position}
        quaternion={quaternion}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(prophet.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(prophet.id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHover(null);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Raycastable transparent hit proxy (visible=false would skip raycasting) */}
        <mesh position={[0, stemHeight * 0.7, 0]}>
          <sphereGeometry args={[0.068, 8, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* Base stone & emerald plinth flush on surface */}
        <mesh position={[0, 0.004, 0]}>
          <cylinderGeometry args={[isConfirmed ? 0.022 : 0.026, isConfirmed ? 0.028 : 0.032, 0.008, 12]} />
          <meshStandardMaterial
            color={isSelected ? '#D6AD60' : '#09251D'}
            roughness={0.5}
            metalness={0.45}
          />
        </mesh>

        {/* Brass spire stem */}
        <mesh position={[0, stemHeight / 2 + 0.006, 0]}>
          <cylinderGeometry args={[0.0032, 0.0052, stemHeight, 8]} />
          <meshStandardMaterial color={activeColor} metalness={0.9} roughness={0.22} />
        </mesh>

        {/* Faceted antique-gold finial */}
        <mesh ref={crownRef} position={[0, stemHeight + 0.016, 0]}>
          <octahedronGeometry args={[isConfirmed ? 0.021 : 0.016, 0]} />
          <meshStandardMaterial
            color={activeColor}
            emissive={isSelected ? '#D6AD60' : isHovered ? '#9E7835' : '#2E210C'}
            emissiveIntensity={isSelected ? 0.95 : isHovered ? 0.55 : 0.2}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Small horizontal brass halo for active selection */}
        {isSelected && (
          <mesh position={[0, stemHeight + 0.016, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.04, 0.0028, 8, 32]} />
            <meshBasicMaterial color="#F2D593" transparent opacity={0.85} />
          </mesh>
        )}

        {/* Crisp DOM tooltip on hover/selection or when labels are toggled */}
        {(showLabel || isHovered || isSelected) && (
          <Html
            position={[0, stemHeight + 0.048, 0]}
            center
            distanceFactor={5.2}
            occlude={false}
            style={{ pointerEvents: 'none' }}
          >
            <div
              className={`whitespace-nowrap px-2 py-0.5 text-[11px] tracking-wide transition-opacity ${
                isSelected
                  ? 'bg-[#09251D] text-[#F2D593] border border-[#D6AD60]/60 font-semibold'
                  : isHovered
                    ? 'bg-[#141417]/95 text-[#EAE4D9] border border-[#D6AD60]/40'
                    : 'bg-[#0B0B0D]/80 text-[#D8CFC0] border border-[#2C2924]'
              }`}
            >
              {labelText}
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

function HistoricalArcs({
  selectedProphetId,
  visible,
}: {
  selectedProphetId: string | null;
  visible: boolean;
}) {
  const arcData = useMemo(() => {
    return HISTORICAL_ARCS.map((arc) => {
      const curve = buildGreatCircleCurve(arc.from, arc.to, GLOBE_RADIUS);
      const geo = new THREE.TubeGeometry(curve, 44, 0.0042, 6, false);
      return { arc, geo };
    });
  }, []);

  useEffect(() => {
    return () => {
      arcData.forEach((d) => d.geo.dispose());
    };
  }, [arcData]);

  if (!visible) return null;

  return (
    <group>
      {arcData.map(({ arc, geo }) => {
        const isHighlighted = selectedProphetId
          ? arc.prophetIds.includes(selectedProphetId)
          : false;
        const opacity = selectedProphetId
          ? isHighlighted
            ? 0.92
            : 0.14
          : arc.basis === 'confirmed'
            ? 0.56
            : 0.3;

        return (
          <mesh key={arc.id} geometry={geo}>
            <meshBasicMaterial
              color={isHighlighted ? '#F2D593' : arc.basis === 'confirmed' ? '#D6AD60' : '#9C8255'}
              transparent
              opacity={opacity}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function CameraRig({
  controlsRef,
  resetSignal,
  zoomSignal,
  focusTarget,
  autoRotate,
  isSoftwareGl,
}: {
  controlsRef: React.RefObject<ComponentRef<typeof OrbitControls> | null>;
  resetSignal: number;
  zoomSignal: { delta: number; seq: number };
  focusTarget: { lat: number; lng: number; seq: number } | null;
  autoRotate: boolean;
  isSoftwareGl: boolean;
}) {
  const { camera } = useThree();
  const desiredPosRef = useRef<THREE.Vector3 | null>(null);
  const initialSetRef = useRef(false);

  // Start facing the Arabian Peninsula, Levant, Egypt & Mesopotamia
  useEffect(() => {
    if (!initialSetRef.current) {
      camera.position.copy(DEFAULT_CAMERA_POS);
      camera.lookAt(0, 0, 0);
      initialSetRef.current = true;
    }
  }, [camera]);

  useEffect(() => {
    if (resetSignal > 0) {
      desiredPosRef.current = DEFAULT_CAMERA_POS.clone();
    }
  }, [resetSignal]);

  useEffect(() => {
    if (focusTarget) {
      // Frame the region slightly closer for clear archaeological inspection
      desiredPosRef.current = latLngToVector3(focusTarget.lat, focusTarget.lng, 3.65);
    }
  }, [focusTarget]);

  useEffect(() => {
    if (zoomSignal.seq > 0) {
      const currentDist = camera.position.length();
      const nextDist = THREE.MathUtils.clamp(currentDist + zoomSignal.delta, 2.75, 7.6);
      desiredPosRef.current = camera.position.clone().normalize().multiplyScalar(nextDist);
    }
  }, [zoomSignal, camera]);

  useFrame((_, delta) => {
    if (desiredPosRef.current) {
      const damp = 1 - Math.exp(-5.0 * delta);
      camera.position.lerp(desiredPosRef.current, damp);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(_targetVec.set(0, 0, 0), damp);
        controlsRef.current.update();
      }
      if (camera.position.distanceTo(desiredPosRef.current) < 0.015) {
        desiredPosRef.current = null;
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping={!isSoftwareGl}
      dampingFactor={0.055}
      minDistance={2.65}
      maxDistance={8.0}
      rotateSpeed={0.55}
      zoomSpeed={0.75}
      autoRotate={!isSoftwareGl && autoRotate}
      autoRotateSpeed={0.28}
      onStart={() => {
        // Cancel scripted fly-to so camera never fights manual user drag
        desiredPosRef.current = null;
      }}
    />
  );
}

export function GlobeScene({
  prophets,
  selectedProphetId,
  onSelectProphet,
  language,
  showArcs,
  showLabels,
  autoRotate,
  resetSignal,
  zoomSignal,
  focusTarget,
  onWebGLFail,
  onWebGLRestore,
}: GlobeSceneProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const controlsRef = useRef<ComponentRef<typeof OrbitControls> | null>(null);
  const isSoftwareGl = useMemo(() => detectSoftwareGL(), []);

  const markers = useMemo(() => computeMarkerPositions(prophets), [prophets]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <div className="relative h-full w-full bg-[#09090B]">
      <Canvas
        shadows={!isSoftwareGl}
        dpr={isSoftwareGl ? 1 : [1, 2]}
        camera={{ fov: 38, near: 0.1, far: 60, position: [DEFAULT_CAMERA_POS.x, DEFAULT_CAMERA_POS.y, DEFAULT_CAMERA_POS.z] }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            onWebGLFail?.();
          });
          gl.domElement.addEventListener('webglcontextrestored', () => {
            onWebGLRestore?.();
          });
        }}
      >
        <color attach="background" args={['#09090B']} />
        <fog attach="fog" args={['#09090B', 11, 26]} />

        <MuseumEnvironment />

        {/* Three-point museum lighting rig: warm key, cool-slate hemi fill, emerald rim */}
        <hemisphereLight args={['#B8C4C8', '#14110D', 0.55]} />
        <directionalLight
          position={[8, 6, 7]}
          intensity={2.4}
          color="#F6DFB0"
          castShadow={!isSoftwareGl}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-7, -3, -6]} intensity={0.75} color="#286452" />
        <pointLight position={[0, 5, -5]} intensity={0.65} color="#D6AD60" distance={16} />

        <StoneGlobe />
        <AstrolabeRings />
        <AmbientDust />

        <HistoricalArcs selectedProphetId={selectedProphetId} visible={showArcs} />

        {markers.map((marker) => (
          <ProphetMarker
            key={marker.prophet.id}
            marker={marker}
            isSelected={selectedProphetId === marker.prophet.id}
            isHovered={hoveredId === marker.prophet.id}
            showLabel={showLabels}
            language={language}
            onSelect={onSelectProphet}
            onHover={setHoveredId}
          />
        ))}

        <CameraRig
          controlsRef={controlsRef}
          resetSignal={resetSignal}
          zoomSignal={zoomSignal}
          focusTarget={focusTarget}
          autoRotate={autoRotate && !selectedProphetId && !hoveredId}
          isSoftwareGl={isSoftwareGl}
        />
      </Canvas>
    </div>
  );
}
