import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import "./Travel3D.css";

// Mountain
function Mountain({ position, scale = 1 }) {
return (
<mesh position={position} scale={scale} castShadow>
<coneGeometry args={[2.5, 5, 6]} />
<meshStandardMaterial
     color="#718b96"
     flatShading
     roughness={1}
   />
</mesh>
);
}

// Trees
function Tree({ position, scale = 1 }) {
return (
<group position={position} scale={scale}>
<mesh position={[0, 0.6, 0]} castShadow>
<cylinderGeometry args={[0.12, 0.18, 1.2, 8]} />
<meshStandardMaterial color="#765238" />
</mesh>

  <mesh position={[0, 1.5, 0]} castShadow>
    <coneGeometry args={[0.8, 2, 8]} />
    <meshStandardMaterial color="#246b48" />
  </mesh>
</group>

);
}

// 3D Travel Car
function TravelCar({ curve, progress }) {
const carRef = useRef();

useFrame(() => {
if (!carRef.current) return;

const point = curve.getPointAt(progress);
const tangent = curve.getTangentAt(progress);

carRef.current.position.set(point.x, 0, point.z);

carRef.current.rotation.y = Math.atan2(
  tangent.x,
  tangent.z
);

});

return (
<group ref={carRef}>

  {/* Car Body */}
  <mesh castShadow position={[0, 0.48, 0]}>
    <boxGeometry args={[1.7, 0.45, 2.8]} />
    <meshStandardMaterial
      color="#e85d35"
      metalness={0.3}
      roughness={0.3}
    />
  </mesh>

  {/* Front Hood */}
  <mesh position={[0, 0.65, 0.9]}>
    <boxGeometry args={[1.55, 0.18, 0.65]} />
    <meshStandardMaterial color="#d94c2c" />
  </mesh>

  {/* Cabin */}
  <mesh castShadow position={[0, 0.85, -0.2]}>
    <boxGeometry args={[1.3, 0.6, 1.4]} />
    <meshStandardMaterial
      color="#a8d8eb"
      metalness={0.4}
      roughness={0.2}
    />
  </mesh>

  {/* Wheels */}
  {[-1, 1].map((x) =>
    [-0.85, 0.85].map((z) => (
      <group
        key={`${x}-${z}`}
        position={[x * 0.85, 0.25, z]}
      >
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.27, 0.27, 0.16, 24]} />
          <meshStandardMaterial color="#171717" />
        </mesh>

        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.17, 16]} />
          <meshStandardMaterial color="#aeb8c0" metalness={0.7} />
        </mesh>
      </group>
    ))
  )}

  {/* Headlights */}
  {[-0.55, 0.55].map((x) => (
    <mesh key={x} position={[x, 0.48, 1.42]}>
      <boxGeometry args={[0.3, 0.15, 0.06]} />
      <meshBasicMaterial color="#fff3bd" />
    </mesh>
  ))}

</group>

);
}

// Main 3D Scene
function TravelScene({ progress }) {

const curve = useMemo(
() =>
new THREE.CatmullRomCurve3([
new THREE.Vector3(-5, 0, 9),
new THREE.Vector3(-3, 0, 5),
new THREE.Vector3(3, 0, 1),
new THREE.Vector3(4, 0, -3),
new THREE.Vector3(-2, 0, -7),
new THREE.Vector3(1, 0, -11),
]),
[]
);

// Flat Asphalt Road Geometry
const roadGeometry = useMemo(() => {
const vertices = [];
const indices = [];

const segments = 250;
const width = 3.8;

for (let i = 0; i <= segments; i++) {
  const t = i / segments;
  const point = curve.getPointAt(t);
  const tangent = curve.getTangentAt(t);

  const side = new THREE.Vector3(
    -tangent.z,
    0,
    tangent.x
  ).normalize();

  const left = point.clone().addScaledVector(side, width / 2);
  const right = point.clone().addScaledVector(side, -width / 2);

  left.y = 0.04;
  right.y = 0.04;

  vertices.push(
    left.x, left.y, left.z,
    right.x, right.y, right.z
  );

  if (i < segments) {
    const current = i * 2;

    indices.push(
      current,
      current + 1,
      current + 2,
      current + 1,
      current + 3,
      current + 2
    );
  }
}

const geometry = new THREE.BufferGeometry();

geometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(vertices, 3)
);

geometry.setIndex(indices);
geometry.computeVertexNormals();

return geometry;

}, [curve]);

