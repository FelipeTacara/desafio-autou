import { Upload, Loader2 } from "lucide-react";
import type { RefObject, ChangeEvent } from "react";

interface UploadInputProps {
  isParsing: boolean;
  fileInputRef: RefObject<HTMLInputElement | null>;
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleUploadClick: () => void;
}

export function UploadInput({
  isParsing,
  fileInputRef,
  handleFileChange,
  handleUploadClick,
}: UploadInputProps) {
  return (
    <div
      className="flex justify-center items-center w-full p-6 border-2 border-dashed rounded-md cursor-pointer hover:bg-muted/50 transition-colors"
      onClick={handleUploadClick}
    >
      <div className="text-center">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".txt,.pdf"
          disabled={isParsing}
        />
        {isParsing ? (
          <>
            <Loader2 className="mx-auto h-10 w-10 text-muted-foreground animate-spin" />
            <p className="mt-2 text-sm text-muted-foreground">
              Lendo o arquivo PDF...
            </p>
          </>
        ) : (
          <>
            <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              <span className="font-semibold text-primary">
                Upload de arquivo
              </span>{" "}
              (.txt, .pdf)
            </p>
          </>
        )}
      </div>
    </div>
  );
}
