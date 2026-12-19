import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as T from "three";
import { dish } from "./model";
const base = import.meta.env.BASE_URL;
const webgl = !!document.createElement("canvas").getContext("webgl2");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function Food({ id, state }: { id: number; state: any }) {
  let { nodes } = useGLTF(base + "bowl.glb");
  let { root, layers } = useMemo(
    () => dish(id, (nodes.Bowl as T.Mesh).geometry.clone()),
    [id, nodes],
  );
  let steam = useRef<T.ShaderMaterial>(null),
    lift = useRef<T.Group>(null);
  useEffect(
    () => () => {
      root.traverse((m) => {
        if (m instanceof T.Mesh) {
          if (m instanceof T.InstancedMesh) m.dispose();
          m.geometry.dispose();
          m.material.dispose();
        }
      });
    },
    [root],
  );
  let { camera, size } = useThree();
  useEffect(() => {
    if (camera instanceof T.PerspectiveCamera) {
      camera.fov =
        (2 *
          Math.atan(Math.max(2.42, (3.34 * size.height) / size.width) / 11.59) *
          180) /
        Math.PI;
      camera.updateProjectionMatrix();
    }
  }, [size, camera]);
  let age = useRef(0);
  useFrame((_, dt) => {
    let { turn, zoom, progress: p } = state.current;
    age.current += Math.min(dt, 0.05);
    let t = reduced ? 5 : age.current;
    let split = Math.max(0, Math.min(1, (p - 0.18) * 4, (0.85 - p) * 5)),
      up = Math.max(0, (p - 0.85) / 0.15);
    root.rotation.y = T.MathUtils.damp(
      root.rotation.y,
      turn + Math.max(0, 1 - t) * 0.32,
      7,
      dt,
    );
    root.scale.setScalar(
      zoom * (1 - 0.33 * split - 0.32 * up + 0.035 * Math.min(p * 5, 1)),
    );
    root.position.y = (id === 1 ? -0.72 : -1.18) - 0.81 * split + 0.1 * up;
    layers.forEach((g, i) => {
      g.position.y =
        split * [0, 0.68, 1.44, 2.23, 2.95, 3.7, 0][i] +
        Math.max(0, 0.76 + i * 0.08 - t) ** 2 * 0.64;
      if (i === 6) {
        g.visible = split < 0.04;
        g.position.y += up * 1.38;
      }
    });
    if (lift.current) {
      lift.current.visible = up > 0.012;
      lift.current.scale.y = up * 1.38 + 0.16;
    }
    if (steam.current) {
      steam.current.uniforms.time.value = t;
      steam.current.opacity = 1;
      steam.current.visible = !split && t > 1;
    }
    for (let m of layers[1].children)
      if (m instanceof T.Mesh && m.material.uniforms)
        m.material.uniforms.time.value = t;
  });
  return (
    <primitive object={root}>
      {id === 0 && (
        <group ref={lift} position={[0.48, 1.48, 0.1]}>
          {Array.from({ length: 8 }, (_, i) => (
            <mesh key={i}>
              <tubeGeometry
                args={[
                  new T.CatmullRomCurve3(
                    [0, 0.27, 0.51, 0.79, 1].map(
                      (y) =>
                        new T.Vector3(
                          0.1 * Math.sin(i + y * 6) * (1 - y),
                          y,
                          i * 0.026,
                        ),
                    ),
                  ),
                  24,
                  0.022,
                  6,
                ]}
              />
              <meshStandardMaterial color="#ffecc0" />
            </mesh>
          ))}
        </group>
      )}
      {(id === 0 || id === 2) && (
        <mesh position={[0, 2.48, 0]}>
          <planeGeometry args={[3, 2.5]} />
          <shaderMaterial
            ref={steam}
            transparent
            depthWrite={false}
            side={T.DoubleSide}
            uniforms={{ time: { value: 0 } }}
            vertexShader="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
            fragmentShader="varying vec2 v;uniform float time;void main(){float u=v.x+.046*sin(9.*v.y-time*2.+sin(11.*v.x+time));float f=pow(.5+.5*sin(32.*u+sin(time-7.*v.y)),4.);gl_FragColor=vec4(1.,1.,1.,.29*f*sin(v.x*3.14159)*sin(v.y*3.14159));}"
          />
        </mesh>
      )}
    </primitive>
  );
}
export default function Viewer({
  id = 0,
  progress,
  swipe,
  detail = false,
}: {
  id?: number;
  progress?: { progress: number };
  swipe?: (n: number) => void;
  detail?: boolean;
}) {
  let el = useRef<HTMLDivElement>(null),
    [active, set] = useState(false),
    state = useRef({ turn: 0, zoom: 1, progress: 0, x: 0, start: 0 });
  let s = state.current;
  useEffect(() => {
    let io = new IntersectionObserver(([e]) => set(e.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(el.current!);
    if (progress)
      Object.defineProperty(s, "progress", {
        get: () => (reduced ? 1 / 2 : progress.progress),
        configurable: true,
      });
    return () => io.disconnect();
  }, []);
  return (
    <div
      className="viewer"
      ref={el}
      role="group"
      aria-label="3D · ↔"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key.startsWith("Arrow"))
          s.turn += e.key === "ArrowLeft" ? -0.3 : 0.3;
      }}
      onPointerDown={(e) => {
        s.start = s.x = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          s.turn += (e.clientX - s.x) * 0.009;
          s.x = e.clientX;
        }
      }}
      onPointerUp={(e) => {
        if (swipe && Math.abs(e.clientX - s.start) > 85) {
          swipe(e.clientX < s.start ? 1 : -1);
          s.turn = 0;
        }
      }}
    >
      {webgl && active ? (
        <Canvas
          gl={{ preserveDrawingBuffer: true }}
          dpr={[1, 1.65]}
          camera={{ position: [0, 7.3, 9], fov: 26 }}
          style={{ pointerEvents: "none" }}
          onCreated={({ camera, size }) => camera.lookAt(0, 0, 0)}
        >
          <hemisphereLight intensity={1.55} groundColor="#d1aa81" />
          <directionalLight position={[-4, 7, 3]} intensity={2.25} />
          <directionalLight position={[3, 4, -4]} intensity={1.5} />
          <Food key={id} id={id} state={state} />
          <ContactShadows
            position={[0, id === 1 ? -0.77 : -1.2, 0]}
            opacity={0.47}
            blur={1.65}
            far={2.8}
            scale={8}
            resolution={512}
            frames={4}
            color="#56361d"
          />
        </Canvas>
      ) : (
        <img alt="" src={base + id + ".webp"} />
      )}
      {detail && (
        <aside>
          <button onClick={() => (s.zoom = Math.max(0.68, s.zoom - 0.1))}>
            −
          </button>{" "}
          <button onClick={() => (s.zoom = Math.min(1.24, s.zoom + 0.1))}>
            +
          </button>
        </aside>
      )}
    </div>
  );
}
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { useLoader } from "@react-three/fiber";
function Emblem({ kind }: { kind: number }) {
  const svg = useLoader(SVGLoader, base + "sign" + Number(kind === 1) + ".svg");
  const geometry = useMemo(() => {
    let shapes = svg.paths.flatMap((p) => SVGLoader.createShapes(p));
    if (kind === 2) {
      let pin = new T.Shape();
      pin.moveTo(0, 60);
      pin.bezierCurveTo(-100, -65, 100, -65, 0, 60);
      const hole = new T.Path();
      hole.absarc(0, -3, 21, 0, Math.PI * 2, true);
      pin.holes.push(hole);
      shapes = [pin];
    }
    let geo = new T.ExtrudeGeometry(shapes, {
      depth: 8,
      bevelEnabled: true,
      bevelSegments: 4,
      bevelSize: 1,
      bevelThickness: 2,
    });
    geo.center();
    geo.computeBoundingBox();
    let s = kind ? 0.037 : 9 / geo.boundingBox!.getSize(new T.Vector3()).x;
    return geo.scale(s, -s, s);
  }, [kind, svg]);
  let ref = useRef<T.Mesh>(null);
  useFrame(({ pointer, clock }) => {
    if (!reduced)
      ref.current!.rotation.y =
        0.15 * Math.sin(clock.elapsedTime) + pointer.x * 0.23;
  });
  return (
    <mesh ref={ref} geometry={geometry}>
      <meshStandardMaterial
        color="#ca382c"
        roughness={0.21}
        metalness={0.12}
        side={T.DoubleSide}
      />
    </mesh>
  );
}
export function Sign({ kind = 0 }: { kind?: number }) {
  let el = useRef<HTMLDivElement>(null),
    [on, set] = useState(false);
  useEffect(() => {
    let io = new IntersectionObserver(([e]) => set(e.isIntersecting));
    io.observe(el.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div className={kind ? "badge" : "sign"} ref={el}>
      {webgl && on && (
        <Canvas camera={{ position: [0, 0, 8], fov: 29 }}>
          <ambientLight intensity={1.4} />
          <directionalLight position={[-3, 6, 5]} intensity={3} />
          <Emblem kind={kind} />
        </Canvas>
      )}
    </div>
  );
}
