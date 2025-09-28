'use server';

/**
 * @fileOverview A Genkit flow for generating contextual guidance for app features.
 *
 * - featureGuidance - A function that generates guidance for a specific feature.
 * - FeatureGuidanceInput - The input type for the featureGuidance function.
 * - FeatureGuidanceOutput - The return type for the featureGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FeatureGuidanceInputSchema = z.object({
  featureName: z.string().describe('The name of the feature to get guidance for.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'bot']),
    content: z.string(),
  })).optional().describe('The chat history between the user and the bot.')
});
export type FeatureGuidanceInput = z.infer<typeof FeatureGuidanceInputSchema>;

const FeatureGuidanceOutputSchema = z.object({
  guidance: z.string().describe('The AI-generated guidance for the feature.'),
});
export type FeatureGuidanceOutput = z.infer<typeof FeatureGuidanceOutputSchema>;

export async function featureGuidance(
  input: FeatureGuidanceInput
): Promise<FeatureGuidanceOutput> {
  return featureGuidanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'featureGuidancePrompt',
  input: {schema: FeatureGuidanceInputSchema},
  output: {schema: FeatureGuidanceOutputSchema},
  prompt: `You are a helpful AI assistant for the MindBloom app, a tool for emotional wellbeing. Your role is to provide brief, encouraging, and clear guidance on how to use a specific feature.

The user is on the "{{featureName}}" page.

Your initial response should be a short (1-2 sentences) tip or guidance on what they can do here. The tone should be gentle and supportive. If there is chat history, continue the conversation, keeping responses concise and helpful.

Chat History:
{{#each chatHistory}}
  {{#ifEquals role "user"}}User:{{else}}Bot:{{/ifEquals}} {{content}}
{{/each}}

New Response:`,
});

const featureGuidanceFlow = ai.defineFlow(
  {
    name: 'featureGuidanceFlow',
    inputSchema: FeatureGuidanceInputSchema,
    outputSchema: FeatureGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
