'use client'

import { motion } from 'framer-motion'
import { Calendar, Gift } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'
import { getWhatsAppUrl } from '@/lib/utils'

export default function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="container-wide relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
          >
            <Gift className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Primera visita con descuento especial</span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            ¿Lista para dedicarte
            <br />
            el tiempo que mereces?
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/90 mb-10 max-w-xl mx-auto"
          >
            Reserva tu cita hoy y descubre por qué más de 146 clientas confían en nosotras
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href={getWhatsAppUrl(SITE_CONFIG.phone, SITE_CONFIG.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-white text-primary-600 px-8 py-4 hover:bg-gray-50 hover:scale-105 shadow-xl"
            >
              <Calendar className="w-5 h-5" />
              Reservar Cita Ahora
            </a>
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="btn bg-white/10 backdrop-blur-sm text-white px-8 py-4 border border-white/30 hover:bg-white/20 rounded-full"
            >
              Llamar: {SITE_CONFIG.phoneFormatted}
            </a>
          </motion.div>

          {/* Trust Element */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-white/70 text-sm"
          >
            Sin compromiso · Asesoramiento personalizado · Parking gratuito
          </motion.p>
        </div>
      </div>
    </section>
  )
}
