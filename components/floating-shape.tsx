"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Icosahedron } from "@react-three/drei"
import { Vector3 } from "three"
import type * as THREE from "three"

type FloatingShapeProps = {
  position: [number, number, number]
}

export default function FloatingShape({ position }: FloatingShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const targetPosition = useRef(new Vector3(0, 0, 0))

  // Slowly move the shape in a random direction
  useFrame(({ clock }) => {
    if (meshRef.current) {
      // Gentle rotation
      meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.2) * 0.1
      meshRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.1) * 0.1 + clock.getElapsedTime() * 0.05

      // Subtle floating movement
      meshRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.2
    }
  })

  return (
    <Icosahedron ref={meshRef} position={position} args={[1, 1]} castShadow>
      <meshStandardMaterial color="#ffffff" wireframe transparent opacity={0.3} />
    </Icosahedron>
  )
}
