import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { Award, Code2, Cpu, Layers, Sparkles } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/profile";

function OrbitalCore({ isLight, pointer }: { isLight: boolean; pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.current.y * 0.35,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.current.x * 0.25,
        0.05
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.45;
      innerRef.current.rotation.x = Math.sin(t * 0.6) * 0.25;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.35;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.35} floatIntensity={0.55}>
      <group ref={groupRef}>
        {/* Outer wireframe geodesic */}
        <mesh>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshStandardMaterial
            color={isLight ? "#1E293B" : "#3898FF"}
            wireframe
            transparent
            opacity={isLight ? 0.5 : 0.65}
          />
        </mesh>

        {/* Inner metallic faceted core */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.82, 0]} />
          <meshStandardMaterial
            color={isLight ? "#3898FF" : "#1E293B"}
            metalness={0.75}
            roughness={0.2}
            emissive="#3898FF"
            emissiveIntensity={isLight ? 0.25 : 0.45}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.88, 0.022, 16, 80]} />
          <meshStandardMaterial
            color="#3898FF"
            emissive="#3898FF"
            emissiveIntensity={0.65}
          />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.6, 0]}>
          <torusGeometry args={[2.12, 0.018, 16, 80]} />
          <meshStandardMaterial
            color="#FFA116"
            emissive="#FFA116"
            emissiveIntensity={0.55}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroVisual() {
  const { isLight } = useTheme();
  const base = import.meta.env.BASE_URL;
  const pointer = useRef({ x: 0, y: 0 });
  const [activeMode, setActiveMode] = useState<"system" | "research">("system");

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      {/* Ambient backdrop glow */}
      <div
        className={`absolute w-[300px] sm:w-[390px] h-[300px] sm:h-[390px] rounded-full blur-[95px] pointer-events-none ${
          isLight ? "bg-[#3898FF]/20" : "bg-[#3898FF]/20"
        }`}
      />

      {/* Main Glassmorphic Developer Showcase Card */}
      <div
        className={`relative w-full max-w-[440px] rounded-3xl border p-5 sm:p-6 backdrop-blur-2xl transition-all duration-500 overflow-hidden ${
          isLight
            ? "bg-white/85 border-[#334155]/20 shadow-[0_24px_60px_rgba(30,41,59,0.12)]"
            : "bg-[#1E293B]/65 border-[#CBD5E1]/15 shadow-[0_24px_70px_rgba(0,0,0,0.7)]"
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <img
              src={`${base}assets/meera-muqthyar-style-image.png`}
              alt={PROFILE.name}
              className="w-10 h-10 rounded-full object-cover object-top border border-[#3898FF]/50"
            />
            <div>
              <p className={`text-xs font-bold tracking-wide ${isLight ? "text-[#1E293B]" : "text-white"}`}>
                {PROFILE.name}
              </p>
              <p className="text-[10px] font-mono text-[#3898FF]">
                B.Tech CSE · Full-Stack &amp; AI
              </p>
            </div>
          </div>

          <div
            className={`inline-flex rounded-full p-0.5 border text-[10px] font-mono ${
              isLight ? "bg-[#CCD6E2]/35 border-[#334155]/20" : "bg-black/40 border-[#CBD5E1]/15"
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveMode("system")}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                activeMode === "system"
                  ? "bg-[#3898FF] text-[#1E293B] font-bold"
                  : isLight
                    ? "text-[#334155]"
                    : "text-[#CBD5E1]/70"
              }`}
            >
              Systems
            </button>
            <button
              type="button"
              onClick={() => setActiveMode("research")}
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                activeMode === "research"
                  ? "bg-[#FFA116] text-[#1E293B] font-bold"
                  : isLight
                    ? "text-[#334155]"
                    : "text-[#CBD5E1]/70"
              }`}
            >
              Research
            </button>
          </div>
        </div>

        {/* 3D Interactive Core Canvas */}
        <div
          className={`relative h-[210px] sm:h-[235px] w-full rounded-2xl border overflow-hidden mb-4 ${
            isLight
              ? "bg-gradient-to-b from-[#CCD6E2]/25 to-white border-[#334155]/15"
              : "bg-gradient-to-b from-black/60 to-[#1E293B]/60 border-[#CBD5E1]/10"
          }`}
        >
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.2], fov: 42 }}
            gl={{ alpha: true, antialias: true }}
            style={{ width: "100%", height: "100%" }}
          >
            <ambientLight intensity={1.1} />
            <directionalLight position={[4, 4, 4]} intensity={1.6} color="#3898FF" />
            <pointLight position={[-4, -3, 3]} intensity={1.1} color="#FFA116" />
            <OrbitalCore isLight={isLight} pointer={pointer} />
          </Canvas>

          {/* Subtle floating badge inside 3D frame */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono border backdrop-blur-md ${
                isLight
                  ? "bg-white/85 border-[#334155]/20 text-[#1E293B]"
                  : "bg-black/60 border-[#CBD5E1]/15 text-[#CBD5E1]"
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#3898FF]" />
              Interactive 3D Core
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono bg-[#3898FF]/15 border border-[#3898FF]/35 text-[#3898FF] backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3898FF] animate-pulse" />
              Active
            </span>
          </div>
        </div>

        {/* Bottom Highlights Grid */}
        {activeMode === "system" ? (
          <div className="grid grid-cols-2 gap-2.5">
            <div
              className={`rounded-xl border p-3 ${
                isLight ? "bg-[#CCD6E2]/20 border-[#334155]/15" : "bg-black/35 border-[#CBD5E1]/10"
              }`}
            >
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#3898FF] mb-1">
                <Code2 className="w-3.5 h-3.5" />
                Full-Stack
              </div>
              <p className={`text-xs font-semibold ${isLight ? "text-[#1E293B]" : "text-white"}`}>
                React · FastAPI · Java
              </p>
            </div>

            <div
              className={`rounded-xl border p-3 ${
                isLight ? "bg-[#CCD6E2]/20 border-[#334155]/15" : "bg-black/35 border-[#CBD5E1]/10"
              }`}
            >
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#FFA116] mb-1">
                <Layers className="w-3.5 h-3.5" />
                Data ETL
              </div>
              <p className={`text-xs font-semibold ${isLight ? "text-[#1E293B]" : "text-white"}`}>
                Airflow · Kafka · SQL
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            <div
              className={`rounded-xl border p-3 ${
                isLight ? "bg-[#CCD6E2]/20 border-[#334155]/15" : "bg-black/35 border-[#CBD5E1]/10"
              }`}
            >
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#FFA116] mb-1">
                <Award className="w-3.5 h-3.5" />
                IEEE ICEC2NT
              </div>
              <p className={`text-xs font-semibold ${isLight ? "text-[#1E293B]" : "text-white"}`}>
                Oral Paper Presenter
              </p>
            </div>

            <div
              className={`rounded-xl border p-3 ${
                isLight ? "bg-[#CCD6E2]/20 border-[#334155]/15" : "bg-black/35 border-[#CBD5E1]/10"
              }`}
            >
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#3898FF] mb-1">
                <Cpu className="w-3.5 h-3.5" />
                Deep Learning
              </div>
              <p className={`text-xs font-semibold ${isLight ? "text-[#1E293B]" : "text-white"}`}>
                Venation-Aware CNN
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
