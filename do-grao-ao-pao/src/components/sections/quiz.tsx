import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Trophy, ArrowRight, RotateCcw } from "lucide-react";

const questions = [
  {
    q: "Qual técnica protege o solo da erosão ao manter a cobertura vegetal da colheita anterior?",
    options: ["Queimada", "Plantio Direto", "Aração", "Adubação química"],
    answer: 1
  },
  {
    q: "O que significa MIP (Manejo Integrado de Pragas)?",
    options: [
      "Mistura de Inseticidas Pesados",
      "Método Intensivo de Plantio",
      "Uso de métodos naturais para controlar pragas",
      "Máquina que colhe trigo"
    ],
    answer: 2
  },
  {
    q: "Qual o principal benefício da rotação de culturas?",
    options: [
      "Deixa a paisagem mais bonita",
      "Quebra o ciclo de pragas e melhora o solo",
      "Acelera o crescimento da planta",
      "Dispensa o uso de tratores"
    ],
    answer: 1
  },
  {
    q: "O que são bioinsumos?",
    options: [
      "Produtos químicos sintéticos",
      "Máquinas movidas a biodiesel",
      "Sementes modificadas em laboratório",
      "Produtos de origem biológica que ajudam no cultivo"
    ],
    answer: 3
  },
  {
    q: "Qual a vantagem do plantio direto para as mudanças climáticas?",
    options: [
      "Reduz as emissões de CO2 por não revirar o solo",
      "Aumenta a temperatura da terra",
      "Atrai mais chuvas para a região",
      "Não possui vantagem climática"
    ],
    answer: 0
  }
];

export function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setSelectedOpt(index);
    setIsAnswered(true);
    
    if (index === questions[currentQ].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setSelectedOpt(null);
    setIsAnswered(false);
  };

  return (
    <section id="quiz" className="py-24 bg-muted/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-4">Teste seus Conhecimentos</h2>
          <p className="text-foreground/70">
            Você prestou atenção nas práticas sustentáveis? Mostre o que aprendeu!
          </p>
        </div>

        <Card className="w-full shadow-xl border-border bg-card">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key="quiz-content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader>
                  <div className="flex justify-between items-center mb-4 text-sm font-medium text-foreground/60">
                    <span>Questão {currentQ + 1} de {questions.length}</span>
                    <span>Acertos: {score}</span>
                  </div>
                  <Progress value={((currentQ + 1) / questions.length) * 100} className="h-2 mb-6" />
                  <CardTitle className="text-xl md:text-2xl leading-relaxed text-foreground">
                    {questions[currentQ].q}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  {questions[currentQ].options.map((opt, index) => {
                    let btnVariant: "outline" | "default" | "destructive" = "outline";
                    let bgClass = "";
                    
                    if (isAnswered) {
                      if (index === questions[currentQ].answer) {
                        btnVariant = "default";
                        bgClass = "bg-primary hover:bg-primary text-primary-foreground border-primary";
                      } else if (index === selectedOpt) {
                        btnVariant = "destructive";
                        bgClass = "bg-destructive/10 text-destructive border-destructive";
                      }
                    }

                    return (
                      <Button
                        key={index}
                        variant={btnVariant}
                        className={`w-full justify-start text-left h-auto py-4 px-6 whitespace-normal text-base ${bgClass}`}
                        onClick={() => handleOptionClick(index)}
                        disabled={isAnswered && index !== selectedOpt && index !== questions[currentQ].answer}
                      >
                        {opt}
                      </Button>
                    );
                  })}
                </CardContent>
                
                <CardFooter className="flex justify-end pt-4 border-t">
                  <Button 
                    onClick={nextQuestion} 
                    disabled={!isAnswered}
                    className="w-full sm:w-auto"
                  >
                    {currentQ === questions.length - 1 ? 'Ver Resultado' : 'Próxima'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center py-12 px-6"
              >
                <div className="mx-auto w-24 h-24 bg-accent rounded-full flex items-center justify-center text-accent-foreground mb-6 shadow-lg">
                  <Trophy className="h-12 w-12" />
                </div>
                <h3 className="text-3xl font-bold font-serif mb-2 text-foreground">Parabéns!</h3>
                <p className="text-xl mb-6 text-foreground/80">
                  Você acertou <span className="font-bold text-primary text-2xl">{score}</span> de {questions.length} questões.
                </p>
                
                {score === questions.length ? (
                  <p className="text-primary font-medium mb-8">Especialista em agricultura sustentável!</p>
                ) : (
                  <p className="text-foreground/70 mb-8">Sempre há mais para aprender sobre como proteger nosso solo.</p>
                )}
                
                <Button onClick={resetQuiz} size="lg" className="rounded-full">
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Tentar Novamente
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </section>
  );
}
