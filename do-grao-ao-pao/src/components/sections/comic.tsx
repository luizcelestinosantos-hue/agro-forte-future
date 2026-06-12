import { motion } from "framer-motion";

export function ComicStrip() {
  const panels = [
    {
      img: "/comic-1.png",
      bubble: "Nossa, as pragas estão atacando o trigo... Será que preciso usar aquele veneno forte?",
      alt: "Jovem agricultor preocupado na plantação"
    },
    {
      img: "/comic-2.png",
      bubble: "Calma! A natureza tem suas próprias defesas. Já ouviu falar em MIP?",
      alt: "Cientista mostrando um inseto na mão"
    },
    {
      img: "/comic-3.png",
      bubble: "Com predadores naturais, como esta joaninha, você protege a lavoura sem agredir o solo!",
      alt: "Joaninha em um pé de trigo"
    },
    {
      img: "/comic-4.png",
      bubble: "Incrível! O trigo está salvo, a terra está viva, e o pão vai ser mais saudável!",
      alt: "Agricultor e cientista felizes com a colheita"
    }
  ];

  return (
    <section className="py-24 bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-4">A Natureza Ensina</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Uma breve história de como o conhecimento científico e a natureza trabalham juntos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {panels.map((panel, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative bg-white dark:bg-zinc-900 border-4 border-foreground p-3 rounded-xl shadow-xl comic-panel-hover"
            >
              {/* Speech bubble */}
              <div className={`absolute z-10 bg-white border-2 border-foreground rounded-2xl p-3 text-sm font-medium text-black shadow-md w-3/4
                ${index % 2 === 0 ? '-top-4 -right-2 rounded-br-none' : '-top-4 -left-2 rounded-bl-none'}
              `}>
                {panel.bubble}
                {/* Bubble tail */}
                <div className={`absolute bottom-0 w-4 h-4 bg-white border-b-2 border-r-2 border-foreground transform rotate-45 translate-y-1/2
                  ${index % 2 === 0 ? 'right-4' : 'left-4'}
                `}></div>
              </div>
              
              <div className="aspect-[4/3] w-full overflow-hidden border-2 border-foreground rounded-lg mt-6">
                <img src={panel.img} alt={panel.alt} className="w-full h-full object-cover" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
