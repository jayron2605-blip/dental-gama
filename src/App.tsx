import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "./logo.png";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Monitor,
  Scan,
  Zap,
  ScanLine,
  ChevronRight,
  Plus,
  Minus,
  MapPin,
  Clock,
  Phone,
  Mail,
  Target,
  Eye,
  Award,
  ShieldCheck,
  CheckCircle2,
  Users,
  Facebook,
  Instagram,
} from "lucide-react";
import { TestimonialCarousel } from "./TestimonialCarousel";

/* ============================================================
   DATA
============================================================ */
const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Tecnología", href: "#tecnologia" },
  { label: "Preguntas Frecuentes", href: "#faq" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Ubicación", href: "#ubicacion" },
];

const carouselItems = [
  "Diseño Digital de Sonrisa",
  "Carillas Premium",
  "Ortodoncia Estética",
  "Blanqueamiento Profesional",
  "Coronas de Zirconio",
  "Sonrisas Perfectas",
];

const treatments = [
  {
    title: "Limpieza Dental",
    image: "./imagen/limpieza_dental.webp",
    video: "./video/limpieza_dental.mp4",
    link: "./tratamientos/limpieza-dental",
    color: "from-cyan-400 to-blue-500",
    icon: "🦷",
    benefits: [
      "Ultrasonido avanzado",
      "Pulido profesional",
      "Aplicación de flúor",
    ],
    duration: "45 min",
  },
  {
    title: "Blanqueamiento Dental",
    image: "./imagen/blanqueamiento_dental.webp",
    video: "./video/blanqueamiento.mp4",
    link: "./tratamientos/blanqueamiento",
    color: "from-violet-400 to-purple-500",
    icon: "✨",
    benefits: [
      "Mejor control de sensibilidad",
      "Elimina manchas profundas",
      "Color natural",
    ],
    duration: "60 min",
  },
  {
    title: "Eliminación de Caries",
    image: "./imagen/eliminacion_de_caries.webp",
    video: "./video/caries.mp4",
    link: "./tratamientos/caries",
    color: "from-emerald-400 to-teal-500",
    icon: "🔬",
    benefits: ["Mínima invasión", "Restauración estética", "Material premium"],
    duration: "30 min",
  },
  {
    title: "Ortodoncia",
    image: "./imagen/ortodoncia.webp",
    link: "./tratamientos/ortodoncia",
    video: "./video/ortodoncia.mp4",
    color: "from-pink-400 to-rose-500",
    icon: "😁",
    benefits: [
      "Alineadores invisibles",
      "Brackets estéticos",
      "Planificación 3D",
    ],
    duration: "12-24 meses",
  },
  {
    title: "Extracción Dental",
    image: "./imagen/extraccion_dental.webp",
    link: "./tratamientos/extraccion",
    video: "./video/extraccion.mp4",
    color: "from-amber-400 to-orange-500",
    icon: "⚡",
    benefits: ["Recuperación rápida", "Seguimiento incluido"],
    duration: "30 min",
  },
  {
    title: "Tratamiento de conductos",
    image: "./imagen/endodoncia.webp",
    link: "./tratamientos/endodoncia",
    video: "./video/endodoncia.mp4",
    color: "from-dental-400 to-dental-600",
    icon: "🏥",
    benefits: ["Salva tu diente", "Alivio del dolor", "Estética y función"],
    duration: "60 min",
  },
  {
    title: "Coronas y Prótesis",
    image: "./imagen/coronas_y_protesis.webp",
    link: "./tratamientos/coronas",
    video: "./video/protesis.mp4",
    color: "from-indigo-400 to-blue-600",
    icon: "👑",
    benefits: [
      "Diseño con escáner intraoral",
      "Libres de metal",
      "Cerámica biocompatible",
    ],
    duration: "2-3 sesiones",
  },
];

const doctors = [
  {
    name: "Dra. Tonali",
    specialty: "Odontología Integral",
    university: "UNAM",
    credential: "Ced. Prof. 09694488",
    image: "./imagen/doctores/Dra. Tonali.jpg",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    name: "Dr. Armando",
    specialty: "Cirujano Dentista",
    university: "UNAM FES Zaragoza",
    credential: "Ced. Prof. 13443108",
    image: "./imagen/doctores/Armando.jpg",
    accent: "from-violet-400 to-purple-500",
  },
  {
    name: "Dra. Quetzalli",
    specialty: "Odontología Integral",
    university: "UNAM",
    credential: "Ced. Prof. 12163411",
    image: "./imagen/doctores/Dra_Quetzalli_Sandoval_Cesar.jpg",
    accent: "from-pink-400 to-rose-500",
    imagePosition: "top",
  },
  {
    name: "Dra. Dulce",
    specialty: "Odontología Integral",
    university: "UNAM",
    credential: "Ced. Prof. 11751875",
    image: "./imagen/doctores/Dra_Dulce_White.png",
    accent: "from-emerald-400 to-teal-500",
  },
  {
    name: "Dr. Jesús Gallardo",
    specialty: "Cirujano Dentista",
    university: "UNAM",
    credential: "Ced. Prof. 6991357",
    image: "./imagen/doctores/Dr_Jesus_Gallardo.png",
    accent: "from-amber-400 to-orange-500",
  },
];

