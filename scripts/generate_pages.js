import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, '..', 'public', 'tratamientos');

// Asegurar que existe el directorio
if (!fs.existsSync(outputDir)){
    fs.mkdirSync(outputDir, { recursive: true });
}

const treatments = [
  { 
    file: 'limpieza-dental.html',
    title: 'Limpieza Dental Profesional',
    image: '../img/limpieza_dental.webp',
    color: 'cyan',
    content: `
      <h2 class="text-3xl font-bold text-gray-900 mb-6">¿Qué es una Limpieza Dental Profunda?</h2>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        La limpieza dental profesional, o profilaxis, es un procedimiento odontológico vital diseñado para eliminar la placa bacteriana y el sarro (cálculo) que se acumulan en los dientes y debajo de la línea de las encías. Incluso con un cepillado y uso de hilo dental rigurosos en casa, es imposible eliminar todos los residuos y bacterias que se alojan en zonas de difícil acceso.
      </p>
      
      <h3 class="text-2xl font-bold text-gray-800 mb-4">El Procedimiento Paso a Paso</h3>
      <ul class="space-y-4 mb-8 text-gray-600">
        <li class="flex gap-3">
          <span class="font-bold text-cyan-600">1. Evaluación Inicial:</span>
          Se examina el estado de salud bucal para detectar signos de gingivitis u otros problemas.
        </li>
        <li class="flex gap-3">
          <span class="font-bold text-cyan-600">2. Eliminación de Placa y Sarro:</span>
          Utilizando tecnología de ultrasonido de última generación, eliminamos los depósitos duros de sarro sin dañar el esmalte.
        </li>
        <li class="flex gap-3">
          <span class="font-bold text-cyan-600">3. Pulido Profesional:</span>
          Eliminamos manchas superficiales causadas por café, té o tabaco, devolviendo el brillo natural a tus dientes.
        </li>
        <li class="flex gap-3">
          <span class="font-bold text-cyan-600">4. Fluorización:</span>
          Aplicamos un gel de flúor concentrado para fortalecer el esmalte y prevenir futuras caries.
        </li>
      </ul>

      <h3 class="text-2xl font-bold text-gray-800 mb-4">Beneficios Médicos</h3>
      <p class="text-gray-600 leading-relaxed text-lg">
        Más allá de la estética, una limpieza profesional previene la enfermedad periodontal, combate el mal aliento (halitosis) y puede reducir el riesgo de enfermedades sistémicas relacionadas con bacterias orales, como problemas cardiovasculares. Recomendamos realizar este procedimiento cada 6 meses para mantener una salud oral óptima.
      </p>
    `
  },
  { 
    file: 'blanqueamiento.html',
    title: 'Blanqueamiento Dental',
    image: '../img/blanqueamiento_dental.webp',
    color: 'violet',
    content: `
      <h2 class="text-3xl font-bold text-gray-900 mb-6">Tecnología de Blanqueamiento Avanzado</h2>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        Utilizamos tecnología avanzada para potenciar la acción del gel blanqueador para descomponer las moléculas que manchan los dientes. Este método es seguro, indoloro y ofrece resultados visibles inmediatos, aclarando hasta 8 tonos en una sola sesión de 60 minutos.
      </p>

      <h3 class="text-2xl font-bold text-gray-800 mb-4">¿Por qué se oscurecen los dientes?</h3>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        Con el tiempo, el esmalte dental absorbe pigmentos de alimentos, bebidas (vino tinto, café) y factores como la edad o el tabaquismo. Nuestro tratamiento no daña el esmalte; simplemente oxigena la superficie para eliminar estas pigmentaciones profundas.
      </p>
      
      <div class="bg-violet-50 p-6 rounded-2xl mb-8 border border-violet-100">
        <h4 class="font-bold text-violet-800 mb-2">Ventajas de nuestro sistema:</h4>
        <ul class="grid sm:grid-cols-2 gap-3 text-violet-700">
          <li>✅ Resultados en 1 hora</li>
          <li>✅ Mejor control de la sensibilidad</li>
          <li>✅ Color natural y uniforme</li>
        </ul>
      </div>

      <h3 class="text-2xl font-bold text-gray-800 mb-4">Cuidados Post-Tratamiento</h3>
      <p class="text-gray-600 leading-relaxed text-lg">
        Para maximizar la duración de tu nueva sonrisa blanca, recomendamos evitar alimentos con colorantes fuertes durante las 48 horas posteriores al tratamiento (dieta blanca) y mantener una higiene rigurosa.
      </p>
    `
  },
  { 
    file: 'caries.html',
    title: 'Eliminación y Tratamiento de Caries',
    image: '../img/eliminacion_de_caries.webp',
    color: 'emerald',
    content: `
      <h2 class="text-3xl font-bold text-gray-900 mb-6">Restauración Dental Estética</h2>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        La caries es la destrucción del tejido dental causada por los ácidos que generan las bacterias de la placa. Nuestro enfoque se basa en la <strong>utilización de nuevas técnicas adhesivas</strong>, eliminando únicamente el tejido dañado y conservando la máxima estructura dental sana posible.
      </p>
      
      <h3 class="text-2xl font-bold text-gray-800 mb-4">Materiales de Alta Gama</h3>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        Ya no utilizamos amalgamas de plata oscuras. Empleamos resinas compuestas (composites) de nanopartículas de alta estética que mimetizan perfectamente el color, la translucidez y la textura de tu diente natural. La restauración es invisible a simple vista y altamente resistente a la fractura.
      </p>

      <h3 class="text-2xl font-bold text-gray-800 mb-4">El Proceso de Restauración</h3>
      <ul class="space-y-4 mb-8 text-gray-600">
        <li class="flex gap-3">
          <span class="font-bold text-emerald-600">Diagnóstico Digital:</span>
          Uso de cámaras intraorales y radiografía digital para detectar caries interproximales ocultas.
        </li>
        <li class="flex gap-3">
          <span class="font-bold text-emerald-600">Limpieza Cavitaria:</span>
          Eliminación del tejido infectado bajo anestesia local si es necesario.
        </li>
        <li class="flex gap-3">
          <span class="font-bold text-emerald-600">Reconstrucción Capa a Capa:</span>
          Aplicación del material estético modelando la anatomía original del diente para una mordida perfecta.
        </li>
      </ul>
    `
  },
  { 
    file: 'ortodoncia.html',
    title: 'Ortodoncia Avanzada Invisible',
    image: '../img/ortodoncia.webp',
    color: 'pink',
    content: `
      <h2 class="text-3xl font-bold text-gray-900 mb-6">Alineación Dental Sin Brackets</h2>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        La ortodoncia moderna ha evolucionado. Ofrecemos tratamientos con alineadores transparentes (tipo Invisalign) que son prácticamente invisibles, removibles y mucho más cómodos que los brackets tradicionales. Corregimos apiñamientos, separaciones y problemas de mordida con tecnología de planificación 3D.
      </p>

      <h3 class="text-2xl font-bold text-gray-800 mb-4">¿Cómo funciona?</h3>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        Mediante un escaneo digital de tu boca, diseñamos una serie de alineadores personalizados que mueven tus dientes milimétricamente semana tras semana hasta alcanzar la posición ideal.
      </p>
      
      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <div class="bg-pink-50 p-5 rounded-xl">
          <h4 class="font-bold text-pink-700 mb-2">Ortodoncia Estética</h4>
          <p class="text-sm text-pink-900/70">Ideal para adultos. Nadie notará que llevas aparato. Puedes quitártelos para comer y cepillarte.</p>
        </div>
        <div class="bg-blue-50 p-5 rounded-xl border border-blue-100 italic">
          <h4 class="font-bold text-blue-700 mb-2">Brackets de Autoligado</h4>
          <ul class="text-sm text-blue-800 list-disc pl-4 space-y-1">
            <li>Menor fricción en tejidos de soporte</li>
            <li>Mejor higiene</li>
            <li>Citas más cortas</li>
          </ul>
        </div>
      </div>

      <h3 class="text-2xl font-bold text-gray-800 mb-4">Salud y Estética</h3>
      <p class="text-gray-600 leading-relaxed text-lg">
        Unos dientes alineados no son solo cuestión de belleza; facilitan la higiene, reducen el desgaste dental y previenen dolores articulares de mandíbula.
      </p>
    `
  },
  { 
    file: 'extraccion.html',
    title: 'Extracción Dental',
    image: '../img/extraccion_dental.webp',
    color: 'amber',
    content: `
      <h2 class="text-3xl font-bold text-gray-900 mb-6">Exodoncia</h2>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        Realizamos extracciones dentales simples bajo protocolos de seguridad, diagnóstico previo y manejo adecuado del dolor.
      </p>
 
      <h3 class="text-2xl font-bold text-gray-800 mb-4">Tecnología de Recuperación Rápida</h3>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        Utilizamos técnicas avanzadas y en casos necesarios terapéutica láser de 808 nm y 605 nm que optimiza el proceso de recuperación.
      </p>
 
      <h3 class="text-2xl font-bold text-gray-800 mb-4">¿Cuándo es necesaria una extracción?</h3>
      <ul class="space-y-3 mb-8 text-gray-600">
        <li>• Dientes con fracturas verticales irreparables.</li>
        <li>• Infecciones graves que no responden a endodoncia.</li>
        <li>• Muelas del juicio impactadas que causan dolor o mueven otros dientes.</li>
        <li>• Por motivos ortodónticos (falta severa de espacio).</li>
      </ul>
      
      <p class="bg-amber-50 text-amber-800 p-4 rounded-lg font-medium border-l-4 border-amber-400">
        Siempre consideramos la extracción como el último recurso. Nuestro objetivo principal es salvar tu diente natural siempre que sea viable.
      </p>
    `
  },
  { 
    file: 'endodoncia.html',
    title: 'Tratamiento de conductos',
    image: '../img/endodoncia.webp',
    color: 'blue',
    content: `
      <h2 class="text-3xl font-bold text-gray-900 mb-6">Salvando tu Diente Natural</h2>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        La endodoncia, conocida popularmente como "matar el nervio", es el procedimiento para eliminar la pulpa dental infectada o inflamada, desinfectar los conductos internos y sellarlos herméticamente. Este tratamiento es la única forma de salvar un diente que de otro modo tendría que ser extraído.
      </p>

      <h3 class="text-2xl font-bold text-gray-800 mb-4">Funcionalidad masticatoria</h3>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        Al salvar el diente se mantiene la capacidad de morder y masticar con normalidad.
      </p>

      <div class="grid md:grid-cols-3 gap-4 mb-8">
        <div class="text-center p-4 bg-gray-50 rounded-lg">
          <span class="block text-2xl mb-2">✨</span>
          <span class="font-bold text-gray-700">Estética</span>
          <p class="text-xs text-gray-500 mt-1">Evita espacios vacíos en la boca</p>
        </div>
        <div class="text-center p-4 bg-gray-50 rounded-lg">
          <span class="block text-2xl mb-2">💰</span>
          <span class="font-bold text-gray-700">Ahorro</span>
          <p class="text-xs text-gray-500 mt-1">En comparación al costo del implante</p>
        </div>
        <div class="text-center p-4 bg-gray-50 rounded-lg">
          <span class="block text-2xl mb-2">😌</span>
          <span class="font-bold text-gray-700">Alivio del dolor</span>
          <p class="text-xs text-gray-500 mt-1">Eliminación de la infección</p>
        </div>
      </div>
    `
  },
  { 
    file: 'coronas.html',
    title: 'Coronas y Prótesis Dentales',
    image: '../img/coronas_y_protesis.webp',
    color: 'indigo',
    content: `
      <h2 class="text-3xl font-bold text-gray-900 mb-6">Rehabilitación Oral Completa</h2>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        Las coronas y prótesis son soluciones fijas para restaurar dientes muy dañados o reemplazar piezas perdidas. Utilizamos restauraciones libres de metal y cerámica biocompatible que ofrecen una estética indistinguible del diente natural y una resistencia.
      </p>

      <h3 class="text-2xl font-bold text-gray-800 mb-4">Diseño con escáner intraoral</h3>
      <p class="mb-6 text-gray-600 leading-relaxed text-lg">
        Mediante un escáner intraoral diseñamos digitalmente la prótesis que necesitas.
      </p>

      <div class="grid md:grid-cols-3 gap-4 mb-8">
        <div class="text-center p-4 bg-gray-50 rounded-lg">
          <span class="block text-2xl mb-2">📸</span>
          <span class="font-bold text-gray-700">Escáner Intraoral</span>
          <p class="text-xs text-gray-500 mt-1">Diseño digital de alta precisión</p>
        </div>
        <div class="text-center p-4 bg-gray-50 rounded-lg">
          <span class="block text-2xl mb-2">💎</span>
          <span class="font-bold text-gray-700">Libres de metal</span>
          <p class="text-xs text-gray-400 mt-1">Estética natural y duradera</p>
        </div>
        <div class="text-center p-4 bg-gray-50 rounded-lg">
          <span class="block text-2xl mb-2">🌿</span>
          <span class="font-bold text-gray-700">Cerámica biocompatible</span>
          <p class="text-xs text-gray-400 mt-1">Material seguro y funcional</p>
        </div>
      </div>
      
      <h3 class="text-2xl font-bold text-gray-800 mb-4">Tipos de Soluciones</h3>
      <ul class="space-y-4 mb-8 text-gray-600">
        <li class="flex flex-col">
          <span class="font-bold text-indigo-600 text-lg">Coronas Individuales</span>
          <span>Como una "funda" protectora para reforzar dientes debilitados o mejorar su estética.</span>
        </li>
        <li class="flex flex-col">
          <span class="font-bold text-indigo-600 text-lg">Puentes Fijos</span>
          <span>Para reemplazar uno o más dientes ausentes apoyándose en los dientes vecinos.</span>
        </li>
        <li class="flex flex-col">
          <span class="font-bold text-indigo-600 text-lg">Prótesis sobre Implantes</span>
          <span>La solución más avanzada para recuperar la funcionalidad total de una dentadura fija.</span>
        </li>
      </ul>
    `
  }
];

