import { useRef, useEffect, useMemo } from 'react';
import { Quote, Star } from 'lucide-react';

const tColors = ['from-cyan-400 to-blue-500','from-violet-400 to-purple-500','from-pink-400 to-rose-500','from-emerald-400 to-teal-500','from-amber-400 to-orange-500','from-dental-400 to-dental-600','from-indigo-400 to-blue-600','from-fuchsia-400 to-pink-500'];

export function TestimonialCarousel({ items }: { items: any[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isPaused = useRef(false); // Usamos Ref en lugar de State para evitar re-renders = Mayor Velocidad
  const speed = 0.8; 

  useEffect(() => {
    let animationFrameId: number;
    let scrollLimit = 0;

    const updateScrollLimit = () => {
      if (scrollRef.current) {
        scrollLimit = scrollRef.current.scrollWidth / 2;
      }
    };

    // Calcular límite inicial
    updateScrollLimit();
    window.addEventListener('resize', updateScrollLimit);
    
    const animate = () => {
      if (!isPaused.current && scrollRef.current) {
        scrollRef.current.scrollLeft += speed;
        
        // Usamos la variable pre-calculada en lugar de leer el DOM
        if (scrollRef.current.scrollLeft >= scrollLimit) {
          scrollRef.current.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', updateScrollLimit);
    };
  }, []);

  // Memorizamos la lista para no recalcularla nunca
  const infiniteItems = useMemo(() => [...items, ...items, ...items, ...items], [items]);

  return (
    <div 
      className="overflow-x-auto no-scrollbar touch-pan-x cursor-grab active:cursor-grabbing pb-8 pt-4 w-full"
      ref={scrollRef}
      onMouseDown={() => { isPaused.current = true; }}
      onMouseUp={() => { isPaused.current = false; }}
      onMouseLeave={() => { isPaused.current = false; }}
      onTouchStart={() => { isPaused.current = true; }}
      onTouchEnd={() => { isPaused.current = false; }}
    >
      <div className="flex gap-4 sm:gap-6 px-4 w-max">
        {infiniteItems.map((t, i) => (
          <div key={i} className="w-[280px] sm:w-[370px] flex-shrink-0 glass rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-white/10 hover:border-white/[0.15] hover:bg-white/[0.08] transition-all duration-300 select-none">
            <Quote size={20} className="sm:w-7 sm:h-7 text-dental-500/30 mb-2 sm:mb-4" />
            <div className="flex gap-1 mb-3 sm:mb-4">{[...Array(t.rating)].map((_, j) => <Star key={j} size={12} className="sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />)}</div>
            <p className="text-white/80 leading-relaxed text-xs sm:text-sm font-light mb-4 sm:mb-6 line-clamp-4 select-none">"{t.text}"</p>
            <div className="flex items-center gap-3 pt-3 sm:pt-4 border-t border-white/[0.06]">
              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-br ${tColors[i % tColors.length]} flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-lg`}>{t.name.charAt(0)}</div>
              <div>
                <div className="font-semibold text-white text-xs sm:text-sm select-none">{t.name}</div>
                <div className="text-dental-400 text-[10px] sm:text-xs font-medium select-none">{t.treatment}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
