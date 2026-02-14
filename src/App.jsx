import { useState, useEffect } from 'react';
import { 
  Play, Monitor, Star, CheckCircle, Users, TrendingUp, 
  MessageSquare, Award, Zap, Shield, Clock,
  Eye, Target, ChevronDown, ChevronUp
} from 'lucide-react';

function App() {
  const [activeTestimony, setActiveTestimony] = useState(0);
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Auto-rotate testimonios
    const interval = setInterval(() => {
      setActiveTestimony((prev) => (prev + 1) % testimonios.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const testimonios = [
    {
      nombre: "Roberto Sánchez",
      negocio: "Billar El Rincón",
      texto: "Desde que instalamos scoreBillar, las quejas por jugadas dudosas desaparecieron completamente. Mis clientes están encantados con la tecnología.",
      rating: 5,
      ciudad: "Ciudad de México"
    },
    {
      nombre: "María González",
      negocio: "Pool Master",
      texto: "La inversión se pagó sola en 3 meses. Los clientes regresan solo para jugar con el sistema VAR. ¡Increíble!",
      rating: 5,
      ciudad: "Guadalajara"
    },
    {
      nombre: "Carlos Ramírez",
      negocio: "Billar Premium",
      texto: "Somos el único billar en la zona con VAR. La competencia no puede igualar la experiencia que ofrecemos.",
      rating: 5,
      ciudad: "Monterrey"
    },
    {
      nombre: "José Luis Martínez",
      negocio: "La Mesa Verde",
      texto: "El marcador digital ahorra tiempo y evita discusiones. Mis empleados pueden enfocarse en atender mejor.",
      rating: 5,
      ciudad: "Puebla"
    }
  ];

  const beneficios = [
    {
      icon: Eye,
      titulo: "Repetición Instantánea",
      descripcion: "Sistema VAR profesional que muestra cada jugada al instante",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Monitor,
      titulo: "Marcador Digital",
      descripcion: "Puntuación en tiempo real visible para todos los jugadores",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Target,
      titulo: "Atrae Más Clientes",
      descripcion: "Sé el primero con tecnología VAR en tu localidad",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: TrendingUp,
      titulo: "Aumenta Ingresos",
      descripcion: "Clientes pagan más por una experiencia premium",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: Shield,
      titulo: "Elimina Conflictos",
      descripcion: "Sin más discusiones por jugadas dudosas",
      color: "from-red-500 to-red-600"
    },
    {
      icon: Zap,
      titulo: "Instalación Rápida",
      descripcion: "Sistema listo en menos de 4 horas",
      color: "from-yellow-500 to-yellow-600"
    }
  ];

  const faqs = [
    {
      pregunta: "¿Qué pasa si una pantalla se daña?",
      respuesta: "Ofrecemos garantía de 1 año y soporte técnico inmediato. Las pantallas son de alta calidad industrial. En caso de daño, tenemos reemplazos disponibles en 24-48 horas."
    },
    {
      pregunta: "¿Funciona con cualquier mesa de billar?",
      respuesta: "Sí, nuestro sistema es compatible con cualquier mesa de pool o billar estándar. La instalación se adapta a tus mesas actuales sin modificaciones permanentes."
    },
    {
      pregunta: "¿Requiere conexión a internet?",
      respuesta: "No es necesario. El sistema funciona de manera completamente autónoma. La conexión a internet es opcional para actualizaciones de software."
    },
    {
      pregunta: "¿Cuánto tiempo toma la instalación?",
      respuesta: "La instalación completa toma entre 2-4 horas por mesa. Incluye montaje de pantallas, calibración del sistema y capacitación a tu personal."
    },
    {
      pregunta: "¿Incluye capacitación?",
      respuesta: "Sí, incluimos capacitación completa para tu personal sobre el uso y mantenimiento básico del sistema. También proporcionamos manuales y videos tutoriales."
    },
    {
      pregunta: "¿Puedo financiar la compra?",
      respuesta: "Sí, ofrecemos planes de financiamiento flexibles. Contáctanos para conocer las opciones disponibles según tus necesidades."
    },
    {
      pregunta: "¿Qué garantía tiene el equipo?",
      respuesta: "Ofrecemos garantía de 1 año en todos los componentes. Además, tenemos planes de mantenimiento preventivo anuales disponibles."
    },
    {
      pregunta: "¿Se puede actualizar el software?",
      respuesta: "Sí, el sistema recibe actualizaciones periódicas sin costo adicional durante el primer año. Mejoramos constantemente las funciones."
    }
  ];

  const caracteristicas = [
    "1 Pantalla LED de 21 pulgadas",
    "Sistema VAR de alta precisión",
    "Marcador digital automático",
    "Instalación profesional incluida",
    "Garantía de 1 año",
    "Soporte técnico 24/7",
    "Capacitación completa",
    "Sin costos mensuales"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* SEO Headers - Hidden but important for SEO */}
      <div className="sr-only">
        <h1>scoreBillar - Tecnología Profesional para tu Billar</h1>
        <h2>Sistema VAR y Marcador Digital para Mesas de Billar</h2>
        <h3>Implementa el Sistema VAR en tus Mesas de Billar</h3>
      </div>

      {/* Hero Section */}
      <section className={`relative overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
          <div className="absolute w-96 h-96 bg-green-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center space-y-8">
            {/* Badge Animado */}
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 text-blue-300 px-6 py-3 rounded-full backdrop-blur-sm animate-bounce">
              <Award className="w-5 h-5" />
              <span className="font-semibold">Tecnología Profesional VAR</span>
            </div>

            {/* H1 Principal - SEO */}
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
              scoreBillar
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-green-400 to-blue-400 animate-gradient">
                Tecnología para tu Billar
              </span>
            </h1>

            {/* H2 - SEO */}
            <h2 className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto font-light">
              Implementa el Sistema VAR en tus Mesas de Billar
            </h2>

            {/* Descripción Principal - SEO */}
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              <strong>Marcador digital y repetición instantánea de jugadas.</strong> Mejora la experiencia de tus clientes y destaca de la competencia.
            </p>

            {/* Precio Destacado */}
            <div className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 p-1 rounded-2xl shadow-2xl shadow-green-500/50">
              <div className="bg-slate-900 px-8 py-6 rounded-xl">
                <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Inversión desde</p>
                <p className="text-5xl font-black text-white">$12,000 <span className="text-2xl">MXN</span></p>
                <p className="text-green-400 text-sm mt-2">Pago único • Sin mensualidades</p>
              </div>
            </div>

            {/* CTA Principal */}
            <div className="flex justify-center pt-8">
              <a
                href="https://wa.me/525535971717?text=Hola,%20quiero%20información%20sobre%20scoreBillar"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-green-500/50 hover:shadow-green-500/80 transform hover:scale-105 transition-all duration-300 flex items-center gap-3"
              >
                <MessageSquare className="w-6 h-6 group-hover:animate-bounce" />
                <span>¡Quiero scoreBillar!</span>
                <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                  Popular
                </div>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 pt-8 text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Instalación Incluida</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Garantía 1 Año</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Soporte 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imagen Principal */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
          <img
            src="/pantallas.jpeg"
            alt="Sistema scoreBillar instalado en mesa de billar con 2 pantallas de 21 pulgadas mostrando marcador digital y VAR"
            className="relative rounded-3xl shadow-2xl w-full transform group-hover:scale-[1.02] transition-transform duration-500"
          />
          <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold animate-pulse">
            ¡En Vivo!
          </div>
        </div>
      </section>

      {/* Sección de Beneficios */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        {/* H2 - SEO */}
        <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-4">
          ¿Por Qué Elegir scoreBillar?
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16 max-w-3xl mx-auto">
          Sé el primer billar de tu localidad con tecnología VAR. Atrae curiosos y aficionados.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {beneficios.map((beneficio, index) => {
            const Icon = beneficio.icon;
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${beneficio.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{beneficio.titulo}</h3>
                <p className="text-gray-400">{beneficio.descripcion}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonios */}
      <section className="bg-gradient-to-r from-blue-900/20 to-green-900/20 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-16">
            Lo Que Dicen Nuestros Clientes
          </h2>

          <div className="relative">
            {testimonios.map((testimonio, index) => (
              <div
                key={index}
                className={`transition-all duration-500 ${
                  index === activeTestimony 
                    ? 'opacity-100 scale-100' 
                    : 'opacity-0 scale-95 absolute inset-0'
                }`}
              >
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-12 text-center">
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(testimonio.rating)].map((_, i) => (
                      <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className="text-2xl text-white mb-8 italic">
                    "{testimonio.texto}"
                  </p>

                  <div className="flex items-center justify-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="text-white font-bold text-lg">{testimonio.nombre}</p>
                      <p className="text-blue-300">{testimonio.negocio}</p>
                      <p className="text-gray-400 text-sm">{testimonio.ciudad}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Indicadores */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonios.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimony(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimony 
                      ? 'bg-blue-500 w-8' 
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Características Incluidas */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-16">
          Todo Lo Que Incluye Tu Inversión
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {caracteristicas.map((caracteristica, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <p className="text-white text-lg font-medium">{caracteristica}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-2xl p-8 text-center">
          <Clock className="w-12 h-12 text-orange-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">¡Oferta por Tiempo Limitado!</h3>
          <p className="text-gray-300">
            Primeros 10 clientes reciben <strong className="text-orange-400">10% de descuento</strong>
          </p>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-16">
          Preguntas Frecuentes
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-colors duration-300"
            >
              <button
                onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors duration-300"
              >
                <h3 className="text-white font-bold text-lg pr-4">{faq.pregunta}</h3>
                {activeFAQ === index ? (
                  <ChevronUp className="w-6 h-6 text-blue-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  activeFAQ === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-6">
                  <p className="text-gray-300 leading-relaxed">{faq.respuesta}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            ¿Listo para Revolucionar tu Billar?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Únete a los billares más innovadores de México. Instala scoreBillar hoy y empieza a ver resultados mañana.
          </p>

          <div className="flex justify-center">
            <a
              href="https://wa.me/525535971717?text=Hola,%20quiero%20más%20información%20sobre%20scoreBillar"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-10 py-5 bg-white text-blue-600 rounded-2xl font-black text-xl shadow-2xl hover:shadow-white/50 transform hover:scale-110 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <MessageSquare className="w-7 h-7 group-hover:animate-bounce" />
              <span>Solicitar Información</span>
            </a>
          </div>

          {/* Información de Contacto */}
          <div className="mt-12 bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Contacto</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500 rounded-full mb-3">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <p className="text-white/80 text-sm mb-2">Ventas WhatsApp</p>
                <a href="https://wa.me/525535971717" target="_blank" rel="noopener noreferrer" className="text-white font-bold text-lg hover:text-green-300 transition-colors">
                  55 3597 1717
                </a>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500 rounded-full mb-3">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <p className="text-white/80 text-sm mb-2">Soporte WhatsApp</p>
                <a href="https://wa.me/525540344088" target="_blank" rel="noopener noreferrer" className="text-white font-bold text-lg hover:text-blue-300 transition-colors">
                  55 4034 4088
                </a>
              </div>
            </div>
            <div className="mt-6 text-center border-t border-white/20 pt-6">
              <p className="text-white/80 text-sm mb-2">Informacion Whatsap</p>
              <p className="text-white font-bold text-xl">56 6091 6171</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p className="text-lg mb-4">© 2024 scoreBillar - Todos los derechos reservados</p>
          <p className="text-sm">Tecnología Profesional para Billares en México</p>
          <div className="mt-6 flex justify-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Contacto</a>
          </div>
        </div>
      </footer>

      {/* Botón Flotante de WhatsApp */}
      <a
        href="https://wa.me/525535971717"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/50 hover:scale-110 transform transition-all duration-300 z-50 animate-bounce"
      >
        <MessageSquare className="w-8 h-8 text-white" />
      </a>
    </div>
  );
}

export default App;
