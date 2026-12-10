'use client';

import React, { useMemo, useRef, useEffect, useState, useCallback, Component } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

export interface FleetStudioWebGLProps {
  mode: 'bdouble' | 'primemover';
  activeHotspot: 'coupling' | 'brakes' | 'tyres' | 'restraint';
  targetAzimuth: number;
  modelUrl?: string | null;
  onSelectHotspot: (id: 'coupling' | 'brakes' | 'tyres' | 'restraint') => void;
  onWebGLError?: (reason: string) => void;
}

export interface WebGLCapabilities {
  supported: boolean;
  isSoftware: boolean;
}

export function detectWebGLCapabilities(): WebGLCapabilities {
  if (typeof window === 'undefined') {
    return { supported: true, isSoftware: true };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);

    if (!gl) {
      return { supported: false, isSoftware: true };
    }

    let isSoftware = false;
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = String(
        gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || ''
      );
      isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render|Mesa/i.test(
        renderer
      );
    }

    const loseContext = gl.getExtension('WEBGL_lose_context');
    loseContext?.loseContext();

    return { supported: true, isSoftware };
  } catch {
    return { supported: false, isSoftware: true };
  }
}

function disposeObject3DResources(root: THREE.Object3D) {
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    node.geometry?.dispose();
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    for (const mat of materials) {
      if (!mat) continue;
      for (const value of Object.values(mat)) {
        if (value instanceof THREE.Texture) {
          value.dispose();
        }
      }
      mat.dispose();
    }
  });
}

/**
 * Generates an offline PMREM studio environment map via Three.js RoomEnvironment.
 * Zero external HDRI network calls, accurate metallic/clearcoat reflections, full disposal on unmount.
 */
function StudioRoomEnvironment({ intensity }: { intensity: number }) {
  const getThree = useThree((s) => s.get);

  useEffect(() => {
    const { gl, scene, invalidate } = getThree();
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const envTarget = pmrem.fromScene(room, 0.04);

    scene.environment = envTarget.texture;
    scene.environmentIntensity = intensity;
    invalidate();

    return () => {
      scene.environment = null;
      envTarget.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [getThree, intensity]);

  return null;
}

/**
 * Real GLTF / GLB loader pipeline with optional Draco decoder support.
 * Auto-centers and scales any dropped-in Kenworth B-double GLB onto the studio plinth.
 */
function GlbTruckAsset({
  url,
  castShadow,
  onLoadFailed,
}: {
  url: string;
  castShadow: boolean;
  onLoadFailed: (reason: string) => void;
}) {
  const [loadedScene, setLoadedScene] = useState<THREE.Group | null>(null);
  const { invalidate } = useThree();

  useEffect(() => {
    let cancelled = false;
    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/assets/models/draco/');
    loader.setDRACOLoader(dracoLoader);

    let mountedGroup: THREE.Group | null = null;

    loader.load(
      url,
      (gltf) => {
        if (cancelled) {
          disposeObject3DResources(gltf.scene);
          return;
        }
        const root = gltf.scene;
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const targetSpan = 14.5;
        const scale = targetSpan / maxDim;

        root.scale.setScalar(scale);
        root.position.set(
          -center.x * scale,
          -box.min.y * scale + 0.02,
          -center.z * scale
        );

        root.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.castShadow = castShadow;
            obj.receiveShadow = true;
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of mats) {
              if (m instanceof THREE.MeshStandardMaterial) {
                m.envMapIntensity = 1.2;
              }
            }
          }
        });

        mountedGroup = root;
        setLoadedScene(root);
        invalidate();
      },
      undefined,
      () => {
        if (!cancelled) {
          onLoadFailed('The 3D vehicle asset could not be loaded.');
        }
      }
    );

    return () => {
      cancelled = true;
      dracoLoader.dispose();
      if (mountedGroup) {
        disposeObject3DResources(mountedGroup);
      }
    };
  }, [url, castShadow, invalidate, onLoadFailed]);

  if (!loadedScene) return null;
  return <primitive object={loadedScene} />;
}

/**
 * Interactive 3D Schematic Demo fallback rig.
 * Transparently labeled as a schematic demo and used ONLY when no licensed .glb file is configured.
 */
