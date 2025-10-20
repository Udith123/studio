'use server';
/**
 * @fileOverview This file implements the AI-suggested tags flow for submissions.
 *
 * - aiSuggestedTags - A function that suggests relevant AI tags for a given submission.
 * - AISuggestedTagsInput - The input type for the aiSuggestedTags function.
 * - AISuggestedTagsOutput - The return type for the aiSuggestedTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISuggestedTagsInputSchema = z.object({
  submissionDescription: z
    .string()
    .describe('The description of the submission.'),
  submissionFileUrl: z.string().describe('The URL of the submitted file.'),
});
export type AISuggestedTagsInput = z.infer<typeof AISuggestedTagsInputSchema>;

const AISuggestedTagsOutputSchema = z.object({
  tags: z
    .array(z.string())
    .describe('An array of AI-suggested tags for the submission.'),
});
export type AISuggestedTagsOutput = z.infer<typeof AISuggestedTagsOutputSchema>;

export async function aiSuggestedTags(input: AISuggestedTagsInput): Promise<AISuggestedTagsOutput> {
  return aiSuggestedTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSuggestedTagsPrompt',
  input: {schema: AISuggestedTagsInputSchema},
  output: {schema: AISuggestedTagsOutputSchema},
  prompt: `You are an AI assistant specializing in suggesting tags for user submissions in skill-based competitions.

  Based on the submission description and the content of the submission (accessed via the provided URL), suggest up to 3 relevant tags.
  These tags should help users quickly identify the key characteristics of the submission.

  Possible tags include: Unique, Original, Creative, Innovative, Similar, Trending, Professional, Beginner, Intermediate, Advanced.

  Submission Description: {{{submissionDescription}}}
  Submission File URL: {{{submissionFileUrl}}}

  Return the tags as an array of strings.
  `,
});

const aiSuggestedTagsFlow = ai.defineFlow(
  {
    name: 'aiSuggestedTagsFlow',
    inputSchema: AISuggestedTagsInputSchema,
    outputSchema: AISuggestedTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
