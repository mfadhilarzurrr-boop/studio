'use server';

import { generateEngagingResponse } from '@/ai/flows/generate-engaging-response';

export async function getAiResponse(question: string): Promise<{ response: string | null; error: string | null }> {
  if (!question) {
    return { response: null, error: 'Question cannot be empty.' };
  }
  try {
    const aiResponse = await generateEngagingResponse({ question });
    return { response: aiResponse.response, error: null };
  } catch (error) {
    console.error(error);
    return { response: null, error: 'Failed to get AI response. Please try again.' };
  }
}
