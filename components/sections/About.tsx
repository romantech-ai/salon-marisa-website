'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Award, Heart, Users, Sparkles } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

const values = [
  {
    icon: Heart,
    title: 'Trato cercano',
    description: 'Te sentirás como en casa desde el primer momento',
  },
  {
    icon: Award,
    title: 'Profesionalidad',
    description: 'Más de 20 años de experiencia nos avalan',
  },
  {
    icon: Users,
    title: 'Honestidad',
    description: 'Te asesoramos sobre lo que realmente necesitas',
  },
  {
    icon: Sparkles,
    title: 'Innovación',
    description: 'Siempre al día con las últimas técnicas y equipos',
  },
]

export default function About() {
  return (
    <section id="nosotros" className="section bg-gray-50 overflow-hidden">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80"
                alt="Equipo del Salón Marisa"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-[200px]">
              <p className="text-5xl font-bold gradient-text">{SITE_CONFIG.stats.years}</p>
              <p className="text-gray-600 font-medium">años cuidando de ti</p>
            </div>
            {/* Decorative */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-200 rounded-full blur-2xl opacity-60" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent-200 rounded-full blur-2xl opacity-60" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-badge">Sobre Nosotros</span>
            <h2 className="section-title text-left mb-6">
              Tu centro de belleza de{' '}
              <span className="gradient-text">confianza</span>
            </h2>
            <div className="space-y-4 text-gray-600 mb-10">
              <p>
                Durante más de <strong className="text-gray-900">20 años</strong>, el Salón de Belleza y Bienestar Marisa ha sido el lugar de referencia en Alcázar de San Juan para quienes buscan cuidarse de verdad.
              </p>
              <p>
                Nuestro equipo está formado por profesionales apasionadas que creen en la belleza auténtica: aquella que nace del bienestar interior y se refleja por fuera.
              </p>
              <p>
                Somos <strong className="text-gray-900">centro oficial OVACO</strong> y trabajamos con los mejores productos y la tecnología más avanzada, pero lo que realmente nos diferencia es nuestro compromiso con cada clienta.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{value.title}</h3>
                    <p className="text-sm text-gray-500">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
