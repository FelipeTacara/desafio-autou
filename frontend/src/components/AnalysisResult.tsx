import React, { useState, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Bot, ClipboardCopy, Check } from "lucide-react";
import { showToast } from "@/lib/toast";
import type { AnalysisResult as AnalysisResultType } from "@/hooks/useEmailAnalyzer";

interface AnalysisResultProps {
  result: AnalysisResultType | null;
  isPending: boolean;
}

export function AnalysisResult({ result, isPending }: AnalysisResultProps) {
  const [copied, setCopied] = useState<boolean>(false);

  const getBadgeVariant = useCallback(
    (classification: string): "default" | "secondary" | "outline" => {
      const map: Record<string, "default" | "secondary" | "outline"> = {
        produtivo: "default",
        improdutivo: "secondary",
      };
      return map[classification.toLowerCase()] ?? "outline";
    },
    []
  );

  const handleCopy = useCallback(async (): Promise<void> => {
    if (!result?.suggestedResponse) {
      showToast.error(
        "Nada para copiar",
        "A resposta sugerida ainda não está disponível."
      );
      return;
    }
    try {
      await navigator.clipboard.writeText(result.suggestedResponse);
      setCopied(true);
      showToast.success(
        "Copiado!",
        "A resposta sugerida foi copiada para a área de transferência."
      );
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast.error(
        "Erro ao copiar",
        "Não foi possível copiar a resposta sugerida."
      );
    }
  }, [result?.suggestedResponse]);

  if (isPending) {
    return (
      <div className="space-y-6 pt-4">
        <div>
          <Skeleton className="h-5 w-32 mb-2" />
          <Skeleton className="h-8 w-40" />
        </div>
        <div className="pt-4">
          <Skeleton className="h-5 w-48 mb-2" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
        <Bot className="w-16 h-16 mb-4" />
        <p className="text-lg font-medium">Resultados irão aparecer aqui.</p>
        <p className="text-sm">Comece analisando um e-mail no componente.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Badge
          variant={getBadgeVariant(result.classification)}
          className="text-base px-3 py-1 capitalize"
        >
          {result.classification}
        </Badge>
        {typeof result.confidence === "number" && (
          <span className="text-sm opacity-70">
            Confiança {(result.confidence * 100).toFixed(0)}%
          </span>
        )}
      </div>

      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-1">
          Resposta sugerida
        </h3>
        <div className="p-4 rounded-md border bg-muted/50 text-foreground text-base relative group">
          <p className="whitespace-pre-wrap">{result.suggestedResponse}</p>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handleCopy}
            aria-label="Copy response"
          >
            {copied ? (
              <Check className="h-4 w-4 text-primary" />
            ) : (
              <ClipboardCopy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
