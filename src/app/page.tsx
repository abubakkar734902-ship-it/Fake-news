'use client';

import { useState } from 'react';
import type { DetailedAnalysisReportOutput } from '@/ai/flows/detailed-analysis-report';
import { Header } from '@/components/app/header';
import { AnalysisForm } from '@/components/app/analysis-form';
import { AnalysisResult } from '@/components/app/analysis-result';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<DetailedAnalysisReportOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleClear = () => {
    setAnalysisResult(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <section className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl font-headline">
              AI-Powered Fact-Checking
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              In an era of misinformation, VeritasCheck provides the clarity you need. Paste any news article to instantly analyze its credibility, detect bias, and uncover the truth.
            </p>
          </section>

          <AnalysisForm
            onAnalysisResult={setAnalysisResult}
            onLoading={setIsLoading}
            onError={(err) => {
              toast({
                variant: 'destructive',
                title: 'Analysis Failed',
                description: err,
              });
            }}
            isLoading={isLoading}
            onClear={handleClear}
          />

          {isLoading && (
            <div className="w-full bg-card p-8 rounded-lg border shadow-sm flex flex-col items-center gap-4">
              <div className="relative w-full max-w-sm flex flex-col items-center">
                <Skeleton className="h-16 w-16 rounded-full" />
                <div className="mt-4 space-y-2 w-full text-center">
                  <Skeleton className="h-4 w-3/4 mx-auto" />
                  <Skeleton className="h-6 w-1/2 mx-auto" />
                </div>
              </div>
              <p className="text-muted-foreground mt-4">Analyzing article, please wait...</p>
            </div>
          )}

          {analysisResult && !isLoading && (
            <div className="pt-8">
              <AnalysisResult result={analysisResult} />
            </div>
          )}
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>Powered by VeritasCheck AI</p>
      </footer>
    </div>
  );
}
