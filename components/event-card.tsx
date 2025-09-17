"use client"

// Nouveau composant pour afficher une carte d'événement
import Link from "next/link"
import { Calendar, MapPin, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

interface EventCardProps {
  title: string
  date: string
  location: string
  description: string
  imageUrl: string
  link: string
}

export function EventCard({ title, date, location, description, imageUrl, link }: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden md:flex max-w-4xl mx-auto group"
    >
      <div className="md:w-1/2">
        <img
          src={imageUrl || "/placeholder.svg?height=400&width=600&query=evenement+festif"}
          alt={title}
          className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6 md:p-8 md:w-1/2 flex flex-col justify-center">
        <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-3 group-hover:text-emerald-600 transition-colors">
          {title}
        </h3>
        <div className="flex items-center text-sm text-gray-500 mb-1">
          <Calendar className="w-4 h-4 mr-2 text-emerald-500" />
          <span>{date}</span>
        </div>
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <MapPin className="w-4 h-4 mr-2 text-emerald-500" />
          <span>{location}</span>
        </div>
        <p className="text-gray-600 mb-6 line-clamp-3">{description}</p>
        <Link
          href={link}
          className="inline-flex items-center self-start text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
        >
          En savoir plus
          <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  )
}
