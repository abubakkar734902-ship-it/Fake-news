'use client';

import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { runAnalysis } from '@/app/actions';
import type { DetailedAnalysisReportOutput } from '@/ai/flows/detailed-analysis-report';
import { Loader2, FileScan } from 'lucide-react';
import React from 'react';

type AnalysisFormProps = {
  onAnalysisResult: (result: DetailedAnalysisReportOutput | null) => void;
  onLoading: (loading: boolean) => void;
  onError: (error: string) => void;
  isLoading: boolean;
  onClear: () => void;
};

export function AnalysisForm({ onAnalysisResult, onLoading, onError, isLoading, onClear }: AnalysisFormProps) {
  async function handleFormSubmit(formData: FormData) {
    onLoading(true);
    onError('');
    onAnalysisResult(null);

    const result = await runAnalysis(formData);

    if (result.error) {
      onError(result.error);
    } else if (result.data) {
      onAnalysisResult(result.data);
    }

    onLoading(false);
  }

  return (
    <Card className="w-full shadow-lg border-2 border-transparent focus-within:border-primary transition-colors duration-300">
      <form action={handleFormSubmit}>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-center sm:text-left">Submit an Article for Fact-Checking</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            name="articleText"
            placeholder="Paste the full text of the news article here. For best results, provide at least a few paragraphs."
            className="min-h-[200px] text-base resize-y"
            required
            minLength={100}
            disabled={isLoading}
            onChange={onClear}
          />
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            Our AI will analyze the text for credibility, bias, and potential misinformation.
          </p>
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <FileScan className="mr-2 h-4 w-4" />
                Analyze Article
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
