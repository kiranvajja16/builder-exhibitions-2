import { useRef, useEffect, Suspense } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Text,
} from '@react-three/drei';


function ExhibitionBooth() {
    const boothRef = useRef();

    useEffect(() => {
    if (!boothRef.current) return;

    // Respect the visitor's reduced-motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const animation = gsap.to(boothRef.current.rotation, {
        y: Math.PI * 2,
        scrollTrigger: {
        trigger: '#experience',
        start: 'top 70%',
        end: 'bottom 30%',
        scrub: 1,
        },
    });

    return () => {
        animation.scrollTrigger?.kill();
        animation.kill();
    };
    }, []);

    return (
    <group ref={boothRef}>
      {/* Raised exhibition floor */}
      <mesh position={[0, -0.12, 0]} receiveShadow>
        <boxGeometry args={[8, 0.24, 5]} />
        <meshStandardMaterial color="#242424" roughness={0.65} />
      </mesh>

      {/* Floor golden border */}
      <mesh position={[0, 0.015, 2.47]}>
        <boxGeometry args={[8, 0.05, 0.08]} />
        <meshStandardMaterial color="#d6a64b" metalness={0.65} roughness={0.3} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 1.8, -2.42]} castShadow receiveShadow>
        <boxGeometry args={[8, 3.6, 0.16]} />
        <meshStandardMaterial color="#292929" roughness={0.8} />
      </mesh>

      {/* Side wall panels */}
      <mesh position={[-3.92, 1.6, -1.1]} castShadow>
        <boxGeometry args={[0.16, 3.2, 2.6]} />
        <meshStandardMaterial color="#383838" />
      </mesh>

      <mesh position={[3.92, 1.6, -1.1]} castShadow>
        <boxGeometry args={[0.16, 3.2, 2.6]} />
        <meshStandardMaterial color="#383838" />
      </mesh>

      {/* Four golden structural pillars */}
      {[-3.7, 3.7].map((x) =>
        [-2.25, 2.25].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 1.8, z]} castShadow>
            <boxGeometry args={[0.14, 3.6, 0.14]} />
            <meshStandardMaterial
              color="#d6a64b"
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>
        ))
      )}

      {/* Top frame beams */}
      <mesh position={[0, 3.55, -2.25]} castShadow>
        <boxGeometry args={[7.6, 0.16, 0.16]} />
        <meshStandardMaterial color="#d6a64b" metalness={0.65} />
      </mesh>

      <mesh position={[0, 3.55, 2.25]} castShadow>
        <boxGeometry args={[7.6, 0.16, 0.16]} />
        <meshStandardMaterial color="#d6a64b" metalness={0.65} />
      </mesh>

      <mesh position={[-3.7, 3.55, 0]} castShadow>
        <boxGeometry args={[0.16, 0.16, 4.5]} />
        <meshStandardMaterial color="#d6a64b" metalness={0.65} />
      </mesh>

      <mesh position={[3.7, 3.55, 0]} castShadow>
        <boxGeometry args={[0.16, 0.16, 4.5]} />
        <meshStandardMaterial color="#d6a64b" metalness={0.65} />
      </mesh>

      {/* Brand sign */}
      <mesh position={[0, 3.05, -2.3]}>
        <boxGeometry args={[3.2, 0.65, 0.12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      <Text
        position={[0, 3.05, -2.22]}
        fontSize={0.3}
        color="#e5bd70"
        anchorX="center"
        anchorY="middle"
      >
        BUILDER EXHIBITIONS
      </Text>

      {/* Left display screen */}
      <mesh position={[-2.35, 1.9, -2.3]}>
        <boxGeometry args={[1.65, 1.25, 0.08]} />
        <meshStandardMaterial
          color="#101b25"
          emissive="#173c50"
          emissiveIntensity={0.5}
        />
      </mesh>

      <Text
        position={[-2.35, 1.92, -2.24]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        INNOVATION
      </Text>

      {/* Right display screen */}
      <mesh position={[2.35, 1.9, -2.3]}>
        <boxGeometry args={[1.65, 1.25, 0.08]} />
        <meshStandardMaterial
          color="#101b25"
          emissive="#173c50"
          emissiveIntensity={0.5}
        />
      </mesh>

      <Text
        position={[2.35, 1.92, -2.24]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        DESIGN
      </Text>

      {/* Reception counter */}
      <mesh position={[0, 0.55, 1.15]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 1.1, 0.85]} />
        <meshStandardMaterial color="#e7e3dc" roughness={0.4} />
      </mesh>

      {/* Golden counter detail */}
      <mesh position={[0, 0.55, 1.59]}>
        <boxGeometry args={[2.2, 0.09, 0.035]} />
        <meshStandardMaterial color="#d6a64b" metalness={0.7} />
      </mesh>

      <Text
        position={[0, 0.62, 1.59]}
        fontSize={0.16}
        color="#282828"
        anchorX="center"
        anchorY="middle"
      >
        BUILDER
      </Text>

      {/* Decorative display plinths */}
      <mesh position={[-2.4, 0.38, 0.5]} castShadow>
        <boxGeometry args={[0.8, 0.76, 0.8]} />
        <meshStandardMaterial color="#d6a64b" metalness={0.4} />
      </mesh>

      <mesh position={[2.4, 0.38, 0.5]} castShadow>
        <boxGeometry args={[0.8, 0.76, 0.8]} />
        <meshStandardMaterial color="#d6a64b" metalness={0.4} />
      </mesh>
    </group>
    );
}

export default function ExhibitionScene() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-heading">
        <span className="section-eyebrow">STEP INSIDE OUR VISION</span>
        <h2>Experience Design in <span>3D.</span></h2>
        <p>
          Explore an exhibition concept from every angle.
          Drag to rotate and scroll to discover the space.
        </p>
      </div>

      <div className="experience-canvas">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [10, 7, 11], fov: 38 }}
        >
          <color attach="background" args={['#e9e7e2']} />

          <ambientLight intensity={0.8} />

          <directionalLight
            position={[5, 9, 6]}
            intensity={2}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />

          <pointLight position={[-4, 4, 1]} intensity={35} color="#f5c978" />

          <Suspense fallback={null}>
            <Environment preset="city" />
            <ExhibitionBooth />
            <ContactShadows
              position={[0, -0.01, 0]}
              opacity={0.4}
              scale={13}
              blur={2}
            />
          </Suspense>

          <OrbitControls
            makeDefault
            enablePan={false}
            minDistance={7}
            maxDistance={17}
            maxPolarAngle={Math.PI / 2.05}
          />
        </Canvas>

        <div className="experience-hint">
          <span>↔</span> DRAG TO EXPLORE
        </div>
      </div>
    </section>
  );
}