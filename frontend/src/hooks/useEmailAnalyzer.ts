import { useState, useTransition, useCallback } from "react";
import { emailService } from "@/services/emailService";
import { showToast } from "@/lib/toast";

export type AnalysisResult = {
  classification: string;
  suggestedResponse: string;
  confidence?: number;
};

export function useEmailAnalyzer() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const analyze = useCallback((content: string) => {
    if (!content.trim()) {
      showToast.error(
        "Necessário conteúdo para análise",
        "Insira conteúdo para análise com AI."
      );
      return;
    }

    startTransition(async () => {
      try {
        const data = await emailService.analyze(content);
        setResult({
          classification: data.category,
          suggestedResponse: data.suggested_reply,
          confidence: data.confidence,
        });
      } catch (error) {
        showToast.error("Análise falhou", (error as Error).message);
        setResult(null);
      }
    });
  }, []);

  return { result, setResult, isPending, analyze };
}
