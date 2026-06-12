import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Gallery() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const slides = [
    { src: '/phase-1.png', caption: 'Fase 1: Campo verdinho e saudável' },
    { src: '/phase-2.png', caption: 'Fase 2: Florescimento do trigo' },
    { src: '/phase-3.png', caption: 'Fase 3: O trigo dourado pronto para a colheita' },
    { src: '/phase-4.png', caption: 'Fase 4: Colheita mecanizada e eficiente' },
    { src: '/phase-5.png', caption: 'Fase 5: Moagem e preparo da farinha' },
    { src: '/phase-6.png', caption: 'Fase 6: Pão artesanal fresquinho na mesa' }
  ];

  return (
    <section id="galeria" className="py-24 bg-background overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-4">Galeria de Fases</h2>
          <p className="text-foreground/70">A beleza da natureza em cada etapa do ciclo do trigo.</p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl shadow-xl border border-border" ref={emblaRef}>
            <div className="flex">
              {slides.map((slide, index) => (
                <div className="flex-[0_0_100%] min-w-0 relative aspect-[16/9] sm:aspect-[21/9]" key={index}>
                  <img
                    src={slide.src}
                    alt={slide.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
                    <p className="text-white text-lg md:text-xl font-medium">{slide.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="secondary"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg h-12 w-12 bg-background/80 hover:bg-background text-foreground"
            onClick={scrollPrev}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg h-12 w-12 bg-background/80 hover:bg-background text-foreground"
            onClick={scrollNext}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === selectedIndex ? 'bg-primary' : 'bg-primary/20'
              }`}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
