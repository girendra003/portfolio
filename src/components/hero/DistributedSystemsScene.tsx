"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
const positions: [number, number, number][] = [
  [-2.8, 0.8, 0.2],
  [2.4, 1.5, -0.5],
  [2.7, -1.1, 0.9],
  [-1.7, -2, 0.2],
  [0.3, 2.8, -1.2],
  [-0.6, -0.5, 2.8],
];
function Network({ paused }: { paused: boolean }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const dots = useRef<THREE.InstancedMesh>(null);
  const time = useRef(0);
  const scroll = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const wires = useMemo(
    () =>
      positions.map((p) =>
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(),
          new THREE.Vector3(...p),
        ]),
      ),
    [],
  );
  const points = useMemo(() => {
    const values = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i++) {
      const phi = i * 2.39996;
      const y = 1 - (i / 239) * 2;
      const r = Math.sqrt(1 - y * y);
      const radius = 3.5 + (i % 7) * 0.13;
      values.set(
        [Math.cos(phi) * r * radius, y * radius, Math.sin(phi) * r * radius],
        i * 3,
      );
    }
    return values;
  }, []);
  useEffect(() => {
    const update = () => {
      scroll.current = Math.min(scrollY / innerHeight, 1);
    };
    addEventListener("scroll", update, { passive: true });
    return () => {
      removeEventListener("scroll", update);
      wires.forEach((g) => g.dispose());
    };
  }, [wires]);
  useFrame((state, delta) => {
    if (paused) return;
    time.current += Math.min(delta, 0.04);
    const t = time.current;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        state.pointer.x * 0.2 + t * 0.045,
        0.025,
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        -0.12 + state.pointer.y * 0.12 + scroll.current * 0.35,
        0.025,
      );
    }
    if (core.current) {
      core.current.rotation.y = t * 0.12;
      core.current.rotation.z = 0.13 + Math.sin(t * 0.4) * 0.045;
    }
    if (dots.current) {
      positions.forEach((p, i) => {
        const phase = (t * 0.16 + i * 0.16) % 1;
        dummy.position.set(p[0] * phase, p[1] * phase, p[2] * phase);
        dummy.scale.setScalar(0.035);
        dummy.updateMatrix();
        dots.current!.setMatrixAt(i, dummy.matrix);
      });
      dots.current.instanceMatrix.needsUpdate = true;
    }
  });
  return (
    <group ref={group} rotation={[-0.12, 0, 0]}>
      <ambientLight intensity={1.5} />
      <pointLight position={[2, 3, 4]} intensity={30} color="#c2f866" />
      <pointLight position={[-3, -2, 2]} intensity={15} color="#e8fbd1" />
      <group ref={core} rotation={[0.15, 0.4, 0.13]}>
        <mesh>
          <icosahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#253820"
            metalness={0.82}
            roughness={0.27}
            flatShading
          />
        </mesh>
        <mesh scale={1.008}>
          <icosahedronGeometry args={[1.05, 0]} />
          <meshBasicMaterial
            color="#c4ff75"
            wireframe
            transparent
            opacity={0.75}
          />
        </mesh>
        <mesh scale={0.65}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial
            color="#bfff6a"
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>
      </group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.6, i * 0.7, i * 0.6]}>
          <torusGeometry args={[2.3 + i * 0.3, 0.008, 6, 120]} />
          <meshBasicMaterial
            color="#b3d987"
            transparent
            opacity={0.3 - i * 0.06}
          />
        </mesh>
      ))}
      {positions.map((p, i) => (
        <group key={i}>
          <lineSegments geometry={wires[i]}>
            <lineBasicMaterial color="#81986b" transparent opacity={0.3} />
          </lineSegments>
          <mesh position={p} rotation={[0.2, i * 0.5, 0.3]}>
            <boxGeometry args={[0.26, 0.26, 0.26]} />
            <meshStandardMaterial
              color="#b6db8d"
              emissive="#547b28"
              emissiveIntensity={0.4}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}
      <instancedMesh ref={dots} args={[undefined, undefined, 6]}>
        <sphereGeometry args={[1, 6, 6]} />
        <meshBasicMaterial color="#d2ff9c" />
      </instancedMesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#a6bd8b"
          size={0.018}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
export default function DistributedSystemsScene({
  paused,
}: {
  paused: boolean;
}) {
  const [visible, setVisible] = useState(true);
  const [lost, setLost] = useState(false);
  useEffect(() => {
    const update = () =>
      setVisible(!document.hidden && scrollY < innerHeight * 1.2);
    addEventListener("scroll", update, { passive: true });
    document.addEventListener("visibilitychange", update);
    return () => {
      removeEventListener("scroll", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  if (lost) return null;
  return (
    <div className="webgl-scene" aria-hidden="true">
      <Canvas
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            "webglcontextlost",
            () => setLost(true),
            { once: true },
          );
        }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8.8], fov: 43 }}
        frameloop={visible && !paused ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <Network paused={paused} />
      </Canvas>
    </div>
  );
}
