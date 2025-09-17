// MIGRATION NOTE: This file has been updated for PostgreSQL migration
"use client"

import { CommercantsGrid } from "@/components/commercants-grid"
import { motion } from "framer-motion"
import { MapPin } from "lucide-react"
// Import supprimé - utilise maintenant CommercantsGrid

export default function CommercantsPage() {


  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute top-10 left-10 w-20 h-20 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-16 h-16 bg-sky-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        />
      </div>

      <motion.section
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative py-12 md:py-16"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Commerce Local d'Hazebrouck
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 leading-tight"
              >
                Découvrez Nos{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-sky-500 bg-clip-text text-transparent">
                  Commerçants
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-lg text-gray-600 mb-6 max-w-2xl"
              >
                Explorez la richesse des commerces d'Hazebrouck. Utilisez nos filtres pour trouver ce que vous cherchez
                !
              </motion.p>
            </div>

          </div>
        </div>
      </motion.section>

      <section className="relative pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <CommercantsGrid />
          </motion.div>
        </div>
      </section>
    </div>
  )
}
