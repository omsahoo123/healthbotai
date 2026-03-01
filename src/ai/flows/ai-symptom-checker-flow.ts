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
  patientQuery: z.string().describe('The patient\u0027s current query or description of symptoms.'),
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
    .describe('A clear recommendation for the patient, such as \