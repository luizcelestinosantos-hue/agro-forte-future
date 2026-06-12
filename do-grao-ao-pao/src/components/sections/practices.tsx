import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bug, ShieldCheck, Recycle, Leaf, Orbit } from "lucide-react";

export function Practices() {
  const practices = [
    {
      id: "mip",
      icon: <Bug className="w-5 h-5 mr-3 text-primary" />,
      title: "Manejo Integrado de Pragas (MIP)",
      content: "O MIP é um conjunto de ferramentas que prioriza métodos naturais para controlar pragas que afetam as lavouras. Em vez de aplicar químicos preventivamente, o produtor monitora a roça e utiliza insetos benéficos (predadores naturais) e biopesticidas, aplicando químicos apenas como último recurso."
    },
    {
      id: "plantio",
      icon: <ShieldCheck className="w-5 h-5 mr-3 text-primary" />,
      title: "Plantio Direto",
      content: "Técnica onde a semente é plantada diretamente sobre a palha da colheita anterior, sem revirar a terra. Isso funciona como um 'cobertor' que protege o solo contra a chuva forte (erosão), mantém a umidade da terra e aumenta a matéria orgânica no solo."
    },
    {
      id: "rotacao",
      icon: <Recycle className="w-5 h-5 mr-3 text-primary" />,
      title: "Rotação de Culturas",
      content: "Consiste em alternar diferentes espécies vegetais na mesma área agrícola ao longo do tempo (ex: soja no verão, trigo no inverno). Isso quebra o ciclo de pragas e doenças, melhora a estrutura do solo e diversifica a produção."
    },
    {
      id: "bioinsumos",
      icon: <Leaf className="w-5 h-5 mr-3 text-primary" />,
      title: "Bioinsumos",
      content: "Produtos de origem biológica (bactérias, fungos, vírus, extratos de plantas) usados para promover o crescimento das plantas ou controlar pragas. Eles substituem fertilizantes e agrotóxicos químicos, sendo totalmente seguros para o meio ambiente e para o consumidor."
    },
    {
      id: "tecnologia",
      icon: <Orbit className="w-5 h-5 mr-3 text-primary" />,
      title: "Tecnologia e Precisão",
      content: "Uso de tratores guiados por GPS, drones e imagens de satélite. Com a agricultura de precisão, o agricultor sabe exatamente onde a planta precisa de água ou nutrientes, aplicando recursos apenas onde é estritamente necessário, evitando desperdício."
    }
  ];

  return (
    <section id="praticas" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-4">Práticas Sustentáveis no Campo</h2>
          <p className="text-foreground/70">
            Descubra as técnicas científicas que tornam o agro brasileiro mais verde e produtivo.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {practices.map((practice) => (
            <AccordionItem key={practice.id} value={practice.id} className="bg-card border border-border rounded-lg px-2 shadow-sm">
              <AccordionTrigger className="hover:no-underline py-4 text-left font-semibold text-lg">
                <div className="flex items-center">
                  {practice.icon}
                  {practice.title}
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80 text-base leading-relaxed pb-6 pt-2 pl-8">
                {practice.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
