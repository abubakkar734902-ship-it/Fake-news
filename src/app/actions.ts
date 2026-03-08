'use server';

import { detailedAnalysisReport } from '@/ai/flows/detailed-analysis-report';
import { z } from 'zod';

const ArticleSchema = z.object({
  articleText: z.string().min(100, { message: 'Article text must be at least 100 characters long.' }),
});

export async function runAnalysis(formData: FormData) {
  const rawData = {
    articleText: formData.get('articleText'),
  };

  const validation = ArticleSchema.safeParse(rawData);
  if (!validation.success) {
    return { error: validation.error.flatten().fieldErrors.articleText?.[0] };
  }

  try {
    const result = await detailedAnalysisReport({ articleText: validation.data.articleText });
    return { data: result };
  } catch (error) {
    console.error('AI Analysis Error:', error);
    return { error: 'Failed to analyze the article due to an internal error.' };
  }
}
