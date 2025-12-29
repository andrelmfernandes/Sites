'use server';

/**
 * @fileOverview AI-Powered Tech Trend Analyzer.
 *
 * - techTrendAnalyzer - A function that analyzes tech trends based on user input.
 * - TechTrendAnalyzerInput - The input type for the techTrendAnalyzer function.
 * - TechTrendAnalyzerOutput - The return type for the techTrendAnalyzer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TechTrendAnalyzerInputSchema = z.object({
  industry: z.string().describe('The industry to analyze trends for.'),
  currentTechnologies: z.string().describe('Current technologies used in the industry.'),
  investmentLevel: z.string().describe('The investment level for potential new technologies (e.g., High, Medium, Low).'),
});
export type TechTrendAnalyzerInput = z.infer<typeof TechTrendAnalyzerInputSchema>;

const TechTrendAnalyzerOutputSchema = z.object({
  predictedTrends: z.string().describe('A report predicting upcoming technology trends.'),
  investmentAreas: z.string().describe('Potential areas for investment based on the analysis.'),
});
export type TechTrendAnalyzerOutput = z.infer<typeof TechTrendAnalyzerOutputSchema>;

export async function techTrendAnalyzer(input: TechTrendAnalyzerInput): Promise<TechTrendAnalyzerOutput> {
  return techTrendAnalyzerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'techTrendAnalyzerPrompt',
  input: {schema: TechTrendAnalyzerInputSchema},
  output: {schema: TechTrendAnalyzerOutputSchema},
  prompt: `You are an expert technology trend analyst. Based on the provided information, predict upcoming technology trends and potential areas for investment.

Industry: {{{industry}}}
Current Technologies: {{{currentTechnologies}}}
Investment Level: {{{investmentLevel}}}

Provide a detailed report on predicted trends and potential investment areas.
`,
});

const techTrendAnalyzerFlow = ai.defineFlow(
  {
    name: 'techTrendAnalyzerFlow',
    inputSchema: TechTrendAnalyzerInputSchema,
    outputSchema: TechTrendAnalyzerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
