'use server';

import { generateConfirmationMessage, type ConfirmationMessageInput } from '@/ai/flows/generate-confirmation-message';
import { formatCurrency } from '@/lib/utils';

export async function getConfirmationMessage(input: ConfirmationMessageInput): Promise<string> {
  // Simulate network latency to make loading state more visible
  await new Promise(resolve => setTimeout(resolve, 1500));

  try {
    const { message } = await generateConfirmationMessage(input);
    return message;
  } catch (error) {
    console.error("AI message generation failed:", error);
    // Provide a fallback message
    if (input.success) {
      return `Your payment of ${formatCurrency(input.amount)} to ${input.phoneNumber} was successful. We'll notify them right away.`;
    } else {
      return `Unfortunately, your payment of ${formatCurrency(input.amount)} to ${input.phoneNumber} could not be processed. Please try again later.`;
    }
  }
}
