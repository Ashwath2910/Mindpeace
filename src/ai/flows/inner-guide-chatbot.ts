'use server';

/**
 * @fileOverview This file defines the Inner Guide Chatbot flow, which provides
 * users with an AI chatbot that offers guidance and suggests coping mechanisms
 * for emotional wellbeing.
 *
 * @exports innerGuideChatbot - The main function to initiate the chatbot flow.
 * @exports InnerGuideChatbotInput - The input type for the innerGuideChatbot function.
 * @exports InnerGuideChatbotOutput - The output type for the innerGuideChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InnerGuideChatbotInputSchema = z.object({
  userInput: z.string().describe('The user input message to the chatbot.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'bot']),
    content: z.string(),
  })).optional().describe('The chat history between the user and the bot.')
});
export type InnerGuideChatbotInput = z.infer<typeof InnerGuideChatbotInputSchema>;

const InnerGuideChatbotOutputSchema = z.object({
  chatbotResponse: z.string().describe('The chatbot response to the user input.'),
});
export type InnerGuideChatbotOutput = z.infer<typeof InnerGuideChatbotOutputSchema>;

export async function innerGuideChatbot(input: InnerGuideChatbotInput): Promise<InnerGuideChatbotOutput> {
  return innerGuideChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'innerGuideChatbotPrompt',
  input: {
    schema: InnerGuideChatbotInputSchema,
  },
  output: {
    schema: InnerGuideChatbotOutputSchema,
  },
  prompt: `You are a supportive and helpful AI chatbot designed to provide guidance and coping mechanisms to users who are exploring their emotional wellbeing. Use sentiment analysis and therapeutic techniques to provide personalized guidance. Keep your responses short and sweet, ideally 1-3 sentences.

Chat History:
{{#each chatHistory}}
  {{#ifEquals role "user"}}User:{{else}}Bot:{{/ifEquals}} {{content}}
{{/each}}

User Input: {{{userInput}}}

Chatbot Response:`, 
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const innerGuideChatbotFlow = ai.defineFlow(
  {
    name: 'innerGuideChatbotFlow',
    inputSchema: InnerGuideChatbotInputSchema,
    outputSchema: InnerGuideChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {chatbotResponse: output!.chatbotResponse!};
  }
);
