import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="text-center mb-12">
      <div className="inline-flex items-center gap-2 mb-4">
        <Sparkles className="w-8 h-8 text-primary" />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight font-headline">
          Analisador de e-mails
        </h1>
      </div>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        Classificação de e-mails e geração de respostas por AI.
        <br /> Seja mais produtivo utilizando o aplicativo.
      </p>
    </header>
  );
}
