"use client"

import { motion } from "framer-motion"
import { Twitter, Instagram, Linkedin, Github, Facebook } from "lucide-react"

export default function SocialLinks() {
  const socialLinks = [
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  ]

  return (
    <div className="mt-16 md:mt-24">
      <div className="w-16 h-px bg-white/20 mx-auto mb-8"></div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8, type: "spring" }}
        className="flex justify-center space-x-6"
      >
        {socialLinks.map((social) => (
          <motion.a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="text-white/60 hover:text-white transition-colors duration-300"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <social.icon size={20} strokeWidth={1.5} />
            <span className="sr-only">{social.label}</span>
          </motion.a>
        ))}
      </motion.div>
    </div>
  )
}
