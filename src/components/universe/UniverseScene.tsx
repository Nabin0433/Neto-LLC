"use client";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  Component,
  type ReactNode,
} from "react";
import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";
import { Line } from "@react-three/drei";
import {
  AdditiveBlending,
  Color,
  Group,
  Mesh,
  ShaderMaterial,
  Vector3,
} from "three";
import type { VentureId } from "@/data/ventures";
const vertex = `varying vec3 vNormal; varying vec3 vPosition; void main(){vNormal=normalize(normalMatrix*normal);vPosition=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragment = `
 uniform float uTime; uniform vec3 uColor; uniform float uKind;
 varying vec3 vNormal; varying vec3 vPosition;
 float hash(vec3 p){p=fract(p*.3183099+vec3(.1,.2,.3));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){vec3 p=vPosition;float n=noise(p*5.+uTime*.025);float detail=noise(p*32.+n*3.);float rim=pow(1.-max(0.,dot(normalize(vNormal),vec3(0,0,1))),2.8);float light=max(0.,dot(normalize(vNormal),normalize(vec3(-.8,.9,1.))));
 float bands=pow(abs(sin(p.y*25.+p.x*9.+n*9.+uTime*.06)),16.);
 if(uKind<.5){bands=pow(abs(sin(p.y*50.+n*12.)),22.);}
 if(uKind>.5&&uKind<1.5){float gx=pow(abs(sin(p.x*45.)),40.);float gy=pow(abs(sin(p.y*45.)),40.);bands=max(gx,gy)*.4;}
 if(uKind>1.5&&uKind<2.5){bands=pow(abs(sin(p.y*31.+p.x*17.+n*8.)),5.);}
 if(uKind>2.5){bands=pow(abs(sin(p.y*30.)*sin(p.x*30.)),14.);}
 vec3 base=uColor*(.035+light*.28+detail*.08);vec3 col=base+uColor*bands*(.3+light*.65)+uColor*rim*1.1;
 if(uKind<.5){col=mix(vec3(.025,.018,.06),vec3(.70,.63,.90),pow(light,2.5)*(.65+detail*.35));col+=uColor*bands*.15+uColor*rim*.8;col+=vec3(.7,.6,1.)*pow(light,14.)*.5;}
 gl_FragColor=vec4(col,1.);}`;
const glowFragment = `uniform vec3 uColor;varying vec3 vNormal;varying vec3 vPosition;void main(){float f=pow(1.-abs(dot(normalize(vNormal),vec3(0,0,1))),3.);gl_FragColor=vec4(uColor,f*.18);}`;
const ids: VentureId[] = ["technology", "digital", "platform"];
const colors = ["#398EFF", "#8364FF", "#20D9AE"];
const positions: [
  [number, number, number],
  [number, number, number],
  [number, number, number],
] = [
  [-3.15, 0.5, 0.5],
  [1.7, -1.15, 1.2],
  [2.85, 1.04, -0.1],
];
function Planet({
  color,
  kind = 0,
  radius = 1,
  position = [0, 0, 0],
  onSelect,
  paused = false,
}: {
  color: string;
  kind?: number;
  radius?: number;
  position?: [number, number, number];
  onSelect?: () => void;
  paused?: boolean;
}) {
  const orbit = useRef<Group>(null);
  const elapsed = useRef(0);
  const ref = useRef<Mesh>(null);
  const shader = useRef<ShaderMaterial>(null);
  const [hover, setHover] = useState(false);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new Color(color) },
      uKind: { value: kind },
    }),
    [color, kind],
  );
  useFrame((_, delta) => {
    if (paused) return;
    elapsed.current += delta;
    if (orbit.current && kind > 0) {
      const a = elapsed.current * (0.025 + kind * 0.004);
      orbit.current.position.x =
        position[0] * Math.cos(a) - position[1] * Math.sin(a);
      orbit.current.position.y =
        position[0] * Math.sin(a) * 0.4 + position[1] * Math.cos(a);
    }
    if (ref.current) ref.current.rotation.y += delta * 0.035;
    if (shader.current) shader.current.uniforms.uTime.value += delta;
  });
  function over(e: ThreeEvent<PointerEvent>) {
    if (!onSelect) return;
    e.stopPropagation();
    setHover(true);
    document.body.style.cursor = "pointer";
  }
  return (
    <group
      ref={orbit}
      position={position}
      scale={hover ? 1.06 : 1}
      onPointerOver={over}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
    >
      <mesh ref={ref}>
        <sphereGeometry args={[radius, 64, 48]} />
        <shaderMaterial
          ref={shader}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
        />
      </mesh>
      <mesh scale={1.025}>
        <sphereGeometry args={[radius, 48, 32]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          vertexShader={vertex}
          fragmentShader={glowFragment}
          uniforms={{ uColor: { value: new Color(color) } }}
        />
      </mesh>
      {kind === 1 && (
        <mesh rotation={[0.5, 0.3, 0.4]}>
          <torusGeometry args={[radius * 1.01, 0.006, 6, 100]} />
          <meshBasicMaterial color={color} />
        </mesh>
      )}
    </group>
  );
}
function Ring({ index }: { index: number }) {
  const points = useMemo(
    () =>
      Array.from({ length: 161 }, (_, i) => {
        const a = (i / 160) * Math.PI * 2;
        return new Vector3(
          Math.cos(a) * (3.55 + index * 0.15),
          Math.sin(a) * 1.38,
          0,
        );
      }),
    [index],
  );
  return (
    <group rotation={[0.25 + index * 0.15, 0.1, (index - 1) * 0.38]}>
      <Line
        points={points}
        color={colors[index]}
        transparent
        opacity={0.28}
        lineWidth={0.7}
      />
    </group>
  );
}
function StarField() {
  const positions = useMemo(() => {
    const rand = (i: number) => {
      const value = Math.sin(i * 127.1 + 31.7) * 43758.5453;
      return value - Math.floor(value);
    };
    return new Float32Array(
      Array.from({ length: 240 * 3 }, (_, i) =>
        i % 3 === 2
          ? -2 - rand(i) * 2
          : (rand(i) - 0.5) * (i % 3 === 0 ? 19 : 9),
      ),
    );
  }, []);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.012}
        color="#B8C0D9"
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
function Worlds({
  selected,
  onSelect,
  paused,
  ecosystem,
}: {
  selected?: VentureId;
  onSelect?: (id: VentureId) => void;
  paused: boolean;
  ecosystem: boolean;
}) {
  const group = useRef<Group>(null);
  const target = useMemo(() => new Vector3(), []);
  const { camera, pointer } = useThree();
  useFrame((_, delta) => {
    const i = selected ? ids.indexOf(selected) : -1;
    const targetX = ecosystem && i >= 0 ? positions[i][0] * 0.18 : 0;
    const targetZ = ecosystem ? 7.2 : 7.4;
    camera.position.lerp(
      target.set(
        targetX + (paused ? 0 : pointer.x * 0.12),
        paused ? 0 : pointer.y * 0.1,
        targetZ,
      ),
      Math.min(1, delta * 2),
    );
    camera.lookAt(targetX * 0.3, 0, 0);
    if (group.current && !paused)
      group.current.rotation.y = Math.sin(performance.now() * 0.00004) * 0.07;
  });
  return (
    <group ref={group}>
      <StarField />
      <Planet
        color={
          ecosystem && selected ? colors[ids.indexOf(selected)] : "#8364FF"
        }
        radius={1.03}
        paused={paused}
      />
      {[0, 1, 2].map((i) => (
        <Ring key={i} index={i} />
      ))}
      {ids.map((id, i) => (
        <Planet
          key={id}
          color={colors[i]}
          kind={i + 1}
          radius={i === 0 ? 0.43 : i === 1 ? 0.36 : 0.32}
          position={positions[i]}
          paused={paused}
          onSelect={() => onSelect?.(id)}
        />
      ))}
    </group>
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
  reduced = false,
  onReady,
  onFailure,
}: {
  selected?: VentureId;
  onSelect?: (id: VentureId) => void;
  ecosystem?: boolean;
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
      { rootMargin: "100px" },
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
          camera={{ position: [0, 0, 7.4], fov: 42 }}
          dpr={[1, 1.5]}
          frameloop={visible && pageVisible && !reduced ? "always" : "demand"}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", onFailure, {
              once: true,
            });
            onReady();
          }}
          fallback={null}
        >
          <Worlds
            selected={selected}
            onSelect={onSelect}
            paused={reduced}
            ecosystem={ecosystem}
          />
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
