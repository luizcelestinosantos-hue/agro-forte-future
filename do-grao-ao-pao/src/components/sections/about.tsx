import { motion } from "framer-motion";

export function About() {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-6">
              O Equilíbrio entre Produção e Meio Ambiente
            </h2>
            <div className="prose prose-lg dark:prose-invert">
              <p className="text-foreground/80 mb-4">
                O pão nosso de cada dia começa muito antes de chegar à padaria. Ele nasce do cuidado com o solo, do clima e das mãos de agricultores dedicados no estado do Paraná.
              </p>
              <p className="text-foreground/80 mb-6">
                Este projeto conecta a ciência agrícola ao consumo consciente urbano. Mostramos como práticas como o <strong>Plantio Direto</strong>, a <strong>Rotação de Culturas</strong> e o <strong>Manejo Integrado de Pragas (MIP)</strong> protegem a biodiversidade enquanto garantem a segurança alimentar de milhares de famílias.
              </p>
              
              <ul className="space-y-4 mt-8">
                {[
                  "Conservação do solo e da água",
                  "Redução da pegada de carbono",
                  "Proteção da biodiversidade local"
                ].map((item, i) => (
                  <li key={i} className="flex items-center">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold mr-3 text-sm">
                      ✓
                    </span>
                    <span className="font-medium text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-muted">
              <img 
                src="/about.png" 
                alt="Ilustração de práticas agrícolas sustentáveis" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative background element */}
            <div className="absolute -inset-4 bg-primary/10 rounded-3xl -z-10 transform rotate-3"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
