
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Center,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";

const MODEL_URL =
  "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/DamagedHelmet/glTF-Binary/DamagedHelmet.glb";

function ProductModel() {
  const { scene } = useGLTF(MODEL_URL);

  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

function Loader() {
  return (
    <Html center>
      <div className="rounded-lg bg-white px-4 py-2 text-sm text-slate-600 shadow">
        Loading 3D model...
      </div>
    </Html>
  );
}

function ModelViewer({ onControlsReady }) {
  return (
    <Canvas
      shadows
      camera={{
        position: [4, 3, 6],
        fov: 45,
      }}
    >
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={2}
        castShadow
      />

      <Suspense fallback={<Loader />}>
        <ProductModel />
      </Suspense>

      <OrbitControls
        ref={onControlsReady}
        makeDefault
        enableDamping
        dampingFactor={0.05}
        minDistance={2}
        maxDistance={12}
      />
    </Canvas>
  );
}

export default ModelViewer;
