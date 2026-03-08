'use server';
/**
 * @fileOverview An AI agent for fact-checking news articles.
 *
 * - aiPoweredFactCheck - A function that handles the AI-powered fact-checking process.
 * - AIPoweredFactCheckInput - The input type for the aiPoweredFactCheck function.
 * - AIPoweredFactCheckOutput - The return type for the aiPoweredFactCheck function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input schema for the fact-checking flow
const AIPoweredFactCheckInputSchema = z.object({
  content: z.string().describe('The news article content to be fact-checked.'),
});
export type AIPoweredFactCheckInput = z.infer<typeof AIPoweredFactCheckInputSchema>;

// Output schema for the fact-checking flow
const AIPoweredFactCheckOutputSchema = z.object({
  assessment:
    z.enum(['Likely Fake', 'Likely Misleading', 'Verified Factual', 'Inconclusive']).describe(
      "The AI-powered assessment of the article's credibility."
    ),
  reasoning: z.string().describe('Key phrases or reasoning identified by the AI tool to support its classification.'),
});
export type AIPoweredFactCheckOutput = z.infer<typeof AIPoweredFactCheckOutputSchema>;

// Wrapper function to call the Genkit flow
export async function aiPoweredFactCheck(
  input: AIPoweredFactCheckInput
): Promise<AIPoweredFactCheckOutput> {
  return aiPoweredFactCheckFlow(input);
}

// Define the prompt for the fact-checking AI
const factCheckPrompt = ai.definePrompt({
  name: 'factCheckPrompt',
  input: {schema: AIPoweredFactCheckInputSchema},
  output: {schema: AIPoweredFactCheckOutputSchema},
  prompt: `You are an expert fact-checker AI. Your task is to analyze the provided news article content and determine its credibility.
Classify the article into one of the following categories: 'Likely Fake', 'Likely Misleading', 'Verified Factual', or 'Inconclusive'.
Provide a concise reasoning that highlights key phrases or evidence from the article supporting your classification.

News Article Content:
{{{content}}}`,
});

// Define the Genkit flow
const aiPoweredFactCheckFlow = ai.defineFlow(
  {
    name: 'aiPoweredFactCheckFlow',
    inputSchema: AIPoweredFactCheckInputSchema,
    outputSchema: AIPoweredFactCheckOutputSchema,
  },
  async input => {
    const {output} = await factCheckPrompt(input);
    if (!output) {
      throw new Error('Failed to get output from factCheckPrompt.');
    }
    return output;
  }
);
