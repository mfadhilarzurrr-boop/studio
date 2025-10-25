'use server';
/**
 * @fileOverview An AI agent that generates simple and engaging responses to user questions.
 *
 * - generateEngagingResponse - A function that generates an engaging response to a user question.
 * - GenerateEngagingResponseInput - The input type for the generateEngagingResponse function.
 * - GenerateEngagingResponseOutput - The return type for the generateEngagingResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEngagingResponseInputSchema = z.object({
  question: z.string().describe('The user question to be answered.'),
});
export type GenerateEngagingResponseInput = z.infer<typeof GenerateEngagingResponseInputSchema>;

const GenerateEngagingResponseOutputSchema = z.object({
  response: z.string().describe('The engaging response to the user question.'),
});
export type GenerateEngagingResponseOutput = z.infer<typeof GenerateEngagingResponseOutputSchema>;

export async function generateEngagingResponse(input: GenerateEngagingResponseInput): Promise<GenerateEngagingResponseOutput> {
  return generateEngagingResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEngagingResponsePrompt',
  input: {schema: GenerateEngagingResponseInputSchema},
  output: {schema: GenerateEngagingResponseOutputSchema},
  prompt: `You are Bahlul AI, a friendly and engaging AI assistant. Please provide a simple and informative response to the following question: {{{question}}}`,
});

const generateEngagingResponseFlow = ai.defineFlow(
  {
    name: 'generateEngagingResponseFlow',
    inputSchema: GenerateEngagingResponseInputSchema,
    outputSchema: GenerateEngagingResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