const template = (t) => `
<!DOCTYPE html>
<html lang="es" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${t.title} | Clínica Dental Gama</title>
    <!-- Favicon -->
    <link rel="icon" type="image/png" href="../favicon.png">

    <!-- Open Graph -->
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${t.title} - Dental Gama" />
    <meta property="og:description" content="Tratamiento dental especializado con tecnología de vanguardia. Recupera tu sonrisa hoy." />
    <meta property="og:image" content="https://gama.smartidigital.com/og-image.jpg" />
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Outfit', sans-serif; }
        .glass-nav { background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(10px); }
        
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes pulse-ring { 0% { transform: scale(0.8); opacity: 0.5; } 100% { transform: scale(1.2); opacity: 0; } }

        .animate-fadeIn { animation: fadeIn 1s ease-out forwards; }
        .animate-slideUp { animation: slideUp 0.8s ease-out forwards; opacity: 0; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        
        .gradient-text { background-clip: text; -webkit-background-clip: text; color: transparent; background-image: linear-gradient(to right, var(--tw-gradient-from), var(--tw-gradient-to)); }
    </style>
</head>
<body class="bg-gray-50 text-gray-800 antialiased">
    <!-- Navbar -->
    <nav class="glass-nav fixed w-full z-50 border-b border-gray-100 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-20 items-center">
                <a href="../index.html#tratamientos" class="flex items-center gap-2 group transition-transform hover:scale-105">
                   <div class="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg group-hover:shadow-cyan-500/30 transition-shadow">D</div>
                   <span class="font-bold text-2xl text-gray-900 tracking-tight">Dental Gama</span>
                </a>
                <button onclick="history.back()" class="text-gray-500 hover:text-cyan-600 font-bold transition-colors flex items-center gap-2 px-6 py-2.5 rounded-full hover:bg-gray-50 text-base md:text-lg">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    Regresar
                </button>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <div class="relative pt-32 pb-12 lg:pt-40 lg:pb-24 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-b from-${t.color}-50/50 to-white -z-10"></div>
        
        <!-- Animated Background Elements -->
        <div class="absolute top-20 right-0 w-96 h-96 bg-${t.color}-100 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div class="absolute bottom-0 left-0 w-64 h-64 bg-${t.color}-200 rounded-full blur-3xl opacity-20"></div>

        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span class="inline-block py-1.5 px-4 rounded-full bg-${t.color}-100 text-${t.color}-700 text-sm font-bold tracking-wider uppercase mb-6 animate-slideUp">Tratamiento Especializado</span>
            <h1 class="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight tracking-tight animate-slideUp delay-100">${t.title}</h1>
            <div class="w-24 h-1.5 bg-gradient-to-r from-${t.color}-400 to-${t.color}-600 mx-auto rounded-full mb-12 animate-slideUp delay-200"></div>
        </div>
        
        <!-- Main Image -->
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-slideUp delay-300">
            <div class="relative rounded-[2.5rem] overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border-8 border-white aspect-video group">
                <img src="${t.image}" alt="${t.title}" class="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105">
                <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                
            </div>
        </div>
    </div>

    <!-- Content Section -->
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 animate-slideUp delay-300">
        <div class="bg-white rounded-[2.5rem] p-8 sm:p-12 shadow-[0_4px_25px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden">
            <!-- Decorative corner -->
            <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-${t.color}-50 to-transparent -z-10"></div>
            
            <div class="prose prose-lg prose-${t.color} max-w-none">
                ${t.content}
            </div>
            
            <div class="mt-16 pt-10 border-t border-gray-100 text-center">
                <h3 class="text-3xl font-bold text-gray-900 mb-4">¿Listo para transformar tu sonrisa?</h3>
                <p class="text-gray-500 mb-8 max-w-lg mx-auto">Agenda tu cita de valoración hoy mismo. Nuestro equipo de expertos está esperándote.</p>
                
                <a href="https://wa.me/525581270542?text=Hola.%20Me%20gustar%C3%ADa%20agendar%20una%20cita." target="_blank" class="group relative inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_10px_30px_rgba(37,211,102,0.4)]">
                    <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="relative z-10 animate-bounce"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                    <span class="relative z-10">Agendar Cita por WhatsApp</span>
                </a>
            </div>
        </div>
    </div>

    <!-- Footer Simple -->
    <footer class="bg-gray-900 text-white py-16 text-center border-t border-gray-800">
        <div class="flex items-center justify-center gap-3 mb-8 opacity-60 hover:opacity-100 transition-opacity">
            <div class="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">D</div>
            <span class="font-bold text-2xl">Dental Gama</span>
            <p class="text-white/40 text-xs sm:text-sm tracking-wider italic mt-2">Aviso de Privacidad COFEPRIS 23090920022A00029</p>
        </div>
        <p class="text-gray-400 text-base md:text-lg">© 2026 Clínica Dental Gama. Todos los derechos reservados.</p>
    </footer>
</body>
</html>
`;

treatments.forEach(t => {
    fs.writeFileSync(path.join(outputDir, t.file), template(t));
    console.log(`Generated: ${t.file}`);
});
