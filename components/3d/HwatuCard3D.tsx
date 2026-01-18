"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { PerspectiveCamera, Float, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { TextureLoader } from "three";

function Card({ ...props }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHover] = useState(false);
    const texture = useLoader(TextureLoader, "/texture.png");

    useFrame((state) => {
        if (!meshRef.current) return;

        // Parallax effect based on mouse position
        const { x, y } = state.mouse;
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, y * 0.2, 0.1);
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, x * 0.2, 0.1);
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <mesh
                ref={meshRef}
                {...props}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
                scale={hovered ? 1.1 : 1}
            >
                <boxGeometry args={[3, 4.5, 0.1]} /> {/* Aspect ratio of a Hwatu card */}
                <meshStandardMaterial
                    color="#FF007F"
                    roughness={0.2}
                    metalness={0.1}
                    emissive="#FFD700"
                    emissiveIntensity={0.1}
                />
                {/* Placeholder for card face */}
                <mesh position={[0, 0, 0.06]}>
                    <planeGeometry args={[2.8, 4.3]} />
                    <meshBasicMaterial map={texture} />
                </mesh>
                <mesh position={[0, 0, 0.07]}>
                    <planeGeometry args={[1, 1]} />
                    <meshBasicMaterial color="#FF007F" transparent opacity={0} />
                </mesh>
            </mesh>
        </Float>
    );
}

export default function HwatuCard3D() {
    return (
        <div className="w-full h-full">
            <Canvas style={{ background: 'transparent' }}>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                <ambientLight intensity={1} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#FFF" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FFD700" />

                <Card position={[0, 0, 0]} />

                <Environment preset="city" />
                <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
            </Canvas>
        </div>
    );
}
