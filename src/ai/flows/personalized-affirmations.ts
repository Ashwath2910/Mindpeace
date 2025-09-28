'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized affirmations based on user journal entries.
 *
 * It includes:
 * - `generateAffirmations`:  A function that takes journal entries as input and returns personalized affirmations.
 * - `PersonalizedAffirmationsInput`: The input type for the generateAffirmations function.
 * - `PersonalizedAffirmationsOutput`: The output type for the generateAffirmations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedAffirmationsInputSchema = z.object({
  journalEntries: z
    .string()
    .describe('The user journal entries to analyze for generating personalized affirmations.'),
});
export type PersonalizedAffirmationsInput = z.infer<
  typeof PersonalizedAffirmationsInputSchema
>;

const PersonalizedAffirmationsOutputSchema = z.object({
  affirmations: z
    .string()
    .describe('Personalized affirmations generated based on the journal entries.'),
});
export type PersonalizedAffirmationsOutput = z.infer<
  typeof PersonalizedAffirmationsOutputSchema
>;

export async function generateAffirmations(
  input: PersonalizedAffirmationsInput
): Promise<PersonalizedAffirmationsOutput> {
  return personalizedAffirmationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedAffirmationsPrompt',
  input: {schema: PersonalizedAffirmationsInputSchema},
  output: {schema: PersonalizedAffirmationsOutputSchema},
  prompt: `You are an AI-powered affirmation generator. You will receive user journal entries and generate personalized affirmations based on them to address negative thought patterns.

Journal Entries: {{{journalEntries}}}

Affirmations:`,
});

const personalizedAffirmationsFlow = ai.defineFlow(
  {
    name: 'personalizedAffirmationsFlow',
    inputSchema: PersonalizedAffirmationsInputSchema,
    outputSchema: PersonalizedAffirmationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
