import { Canvas, useLoader } from "@react-three/fiber";
import { useMemo } from "react";
import * as T from "three";

import { parts, ingredient, transform } from "./geometry";
function Stack({ progress }: { progress: number }) {
  const textures = useLoader(
    T.TextureLoader,
    parts.map(
      (_, i) =>
        (window as any).offline?.["./a/l" + (i + 1) + ".webp"] ??
        "./a/l" + (i + 1) + ".webp",
    ),
  );
  const shapes = useMemo(
    () => parts.map(([r, h], i) => ingredient(r, h, i === 10, i === 9)),
    [],
  );
  return (
    <group
      rotation={[
        0.06 + 0.12 * (1 - progress / 11),
        0.24 * Math.sin(progress * 0.56),
        0,
      ]}
      position={[0, -136, 0]}
    >
      {parts.map(([r, h, y, color], i) => {
        const pose = transform(progress, i),
          fall = pose.fall;
        textures[i].colorSpace = T.SRGBColorSpace;
        return (
          <group
            key={i}
            visible={pose.visible}
            position={[Math.sin(i) * 70 * fall, pose.y, 0]}
            rotation={[fall * 0.4, fall * 1.5, fall * 0.45]}
          >
            <mesh geometry={shapes[i]} scale={[0.94, 0.79, 0.94]}>
              <meshStandardMaterial color={color} roughness={0.7} />
            </mesh>
            <mesh geometry={shapes[i]}>
              <meshStandardMaterial
                map={textures[i]}
                alphaTest={0.4}
                roughness={0.82}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
export default function Burger({ progress }: { progress: number }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.65]}
      camera={{ position: [0, 0, 1420], fov: 17, near: 10, far: 2600 }}
    >
      <ambientLight intensity={1.8} />
      <directionalLight position={[-3, 5, 5]} intensity={1.65} />
      <directionalLight position={[4, 1, 3]} intensity={0.8} />
      <Stack progress={progress} />
    </Canvas>
  );
}
