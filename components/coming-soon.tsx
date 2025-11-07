"use client"
import { motion } from "framer-motion"
import CountdownTimer from "./countdown-timer"
import SubscriptionForm from "./subscription-form"

export default function ComingSoon() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 animate-gradient-xy"></div>

      {/* Overlay with slight transparency for better text readability */}
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 max-w-3xl w-full px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            type: "spring",
            stiffness: 100,
          }}
          className="space-y-8"
        >
          {/* Main heading with bounce effect */}
          <motion.h1
            className="text-5xl sm:text-7xl font-bold text-white tracking-tight"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "reverse",
              duration: 3,
              ease: "easeInOut",
            }}
          >
            Coming Soon
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl sm:text-2xl text-white/90 max-w-lg mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            We&apos;re working hard to launch soon. Stay tuned!
          </motion.p>

          {/* Countdown timer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <CountdownTimer targetDate={new Date("2024-12-31")} />
          </motion.div>

          {/* Subscription form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-10"
          >
            <SubscriptionForm />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
