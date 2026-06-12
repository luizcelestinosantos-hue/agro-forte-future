import { Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 border-t-8 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start mb-4">
              <Leaf className="h-6 w-6 text-primary mr-2" />
              <h3 className="text-2xl font-bold font-serif text-primary">Do Grão ao Pão</h3>
            </div>
            <p className="text-background/70 max-w-sm">
              Projeto educativo celebrando o ciclo sustentável do trigo e a proteção do solo paranaense.
            </p>
          </div>
          
          <div className="text-center md:text-right bg-background/10 p-6 rounded-xl border border-background/20">
            <p className="font-semibold text-accent mb-1 tracking-wide uppercase text-sm">Concurso Escolar</p>
            <p className="font-bold text-lg mb-2">"Agro forte, futuro sustentável"</p>
            <p className="text-background/80 text-sm">Equilíbrio entre produção e meio ambiente</p>
          </div>
        </div>
        
        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-background/60">
          <p>© {new Date().getFullYear()} Do Grão ao Pão. Todos os direitos reservados.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#sobre" className="hover:text-primary transition-colors">O Projeto</a>
            <a href="#quiz" className="hover:text-primary transition-colors">Quiz</a>
            <a href="#" className="hover:text-primary transition-colors">Voltar ao topo</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