const techItems = [
  {
    icon: Monitor,
    title: "Radiografía Digital",
    short: "Diagnósticos precisos con mínima radiación",
    long: "Contamos con rayos X periapicales, son radiografías específicas con mayor enfoque para visualizar con mayor cercanía uno o dos dientes",
    image: "./imagen/radiografia.jpg",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: ScanLine,
    title: "Revisión Clínica Avanzada",
    short: "Detección temprana con cámaras intraorales HD",
    long: "Inspección mediante cámaras intraorales",
    image: "./imagen/camara%20intraoral.jpg",
    color: "from-violet-400 to-purple-500",
  },
  {
    icon: Zap,
    title: "Láser Terapéutico",
    short: "Optimizacion de resultados",
    long: "Mediante tecnologia láser de 808 nm y 650 nm utiliza luz coherente para estimular células, acelerando la cicatrización, reduciendo dolor e inflamación sin causar daño térmico. Es un tratamiento no invasivo seguro y eficaz sin contraindicaciones",
    image: "./imagen/lacer.jpg",
    color: "from-amber-400 to-orange-500",
  },
  {
    icon: Scan,
    title: "Escáner Intraoral 3D",
    short: "Impresiones digitales sin moldes",
    long: "El escáner intraoral es un dispositivo digital que permite obtener imágenes tridimensionales de los dientes y tejidos bucales sin necesidad de utilizar materiales de impresión tradicionales. Mediante una pequeña cámara que se desliza dentro de la boca, captura imágenes en tiempo real que se transforman en un modelo digital preciso.",
    image: "./imagen/escaner.jpg",
    color: "from-emerald-400 to-teal-500",
  },
];

const faqs = [
  {
    q: "¿Es doloroso el blanqueamiento dental?",
    a: "Generalmente no causa dolor, aunque puede presentarse una sensibilidad temporal en algunos casos.",
  },
  {
    q: "¿Cuánto duran las carillas dentales?",
    a: "Las carillas dentales tienen una duración promedio de entre 10 a 15 años con el cuidado adecuado y mantenimiento periódico por el dentista.",
  },
  {
    q: "¿Qué ortodoncia recomiendan para adultos?",
    a: "Recomendamos el uso de alineadores transparentes, una opción altamente estética, o los brackets de autoligado, los cuales son altamente efectivos para pacientes adultos.",
  },
  {
    q: "¿Cada cuánto debo hacer una limpieza dental?",
    a: "Recomendamos realizarse una limpieza profesional cada 6 meses para prevenir problemas bucales y mantener una salud óptima.",
  },
  {
    q: "¿Qué hago ante una emergencia dental?",
    a: (
      <span>
        Comuníquese de inmediato a nuestra línea directa ☎️{" "}
        <strong>5557440064</strong> o al WhatsApp{" "}
        <strong>5581270542</strong> para atención por llamada.
      </span>
    ),
  },
  {
    q: "¿A qué edad debe un niño visitar al dentista?",
    a: "Se recomienda que los niños acudan al dentista desde los primeros meses de vida para garantizar un correcto desarrollo dental.",
  },
  {
    q: "¿Cuánto dura un tratamiento de ortodoncia?",
    a: "Aproximadamente entre 12 y 24 meses, dependiendo de la complejidad y las necesidades específicas de cada caso.",
  },
];

const testimonials = [
  {
    name: "Jones Zetina",
    text: "Llevo más de 10 años viniendo con ellos y ahora traigo a mi hijo. Su trabajo no se encuentra fácil; la calidad humana y el profesionalismo que los distingue llena de confianza.",
    treatment: "Paciente Fiel",
    rating: 5,
  },
  {
    name: "Adriana Malagón",
    text: "Desde resinas hasta mi tratamiento de ortodoncia lo llevé aquí. ¡Quedé encantada con el trato y el resultado en mi sonrisa! Son súper profesionales.",
    treatment: "Ortodoncia",
    rating: 5,
  },
  {
    name: "Maria Martinez",
    text: "Excelentes profesionales, la atención es amable, los costos son moderados y el lugar está limpio. Los trabajos son de calidad y el resultado es lo que se espera.",
    treatment: "Odontología Integral",
    rating: 5,
  },
  {
    name: "Lizbeth Coyotecatl",
    text: "Excelentes dentistas. Tengo la seguridad de llevar a mis hijos con la confianza de que su trabajo es garantizado y sin dolor alguno. Lo recomiendo siempre.",
    treatment: "Odontopediatría",
    rating: 5,
  },
  {
    name: "Blanca Julieta Olvera",
    text: "Sigo el tratamiento de mi boca con excelente atención. Me atiende la Dra. Tonali y es súper recomendable. Gracias a todo el equipo de Dental Gama.",
    treatment: "Tratamiento Dental",
    rating: 5,
  },
  {
    name: "Rubí Miel",
    text: "Consulta para evaluación sin costo y costos accesibles. Para mí el mejor es el doctor Gallardo: muy amable, paciente para explicar dudas y de trato delicado.",
    treatment: "Evaluación",
    rating: 5,
  },
  {
    name: "Maria Guadalupe Malagon",
    text: "Muy buen servicio y confiable. La atención es excelente y el trabajo súper. Los recomiendo ampliamente y es muy económico.",
    treatment: "Odontología General",
    rating: 5,
  },
  {
    name: "Eduardo Doroteo",
    text: "Un excelente lugar para el cuidado de algo muy valioso que son los dientes. Precios accesibles y muy buen servicio brindado por Dental Gama.",
    treatment: "Cuidado Dental",
    rating: 5,
  },
  {
    name: "Diana Gamboa",
    text: "La atención es muy buena, te asesoran en cuanto a lo que te conviene con precios muy accesibles. Los consultorios están súper limpios.",
    treatment: "Asesoría Dental",
    rating: 5,
  },
  {
    name: "Ireri Aline Gallardo",
    text: "Servicio de alta calidad, procedimientos indoloros con profesionales. La atención es muy buena y totalmente personalizada.",
    treatment: "Estética Dental",
    rating: 5,
  },
  {
    name: "Maria Doroteo",
    text: "Excelente servicio y los mejores tratamientos. Los doctores son excelentes y manejan precios muy accesibles.",
    treatment: "Tratamientos Varios",
    rating: 5,
  },
  {
    name: "Héctor Labra",
    text: "Excelente servicio, la atención que brindan es de primera categoría. Muy recomendable.",
    treatment: "Revisión",
    rating: 5,
  },
  {
    name: "Paty L",
    text: "Atención sumamente profesional con costos accesibles y materiales de excelente calidad.",
    treatment: "Prótesis Dental",
    rating: 5,
  },
  {
    name: "Alii Gallardo",
    text: "Lo recomiendo ampliamente por su excelente servicio y porque sus costos son muy accesibles para todos.",
    treatment: "Servicio Dental",
    rating: 5,
  },
  {
    name: "Elbetya Gamboa",
    text: "Son muy pacientes con los niños, excelentes dentistas. Ideales para llevar a toda la familia.",
    treatment: "Odontopediatría",
    rating: 5,
  },
];

