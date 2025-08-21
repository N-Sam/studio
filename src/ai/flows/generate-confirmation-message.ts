'use server';

/**
 * @fileOverview A flow for generating creative and human-like confirmation messages after a transaction.
 *
 * - generateConfirmationMessage - A function that handles the generation of confirmation messages.
 * - ConfirmationMessageInput - The input type for the generateConfirmationMessage function.
 * - ConfirmationMessageOutput - The return type for the generateConfirmationMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConfirmationMessageInputSchema = z.object({
  phoneNumber: z
    .string()
    .describe('The recipient phone number.'),
  amount: z.number().describe('The amount sent in the transaction.'),
  success: z.boolean().describe('Whether the transaction was successful or not.'),
});
export type ConfirmationMessageInput = z.infer<typeof ConfirmationMessageInputSchema>;

const ConfirmationMessageOutputSchema = z.object({
  message: z.string().describe('The generated confirmation message.'),
});
export type ConfirmationMessageOutput = z.infer<typeof ConfirmationMessageOutputSchema>;

export async function generateConfirmationMessage(
  input: ConfirmationMessageInput
): Promise<ConfirmationMessageOutput> {
  return generateConfirmationMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'confirmationMessagePrompt',
  input: {schema: ConfirmationMessageInputSchema},
  output: {schema: ConfirmationMessageOutputSchema},
  prompt: `Generate a creative and human-like confirmation message for a transaction.

  The transaction details are as follows:
  - Recipient Phone Number: {{{phoneNumber}}}
  - Amount: {{{amount}}}
  - Success: {{{success}}}

  Write a confirmation message of at most 5 sentences that acknowledges if the transaction was successful or not, and add a bit of delightful, human-like feedback. Don't mention any error codes or technical details. Be friendly and helpful.
  `,
});

const generateConfirmationMessageFlow = ai.defineFlow(
  {
    name: 'generateConfirmationMessageFlow',
    inputSchema: ConfirmationMessageInputSchema,
    outputSchema: ConfirmationMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
