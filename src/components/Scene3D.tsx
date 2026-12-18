
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import { Group, Vector3 } from "three";

const MODEL_PATH = "/models/lelouch-final.glb";

function ModelCharacter() {
  const { scene } = useGLTF(MODEL_PATH);
  const character = useRef<Group>(null);

  useFrame((state) => {
    if (!character.current) return;

    // Read overall page scroll progress
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      maxScroll > 0 ? window.scrollY / maxScroll : 0;

    // Cinematic rotation while scrolling
    const scrollRotation = progress * Math.PI * 1.5;

    // Mouse movement
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    character.current.rotation.y +=
      (scrollRotation + mouseX * 0.18 -
        character.current.rotation.y) * 0.045;

    character.current.rotation.x +=
      (-mouseY * 0.12 - character.current.rotation.x) * 0.045;

    // Gentle floating movement
    character.current.position.y =
      -1.6 + Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
  });

  return (
    <group ref={character}>
      <primitive
        object={scene}
        scale={1.6}
        position={[0, -1.6, 0]}
      />
    </group>
  );
}

function CameraRig() {
  const target = useMemo(() => new Vector3(), []);

  useFrame((state) => {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      maxScroll > 0 ? window.scrollY / maxScroll : 0;

    // Start close, gradually reveal the full character
    const cameraZ = 3.2 + progress * 3.8;
    const cameraY = 0.8 - progress * 0.8;

    target.set(0, cameraY, cameraZ);

    state.camera.position.lerp(target, 0.035);
    state.camera.lookAt(0, -0.1, 0);
  });

  return null;
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={1.4} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={2.5}
      />

      <directionalLight
        position={[-5, 3, -4]}
        intensity={2}
        color="#8b5cf6"
      />

      <pointLight
        position={[-4, 2, 3]}
        intensity={25}
        color="#8b5cf6"
        distance={12}
      />

      <pointLight
        position={[4, -2, -3]}
        intensity={20}
        color="#22d3ee"
        distance={12}
      />

      <Suspense fallback={null}>
        <ModelCharacter />
      </Suspense>

      <CameraRig />
    </>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{
        position: [0, 0.8, 3.2],
        fov: 45,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
      }}
      style={{
        background: "transparent",
      }}
    >
      <SceneContent />
    </Canvas>
  );
}

useGLTF.preload(MODEL_PATH);
