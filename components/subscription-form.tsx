"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"

export default function SubscriptionForm() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Basic validation
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address")
      return
    }

    setError("")
    setIsSubmitting(true)

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setIsSubmitted(true)
      setEmail("")
    } catch (err) {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 border border-white/20 rounded-md"
        >
          <p className="text-lg text-white font-light">Thank you for subscribing</p>
          <p className="text-white/60 mt-2 text-sm">We'll notify you when we launch.</p>
        </motion.div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <motion.div
              className="flex-grow"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2 }}
            >
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-transparent border border-white/30 rounded-md text-white placeholder-white/40 focus:outline-none focus:border-white transition-all duration-300 font-light"
                disabled={isSubmitting}
              />
            </motion.div>

            <motion.button
              type="submit"
              className="px-6 py-3 border border-white/30 rounded-md font-light text-white transition-all duration-300 disabled:opacity-50 hover:bg-white hover:text-black"
              disabled={isSubmitting}
              whileHover={{ scale: 1.03, backgroundColor: "#ffffff", color: "#000000" }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              {isSubmitting ? "Submitting..." : "Get Notified"}
            </motion.button>
          </form>

          {error && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 text-sm text-red-300">
              {error}
            </motion.p>
          )}
        </>
      )}
    </div>
  )
}
