"use client"

import { useEffect, useState, useRef, Suspense } from "react"
import { motion, useAnimation, useSpring, useTransform } from "framer-motion"
import { TypeAnimation } from "react-type-animation"
import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import CountdownTimer from "./countdown-timer"
import SubscriptionForm from "./subscription-form"
import FloatingShape from "./floating-shape"
import { Poppins } from "next/font/google"
import SocialLinks from "./social-links"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export default function ComingSoonPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  const controls = useAnimation()

  // Track mouse position for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current
        const centerX = clientWidth / 2
        const centerY = clientHeight / 2
        setMousePosition({
          x: (e.clientX - centerX) / centerX,
          y: (e.clientY - centerY) / centerY,
        })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Animate elements on load
  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: "easeOut" },
    })
  }, [controls])

  // Parallax effect values
  const parallaxX = useTransform(useSpring(mousePosition.x, { stiffness: 40, damping: 30 }), [-1, 1], [-15, 15])
  const parallaxY = useTransform(useSpring(mousePosition.y, { stiffness: 40, damping: 30 }), [-1, 1], [-15, 15])

  return (
    <div
      ref={containerRef}
      className={`${poppins.variable} font-sans relative min-h-screen w-full overflow-hidden bg-black text-white flex items-center justify-center`}
    >
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 opacity-40">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 5]} intensity={0.3} />
          <Suspense fallback={null}>
            <FloatingShape position={[0, 0, 0]} />
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Content container with parallax effect */}
      <motion.div
        className="relative z-10 container mx-auto px-4 py-16 text-center"
        style={{ x: parallaxX, y: parallaxY }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          className="space-y-16 md:space-y-20 max-w-3xl mx-auto"
        >
          {/* Headline with subtle glow */}
          <motion.h1
            className="text-6xl md:text-8xl font-bold tracking-tight text-white"
            animate={{
              textShadow: [
                "0 0 3px rgba(255, 255, 255, 0.3)",
                "0 0 5px rgba(255, 255, 255, 0.5)",
                "0 0 3px rgba(255, 255, 255, 0.3)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            Coming Soon
          </motion.h1>

          {/* Typing effect subtitle */}
          <div className="h-8 md:h-10">
            <TypeAnimation
              sequence={["Launching Soon...", 2000, "Stay Tuned...", 2000, "Big Reveal Ahead...", 2000]}
              wrapper="h2"
              speed={40}
              repeat={Number.POSITIVE_INFINITY}
              className="text-xl md:text-2xl text-white/80 tracking-wide font-light"
            />
          </div>

          {/* Countdown timer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, type: "spring", stiffness: 100, damping: 20 }}
          >
            <CountdownTimer targetDate={new Date("2024-12-31")} />
          </motion.div>

          {/* Subscription form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, type: "spring", stiffness: 100, damping: 20 }}
            className="mt-10 max-w-md mx-auto"
          >
            <SubscriptionForm />
          </motion.div>

          {/* Social Media Links */}
          <SocialLinks />
        </motion.div>
      </motion.div>
    </div>
  )
}
