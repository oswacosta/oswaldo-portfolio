'use server';

/**
 * @fileOverview Generates SEO-friendly alt text for images based on their content.
 *
 * - generateOptimizedAltText - A function that generates optimized alt text for an image.
 * - GenerateOptimizedAltTextInput - The input type for the generateOptimizedAltText function.
 * - GenerateOptimizedAltTextOutput - The return type for the generateOptimizedAltText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOptimizedAltTextInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  imageDescription: z.string().describe('A short description of the image.'),
});
export type GenerateOptimizedAltTextInput = z.infer<
  typeof GenerateOptimizedAltTextInputSchema
>;

const GenerateOptimizedAltTextOutputSchema = z.object({
  altText: z
    .string()
    .describe(
      'SEO-friendly alt text that describes the image, incorporating relevant keywords.'
    ),
});
export type GenerateOptimizedAltTextOutput = z.infer<
  typeof GenerateOptimizedAltTextOutputSchema
>;

export async function generateOptimizedAltText(
  input: GenerateOptimizedAltTextInput
): Promise<GenerateOptimizedAltTextOutput> {
  return generateOptimizedAltTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOptimizedAltTextPrompt',
  input: {schema: GenerateOptimizedAltTextInputSchema},
  output: {schema: GenerateOptimizedAltTextOutputSchema},
  prompt: `You are an SEO expert. Generate concise, descriptive, and keyword-rich alt text for an image based on the provided description. The alt text should be less than 100 characters.

Image Description: {{{imageDescription}}}
Image: {{media url=imageDataUri}}

SEO-Optimized Alt Text: `,
});

const generateOptimizedAltTextFlow = ai.defineFlow(
  {
    name: 'generateOptimizedAltTextFlow',
    inputSchema: GenerateOptimizedAltTextInputSchema,
    outputSchema: GenerateOptimizedAltTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
