
import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Center,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";

const MODEL_URL =
  "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/DamagedHelmet/glTF-Binary/DamagedHelmet.glb";

function ProductModel({ wireframe }) {
  const { scene } = useGLTF(MODEL_URL);

  useEffect(() => {
    const originalMaterials = [];

    scene.traverse((object) => {
      if (!object.isMesh || !object.material) return;

      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      materials.forEach((material) => {
        originalMaterials.push({
          material,
          wireframe: material.wireframe,
        });

        material.wireframe = wireframe;
      });
    });

    return () => {
      originalMaterials.forEach(({ material, wireframe }) => {
        material.wireframe = wireframe;
      });
    };
  }, [scene, wireframe]);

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

function ModelViewer({
  onControlsReady,
  backgroundColor,
  wireframe,
}) {
  return (
    <Canvas
      shadows
      camera={{
        position: [4, 3, 6],
        fov: 45,
      }}
    >
      <color attach="background" args={[backgroundColor]} />

      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={2}
        castShadow
      />

      <Suspense fallback={<Loader />}>
        <ProductModel wireframe={wireframe} />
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
