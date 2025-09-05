import { useState, useRef, useCallback } from "react";
import { emailService } from "@/services/emailService";
import { showToast } from "@/lib/toast";
import type { AnalysisResult } from "./useEmailAnalyzer";

export function useFileUpload(
  setResult: (r: AnalysisResult | null) => void,
  setEmailContent: (t: string) => void
) {
  const [isParsing, setIsParsing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseTxt = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setEmailContent(e.target?.result as string);
      };
      reader.readAsText(file);
    },
    [setEmailContent]
  );

  const parsePdf = useCallback(
    async (file: File) => {
      setIsParsing(true);
      try {
        const data = await emailService.parsePdf(file);
        if (!data.text)
          throw new Error("Não foi possível extrair texto do PDF");

        setEmailContent(data.text);
        setResult({
          classification: data.category,
          suggestedResponse: data.suggested_reply,
          confidence: data.confidence,
        });
      } catch (error) {
        showToast.error("Análise do PDF falhou", (error as Error).message);
      } finally {
        setIsParsing(false);
      }
    },
    [setEmailContent, setResult]
  );

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        if (file.type === "text/plain") parseTxt(file);
        else if (file.type === "application/pdf") parsePdf(file);
        else {
          showToast.error(
            "Tipo de arquivo não suportado",
            "Envie apenas arquivos .txt ou .pdf."
          );
        }
      }
      if (fileInputRef.current) fileInputRef.current.value = "";
    },
    [parseTxt, parsePdf]
  );

  return { isParsing, fileInputRef, handleFileChange };
}
