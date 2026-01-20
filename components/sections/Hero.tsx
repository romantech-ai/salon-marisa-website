'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Star, Calendar, Heart } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'
import AnimatedCounter from '@/components/ui/AnimatedCounter'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
      >
        <source
          src="https://videos.pexels.com/video-files/3997287/3997287-uhd_2560_1440_25fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Gradient Overlay - Increased opacity for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-primary-950/80" />

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent-400/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-white/90 border border-white/20">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            Salón de Belleza y Bienestar
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight"
          style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.6)' }}
        >
          Dedícate el tiempo
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-primary-200 to-accent-300 drop-shadow-none" style={{ WebkitTextStroke: '0.5px rgba(255,255,255,0.3)' }}>
            que mereces
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-white/90 mb-8 sm:mb-10 max-w-2xl mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
        >
          Más de 20 años cuidando de ti en Alcázar de San Juan.
          <br className="hidden md:block" />
          Tratamientos faciales, corporales y estética profesional.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-12 sm:mb-16 px-4 sm:px-0"
        >
          <a
            href="#contacto"
            className="btn btn-primary px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base"
          >
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
            Pedir Cita
          </a>
          <a
            href="#servicios"
            className="btn bg-white/15 backdrop-blur-md text-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base border border-white/30 hover:bg-white/25 hover:border-white/50 rounded-full transition-all"
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-6 md:gap-8"
        >
          <div className="flex items-center gap-2 sm:gap-3 bg-white/15 backdrop-blur-md px-3 sm:px-5 py-2 sm:py-3 rounded-full border border-white/25">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-500/40 rounded-full flex items-center justify-center">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-primary-200" />
            </div>
            <div className="text-left">
              <p className="text-lg sm:text-2xl font-bold text-white">
                +<AnimatedCounter value={20} duration={1500} />
              </p>
              <p className="text-2xs sm:text-xs text-white/80">años</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-white/15 backdrop-blur-md px-3 sm:px-5 py-2 sm:py-3 rounded-full border border-white/25">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent-400/40 rounded-full flex items-center justify-center">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-accent-200" />
            </div>
            <div className="text-left">
              <p className="text-lg sm:text-2xl font-bold text-white">{SITE_CONFIG.stats.rating}</p>
              <p className="text-2xs sm:text-xs text-white/80">Google</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 bg-white/15 backdrop-blur-md px-3 sm:px-5 py-2 sm:py-3 rounded-full border border-white/25">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-500/40 rounded-full flex items-center justify-center">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-primary-200" />
            </div>
            <div className="text-left">
              <p className="text-lg sm:text-2xl font-bold text-white">
                <AnimatedCounter value={146} duration={2000} />
              </p>
              <p className="text-2xs sm:text-xs text-white/80">reseñas</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#servicios"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.a>
    </section>
  )
}
