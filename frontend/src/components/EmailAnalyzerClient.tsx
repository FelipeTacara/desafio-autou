"use client";

import { useState, useCallback } from "react";
import { useEmailAnalyzer } from "@/hooks/useEmailAnalyzer";
import { useFileUpload } from "@/hooks/useFileUpload";
import { EmailInput } from "@/components/EmailInput";
import { UploadInput } from "@/components/UploadInput";
import { AnalysisResult } from "@/components/AnalysisResult";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Trash2 } from "lucide-react";

export default function EmailAnalyzerClient() {
  const [emailContent, setEmailContent] = useState("");
  const { result, setResult, isPending, analyze } = useEmailAnalyzer();
  const { isParsing, fileInputRef, handleFileChange } = useFileUpload(
    setResult,
    setEmailContent
  );

  const handleClear = useCallback(() => {
    setEmailContent("");
    setResult(null);
  }, [setResult]);

  const handleAnalyzeClick = useCallback(() => {
    analyze(emailContent);
  }, [analyze, emailContent]);

  const handleEmailChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setEmailContent(e.target.value);
    },
    []
  );

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, [fileInputRef]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl">Análise de e-mail</CardTitle>
          <CardDescription>
            Cole o conteúdo do e-mail abaixo ou faça upload do arquivo para
            análise com AI.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <EmailInput
            value={emailContent}
            onChange={handleEmailChange}
            disabled={isPending || isParsing}
          />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Ou</span>
            </div>
          </div>

          <UploadInput
            isParsing={isParsing}
            fileInputRef={fileInputRef}
            handleFileChange={handleFileChange}
            handleUploadClick={handleUploadClick}
          />
        </CardContent>

        <CardFooter className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={handleClear}
            disabled={isPending || isParsing}
          >
            <Trash2 className="mr-2 h-4 w-4" /> Limpar
          </Button>
          <Button
            onClick={handleAnalyzeClick}
            disabled={isPending || isParsing}
          >
            {isPending ? "Analisando..." : "Analisar"}
          </Button>
        </CardFooter>
      </Card>

      <Card className="shadow-lg flex flex-col">
        <CardHeader>
          <CardTitle className="text-2xl">Resultado da análise</CardTitle>
          <CardDescription>
            A classificação e resposta sugerida irão aparecer abaixo.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow min-h-[300px]">
          <AnalysisResult result={result} isPending={isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
