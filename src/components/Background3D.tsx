import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles, Float, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = (props: any) => {
    const mesh = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.x += 0.002;
            mesh.current.rotation.y += 0.003;
            const t = state.clock.getElapsedTime();
            mesh.current.position.y += Math.sin(t * 0.5) * 0.002;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={mesh} {...props}>
                <icosahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                    color={props.color}
                    roughness={0.1}
                    metalness={0.8}
                    emissive={props.color}
                    emissiveIntensity={0.5}
                    wireframe={props.wireframe}
                />
            </mesh>
        </Float>
    );
};

const RotatingGalaxy = ({ colors }: { colors: any }) => {
    const group = useRef<THREE.Group>(null);
    useFrame((state, delta) => {
        if (group.current) {
            group.current.rotation.y += delta * 0.02; // Very smooth, slow rotation
        }
    });

    return (
        <group ref={group}>
            {/* Deep field stars */}
            <Stars radius={100} depth={50} count={7000} factor={4} saturation={0} fade speed={1} />

            {/* Nebula/Galaxy Particles - Primary Color */}
            <Sparkles count={1500} scale={25} size={4} speed={0.4} opacity={0.4} color={colors.primary} noise={1} />

            {/* Nebula/Galaxy Particles - Secondary Color */}
            <Sparkles count={1000} scale={15} size={6} speed={0.3} opacity={0.6} color={colors.secondary} noise={0.5} />
        </group>
    );
};

const CyberPlanet = ({ color }: { color: string }) => {
    const mesh = useRef<THREE.Mesh>(null);
    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.y += delta * 0.05;
            mesh.current.rotation.x += delta * 0.01;
        }
    });

    return (
        <group position={[15, -10, -30]}>
            <Sphere args={[10, 32, 32]} ref={mesh}>
                <meshStandardMaterial
                    color={color}
                    wireframe
                    transparent
                    opacity={0.3}
                    emissive={color}
                    emissiveIntensity={0.2}
                />
            </Sphere>
        </group>
    );
};

const Background3D = () => {
    const [colors, setColors] = useState({ primary: '#bd34fe', secondary: '#4dffff', background: '#050505' });

    useEffect(() => {
        const handleThemeChange = (e: any) => {
            setColors(e.detail.colors);
        };
        window.addEventListener('themeChange', handleThemeChange);
        return () => window.removeEventListener('themeChange', handleThemeChange);
    }, []);

    return (
        <div className="canvas-container" style={{
            background: `radial-gradient(circle at center, ${colors.background === '#000000' ? '#111' : colors.background} 0%, #000 100%)`,
            transition: 'background 1s ease'
        }}>
            <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
                <fog attach="fog" args={[colors.background, 10, 40]} />
                <ambientLight intensity={0.2} />

                <pointLight position={[10, 10, 10]} color={colors.primary} intensity={2} distance={20} />
                <pointLight position={[-10, -5, -10]} color={colors.secondary} intensity={2} distance={20} />

                <RotatingGalaxy colors={colors} />
                <CyberPlanet color={colors.secondary} />

                {/* Floating Shapes (Space Debris) */}
                <FloatingShape position={[-6, 3, -5]} scale={2} color={colors.primary} wireframe />
                <FloatingShape position={[6, -4, -8]} scale={3} color={colors.secondary} wireframe />
                <FloatingShape position={[0, 8, -10]} scale={1.5} color={colors.primary} />

            </Canvas>
        </div>
    );
};

export default Background3D;
