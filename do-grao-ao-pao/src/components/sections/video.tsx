export function VideoSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-6">
          Assista: O Trigo do Paraná no Campo e na Mesa
        </h2>
        <p className="text-foreground/80 mb-10 max-w-2xl mx-auto">
          Um breve documentário sobre a força do agronegócio sustentável e como o cuidado com a terra se transforma no pão que alimenta o Brasil.
        </p>
        
        <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border bg-muted">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/tZ2eYV2A_9g?si=placeholder" 
            title="Vídeo sobre Trigo Sustentável" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
