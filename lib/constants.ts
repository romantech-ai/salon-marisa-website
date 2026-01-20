export const SITE_CONFIG = {
  name: 'Salón de Belleza y Bienestar Marisa',
  shortName: 'Salón Marisa',
  slogan: 'Dedícate el tiempo que mereces',
  description: 'Salón de belleza y bienestar con más de 20 años de experiencia en Alcázar de San Juan. Tratamientos faciales, corporales, depilación láser, manicura y cosmética OVACO.',
  url: 'https://salonmarisa.vercel.app',
  phone: '657822338',
  phoneFormatted: '657 82 23 38',
  email: 'info@salonmarisa.es',
  address: {
    street: 'Calle Dr. Creus, 24',
    city: 'Alcázar de San Juan',
    postalCode: '13600',
    province: 'Ciudad Real',
    country: 'España',
    full: 'Calle Dr. Creus, 24, 13600 Alcázar de San Juan, Ciudad Real',
  },
  coordinates: {
    lat: 39.3897,
    lng: -3.2081,
  },
  hours: {
    weekdays: '9:30 - 13:30 / 16:00 - 20:00',
    saturday: '9:30 - 14:00',
    sunday: 'Cerrado',
  },
  social: {
    instagram: 'https://www.instagram.com/bellezabienestarmarisa/',
    facebook: 'https://www.facebook.com/SalonBellezaMarisa',
  },
  stats: {
    years: '+20',
    rating: '4.9',
    reviews: '146',
  },
  whatsappMessage: 'Hola, me gustaría pedir cita en el Salón de Belleza Marisa.',
}

export const SERVICES = [
  {
    id: 'facial',
    title: 'Estética Facial',
    description: 'Tratamientos faciales personalizados, limpiezas profundas e hidratación para una piel radiante.',
    icon: 'Sparkles',
  },
  {
    id: 'corporal',
    title: 'Estética Corporal',
    description: 'Masajes relajantes, presoterapia y tratamientos reductores para tu bienestar.',
    icon: 'Heart',
  },
  {
    id: 'laser',
    title: 'Depilación Láser',
    description: 'Depilación definitiva con tecnología de última generación y resultados garantizados.',
    icon: 'Zap',
  },
  {
    id: 'cejas',
    title: 'Cejas y Pestañas',
    description: 'Diseño de cejas, lifting y tinte para una mirada perfecta.',
    icon: 'Eye',
  },
  {
    id: 'unas',
    title: 'Manicura y Pedicura',
    description: 'Manicura, pedicura, uñas de gel y semipermanente con los mejores acabados.',
    icon: 'Hand',
  },
  {
    id: 'cosmetica',
    title: 'Cosmética OVACO',
    description: 'Centro oficial OVACO con productos profesionales de alta calidad.',
    icon: 'Gem',
  },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Azucena Calvo',
    text: 'El centro de Bienestar Marisa es un lugar donde sentirse bien y a gusto cada vez que vas. Un trato excelente y muy profesionales.',
    rating: 5,
    source: 'Google',
  },
  {
    id: 2,
    name: 'Gonzalo Lucas',
    text: 'Un sitio donde te sientes como en casa, un trato inmejorable y la garantía de los mejores resultados. Siempre recomendable.',
    rating: 5,
    source: 'Google',
  },
  {
    id: 3,
    name: 'Carmen Galván',
    text: 'Muy recomendable. Profesionalidad, limpieza, trato personalizado. Aconsejan lo que realmente necesitas, no te venden por vender.',
    rating: 5,
    source: 'Google',
  },
  {
    id: 4,
    name: 'Cristina Murillo',
    text: '100% Profesionales. Te aconsejan según tus necesidades y muy importante, no te engañan solo por vender. Llevo muchos años de clienta.',
    rating: 5,
    source: 'Google',
  },
  {
    id: 5,
    name: 'Ana Muñoz',
    text: 'Trabajo excelente. Marisa tiene unas manos únicas tanto en trabajos faciales como corporales. Un 10.',
    rating: 5,
    source: 'Google',
  },
  {
    id: 6,
    name: 'Raquel',
    text: 'Marisa me hizo un masaje relajante y me encantó. ¡Qué manos tiene! En algún momento durante el masaje dudaba si estaba en Tailandia.',
    rating: 5,
    source: 'Google',
  },
]

export const FAQS = [
  {
    question: '¿Cómo puedo reservar cita?',
    answer: 'Puedes reservar tu cita llamando al 657 82 23 38 o enviándonos un WhatsApp. Te atenderemos encantadas y buscaremos el horario que mejor te convenga.',
  },
  {
    question: '¿Cuál es vuestro horario?',
    answer: 'Abrimos de lunes a viernes de 9:30 a 13:30 y de 16:00 a 20:00. Los sábados de 9:30 a 14:00. Domingos cerrado.',
  },
  {
    question: '¿Tenéis parking?',
    answer: 'Sí, disponemos de aparcamiento en la calle gratuito. Además, contamos con parking adaptado para personas con movilidad reducida.',
  },
  {
    question: '¿Es accesible para personas con movilidad reducida?',
    answer: 'Por supuesto. Nuestro centro cuenta con acceso para sillas de ruedas, parking adaptado y aseos accesibles.',
  },
  {
    question: '¿Qué marcas de cosmética utilizáis?',
    answer: 'Somos centro oficial OVACO y trabajamos con productos profesionales de alta calidad. También colaboramos con Silvia Moreno para tratamientos especializados.',
  },
  {
    question: '¿Ofrecéis tratamientos personalizados?',
    answer: 'Sí, cada tratamiento se adapta a las necesidades específicas de tu piel y tu cuerpo. Te asesoramos de forma honesta sobre lo que realmente necesitas.',
  },
]

export const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
]
