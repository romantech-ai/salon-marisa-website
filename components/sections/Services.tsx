'use client'

import { motion } from 'framer-motion'
import { Sparkles, Heart, Zap, Eye, Hand, Gem } from 'lucide-react'
import { SERVICES } from '@/lib/constants'

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Heart,
  Zap,
  Eye,
  Hand,
  Gem,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function Services() {
  return (
    <section id="servicios" className="section bg-white">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-badge">Nuestros Servicios</span>
          <h2 className="section-title">
            Cuidamos de ti con{' '}
            <span className="gradient-text">dedicación</span>
          </h2>
          <p className="section-subtitle">
            Ofrecemos una amplia variedad de tratamientos de belleza y bienestar
            adaptados a tus necesidades
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
        >
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="group relative p-5 sm:p-6 lg:p-8 bg-white rounded-2xl sm:rounded-3xl border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2"
              >
                {/* Icon */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 mb-4 sm:mb-6 bg-gradient-to-br from-primary-100 to-accent-100 rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-primary-600" />
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-5 right-5 sm:left-6 sm:right-6 lg:left-8 lg:right-8 h-1 bg-gradient-to-r from-primary-500 to-accent-400 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-16"
        >
          <a href="#contacto" className="btn btn-primary">
            Reserva tu cita
          </a>
        </motion.div>
      </div>
    </section>
  )
}
