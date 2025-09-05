import Header from "@/components/Header";
import EmailAnalyzerClient from "@/components/EmailAnalyzerClient";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background text-foreground p-4 sm:p-8 md:p-12 lg:p-24 font-body">
      <div className="w-full max-w-6xl mx-auto">
        <Header />
        <EmailAnalyzerClient />
      </div>
    </main>
  );
}
