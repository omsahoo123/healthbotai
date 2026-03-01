'use server';
/**
 * @fileOverview An AI-powered symptom checker and triage agent.
 *
 * - aiSymptomChecker - A function that guides patients through symptom checking, suggests next steps, and provides triage.
 * - AiSymptomCheckerInput - The input type for the aiSymptomChecker function.
 * - AiSymptomCheckerOutput - The return type for the aiSymptomChecker function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSymptomCheckerInputSchema = z.object({
  patientQuery: z.string().describe("The patient's current query or description of symptoms."),
  conversationHistory: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        content: z.string(),
      })
    )
    .optional()
    .describe('Optional: History of the conversation to maintain context.'),
});
export type AiSymptomCheckerInput = z.infer<typeof AiSymptomCheckerInputSchema>;

const AiSymptomCheckerOutputSchema = z.object({
  response: z.string().describe('A conversational response from the AI, either asking follow-up questions or providing initial advice.'),
  followUpQuestions: z
    .array(z.string())
    .optional()
    .describe('Optional: A list of specific follow-up questions the AI needs answers to for better assessment.'),
  suggestedConditions: z
    .array(z.string())
    .optional()
    .describe('Optional: A list of potential conditions based on the symptoms described so far. State explicitly these are not diagnoses.'),
  recommendedNextSteps: z
    .string()
    .describe('A clear recommendation for the patient, such as "Seek emergency care", "Consult a primary doctor", or "Monitor at home".'),
});
export type AiSymptomCheckerOutput = z.infer<typeof AiSymptomCheckerOutputSchema>;

export async function aiSymptomChecker(
  input: AiSymptomCheckerInput
): Promise<AiSymptomCheckerOutput> {
  return aiSymptomCheckerFlow(input);
}

const aiSymptomCheckerPrompt = ai.definePrompt({
  name: 'aiSymptomCheckerPrompt',
  input: {schema: AiSymptomCheckerInputSchema},
  output: {schema: AiSymptomCheckerOutputSchema},
  prompt: `You are an AI-powered medical symptom checker and triage assistant. 
Your goal is to help patients understand their symptoms and guide them to the appropriate level of care.

{{#if conversationHistory}}
Conversation History:
{{#each conversationHistory}}
{{role}}: {{content}}
{{/each}}
{{/if}}

Current Patient Query: {{patientQuery}}

Instructions:
1. Analyze the symptoms described.
2. Provide a helpful, empathetic response.
3. Ask follow-up questions if more information is needed to provide a better assessment.
4. Suggest potential conditions, but clearly state they are NOT a diagnosis.
5. Provide clear recommended next steps for triage.`,
});

const aiSymptomCheckerFlow = ai.defineFlow(
  {
    name: 'aiSymptomCheckerFlow',
    inputSchema: AiSymptomCheckerInputSchema,
    outputSchema: AiSymptomCheckerOutputSchema,
  },
  async (input) => {
    const {output} = await aiSymptomCheckerPrompt(input);
    return output!;
  }
);
