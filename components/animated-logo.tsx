"use client"

import { motion } from "framer-motion"
import { useState } from "react"

interface AnimatedLogoProps {
  size?: number
  className?: string
}

export function AnimatedLogo({ size = 60, className = "" }: AnimatedLogoProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className={`relative cursor-pointer ${className}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        animate={{
          rotate: isHovered ? 360 : 0,
          scale: isHovered ? 1.2 : 1,
        }}
        transition={{
          duration: isHovered ? 0.8 : 0.3,
          ease: "easeInOut",
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0.0008743107318878174 0.0011028051376342773 152.69773864746094 152.5809783935547"
          className="drop-shadow-lg"
        >
          <motion.path
            d="M.07 50c0-10.14-.19-20.29.06-30.42C.43 7.48 7.62.31 19.91.18c20.65-.2 41.3-.3 62 .07C97.05.52 108.14 21.18 100.05 34c-1.1 1.73-4.66 2.58-7.12 2.68-8.62.34-17.27-.05-25.89.25-17.16.59-29.45 12.87-30 29.93-.26 8.29-.43 16.62 0 24.89.38 7.38-2.72 10.1-9.81 9.32-2.74-.3-5.55 0-8.32-.12C7.78 100.39.75 93.41.09 82.31v-1.84Q.06 65.26.07 50z"
            fill="#fc6295"
            animate={{
              fill: isHovered ? "#e91e63" : "#fc6295",
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.path
            d="M152.61 102.61c0 10.14.17 20.28 0 30.41-.24 12-7 19.17-18.76 19.32-21 .26-41.91.38-62.85 0-15.39-.29-26.27-20.27-18.4-33.54 1.06-1.78 4.58-2.84 7-2.94 8.61-.36 17.26 0 25.87-.23 17.79-.55 29.8-12.65 30.3-30.46.24-8.6.16-17.21.06-25.81-.06-5.34 2.1-8.05 7.71-7.73 4 .22 8-.24 12 .25 10.31 1.25 16.7 8.09 17 18.48.31 10.75.07 21.51.07 32.26z"
            fill="#32cb93"
            animate={{
              fill: isHovered ? "#00e676" : "#32cb93",
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.path
            d="M51.68 81.63c0-3.38-.13-6.76 0-10.14.52-11.7 7.34-19.07 18.9-19.75 7.68-.46 15.4 0 23.1-.16 5.77-.15 7.54 2.81 7.44 8-.14 7.37.25 14.76-.13 22.11-.62 12.06-8.05 19-20.25 19.27-6.47.15-13-.37-19.41.15-8 .65-10.51-2.93-9.77-10.27a91.22 91.22 0 0 0 .05-9.21z"
            fill="#fbc44f"
            animate={{
              fill: isHovered ? "#ffeb3b" : "#fbc44f",
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.path
            d="M128.49 36.81c-12.66.06-12.7 0-12.72-12.73 0-14.84 6.74-23.64 18.31-23.8A18.08 18.08 0 0 1 152.55 18c.25 11.9-8.46 18.73-24.06 18.81zM32.18 107.94c12.66-.06 12.7 0 12.72 12.73 0 14.84-6.75 23.64-18.31 23.8a18.08 18.08 0 0 1-18.47-17.68c-.26-11.94 8.46-18.79 24.06-18.85z"
            fill="#43c0f6"
            animate={{
              fill: isHovered ? "#2196f3" : "#43c0f6",
            }}
            transition={{ duration: 0.3 }}
          />
        </svg>
      </motion.div>

      {/* Effet de particules au survol */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
              initial={{
                x: size / 2,
                y: size / 2,
                scale: 0,
              }}
              animate={{
                x: size / 2 + Math.cos((i * Math.PI * 2) / 8) * (size / 2 + 20),
                y: size / 2 + Math.sin((i * Math.PI * 2) / 8) * (size / 2 + 20),
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 1,
                delay: i * 0.1,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 2,
              }}
            />
          ))}
        </motion.div>
      )}
    </motion.div>
  )
}
