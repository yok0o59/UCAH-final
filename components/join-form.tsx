"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, User, Building, FileText, ArrowRight, ArrowLeft, Sparkles } from "lucide-react"

export function JoinForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formStep, setFormStep] = useState(0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const nextStep = () => {
    setFormStep(formStep + 1)
  }

  const prevStep = () => {
    setFormStep(formStep - 1)
  }

  const steps = [
    { icon: User, title: "Informations personnelles", description: "Vos coordonnées" },
    { icon: Building, title: "Informations commerce", description: "Votre activité" },
    { icon: FileText, title: "Finalisation", description: "Derniers détails" },
  ]

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Card className="card-modern card-glow overflow-hidden">
          <CardContent className="p-12 text-center relative">
            {/* Background celebration effect */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, y: 100 }}
                  animate={{ opacity: 1, scale: 1, y: -100 }}
                  transition={{ delay: i * 0.1, duration: 2, ease: "easeOut" }}
                  className="absolute w-2 h-2 bg-emerald-400 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6, type: "spring", bounce: 0.5 }}
              className="relative z-10"
            >
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-500 rounded-full flex items-center justify-center shadow-xl">
                  <CheckCircle className="w-12 h-12 text-white" />
                </div>
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-3xl font-bold mb-4 text-gradient"
              >
                Demande envoyée avec succès !
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-gray-600 mb-8 text-lg leading-relaxed"
              >
                Merci pour votre intérêt ! Nous avons bien reçu votre demande d'adhésion. Notre équipe va l'examiner et
                vous contactera dans les plus brefs délais.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
                <Button
                  onClick={() => (window.location.href = "/")}
                  className="btn-modern gradient-emerald text-white hover:shadow-glow transition-all duration-300 group"
                  size="lg"
                >
                  Retour à l'accueil
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Card className="card-modern card-glow overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-emerald-500 to-green-500 text-white relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-20">
            <div
              className="absolute top-0 left-0 w-full h-full"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            ></div>
          </div>

          <div className="relative z-10 text-center">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
              className="flex justify-center mb-4"
            >
              <Sparkles className="w-8 h-8" />
            </motion.div>
            <CardTitle className="text-3xl font-bold">Demande d'adhésion</CardTitle>
            <p className="text-emerald-100 mt-2">Rejoignez notre communauté de commerçants</p>
          </div>
        </CardHeader>

        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Progress indicator */}
            <div className="flex justify-between mb-12">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center flex-1"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      formStep >= index
                        ? "bg-gradient-to-br from-emerald-500 to-green-500 text-white shadow-lg"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    <step.icon className="w-6 h-6" />
                  </motion.div>
                  <div className="text-center mt-3">
                    <span className={`text-sm font-medium ${formStep >= index ? "text-emerald-600" : "text-gray-500"}`}>
                      {step.title}
                    </span>
                    <p className="text-xs text-gray-400 mt-1">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`absolute top-6 w-full h-0.5 transition-all duration-300 ${
                        formStep > index ? "bg-emerald-500" : "bg-gray-200"
                      }`}
                      style={{ left: "50%", width: "calc(100% - 48px)", zIndex: -1 }}
                    />
                  )}
                </motion.div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {formStep === 0 && (
                <motion.div
                  key="step0"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="space-y-2"
                    >
                      <Label htmlFor="firstName" className="text-gray-700 font-medium">
                        Prénom *
                      </Label>
                      <Input
                        id="firstName"
                        required
                        className="focus-ring transition-all duration-300 hover:border-emerald-300"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-2"
                    >
                      <Label htmlFor="lastName" className="text-gray-700 font-medium">
                        Nom *
                      </Label>
                      <Input
                        id="lastName"
                        required
                        className="focus-ring transition-all duration-300 hover:border-emerald-300"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="email" className="text-gray-700 font-medium">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      className="focus-ring transition-all duration-300 hover:border-emerald-300"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="phone" className="text-gray-700 font-medium">
                      Téléphone *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      className="focus-ring transition-all duration-300 hover:border-emerald-300"
                    />
                  </motion.div>

                  <div className="flex justify-end mt-8">
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="btn-modern gradient-emerald text-white hover:shadow-glow transition-all duration-300 group"
                    >
                      Suivant
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {formStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="businessName" className="text-gray-700 font-medium">
                      Nom du commerce *
                    </Label>
                    <Input
                      id="businessName"
                      required
                      className="focus-ring transition-all duration-300 hover:border-emerald-300"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="category" className="text-gray-700 font-medium">
                      Catégorie *
                    </Label>
                    <Select required>
                      <SelectTrigger className="focus-ring transition-all duration-300 hover:border-emerald-300">
                        <SelectValue placeholder="Sélectionnez une catégorie" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="alimentation">Alimentation</SelectItem>
                        <SelectItem value="mode">Mode</SelectItem>
                        <SelectItem value="beaute">Beauté</SelectItem>
                        <SelectItem value="sante">Santé</SelectItem>
                        <SelectItem value="restauration">Restauration</SelectItem>
                        <SelectItem value="culture">Culture</SelectItem>
                        <SelectItem value="fleurs">Fleurs</SelectItem>
                        <SelectItem value="autre">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="address" className="text-gray-700 font-medium">
                      Adresse du commerce *
                    </Label>
                    <Input
                      id="address"
                      required
                      className="focus-ring transition-all duration-300 hover:border-emerald-300"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="website" className="text-gray-700 font-medium">
                      Site web
                    </Label>
                    <Input
                      id="website"
                      type="url"
                      placeholder="https://"
                      className="focus-ring transition-all duration-300 hover:border-emerald-300"
                    />
                  </motion.div>

                  <div className="flex justify-between mt-8">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      className="group border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all duration-300"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                      Précédent
                    </Button>
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="btn-modern gradient-emerald text-white hover:shadow-glow transition-all duration-300 group"
                    >
                      Suivant
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {formStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="description" className="text-gray-700 font-medium">
                      Description de votre commerce
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Décrivez brièvement votre commerce, vos services, vos spécialités..."
                      rows={4}
                      className="focus-ring transition-all duration-300 hover:border-emerald-300"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="motivation" className="text-gray-700 font-medium">
                      Pourquoi souhaitez-vous rejoindre UCA Hazebrouck ? *
                    </Label>
                    <Textarea
                      id="motivation"
                      placeholder="Partagez vos motivations pour rejoindre notre association..."
                      rows={4}
                      required
                      className="focus-ring transition-all duration-300 hover:border-emerald-300"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                      <input
                        type="checkbox"
                        id="terms"
                        className="w-4 h-4 text-emerald-600 border-emerald-300 rounded focus:ring-emerald-500"
                        required
                      />
                      <Label htmlFor="terms" className="text-sm text-gray-700 leading-relaxed">
                        J'accepte les conditions d'adhésion et la charte des commerçants *
                      </Label>
                    </div>
                  </motion.div>

                  <div className="flex justify-between mt-8">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      className="group border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all duration-300"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                      Précédent
                    </Button>
                    <Button
                      type="submit"
                      className="btn-modern gradient-emerald text-white hover:shadow-glow transition-all duration-300 group"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Envoi en cours<span className="loading-dots"></span>
                        </>
                      ) : (
                        <>
                          Envoyer ma demande
                          <CheckCircle className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
                        </>
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
