import { motion } from "framer-motion";
import { Sprout, Sun, Tractor, Factory, Croissant } from "lucide-react";

export function Journey() {
  const steps = [
    {
      icon: <Sprout className="h-8 w-8" />,
      title: "1. Plantio Direto",
      desc: "A semente é colocada na terra sem arar o solo, mantendo a palha da colheita anterior. Isso protege contra erosão e guarda umidade."
    },
    {
      icon: <Sun className="h-8 w-8" />,
      title: "2. Crescimento",
      desc: "Com o sol, a chuva e o uso de bioinsumos (defensores naturais), o trigo cresce saudável, sem agredir o ecossistema local."
    },
    {
      icon: <Tractor className="h-8 w-8" />,
      title: "3. Colheita",
      desc: "No momento exato, as colheitadeiras entram em ação. A tecnologia de precisão evita desperdícios e otimiza o trabalho."
    },
    {
      icon: <Factory className="h-8 w-8" />,
      title: "4. Moagem",
      desc: "O trigo é levado aos moinhos, onde é limpo e moído, transformando-se na farinha de alta qualidade que conhecemos."
    },
    {
      icon: <Croissant className="h-8 w-8" />,
      title: "5. Pão na Mesa",
      desc: "A farinha chega às padarias e casas, virando o pão fresquinho — fruto do respeito à terra e ao trabalhador."
    }
  ];

  return (
    <section id="jornada" className="py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-4">A Jornada do Trigo</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Acompanhe o caminho que o alimento percorre da semente até chegar à sua mesa, sempre com foco na sustentabilidade.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-primary/20 -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-card p-6 rounded-xl shadow-lg border border-border text-center z-10 group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground mb-4 shadow-md group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h3 className="font-bold text-lg text-primary mb-2">{step.title}</h3>
                <p className="text-sm text-foreground/70">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