/* ============================================================
   SECTION HEADER
============================================================ */
function SectionHeader({
  badge,
  title,
  highlight,
  dark = false,
}: {
  badge: string;
  title: string;
  highlight: string;
  dark?: boolean;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { staggerChildren: 0.1, duration: 0.8 },
        },
      }}
      className="text-center mb-16 sm:mb-20"
    >
      <motion.span
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0 },
        }}
        className={`inline-block font-semibold text-xs tracking-[0.25em] uppercase ${dark ? "text-dental-300" : "text-dental-600"}`}
      >
        {badge}
      </motion.span>
      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        className={`font-display text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 ${dark ? "text-white" : "text-gray-900"}`}
      >
        {title}{" "}
        <span className={dark ? "text-dental-300" : "text-dental-600"}>
          {highlight}
        </span>
      </motion.h2>
      <motion.div
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
        className={`w-20 h-1 bg-gradient-to-r ${dark ? "from-dental-400 to-dental-300" : "from-dental-400 to-dental-600"} mx-auto rounded-full`}
      />
    </motion.div>
  );
}

const VideoCard = React.memo(
  ({
    src,
    className,
    poster,
    autoLoad = false,
  }: {
    src: string;
    className: string;
    poster?: string;
    autoLoad?: boolean;
  }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [loaded, setLoaded] = useState(autoLoad);

    useEffect(() => {
      const video = videoRef.current;
      if (!video) return;

      if (autoLoad && !video.src) {
        video.src = src;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!loaded && !video.src) {
                video.src = src;
                setLoaded(true);
              }
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.1, rootMargin: "200px" },
      );

      observer.observe(video);
      return () => observer.disconnect();
    }, [src, loaded, autoLoad]);

    return (
      <div className={`relative bg-gray-950 overflow-hidden ${className}`}>
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          poster={poster}
          preload={autoLoad ? "auto" : "metadata"}
          className="w-full h-full object-cover translate-z-0"
          src={autoLoad ? src : undefined}
        />
      </div>
    );
  },
);

