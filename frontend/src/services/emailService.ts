import { analyzeEmailAction, parsePdfAction } from "@/app/actions";

export const emailService = {
  async analyze(content: string) {
    return analyzeEmailAction(content);
  },
  async parsePdf(file: File) {
    return parsePdfAction(file);
  },
};
