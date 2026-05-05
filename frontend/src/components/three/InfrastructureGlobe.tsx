"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useArchitectureStore } from "@/lib/store";

export function InfrastructureGlobe() {
  const nodes = useArchitectureStore((state) => state.nodes);

  return (
    <div className="h-40 overflow-hidden rounded-lg border border-white/10 bg-slate-950/80">
      <Canvas camera={{ position: [0, 0, 8], fov: 42 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 4, 4]} intensity={2.2} />
        <Stars radius={60} depth={20} count={600} factor={2} saturation={0} fade speed={0.7} />
        <group rotation={[0.45, 0.25, 0]}>
          {nodes.slice(0, 18).map((node, index) => {
            const angle = (index / Math.max(1, nodes.length)) * Math.PI * 2;
            const radius = 2.1 + (index % 3) * 0.55;
            const failed = node.data.failureMode !== "healthy";
            return (
              <mesh key={node.id} position={[Math.cos(angle) * radius, Math.sin(angle * 1.7) * 1.2, Math.sin(angle) * radius]}>
                <sphereGeometry args={[0.12 + Math.min(0.18, node.data.utilization * 0.08), 24, 24]} />
                <meshStandardMaterial
                  color={failed ? "#ff6b81" : node.data.utilization > 0.8 ? "#ffbf47" : "#28d3ff"}
                  emissive={failed ? "#ff2547" : "#0c7ea1"}
                  emissiveIntensity={0.8}
                />
              </mesh>
            );
          })}
          <mesh>
            <icosahedronGeometry args={[1.35, 2]} />
            <meshStandardMaterial color="#0b1020" wireframe emissive="#28d3ff" emissiveIntensity={0.22} />
          </mesh>
        </group>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
}
