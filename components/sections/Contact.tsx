'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'
import { getWhatsAppUrl } from '@/lib/utils'

export default function Contact() {
  return (
    <section id="contacto" className="section bg-white">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-badge">Contacto</span>
          <h2 className="section-title">
            Ven a{' '}
            <span className="gradient-text">conocernos</span>
          </h2>
          <p className="section-subtitle">
            Estamos en el centro de Alcázar de San Juan, muy fácil de encontrar
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative h-[400px] lg:h-full min-h-[400px] rounded-3xl overflow-hidden shadow-soft"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3096.8!2d-3.2103!3d39.3897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDIzJzIyLjkiTiAzwrAxMic0NS42Ilc!5e0!3m2!1ses!2ses!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación del Salón de Belleza Marisa"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Address Card */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Dirección</h3>
                  <p className="text-gray-600">{SITE_CONFIG.address.street}</p>
                  <p className="text-gray-600">
                    {SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.city}
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(SITE_CONFIG.address.full)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium mt-2 inline-block"
                  >
                    Cómo llegar &rarr;
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Teléfono</h3>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="text-2xl font-semibold text-primary-600 hover:text-primary-700"
                  >
                    {SITE_CONFIG.phoneFormatted}
                  </a>
                  <p className="text-gray-500 text-sm mt-1">
                    Llámanos o envíanos un WhatsApp
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-3">Horario</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Lunes - Viernes</span>
                      <span className="font-medium text-gray-900">{SITE_CONFIG.hours.weekdays}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sábado</span>
                      <span className="font-medium text-gray-900">{SITE_CONFIG.hours.saturday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Domingo</span>
                      <span className="font-medium text-gray-500">{SITE_CONFIG.hours.sunday}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={getWhatsAppUrl(SITE_CONFIG.phone, SITE_CONFIG.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full justify-center py-5"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir cita por WhatsApp
            </a>

            {/* Accessibility Info */}
            <p className="text-center text-sm text-gray-500">
              Local accesible para personas con movilidad reducida.
              <br />
              Parking gratuito en la calle.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
