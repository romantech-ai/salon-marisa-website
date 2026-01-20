'use client'

import { motion } from 'framer-motion'

const brands = [
  {
    name: 'OVACO',
    description: 'Centro Oficial',
    logo: 'O',
  },
  {
    name: 'Silvia Moreno',
    description: 'Colaborador',
    logo: 'SM',
  },
  {
    name: 'Dermalogica',
    description: 'Productos Premium',
    logo: 'D',
  },
  {
    name: 'OPI',
    description: 'Esmaltes Profesionales',
    logo: 'OPI',
  },
]

export default function Brands() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Trabajamos con las mejores marcas
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center mb-3 group-hover:from-primary-50 group-hover:to-accent-50 transition-all duration-300 group-hover:scale-110">
                <span className="text-2xl font-bold text-gray-400 group-hover:text-primary-600 transition-colors">
                  {brand.logo}
                </span>
              </div>
              <p className="font-semibold text-gray-900 text-sm">{brand.name}</p>
              <p className="text-xs text-gray-500">{brand.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