/* ============================================================
   MAIN APP
============================================================ */
export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [openTech, setOpenTech] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedMision, setExpandedMision] = useState(false);
  const [expandedVision, setExpandedVision] = useState(false);
  const [expandedValores, setExpandedValores] = useState(false);

  useEffect(() => {
    let ticking = false;
    const h = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 60);

          const sects = navItems.map((n) => n.href.replace("#", ""));
          for (let i = sects.length - 1; i >= 0; i--) {
            const el = document.getElementById(sects[i]);
            if (el && el.getBoundingClientRect().top <= 120) {
              setActiveSection(sects[i]);
              break;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* ============ HEADER ============ */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? "bg-white/80 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.06)] border-b border-white/50" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <a href="#inicio" className="flex-shrink-0">
              <img
                src={logo}
                alt="Dental Gama Logo"
                className="h-[60px] lg:h-[80px] w-auto scale-110 object-contain transition-transform duration-300 hover:scale-125"
                style={{ clipPath: "inset(0 0 8px 0)" }}
              />
            </a>
            <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative px-3 xl:px-4 py-2 text-sm xl:text-base font-semibold rounded-full transition-all duration-300 ${scrolled ? (isActive ? "text-dental-700 bg-dental-50" : "text-gray-600 hover:text-dental-600") : isActive ? "text-white bg-white/10" : "text-white/70 hover:text-white"}`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2.5 rounded-2xl transition-all ${scrolled ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-white/10"}`}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-dental-950/95 backdrop-blur-2xl lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-20">
              <img
                src={logo}
                alt="Dental Gama Logo"
                className="h-10 brightness-200"
              />
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white p-2"
              >
                <X size={28} />
              </button>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center gap-2 px-8">
              {navItems.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="menu-item-animate text-white text-2xl font-light py-3 hover:text-dental-300 transition-colors w-full text-center"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ HERO ============ */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <picture>
            <source media="(max-width: 768px)" srcSet="./hero-mobile.webp" />
            <source media="(min-width: 769px)" srcSet="./hero-desktop.webp" />
            <img
              src="./hero-custom.jpg"
              alt="Clínica Dental Gama - Equipo Dental de Vanguardia"
              className="w-full h-full object-cover scale-105"
            />
          </picture>
          <div className="absolute inset-0 bg-neutral-950/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950/90 via-neutral-900/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
        </div>

        {/* Floating decorations - Warm tones */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[15%] right-[10%] w-72 h-72 bg-amber-200/5 rounded-full blur-[100px] animate-float2" />
          <div className="absolute bottom-[20%] left-[5%] w-96 h-96 bg-white/5 rounded-full blur-[120px] animate-float1" />
        </div>

        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="hero-animate flex justify-center mb-10">
              <div className="relative group">
                {/* Simplified Ultra-Glow for Performance */}
                <div className="absolute inset-[-20%] bg-gradient-to-r from-white/60 via-cyan-200/40 to-white/60 blur-[60px] rounded-full animate-float1" />
                <img
                  src={logo}
                  alt="Dental Gama Logo"
                  className="relative z-10 h-40 sm:h-60 w-auto drop-shadow-[0_0_40px_rgba(255,255,255,0.6)] brightness-110 transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            <h1 className="hero-animate hero-delay-2 font-display text-[2.8rem] sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-8 drop-shadow-2xl tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-300 via-cyan-400 via-cyan-300 to-white bg-[length:200%_auto] animate-text-shimmer">
                Comprometidos con tu salud
                <br />y la de tu familia.
              </span>
            </h1>

            <p className="hero-animate hero-delay-3 text-lg sm:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed font-light mb-10 drop-shadow-md">
              Redefiniendo la experiencia dental. Un equipo comprometido y
              dedicado a tu salud dental con protocolos de vanguardia y atención
              personalizada de primer nivel.
            </p>

            <div className="hero-animate hero-delay-4 flex flex-wrap gap-4 justify-center">
              <a
                href="#tratamientos"
                className="group relative px-8 py-4 bg-white text-dental-900 rounded-full font-bold text-sm tracking-wide overflow-hidden hover:scale-105 hover:shadow-[0_20px_40px_rgba(255,255,255,0.3)] transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Descubre más{" "}
                  <ChevronDown
                    size={18}
                    className="group-hover:translate-y-1 transition-transform"
                  />
                </span>
                <div className="absolute inset-0 bg-dental-50 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </a>
              <a
                href="#nosotros"
                className="px-8 py-4 bg-dental-600/20 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-sm tracking-wide hover:bg-dental-600 hover:border-dental-500 hover:scale-105 hover:shadow-[0_20px_40px_rgba(37,99,235,0.4)] transition-all duration-300 flex items-center gap-2"
              >
                Conócenos <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="wave-divider">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path
              fill="#ffffff"
              d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80Z"
            />
          </svg>
        </div>
      </section>

      {/* Premium Minimal Marquee - Refined & Slower */}
      <div className="premium-marquee-wrapper relative z-40 mt-12 mb-20 overflow-hidden w-full">
        <div
          className="premium-marquee-container marquee-container w-full overflow-hidden pointer-events-auto"
          style={{ "--marquee-speed": "35s" } as React.CSSProperties}
        >
          <div className="marquee-border-glow" />

          <div className="premium-marquee-content py-4 lg:py-6">
            {[1, 2].map((group) => (
              <div key={group} className="flex items-center">
                {carouselItems.map((item, i) => (
                  <div key={i} className="marquee-item group">
                    <span className="marquee-badge">Servicio Premium</span>
                    <div className="flex items-center gap-4">
                      <div className="w-8 lg:w-10 h-[1px] bg-gradient-to-r from-transparent via-dental-300 to-transparent" />
                      <span className="marquee-text-gold font-display text-xl lg:text-2xl font-semibold tracking-tight whitespace-nowrap">
                        {item}
                      </span>
                      <div className="w-8 lg:w-10 h-[1px] bg-gradient-to-r from-transparent via-dental-300 to-transparent" />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============ ADDRESS STRIP ============ */}
      <div className="bg-white pt-10 pb-0 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 px-6 py-3 bg-dental-50/50 rounded-2xl border border-dental-100 shadow-sm"
        >
          <MapPin size={18} className="text-dental-500 shrink-0" />
          <p className="text-gray-600 text-sm sm:text-base font-medium text-center">
            Emilio Elizondo 259, Ejército de Agua Prieta, Iztapalapa, 09578 CDMX
          </p>
        </motion.div>
      </div>

      {/* ============ VIDEOS SECTION ============ */}
      <section className="relative py-10 sm:py-16 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] aspect-video bg-gray-100 group border-4 border-white"
            >
              <VideoCard
                src="./video/1.mp4"
                poster="./imagen/thumbnails/1.webp"
                className="w-full h-full object-cover"
                autoLoad={true}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute top-4 left-4 glass-dark px-3 py-1 rounded-full text-[10px] text-white font-bold uppercase tracking-wider">
                Diseño Digital
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] aspect-video bg-gray-100 group border-4 border-white"
            >
              <VideoCard
                src="./video/2.mp4"
                poster="./imagen/thumbnails/2.webp"
                className="w-full h-full object-cover"
                autoLoad={true}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute top-4 left-4 glass-dark px-3 py-1 rounded-full text-[10px] text-white font-bold uppercase tracking-wider">
                Alta Tecnología
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ HISTORIA ============ */}
      <section className="relative py-24 sm:py-32 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-dental-50/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-dental-100/30 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="" title="Nuestra" highlight="Filosofía" />

          {/* Block 1 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 sm:mb-32">
            {/* Misión */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group relative p-10 rounded-[3rem] bg-white border border-gray-100 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_70px_rgba(37,128,235,0.08)] transition-all duration-500 card-hover overflow-hidden text-center"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-200 to-blue-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="w-20 h-20 bg-cyan-50 rounded-3xl flex items-center justify-center text-cyan-500 mb-8 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-sm">
                <Target size={40} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-4xl lg:text-5xl font-bold text-cyan-400 mb-8 tracking-tight">
                Misión
              </h3>
              <div className="md:hidden flex justify-center mb-6">
                <button
                  onClick={() => setExpandedMision(!expandedMision)}
                  className="w-12 h-12 rounded-full border border-cyan-100 flex items-center justify-center text-cyan-500 bg-cyan-50/50 transition-all duration-300 active:scale-95"
                >
                  <ChevronDown
                    size={24}
                    className={`transition-transform duration-500 ${expandedMision ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
              <AnimatePresence>
                {expandedMision && (
                  <motion.p
                    className="md:hidden text-gray-500 leading-relaxed font-light text-lg overflow-hidden"
                  >
                    Somos Clínica dental GAMA, un gran equipo de profesionales, en
                    la zona oriente de la Ciudad de México. Nuestra misión es ser
                    aliados de nuestra comunidad en el cuidado de su salud dental,
                    brindando atención integral y de alta calidad a pacientes de
                    todas las edades, priorizando la prevención y rehabilitación
                    mediante tecnología de vanguardia.
                  </motion.p>
                )}
              </AnimatePresence>
              {/* Desktop Always Visible */}
              <p className="hidden md:block text-gray-500 leading-relaxed font-light text-lg">
                Somos Clínica dental GAMA, un gran equipo de profesionales, en
                la zona oriente de la Ciudad de México. Nuestra misión es ser
                aliados de nuestra comunidad en el cuidado de su salud dental,
                brindando atención integral y de alta calidad a pacientes de
                todas las edades, priorizando la prevención y rehabilitación
                mediante tecnología de vanguardia.
              </p>
            </motion.div>

            {/* Visión */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="group relative p-10 rounded-[3rem] bg-white border border-gray-100 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_70px_rgba(139,92,246,0.08)] transition-all duration-500 card-hover overflow-hidden text-center"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-violet-200 to-purple-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="w-20 h-20 bg-violet-50 rounded-3xl flex items-center justify-center text-violet-500 mb-8 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-sm">
                <Eye size={40} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-4xl lg:text-5xl font-bold text-violet-400 mb-8 tracking-tight">
                Visión
              </h3>
              <div className="md:hidden flex justify-center mb-6">
                <button
                  onClick={() => setExpandedVision(!expandedVision)}
                  className="w-12 h-12 rounded-full border border-violet-100 flex items-center justify-center text-violet-500 bg-violet-50/50 transition-all duration-300 active:scale-95"
                >
                  <ChevronDown
                    size={24}
                    className={`transition-transform duration-500 ${expandedVision ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
              <AnimatePresence>
                {expandedVision && (
                  <motion.p
                    className="md:hidden text-gray-500 leading-relaxed font-light text-lg overflow-hidden"
                  >
                    Ser un equipo multidisciplinario, enfocado en la atención y la
                    enseñanza a otros profesionales, en constante actualización para
                    destacar como una Clínica líder, brindando atención con la
                    tecnología más eficiente y actual del mercado, ofreciendo
                    nuestro máximo esfuerzo en la excelencia y calidad, para la
                    satisfacción de nuestros pacientes.
                  </motion.p>
                )}
              </AnimatePresence>
              {/* Desktop Always Visible */}
              <p className="hidden md:block text-gray-500 leading-relaxed font-light text-lg">
                Ser un equipo multidisciplinario, enfocado en la atención y la
                enseñanza a otros profesionales, en constante actualización para
                destacar como una Clínica líder, brindando atención con la
                tecnología más eficiente y actual del mercado, ofreciendo
                nuestro máximo esfuerzo en la excelencia y calidad, para la
                satisfacción de nuestros pacientes.
              </p>
            </motion.div>

            {/* Valores */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="group relative p-10 rounded-[3rem] bg-white border border-gray-100 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_70px_rgba(16,185,129,0.08)] transition-all duration-500 card-hover overflow-hidden text-center"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-200 to-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-500 mb-8 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-sm">
                <Award size={40} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-4xl lg:text-5xl font-bold text-emerald-400 mb-8 tracking-tight">
                Valores
              </h3>
              <div className="md:hidden flex justify-center mb-6">
                <button
                  onClick={() => setExpandedValores(!expandedValores)}
                  className="w-12 h-12 rounded-full border border-emerald-100 flex items-center justify-center text-emerald-500 bg-emerald-50/50 transition-all duration-300 active:scale-95"
                >
                  <ChevronDown
                    size={24}
                    className={`transition-transform duration-500 ${expandedValores ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
              <AnimatePresence>
                {expandedValores && (
                  <motion.ul
                    className="md:hidden flex flex-wrap justify-center gap-x-6 gap-y-4 max-w-sm mx-auto overflow-hidden"
                  >
                    {[
                      { name: "Compromiso", icon: ShieldCheck },
                      { name: "Calidad", icon: CheckCircle2 },
                      { name: "Honestidad", icon: ShieldCheck },
                      { name: "Empatía", icon: Users },
                      { name: "Respeto", icon: CheckCircle2 },
                      { name: "Excelencia", icon: Award },
                    ].map((val, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-gray-600 font-medium text-lg"
                      >
                        <val.icon size={20} className="text-emerald-500" />
                        {val.name}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
              {/* Desktop Always Visible */}
              <ul className="hidden md:flex flex-wrap justify-center gap-x-6 gap-y-4 max-w-sm mx-auto">
                {[
                  { name: "Compromiso", icon: ShieldCheck },
                  { name: "Calidad", icon: CheckCircle2 },
                  { name: "Honestidad", icon: ShieldCheck },
                  { name: "Empatía", icon: Users },
                  { name: "Respeto", icon: CheckCircle2 },
                  { name: "Excelencia", icon: Award },
                ].map((val, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-gray-600 font-medium text-lg"
                  >
                    <val.icon size={20} className="text-emerald-500" />
                    {val.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ TRATAMIENTOS ============ */}
      <section
        id="tratamientos"
        className="relative py-24 sm:py-32 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/80 via-white to-dental-50/30" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-dental-200 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="" title="Nuestros" highlight="Servicios" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {treatments.map((t, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i}
                className={`group relative bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100/80 cursor-pointer card-hover ${i === 6 ? "lg:col-start-2" : ""}`}
                onClick={() => (window.location.href = t.link)}
              >
                <div className="relative h-52 sm:h-64 overflow-hidden bg-gray-100 transform-gpu backface-hidden will-change-transform">
                  {t.video ? (
                    <VideoCard
                      src={t.video}
                      poster={`./imagen/thumbnails/${t.video.split('/').pop().replace('.mp4', '.webp')}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <img
                      src={t.image}
                      alt={t.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  )}
                  <div
                    className={`absolute inset-0 z-20 bg-gradient-to-t ${t.color} opacity-0 group-hover:opacity-40 transition-opacity duration-500 mix-blend-multiply pointer-events-none`}
                  />
                  <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 right-4 z-30 w-10 h-10 bg-white/90 backdrop-blur-xl rounded-2xl flex items-center justify-center text-lg shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    {t.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-gray-900 mb-4 group-hover:text-dental-700 transition-colors duration-300">
                    {t.title}
                  </h3>
                  <div className="space-y-2 mb-6 text-left">
                    {t.benefits.map((b, j) => (
                      <div
                        key={j}
                        className="flex items-center gap-2 text-sm text-gray-500"
                      >
                        <div
                          className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${t.color}`}
                        />
                        {b}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-dental-600 font-bold text-sm group-hover:gap-3 transition-all duration-300">
                    Ver detalles{" "}
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${t.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ NOSOTROS / EQUIPO ============ */}
      <section
        id="nosotros"
        className="relative py-24 sm:py-32 overflow-hidden bg-gray-50/50"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        {/* Subtle decorations for light mode */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-dental-100 rounded-full animate-spin-slow hidden lg:block" />
        <div className="absolute bottom-20 left-20 w-48 h-48 border border-dental-50 rounded-full animate-spin-slower hidden lg:block" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Nuestro Equipo"
            title="Especialistas de"
            highlight="confianza"
          />

          <div className="flex flex-wrap justify-center gap-8">
            {doctors.map((doc, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2 }}
                key={i}
                className="group cursor-default card-hover w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.33%-2rem)] max-w-[350px]"
              >
                <div className="relative rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)] transition-all duration-700">
                  <div className="relative h-80 sm:h-96 overflow-hidden">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-full h-full object-cover transition-all duration-[1s] group-hover:scale-105"
                      style={doc.imagePosition ? { objectPosition: doc.imagePosition } : undefined}
                    />

                    {/* Información dentro de la foto */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dental-950 via-dental-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="flex flex-col gap-2">
                        <h3 className="font-display text-xl font-bold text-white leading-tight">
                          {doc.name}
                        </h3>

                        <div className="flex flex-col border-t border-white/20 pt-3 mt-3 transition-opacity duration-500 gap-1.5">
                          {doc.university && (
                            <div className="text-white/90 flex justify-between items-center">
                              <span className="text-[10px] uppercase tracking-widest font-bold text-dental-300">
                                Estudios
                              </span>
                              <span className="text-xs font-semibold text-right">
                                {doc.university}
                              </span>
                            </div>
                          )}
                          {doc.credential && (
                            <div className="text-white/90 flex justify-between items-center">
                              <span className="text-[10px] uppercase tracking-widest font-bold text-dental-300">
                                Cédula
                              </span>
                              <span className="text-xs font-semibold text-right">
                                {doc.credential}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${doc.accent} scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Wave divider - changed fill to match white background */}
        <div className="wave-divider">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path
              fill="#ffffff"
              d="M0,60 C480,10 960,70 1440,30 L1440,80 L0,80Z"
            />
          </svg>
        </div>
      </section>

      {/* ============ TECNOLOGÍA ============ */}
      <section
        id="tecnologia"
        className="relative py-24 sm:py-32 overflow-hidden bg-white"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-dental-50/50 via-white to-dental-50/30" />
        <div className="absolute top-[20%] right-0 w-[400px] h-[400px] bg-dental-100/20 rounded-full blur-[120px]" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Innovación"
            title="Tecnología de"
            highlight="vanguardia"
          />

          <div className="space-y-4">
            {techItems.map((item, i) => {
              const Icon = item.icon;
              const isOpen = openTech === i;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  key={i}
                  className={`relative rounded-3xl overflow-hidden border transition-all duration-500 ${isOpen ? "bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] border-dental-200/60" : "bg-white/60 hover:bg-white shadow-[0_2px_20px_rgba(0,0,0,0.03)] border-gray-100 hover:shadow-[0_8px_40px_rgba(0,0,0,0.06)] hover:border-gray-200"}`}
                >
                  <button
                    onClick={() => setOpenTech(isOpen ? null : i)}
                    className="w-full flex items-center gap-5 p-6 text-left"
                  >
                    <div
                      className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${item.color} shadow-lg transition-transform duration-500 ${isOpen ? "rotate-[360deg] scale-110" : ""}`}
                    >
                      <Icon size={22} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl font-bold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 text-base mt-1 font-medium italic">
                        {item.short}
                      </p>
                    </div>
                    <div
                      className={`transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
                    >
                      <ChevronRight size={22} className="text-dental-400" />
                    </div>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <div className="px-6 pb-6">
                      <div className="pt-4 border-t border-gray-100">
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                          <p className="text-gray-700 leading-relaxed font-medium text-lg md:text-xl">
                            {item.long}
                          </p>
                          <div className="relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center p-4">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="max-w-full max-h-full object-contain rounded-2xl shadow-sm"
                            />
                            <div
                              className={`absolute inset-0 bg-gradient-to-t ${item.color} opacity-10 rounded-2xl`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-dental-50/30 to-white" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Resolvemos tus dudas"
            title="Preguntas"
            highlight="frecuentes"
          />

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  key={i}
                  className={`rounded-2xl overflow-hidden border transition-all duration-500 ${isOpen ? "bg-white shadow-[0_12px_40px_rgba(37,128,235,0.08)] border-dental-200/60" : "bg-white/70 hover:bg-white border-gray-100 hover:border-gray-200 hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)]"}`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center gap-4 p-5 text-left"
                  >
                    <div
                      className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-dental-500 text-white shadow-lg shadow-dental-500/30 scale-110" : "bg-dental-50 text-dental-600"}`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                    <span
                      className={`font-semibold text-[15px] transition-colors duration-300 ${isOpen ? "text-dental-700" : "text-gray-800"}`}
                    >
                      {faq.q}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "max-h-[200px] opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <div className="px-5 pb-5 pl-[4.5rem]">
                      <p className="text-gray-500 leading-relaxed font-light">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIOS ============ */}
      <section
        id="opiniones"
        className="relative py-24 sm:py-32 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-dental-950 via-dental-900 to-dental-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,157,246,0.08),transparent_70%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
          <SectionHeader
            badge="Testimonios"
            title="Nuestros"
            highlight="pacientes"
            dark
          />
        </div>

        <div className="relative group">
          {/* Degradados sutiles solo en desktop */}
          <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dental-950 to-transparent z-10 pointer-events-none" />
          <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dental-950 to-transparent z-10 pointer-events-none" />

          <TestimonialCarousel items={testimonials} />
        </div>

        <div className="wave-divider">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path
              fill="#ffffff"
              d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80Z"
            />
          </svg>
        </div>
      </section>

      {/* ============ UBICACIÓN ============ */}
      <section
        id="ubicacion"
        className="relative py-24 sm:py-32 overflow-hidden bg-white"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Encuéntranos"
            title="Nuestra"
            highlight="ubicación"
          />

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {[
                {
                  icon: MapPin,
                  title: "Dirección",
                  lines: [
                    "Emilio Elizondo 259",
                    "Ejército de Agua Prieta, Iztapalapa",
                    "09578 CDMX",
                  ],
                  color: "from-cyan-400 to-blue-500",
                },
                {
                  icon: Clock,
                  title: "Horario",
                  lines: ["Lunes a Sábado de 9:00 a 20:00"],
                  color: "from-violet-400 to-purple-500",
                },
                {
                  icon: Phone,
                  title: "Teléfono",
                  lines: [
                    "☎️ 5557440064",
                    <span className="flex items-center gap-1">
                      <img
                        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                        className="w-5 h-5"
                        alt="WhatsApp"
                      />{" "}
                      5581270542
                    </span>,
                  ],
                  color: "from-emerald-400 to-teal-500",
                },
                {
                  icon: Mail,
                  title: "Email",
                  lines: ["dentalgama891@gmail.com"],
                  color: "from-pink-400 to-rose-500",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:border-dental-100 transition-all duration-500 group hover:translate-x-2`}
                  >
                    <div
                      className={`flex-shrink-0 w-11 h-11 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon size={18} className="text-white" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm mb-0.5">
                        {item.title}
                      </h4>
                      {item.lines.map((l, j) => (
                        <p
                          key={j}
                          className="text-gray-500 text-sm sm:text-base font-medium"
                        >
                          {l}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 min-h-[350px] lg:min-h-[420px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3764.0245060689904!2d-99.03995049105406!3d19.368091542665972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1fd152f771e09%3A0xbc0d5b9bd7b7ca6d!2sCl%C3%ADnica%20Dental%20Gama!5e0!3m2!1ses!2smx!4v1771403076644!5m2!1ses!2smx"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación"
                className="w-full h-full min-h-[400px] lg:min-h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="relative overflow-hidden">
        <div className="h-px bg-gradient-to-r from-transparent via-dental-500 to-transparent" />
        <div className="bg-dental-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              <div className="col-span-2 lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left">
                <img
                  src={logo}
                  alt="Dental Gama Logo"
                  className="h-20 sm:h-28 mb-4 sm:mb-5 brightness-200 object-contain mx-auto lg:mx-0"
                />
                <p className="text-white/40 text-sm sm:text-base leading-relaxed font-light mb-4 sm:mb-6 max-w-xs">
                  Transformando sonrisas con tecnología de vanguardia y pasión
                  por la excelencia.
                </p>
                <div className="flex flex-col items-center lg:items-start gap-4">
                  <div className="flex gap-3 justify-center lg:justify-start">
                    {[
                      {
                        Icon: Facebook,
                        href: "https://www.facebook.com/share/1K8fLAAPdZ/",
                      },
                      {
                        Icon: Instagram,
                        href: "https://www.instagram.com/gamaclinicadental?igsh=MXF3MnIwZHdzb29kaw==",
                      },
                    ].map(({ Icon, href }, i) => (
                      <a
                        key={i}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-11 h-11 sm:w-12 sm:h-12 glass hover:bg-dental-600 hover:border-dental-500 rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-all duration-300 hover:-translate-y-1"
                      >
                        <Icon size={22} />
                      </a>
                    ))}
                  </div>
                  <p className="text-white/40 text-xs sm:text-base tracking-wider italic text-center lg:text-left leading-relaxed">
                    Aviso de Publicidad COFEPRIS: 23090920022A00029
                  </p>
                </div>
              </div>

              {/* Links en 2 columnas en móvil para ahorrar espacio */}
              <div>
                <h4 className="font-display text-base font-bold text-white mb-3 sm:mb-5 tracking-wider uppercase">
                  Menú
                </h4>
                <ul className="space-y-1.5 sm:space-y-2.5">
                  {navItems.slice(0, 6).map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        className="text-white/40 hover:text-dental-300 text-sm sm:text-base transition-colors duration-300"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-white mb-3 sm:mb-5 tracking-wider uppercase">
                  Servicios
                </h4>
                <ul className="space-y-1.5 sm:space-y-2.5">
                  {treatments.map((t, i) => (
                    <li key={i}>
                      <a
                        href={t.link}
                        className="text-white/40 hover:text-dental-300 text-sm sm:text-base transition-colors duration-300"
                      >
                        {t.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 lg:col-span-1">
                <h4 className="font-display text-base font-bold text-white mb-3 sm:mb-5 tracking-wider uppercase">
                  Contacto
                </h4>
                <div className="space-y-3 sm:space-y-4 text-white/50 text-sm sm:text-base">
                  <p>
                    📍 Emilio Elizondo 259, Ejército de Agua Prieta, Iztapalapa,
                    09578 CDMX
                  </p>
                  <p className="flex items-center gap-2">☎️ 5557440064</p>
                  <p className="flex items-center gap-2 text-sm sm:text-base">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                      className="w-5 h-5"
                      alt="WhatsApp"
                    />
                    5581270542
                  </p>
                  <p>✉️ dentalgama891@gmail.com</p>
                  <div className="pt-2 mt-2 border-t border-white/5">
                    <p>🕐 Lunes a Sábado: 9:00 - 20:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/[0.06]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-white/30 text-sm sm:text-base">
                © {new Date().getFullYear()} Clínica Dental Gama. Todos los
                derechos reservados.
              </p>
              <p className="text-white/30 text-sm sm:text-base">
                Desarrollado por{" "}
                <a
                  href="https://smartiadigital.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dental-500 underline decoration-dental-500/50 hover:text-dental-400 transition-colors"
                >
                  SmartIA Digital
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* ============ WHATSAPP FLOATING BUTTON ============ */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3 pointer-events-none"
      >
        {/* Animated Chat Bubble */}
        <motion.a
          href="https://wa.me/525581270542?text=Hola.%20Me%20gustar%C3%ADa%20agendar%20una%20cita."
          target="_blank"
          rel="noopener noreferrer"
          animate={{
            opacity: [0, 1, 1, 0, 0],
            scale: [0.5, 1, 1, 0.5, 0.5],
            y: [20, 0, 0, 20, 20],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            times: [0, 0.04, 0.19, 0.23, 1],
            ease: "easeInOut",
          }}
          className="relative block bg-white p-4 rounded-[1.5rem] rounded-br-sm shadow-[0_15px_50px_rgba(0,0,0,0.15)] border border-gray-100 max-w-[200px] origin-bottom-right mb-1 pointer-events-auto"
        >
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              En línea
            </span>
          </div>
          <p className="text-gray-700 text-xs sm:text-sm font-medium leading-tight">
            ¡Hola! 👋 Desde aquí puedes{" "}
            <span className="text-[#128C7E] font-bold">agendar tu cita</span>.
          </p>
          {/* Refined tail */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-gray-100 rotate-45" />
        </motion.a>

        {/* WhatsApp Icon with bounce */}
        <motion.a
          href="https://wa.me/525581270542?text=Hola.%20Me%20gustar%C3%ADa%20agendar%20una%20cita."
          target="_blank"
          rel="noopener noreferrer"
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut",
          }}
          className="group relative block pointer-events-auto"
        >
          <div className="absolute -inset-4 bg-[#25D366]/20 rounded-full blur-2xl animate-pulse group-hover:bg-[#25D366]/30 transition-all duration-300" />
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-full shadow-[0_15px_35px_rgba(37,211,102,0.4)] flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_20px_45px_rgba(37,211,102,0.6)]">
            <svg
              viewBox="0 0 24 24"
              className="w-8 h-8 sm:w-9 sm:h-9 fill-current"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </div>
        </motion.a>
      </motion.div>
    </div>
  );
}
