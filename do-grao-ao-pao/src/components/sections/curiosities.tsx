import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb } from "lucide-react";

export function Curiosities() {
  const curiosities = [
    { title: "Produção Nacional", fact: "O Brasil é o 8º maior produtor de trigo do mundo, com o Paraná liderando a produção nacional." },
    { title: "Plantio Direto", fact: "O plantio direto reduz a erosão do solo em até 90% em comparação com métodos convencionais." },
    { title: "Segurança Alimentar", fact: "O trigo contribui para a segurança alimentar de bilhões de pessoas globalmente." },
    { title: "Controle Natural", fact: "O Manejo Integrado de Pragas (MIP) reduz o uso de agrotóxicos em até 40% nas lavouras." },
    { title: "Saúde do Solo", fact: "A rotação de culturas melhora a saúde do solo naturalmente, alternando diferentes espécies na mesma área." },
    { title: "Pegada de Carbono", fact: "1 kg de trigo cultivado com práticas sustentáveis tem uma pegada de carbono 30% menor." }
  ];

  return (
    <section id="curiosidades" className="py-24 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4 text-primary-foreground">Curiosidades Interativas</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Clique nos cartões para descobrir fatos interessantes sobre o trigo e a sustentabilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {curiosities.map((item, index) => (
            <FlipCard key={index} title={item.title} fact={item.fact} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlipCard({ title, fact, index }: { title: string, fact: string, index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="h-48 perspective-1000 cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden bg-white dark:bg-card rounded-xl shadow-lg p-6 flex flex-col items-center justify-center text-center border-2 border-transparent hover:border-secondary transition-colors">
          <Lightbulb className="h-10 w-10 text-secondary mb-4" />
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <p className="text-sm text-foreground/50 mt-2 font-medium">Clique para revelar</p>
        </div>

        {/* Back */}
        <div 
          className="absolute w-full h-full backface-hidden bg-secondary text-secondary-foreground rounded-xl shadow-lg p-6 flex items-center justify-center text-center border-2 border-secondary"
          style={{ transform: "rotateY(180deg)" }}
        >
          <p className="font-medium text-lg">{fact}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