function SchematicRigDemo({
  mode,
  activeHotspot,
  onSelectHotspot,
}: {
  mode: 'bdouble' | 'primemover';
  activeHotspot: 'coupling' | 'brakes' | 'tyres' | 'restraint';
  onSelectHotspot: (id: 'coupling' | 'brakes' | 'tyres' | 'restraint') => void;
}) {
  const { invalidate } = useThree();

  const cabGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2.1, 0);
    shape.lineTo(2.4, 0);
    shape.lineTo(2.45, 0.95);
    shape.quadraticCurveTo(2.4, 1.35, 1.9, 1.45);
    shape.lineTo(0.85, 1.55);
    shape.lineTo(0.35, 2.45);
    shape.quadraticCurveTo(0.2, 2.68, -0.15, 2.7);
    shape.lineTo(-1.85, 2.7);
    shape.quadraticCurveTo(-2.1, 2.68, -2.1, 2.4);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 2.05,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.1,
      bevelSegments: 4,
    });
    geom.center();
    return geom;
  }, []);

  const wheelGeometry = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.22),
      new THREE.Vector2(0.46, -0.22),
      new THREE.Vector2(0.52, -0.16),
      new THREE.Vector2(0.53, 0.16),
      new THREE.Vector2(0.46, 0.22),
      new THREE.Vector2(0.0, 0.22),
    ];
    return new THREE.LatheGeometry(pts, 28);
  }, []);

  useEffect(() => {
    invalidate();
  }, [mode, activeHotspot, invalidate]);

  useEffect(() => {
    return () => {
      cabGeometry.dispose();
      wheelGeometry.dispose();
    };
  }, [cabGeometry, wheelGeometry]);

  const wheelAxlesX =
    mode === 'bdouble'
      ? [4.95, 2.7, 1.55, -0.85, -1.95, -3.05, -5.55, -6.65, -7.75]
      : [2.25, 0.1, -1.05];

  const rigOffsetX = mode === 'bdouble' ? 1.2 : 0;

  const hotspotPositions: Record<
    'coupling' | 'brakes' | 'tyres' | 'restraint',
    [number, number, number]
  > = {
    coupling: [mode === 'bdouble' ? 2.1 : -0.5, 1.25, 0.9],
    brakes: [mode === 'bdouble' ? 1.6 : 0.1, 0.72, 1.38],
    tyres: [mode === 'bdouble' ? 4.95 : 2.25, 0.62, 1.42],
    restraint: [mode === 'bdouble' ? -2.2 : -0.6, 2.55, 1.38],
  };

  return (
    <group position={[rigOffsetX, 0, 0]}>
      {/* Heavy Steel Chassis Rails */}
      <mesh position={[mode === 'bdouble' ? 3.2 : 0.7, 0.78, 0.45]}>
        <boxGeometry args={[5.4, 0.24, 0.14]} />
        <meshStandardMaterial color="#1B212A" metalness={0.82} roughness={0.34} />
      </mesh>
      <mesh position={[mode === 'bdouble' ? 3.2 : 0.7, 0.78, -0.45]}>
        <boxGeometry args={[5.4, 0.24, 0.14]} />
        <meshStandardMaterial color="#1B212A" metalness={0.82} roughness={0.34} />
      </mesh>

      {/* Prime Mover Cab */}
      <group position={[mode === 'bdouble' ? 3.9 : 1.4, 2.1, 0]}>
        <mesh geometry={cabGeometry} castShadow>
          <meshPhysicalMaterial
            color="#B81212"
            metalness={0.38}
            roughness={0.2}
            clearcoat={0.96}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Tinted Windshield */}
        <mesh position={[0.78, 0.65, 0]} rotation={[0, 0, -0.34]}>
          <boxGeometry args={[0.1, 0.88, 1.98]} />
          <meshPhysicalMaterial
            color="#0B131C"
            metalness={0.25}
            roughness={0.06}
            clearcoat={1}
          />
        </mesh>

        {/* Polished Chrome Bullbar & Grille */}
        <mesh position={[2.46, -0.45, 0]}>
          <boxGeometry args={[0.22, 1.12, 2.15]} />
          <meshStandardMaterial color="#DCE3EA" metalness={0.94} roughness={0.14} />
        </mesh>

        {/* Highway Gold Trim Stripe */}
        <mesh position={[0.25, -0.22, 1.13]}>
          <boxGeometry args={[3.8, 0.12, 0.04]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0.25, -0.22, -1.13]}>
          <boxGeometry args={[3.8, 0.12, 0.04]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.18} />
        </mesh>

        {/* Twin Chrome Exhaust Stacks */}
        {[-1.24, 1.24].map((zPos) => (
          <mesh key={zPos} position={[-1.65, 0.85, zPos]}>
            <cylinderGeometry args={[0.08, 0.08, 2.7, 16]} />
            <meshStandardMaterial color="#E5EBF2" metalness={0.95} roughness={0.12} />
          </mesh>
        ))}

        {/* Twin Polished Fuel Tanks */}
        {[-1.08, 1.08].map((zPos) => (
          <mesh
            key={`tank-${zPos}`}
            position={[-0.35, -1.12, zPos]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.32, 0.32, 1.85, 20]} />
            <meshStandardMaterial color="#CFD7E2" metalness={0.92} roughness={0.16} />
          </mesh>
        ))}
      </group>

      {/* Fifth-Wheel Turntable */}
      <mesh position={[mode === 'bdouble' ? 2.1 : -0.5, 1.05, 0]}>
        <cylinderGeometry args={[0.52, 0.56, 0.16, 24]} />
        <meshStandardMaterial color="#3A424E" metalness={0.85} roughness={0.32} />
      </mesh>

      {/* B-Double Lead & Rear Curtain-Siders */}
      {mode === 'bdouble' && (
        <group>
          <group position={[-1.05, 2.48, 0]}>
            <mesh castShadow>
              <boxGeometry args={[5.4, 2.65, 2.38]} />
              <meshPhysicalMaterial
                color="#A90E12"
                metalness={0.25}
                roughness={0.38}
                clearcoat={0.42}
              />
            </mesh>
            <mesh position={[0, -0.85, 1.2]}>
              <boxGeometry args={[5.35, 0.18, 0.02]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[0, -0.85, -1.2]}>
              <boxGeometry args={[5.35, 0.18, 0.02]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.88} roughness={0.22} />
            </mesh>
          </group>

          <group position={[-6.45, 2.48, 0]}>
            <mesh castShadow>
              <boxGeometry args={[4.85, 2.65, 2.38]} />
              <meshPhysicalMaterial
                color="#9D0D11"
                metalness={0.25}
                roughness={0.38}
                clearcoat={0.42}
              />
            </mesh>
            <mesh position={[0, -0.85, 1.2]}>
              <boxGeometry args={[4.8, 0.18, 0.02]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[0, -0.85, -1.2]}>
              <boxGeometry args={[4.8, 0.18, 0.02]} />
              <meshStandardMaterial color="#D4AF37" metalness={0.88} roughness={0.22} />
            </mesh>
          </group>
        </group>
      )}

      {/* Multi-Axle Lathed Wheels & Chrome Hubs */}
      {wheelAxlesX.map((xPos, idx) => (
        <group key={`axle-${idx}`} position={[xPos, 0.54, 0]}>
          {[-1.08, 1.08].map((zPos) => (
            <group key={`wheel-${zPos}`} position={[0, 0, zPos]}>
              <mesh geometry={wheelGeometry} rotation={[Math.PI / 2, 0, 0]}>
                <meshStandardMaterial color="#181C22" roughness={0.82} metalness={0.12} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.28, 0.28, 0.48, 18]} />
                <meshStandardMaterial color="#CFD6DE" metalness={0.92} roughness={0.16} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Interactive Inspection Hotspot Beacons */}
      {(
        Object.keys(hotspotPositions) as Array<
          'coupling' | 'brakes' | 'tyres' | 'restraint'
        >
      ).map((id) => {
        const isActive = activeHotspot === id;
        const pos = hotspotPositions[id];
        return (
          <mesh
            key={id}
            position={pos}
            onClick={(e) => {
              e.stopPropagation();
              onSelectHotspot(id);
            }}
          >
            <sphereGeometry args={[isActive ? 0.22 : 0.15, 20, 20]} />
            <meshStandardMaterial
              color={isActive ? '#F0B452' : '#C81010'}
              emissive={isActive ? '#D4AF37' : '#C81010'}
              emissiveIntensity={isActive ? 1.45 : 0.85}
              roughness={0.2}
              metalness={0.4}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/**
 * Showroom floor plinth shared by both GLB and Schematic modes.
 */
function StudioTurntablePlinth() {
  return (
    <group>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <cylinderGeometry args={[10.5, 10.9, 0.16, 64]} />
        <meshStandardMaterial color="#141921" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[10.1, 10.22, 64]} />
        <meshStandardMaterial
          color="#D4AF37"
          emissive="#D4AF37"
          emissiveIntensity={0.65}
          roughness={0.28}
          metalness={0.85}
        />
      </mesh>
    </group>
  );
}

function CameraPresetController({
  targetAzimuth,
  mode,
  controlsRef,
}: {
  targetAzimuth: number;
  mode: 'bdouble' | 'primemover';
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const invalidate = useThree((s) => s.invalidate);
  const desiredPos = useRef(new THREE.Vector3(9.5, 4.1, 10.5));
  const isTransitioning = useRef(false);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cancelTransition = () => {
      isTransitioning.current = false;
    };
    controls.addEventListener('start', cancelTransition);
    return () => {
      controls.removeEventListener('start', cancelTransition);
    };
  }, [controlsRef]);

  useEffect(() => {
    const radius = mode === 'bdouble' ? 14.2 : 9.4;
    desiredPos.current.set(
      Math.sin(targetAzimuth) * radius,
      3.9,
      Math.cos(targetAzimuth) * radius
    );
    isTransitioning.current = true;
    invalidate();
  }, [targetAzimuth, mode, invalidate]);

  useFrame((state, delta) => {
    if (!isTransitioning.current) return;
    const step = Math.min(delta, 0.05);
    const cam = state.camera;
    const nx = THREE.MathUtils.damp(cam.position.x, desiredPos.current.x, 5.5, step);
    const ny = THREE.MathUtils.damp(cam.position.y, desiredPos.current.y, 5.5, step);
    const nz = THREE.MathUtils.damp(cam.position.z, desiredPos.current.z, 5.5, step);
    cam.position.set(nx, ny, nz);
    controlsRef.current?.update();

    if (cam.position.distanceTo(desiredPos.current) < 0.05) {
      cam.position.copy(desiredPos.current);
      isTransitioning.current = false;
      controlsRef.current?.update();
    } else {
      state.invalidate();
    }
  });

  return null;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLCanvasErrorBoundary extends Component<
  { children: React.ReactNode; onError: (reason: string) => void },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError('The 3D renderer encountered an unexpected initialization error.');
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function FleetStudioWebGL({
  mode,
  activeHotspot,
  targetAzimuth,
  modelUrl = null,
  onSelectHotspot,
  onWebGLError,
}: FleetStudioWebGLProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [capabilities] = useState<WebGLCapabilities>(() => detectWebGLCapabilities());
  const [isInView, setIsInView] = useState(true);
  const [glbFailed, setGlbFailed] = useState(false);

  const reportError = useCallback(
    (reason: string) => {
      onWebGLError?.(reason);
    },
    [onWebGLError]
  );

  useEffect(() => {
    if (!capabilities.supported) {
      reportError('WebGL graphics acceleration is unavailable in this browser.');
    }
  }, [capabilities.supported, reportError]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!capabilities.supported) {
    return null;
  }

  const isSoftGl = capabilities.isSoftware;
  const shouldLoadGlb = Boolean(modelUrl && !glbFailed);

  return (
    <WebGLCanvasErrorBoundary onError={reportError}>
      <div
        ref={containerRef}
        className="w-full h-full relative"
        data-testid="fleet-studio-webgl"
        data-webgl-mode={shouldLoadGlb ? 'glb' : 'schematic'}
      >
        <Canvas
          frameloop={isInView ? 'demand' : 'never'}
          dpr={isSoftGl ? 1 : [1, 1.75]}
          shadows={!isSoftGl}
          camera={{ position: [9.5, 4.1, 10.5], fov: 38, near: 0.1, far: 120 }}
          gl={{
            antialias: !isSoftGl,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              reportError('WebGL graphics context was interrupted.');
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
          }}
        >
          <color attach="background" args={['#0F141B']} />
          <fog attach="fog" args={['#0F141B', 22, 48]} />

          <StudioRoomEnvironment intensity={isSoftGl ? 0.6 : 0.95} />

          <hemisphereLight args={['#D7E6FF', '#1E1612', 0.55]} />
          <directionalLight
            position={[12, 14, 10]}
            intensity={1.65}
            color="#FFF3D6"
            castShadow={!isSoftGl}
          />
          <directionalLight
            position={[-10, 6, -8]}
            intensity={0.85}
            color="#B7D2FF"
          />

          <StudioTurntablePlinth />

          {shouldLoadGlb && modelUrl ? (
            <GlbTruckAsset
              url={modelUrl}
              castShadow={!isSoftGl}
              onLoadFailed={() => setGlbFailed(true)}
            />
          ) : (
            <SchematicRigDemo
              mode={mode}
              activeHotspot={activeHotspot}
              onSelectHotspot={onSelectHotspot}
            />
          )}

          {!isSoftGl && (
            <ContactShadows
              position={[0, 0.02, 0]}
              opacity={0.55}
              scale={24}
              blur={2.2}
              far={6}
            />
          )}

          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            enableDamping
            dampingFactor={0.07}
            minDistance={5.5}
            maxDistance={21}
            minPolarAngle={0.25}
            maxPolarAngle={Math.PI / 2 - 0.06}
            target={[0, 1.45, 0]}
          />

          <CameraPresetController
            targetAzimuth={targetAzimuth}
            mode={mode}
            controlsRef={controlsRef}
          />
        </Canvas>
      </div>
    </WebGLCanvasErrorBoundary>
  );
}
