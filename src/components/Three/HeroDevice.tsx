"use client";

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export function HeroDevice() {
  const deviceRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (deviceRef.current) {
      deviceRef.current.rotation.y = Math.sin(t / 4) * 0.15;
      deviceRef.current.position.y = Math.sin(t / 2) * 0.05;
    }
  });

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={deviceRef}>
          {/* Main Industrial Chassis */}
          <group>
            <mesh castShadow receiveShadow>
              <RoundedBox args={[2.8, 2.2, 0.8]} radius={0.15} smoothness={4}>
                <meshStandardMaterial color="#2d2f36" metalness={0.9} roughness={0.1} />
              </RoundedBox>
            </mesh>

            {/* Front Panel Inset */}
            <mesh position={[0, 0, 0.4]}>
              <RoundedBox args={[2.6, 2.0, 0.1]} radius={0.1} smoothness={4}>
                <meshStandardMaterial color="#1a1c22" metalness={1} roughness={0.3} />
              </RoundedBox>
            </mesh>
          </group>

          {/* Outer Protective Frame & Details */}
          <group>
            {/* Top Bar with Lights */}
            <mesh position={[0, 1.15, 0]}>
               <boxGeometry args={[3, 0.2, 1]} />
               <meshStandardMaterial color="#1a1c22" metalness={1} roughness={0.2} />
            </mesh>
            {/* Array of indicator lights on top bar */}
            {[-0.8, -0.4, 0, 0.4, 0.8].map((x, i) => (
              <mesh key={i} position={[x, 1.2, 0.5]}>
                <boxGeometry args={[0.2, 0.05, 0.01]} />
                <meshBasicMaterial color={i === 2 ? "#ff7a18" : "#444"} />
              </mesh>
            ))}

            {/* Bottom Bar */}
            <mesh position={[0, -1.15, 0]}>
               <boxGeometry args={[3, 0.2, 1]} />
               <meshStandardMaterial color="#1a1c22" metalness={1} roughness={0.2} />
            </mesh>
            {/* Side Lugs (Safety Orange) */}
            {[-1.5, 1.5].map(x => (
              <mesh key={x} position={[x, 0, 0]}>
                <boxGeometry args={[0.2, 2.4, 0.9]} />
                <meshStandardMaterial color="#ff7a18" metalness={0.5} roughness={0.5} />
              </mesh>
            ))}
          </group>

          {/* Left Industrial Connector (Hose/Pipe) */}
          <mesh position={[-1.7, -0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
             <cylinderGeometry args={[0.15, 0.15, 0.6, 16]} />
             <meshStandardMaterial color="#111" metalness={0} roughness={1} />
          </mesh>
          <mesh position={[-1.7, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
             <cylinderGeometry args={[0.2, 0.2, 0.4, 16]} />
             <meshStandardMaterial color="#333" metalness={1} roughness={0.2} />
          </mesh>

          {/* Top Sensor Array */}
          <group position={[0, 1.35, 0]}>
             <mesh position={[-0.4, 0, 0]}>
                <cylinderGeometry args={[0.1, 0.1, 0.4, 16]} />
                <meshStandardMaterial color="#444" />
             </mesh>
             <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.5, 32]} />
                <meshStandardMaterial color="#2d2f36" />
             </mesh>
             <mesh position={[0, 0.3, 0]}>
                <sphereGeometry args={[0.15, 16, 16]} />
                <meshStandardMaterial color="#ff7a18" emissive="#ff7a18" emissiveIntensity={5} />
             </mesh>
             <mesh position={[0.4, 0, 0]}>
                <cylinderGeometry args={[0.1, 0.1, 0.4, 16]} />
                <meshStandardMaterial color="#444" />
             </mesh>
          </group>

          {/* Front Display Assembly */}
          <group position={[0, 0, 0.46]}>
             {/* Main Screen Glow */}
             <mesh position={[0, 0, 0]} ref={screenRef}>
                <planeGeometry args={[2.3, 1.7]} />
                <meshStandardMaterial color="#0a0a0c" emissive="#ff7a18" emissiveIntensity={0.05} />
             </mesh>

             {/* UI Elements */}
             <group position={[0, 0, 0.01]}>
                {/* Header */}
                <Text
                   position={[0, 0.65, 0]}
                   fontSize={0.07}
                   color="#ffffff"
                   anchorX="center"
                   letterSpacing={0.05}
                >
                   SAFETY DEVICE FOR CONFINED ENVIRONMENTS
                </Text>

                {/* Risk Bar Area */}
                <mesh position={[0, 0.4, 0]}>
                   <planeGeometry args={[2, 0.3]} />
                   <meshBasicMaterial color="#1a1a1e" />
                </mesh>
                <Text
                   position={[0, 0.4, 0.01]}
                   fontSize={0.14}
                   color="#ff7a18"
                   fontWeight="bold"
                >
                   78% RISK IN 5 MIN
                </Text>

                {/* Metrics Grid */}
                <group position={[0, -0.15, 0]}>
                   {[
                      { l: "H.S", v: "3.5", p: [-0.7, 0.2] },
                      { l: "CO", v: "29", p: [-0.25, 0.2] },
                      { l: "CH4", v: "0.8", p: [0.2, 0.2] },
                      { l: "O.", v: "17.5", p: [0.65, 0.2] }
                   ].map((m, i) => (
                      <group key={i} position={[m.p[0], m.p[1], 0]}>
                         <Text position={[0, 0.1, 0]} fontSize={0.12} color="#ffffff">{m.v}</Text>
                         <Text position={[0, -0.05, 0]} fontSize={0.05} color="#ffffff" fillOpacity={0.6}>{m.l}</Text>
                         {/* Cell Divider */}
                         <mesh position={[0.22, 0, 0]}>
                            <planeGeometry args={[0.01, 0.3]} />
                            <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
                         </mesh>
                      </group>
                   ))}
                </group>

                {/* Status Progress Area */}
                <group position={[0, -0.5, 0]}>
                    <mesh position={[0, 0, 0]}>
                       <planeGeometry args={[2, 0.05]} />
                       <meshBasicMaterial color="#222" />
                    </mesh>
                    <mesh position={[-0.2, 0, 0.01]}>
                       <planeGeometry args={[1.6, 0.05]} />
                       <meshBasicMaterial color="#ff7a18" />
                    </mesh>
                </group>

                {/* Bottom Red Button */}
                <mesh position={[0.8, -0.65, 0]}>
                   <circleGeometry args={[0.1, 32]} />
                   <meshBasicMaterial color="#cc3333" />
                </mesh>
                <mesh position={[0.8, -0.65, -0.01]}>
                   <circleGeometry args={[0.12, 32]} />
                   <meshBasicMaterial color="#ff7a18" />
                </mesh>
             </group>
          </group>

          {/* Mounting Bolts */}
          {[-1.3, 1.3].map((x) => 
            [-1, 1].map((y) => (
              <mesh key={`${x}-${y}`} position={[x, y, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.04, 0.04, 0.1, 8]} />
                <meshStandardMaterial color="#555" metalness={1} />
              </mesh>
            ))
          )}
        </group>
      </Float>

      {/* Atmospheric Particles (Safety Smoke/Vapor) */}
      <group>
        {Array.from({ length: 40 }).map((_, i) => (
          <Atmosphere key={i} />
        ))}
      </group>
    </group>
  );
}

function Atmosphere() {
  const ref = useRef<THREE.Mesh>(null);
  const speed = Math.random() * 0.01 + 0.005;
  const factor = Math.random();

  useFrame((state) => {
    if (ref.current) {
        ref.current.position.y += speed;
        if (ref.current.position.y > 4) ref.current.position.y = -4;
        ref.current.position.x += Math.sin(state.clock.elapsedTime + factor) * 0.01;
    }
  });

  return (
    <mesh
      ref={ref}
      position={[
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6
      ]}
    >
      <sphereGeometry args={[Math.random() * 0.03, 8, 8]} />
      <meshBasicMaterial color="#ff7a18" transparent opacity={0.1} />
    </mesh>
  );
}