// Road Dashed Markings
const roadDashes = useMemo(() => {
return Array.from({ length: 42 }, (_, i) => {
const t = (i + 0.5) / 42;
const point = curve.getPointAt(t);
const tangent = curve.getTangentAt(t);

  return {
    position: [point.x, 0.075, point.z],
    rotation: Math.atan2(tangent.x, tangent.z),
  };
});

}, [curve]);

// Road Edge Lines
const roadEdges = useMemo(() => {
return [-1.82, 1.82].map((offset) =>
curve.getPoints(250).map((point, index) => {
const tangent = curve.getTangentAt(index / 250);

    const side = new THREE.Vector3(
      -tangent.z,
      0,
      tangent.x
    ).normalize();

    return point.clone().addScaledVector(side, offset);
  })
);

}, [curve]);

const trees = [
[-7, 0, 7],
[7, 0, 5],
[-8, 0, 0],
[8, 0, -2],
[-6, 0, -7],
[6, 0, -9],
[-9, 0, -11],
[9, 0, -13],
];

return (
<>
{/* Lighting */}
<ambientLight intensity={1.3} />

  <directionalLight
    position={[5, 12, 8]}
    intensity={2}
    castShadow
    shadow-mapSize-width={2048}
    shadow-mapSize-height={2048}
  />

  {/* Sky */}
  <color attach="background" args={["#a9dcf5"]} />

  {/* Ground */}
  <mesh
    rotation={[-Math.PI / 2, 0, 0]}
    position={[0, -0.08, 0]}
    receiveShadow
  >
    <planeGeometry args={[200, 200]} />
    <meshStandardMaterial color="#8bbd86" />
  </mesh>

  {/* Flat Asphalt Road */}
  <mesh geometry={roadGeometry} receiveShadow>
    <meshStandardMaterial
      color="#30343b"
      roughness={0.95}
      side={THREE.DoubleSide}
    />
  </mesh>

  {/* White Dashed Markings */}
  {roadDashes.map((dash, index) => (
    <mesh
      key={index}
      position={dash.position}
      rotation={[0, dash.rotation, 0]}
    >
      <boxGeometry args={[0.12, 0.025, 0.65]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  ))}

  {/* White Road Edges */}
  {roadEdges.map((edge, index) => (
    <line key={index}>
      <bufferGeometry
        attach="geometry"
        onUpdate={(geometry) => {
          geometry.setFromPoints(edge);
        }}
      />
      <lineBasicMaterial color="#ffffff" />
    </line>
  ))}

  {/* Mountains */}
  <Mountain position={[-8, 1.5, -7]} scale={1.5} />
  <Mountain position={[8, 1, -10]} scale={1.8} />
  <Mountain position={[0, 1, -15]} scale={2} />

  {/* Trees */}
  {trees.map((tree, index) => (
    <Tree
      key={index}
      position={tree}
      scale={index % 2 === 0 ? 1 : 1.2}
    />
  ))}

  {/* Sun */}
  <Float speed={1} floatIntensity={0.3}>
    <mesh position={[7, 8, -12]}>
      <sphereGeometry args={[1.2, 32, 32]} />
      <meshBasicMaterial color="#ffe6a3" />
    </mesh>
  </Float>

  {/* Moving Car */}
  <TravelCar curve={curve} progress={progress} />
</>

);
}

// Main Component
function Travel3D() {
const sectionRef = useRef(null);
const [progress, setProgress] = useState(0);

useEffect(() => {
const handleScroll = () => {
if (!sectionRef.current) return;

  const rect = sectionRef.current.getBoundingClientRect();

  const totalDistance = rect.height + window.innerHeight;
  const travelled = window.innerHeight - rect.top;

  const value = THREE.MathUtils.clamp(
    travelled / totalDistance,
    0,
    1
  );

  setProgress(value);
};

window.addEventListener("scroll", handleScroll);
handleScroll();

return () => window.removeEventListener("scroll", handleScroll);

}, []);

return (
<section className="travel3d-section" ref={sectionRef}>

  <div className="travel3d-heading">
    <span>DISCOVER • EXPLORE • EXPERIENCE</span>
    <h2>Let Your Journey Come Alive</h2>
    <p>Every road leads to a new adventure.</p>
  </div>

  <div className="travel3d-canvas">
    <Canvas
      shadows
      camera={{ position: [0, 9, 17], fov: 45 }}
      dpr={[1, 1.5]}
    >
      <TravelScene progress={progress} />
    </Canvas>
  </div>

</section>

);
}

export default Travel3D;