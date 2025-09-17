"use client"

import { JoinForm } from "@/components/join-form"
import { motion } from "framer-motion"
import { Users, Handshake, Sparkles, Heart, TrendingUp, Shield, Award } from "lucide-react"

export default function RejoindrePage() {
  const benefits = [
    {
      icon: <Handshake className="w-6 h-6 text-emerald-500 mb-2" />,
      title: "Réseau Solide",
      description: "Rejoignez une communauté de commerçants dynamiques et collaborez sur des projets communs.",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-500 mb-2" />,
      title: "Visibilité Accrue",
      description: "Profitez de la plateforme pour mettre en avant votre commerce et toucher plus de clients.",
    },
    {
      icon: <Users className="w-6 h-6 text-sky-500 mb-2" />,
      title: "Voix Collective",
      description: "Participez aux décisions et actions qui façonnent l'avenir commercial d'Hazebrouck.",
    },
    {
      icon: <Shield className="w-6 h-6 text-purple-500 mb-2" />,
      title: "Accompagnement",
      description: "Bénéficiez de conseils et d'un soutien personnalisé pour développer votre activité.",
    },
    {
      icon: <Award className="w-6 h-6 text-orange-500 mb-2" />,
      title: "Reconnaissance",
      description: "Mettez en valeur votre savoir-faire et votre engagement pour le commerce local.",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-green-500 mb-2" />,
      title: "Croissance",
      description: "Profitez d'opportunités de développement et d'événements promotionnels.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 relative overflow-hidden">
      {/* Background decorative elements - plus subtils */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 22,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute top-10 left-10 w-20 h-20 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        />
        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 18,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-20 w-16 h-16 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        />
      </div>

      {/* Hero Section Compact */}
      <motion.section
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative py-12 md:py-16"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Content principal */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-4"
              >
                <Heart className="w-4 h-4 mr-2" />
                Rejoignez Notre Communauté
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 leading-tight"
              >
                Rejoignez l'Union Commerciale{" "}
                <span className="bg-gradient-to-r from-emerald-600 via-amber-500 to-sky-500 bg-clip-text text-transparent">
                  d'Hazebrouck
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-lg text-gray-600 mb-6 max-w-2xl"
              >
                Ensemble, dynamisons le commerce local ! Découvrez les avantages de devenir membre.
              </motion.p>
            </div>

            {/* Stats compactes à droite */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap justify-center lg:justify-end gap-4"
            >
              {[
                { icon: Users, label: "Membres", value: "150+", color: "text-emerald-500" },
                { icon: Handshake, label: "Partenariats", value: "50+", color: "text-amber-500" },
                { icon: Award, label: "Événements", value: "25/an", color: "text-sky-500" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-md border border-white/20 hover:shadow-lg transition-all duration-300 min-w-[100px] text-center"
                >
                  <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                  <div className="text-xl font-bold text-gray-800">{stat.value}</div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Content Section */}
      <section className="relative pb-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/20"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Pourquoi adhérer ?</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="text-center p-3 rounded-xl hover:bg-gray-50/50 transition-all duration-300"
                  >
                    <div className="flex justify-center mb-2">{benefit.icon}</div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">{benefit.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{benefit.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-white/20"
            >
              <JoinForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
