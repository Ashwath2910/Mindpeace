// EmotionalVisualization flow

'use server';

/**
 * @fileOverview Transforms mood data into visual representations using AI diffusion models.
 *
 * - emotionalVisualization - A function that transforms mood data into visual representations.
 * - EmotionalVisualizationInput - The input type for the emotionalVisualization function.
 * - EmotionalVisualizationOutput - The return type for the emotionalVisualization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmotionalVisualizationInputSchema = z.object({
  moodData: z
    .string()
    .describe('A string containing the user\'s mood data from their journal entries.'),
  visualizationType: z
    .enum(['color-coded graphs', 'emotional weather maps', 'abstract art'])
    .describe('The type of visualization the user wants.'),
});
export type EmotionalVisualizationInput = z.infer<typeof EmotionalVisualizationInputSchema>;

const EmotionalVisualizationOutputSchema = z.object({
  visualRepresentation: z
    .string()
    .describe(
      'A data URI containing the visual representation of the mood data, using the selected visualization type.'
    ),
});
export type EmotionalVisualizationOutput = z.infer<typeof EmotionalVisualizationOutputSchema>;

export async function emotionalVisualization(input: EmotionalVisualizationInput): Promise<EmotionalVisualizationOutput> {
  return emotionalVisualizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emotionalVisualizationPrompt',
  input: {schema: EmotionalVisualizationInputSchema},
  output: {schema: EmotionalVisualizationOutputSchema},
  prompt: `You are an AI artist specializing in transforming emotional data into visual art.

  Based on the user's mood data and their desired visualization type, create a visual representation using AI diffusion models.

  Mood Data: {{{moodData}}}
  Visualization Type: {{{visualizationType}}}

  Ensure that the generated image is relevant to the user's mood and the selected visualization type.

  The output should be a data URI representing the generated image.
`,
});

const emotionalVisualizationFlow = ai.defineFlow(
  {
    name: 'emotionalVisualizationFlow',
    inputSchema: EmotionalVisualizationInputSchema,
    outputSchema: EmotionalVisualizationOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate an image of ${input.visualizationType} based on the following mood data: ${input.moodData}`,
    });

    return {
      visualRepresentation: media!.url,
    };
  }
);
