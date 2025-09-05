"use server";

export async function analyzeEmailAction(emailContent: string) {
  const formData = new FormData();
  formData.append("text", emailContent);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/classify`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!res.ok) {
    throw new Error("Erro ao analisar o e-mail");
  }

  return res.json();
}

export async function parsePdfAction(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/classify`,
    { method: "POST", body: formData }
  );

  if (!res.ok) throw new Error("Erro ao processar PDF");

  const data = await res.json();
  return data;
}
