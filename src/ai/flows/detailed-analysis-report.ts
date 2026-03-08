'use server';
/**
 * @fileOverview A Genkit flow for generating a detailed analysis report of a news article's credibility.
 *
 * - detailedAnalysisReport - A function that analyzes an article and provides a credibility verdict and reasoning.
 * - DetailedAnalysisReportInput - The input type for the detailedAnalysisReport function.
 * - DetailedAnalysisReportOutput - The return type for the detailedAnalysisReport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DetailedAnalysisReportInputSchema = z.object({
  articleText: z.string().describe('The text content of the news article to be analyzed.'),
});
export type DetailedAnalysisReportInput = z.infer<typeof DetailedAnalysisReportInputSchema>;

const DetailedAnalysisReportOutputSchema = z.object({
  credibilityVerdict: z
    .enum([
      'Verified Fact',
      'Likely Factual',
      'Potentially Misleading',
      'Likely Misleading',
      'False/Fabricated',
      'Inconclusive',
    ])
    .describe('The credibility verdict of the article.'),
  reasoning: z
    .array(z.string())
    .describe('A list of key phrases or bullet points of reasoning identified by the AI to support its classification.'),
});
export type DetailedAnalysisReportOutput = z.infer<typeof DetailedAnalysisReportOutputSchema>;

export async function detailedAnalysisReport(input: DetailedAnalysisReportInput): Promise<DetailedAnalysisReportOutput> {
  return detailedAnalysisReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detailedAnalysisReportPrompt',
  input: { schema: DetailedAnalysisReportInputSchema },
  output: { schema: DetailedAnalysisReportOutputSchema },
  prompt: `You are an expert fact-checker for news articles. Your task is to analyze the provided article text, determine its credibility, and provide a verdict along with specific reasoning to support your classification.

Analyze the following news article:

Article Text:
{{{articleText}}}

Based on your analysis, determine the credibility of the article and provide key phrases or bullet points explaining your reasoning.

The credibility verdict should be one of the following: 'Verified Fact', 'Likely Factual', 'Potentially Misleading', 'Likely Misleading', 'False/Fabricated', 'Inconclusive'.

Output your analysis in a JSON object with two fields:
1. "credibilityVerdict": The chosen credibility verdict.
2. "reasoning": An array of strings, where each string is a key phrase or a bullet point of reasoning supporting the verdict.`,
});

const detailedAnalysisReportFlow = ai.defineFlow(
  {
    name: 'detailedAnalysisReportFlow',
    inputSchema: DetailedAnalysisReportInputSchema,
    outputSchema: DetailedAnalysisReportOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  },
);
