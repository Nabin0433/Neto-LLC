"use client";
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";
import { Line, useTexture } from "@react-three/drei";
import { AdditiveBlending, Color, Mesh, SRGBColorSpace, Vector3 } from "three";
import type { VentureId } from "@/data/ventures";
const ids: VentureId[] = ["technology", "digital", "platform"];
const positions: [number, number, number][] = [
  [-3.1, 0.6, 0.55],
  [2.8, -1.3, 1.1],
  [3.3, 1.35, -0.5],
];
const colors = ["#91b5d6", "#c4a6be", "#9bbfb0"];
const vertex = `varying vec3 vNormal; varying vec3 vView; void main(){vec4 p=modelViewMatrix*vec4(position,1.);vView=normalize(-p.xyz);vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}`;
const atmosphere = `uniform vec3 uColor;varying vec3 vNormal;varying vec3 vView;void main(){float rim=pow(1.-max(dot(normalize(vNormal),normalize(vView)),0.),4.);float lit=max(dot(normalize(vNormal),normalize(vec3(-1.,1.,.7))),0.);gl_FragColor=vec4(uColor,rim*(.08+lit*.38));}`;
function Planet({
  name,
  position,
  radius,
  color,
  onSelect,
  paused,
}: {
  name: string;
  position: [number, number, number];
  radius: number;
  color: string;
  onSelect?: () => void;
  paused: boolean;
}) {
  const mesh = useRef<Mesh>(null);
  const [map, bump] = useTexture(
    [
      `/images/universe/${name}-color.webp`,
      `/images/universe/${name}-height.webp`,
    ],
    (textures) => {
      if (Array.isArray(textures)) {
        textures[0].colorSpace = SRGBColorSpace;
        textures[0].needsUpdate = true;
      }
    },
  );
  const uniforms = useMemo(
    () => ({ uColor: { value: new Color(color) } }),
    [color],
  );
  useFrame((_, delta) => {
    if (mesh.current && !paused)
      mesh.current.rotation.y += Math.min(delta, 0.05) * 0.016;
  });
  const over = (e: ThreeEvent<PointerEvent>) => {
    if (onSelect) {
      e.stopPropagation();
      document.body.style.cursor = "pointer";
    }
  };
  return (
    <group
      position={position}
      onPointerOver={over}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
    >
      <mesh ref={mesh} rotation={[0.18, -0.7, 0.12]}>
        <sphereGeometry args={[radius, 80, 56]} />
        <meshStandardMaterial
          map={map}
          bumpMap={bump}
          bumpScale={name === "digital" ? 0.018 : 0.075}
          roughness={name === "platform" ? 0.48 : 0.92}
          metalness={name === "technology" ? 0.18 : 0.02}
        />
      </mesh>
      <mesh scale={1.018}>
        <sphereGeometry args={[radius, 48, 32]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          vertexShader={vertex}
          fragmentShader={atmosphere}
          uniforms={uniforms}
        />
      </mesh>
      {name === "digital" && (
        <mesh rotation={[1.15, 0.25, 0.12]}>
          <ringGeometry args={[radius * 1.36, radius * 1.85, 128]} />
          <meshStandardMaterial
            color="#8c828b"
            transparent
            opacity={0.24}
            side={2}
            roughness={1}
          />
        </mesh>
      )}
    </group>
  );
}
function Orbit({ index }: { index: number }) {
  const points = useMemo(
    () =>
      Array.from({ length: 161 }, (_, i) => {
        const a = (i / 160) * Math.PI * 2;
        return new Vector3(
          Math.cos(a) * (3.65 + index * 0.12),
          Math.sin(a) * 1.65,
          0,
        );
      }),
    [index],
  );
  return (
    <group rotation={[0.32 + index * 0.12, 0.12, (index - 1) * 0.35]}>
      <Line
        points={points}
        color="#aaa9a5"
        transparent
        opacity={0.16}
        lineWidth={0.65}
      />
    </group>
  );
}
function Worlds({
  selected,
  onSelect,
  ecosystem,
  progress,
  paused,
  onReady,
}: {
  selected?: VentureId;
  onSelect?: (id: VentureId) => void;
  ecosystem: boolean;
  progress: number;
  paused: boolean;
  onReady: () => void;
}) {
  const { camera } = useThree();
  const look = useRef(new Vector3());
  const ready = useRef(false);
  const destination = useRef(new Vector3());
  const focus = useRef(new Vector3());
  useFrame((_, delta) => {
    const i = selected ? ids.indexOf(selected) : -1;
    const amount = ecosystem && i >= 0 ? progress : 0;
    focus.current
      .set(...(i >= 0 ? positions[i] : ([0, 0, 0] as [number, number, number])))
      .multiplyScalar(amount);
    destination.current.copy(focus.current);
    destination.current.z += 9 - 6.1 * amount;
    const t = paused ? 1 : 1 - Math.exp(-Math.min(delta, 0.05) * 3);
    camera.position.lerp(destination.current, t);
    look.current.lerp(focus.current, t);
    camera.lookAt(look.current);
    if (!ready.current) {
      ready.current = true;
      requestAnimationFrame(onReady);
    }
  });
  return (
    <>
      <ambientLight intensity={0.09} />
      <directionalLight position={[-4, 6, 5]} intensity={3.3} color="#f5eee3" />
      <directionalLight
        position={[4, -1, -3]}
        intensity={2}
        color={selected ? colors[ids.indexOf(selected)] : "#738493"}
      />
      <Planet
        name="core"
        position={[0, 0, 0]}
        radius={1.3}
        color="#c1c5cc"
        paused={paused}
      />
      {[0, 1, 2].map((i) => (
        <Orbit key={i} index={i} />
      ))}
      {ids.map((id, i) => (
        <Planet
          key={id}
          name={id}
          position={positions[i]}
          radius={[0.66, 0.6, 0.57][i]}
          color={colors[i]}
          paused={paused}
          onSelect={() => onSelect?.(id)}
        />
      ))}
    </>
  );
}
class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function UniverseScene({
  selected,
  onSelect,
  ecosystem = false,
  progress = 1,
  reduced = false,
  onReady,
  onFailure,
}: {
  selected?: VentureId;
  onSelect?: (id: VentureId) => void;
  ecosystem?: boolean;
  progress?: number;
  reduced?: boolean;
  onReady: () => void;
  onFailure: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { rootMargin: "80px" },
    );
    if (root.current) observer.observe(root.current);
    const visibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      document.body.style.cursor = "";
    };
  }, []);
  return (
    <div className="webgl-layer" ref={root} aria-hidden="true">
      <SceneBoundary onFailure={onFailure}>
        <Canvas
          camera={{ position: [0, 0, 9], fov: 38 }}
          dpr={[1, 1.5]}
          frameloop={visible && pageVisible && !reduced ? "always" : "demand"}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          onCreated={({ gl }) => {
            gl.setClearColor("#090909", 0);
            gl.domElement.addEventListener("webglcontextlost", onFailure, {
              once: true,
            });
          }}
          fallback={null}
        >
          <Suspense fallback={null}>
            <Worlds
              selected={selected}
              onSelect={onSelect}
              ecosystem={ecosystem}
              progress={progress}
              paused={reduced}
              onReady={onReady}
            />
          </Suspense>
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
