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

const emotionalVisualizationFlow = ai.defineFlow(
  {
    name: 'emotionalVisualizationFlow',
    inputSchema: EmotionalVisualizationInputSchema,
    outputSchema: EmotionalVisualizationOutputSchema,
  },
  async (input) => {
    try {
      const {media} = await ai.generate({
        model: 'googleai/gemini-2.5-flash-image-preview',
        prompt: `Generate a piece of ${input.visualizationType} that visually represents the following mood: ${input.moodData}`,
        config: {
          responseModalities: ['IMAGE'],
        },
      });
      if (!media || !media.url) {
        throw new Error('No image was generated.');
      }
      return {
        visualRepresentation: media.url,
      };
    } catch (e: any) {
      console.error(
        'Error generating emotional visualization. Using placeholder.',
        e
      );
      // Fallback to a placeholder image if the generation fails
      const fallbackImageUrl = `https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=800`;
      return {
        visualRepresentation: fallbackImageUrl,
      };
    }
  }
);
