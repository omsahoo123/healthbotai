'use server';
/**
 * @fileOverview An AI-powered medical diagnostic assistant for clinicians.
 *
 * - aiDiagnosticAssistant - A function that provides differential diagnoses, suggested tests, and treatment protocols.
 * - AiDiagnosticAssistantInput - The input type for the aiDiagnosticAssistant function.
 * - AiDiagnosticAssistantOutput - The return type for the aiDiagnosticAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiDiagnosticAssistantInputSchema = z.object({
  symptoms: z
    .string()
    .describe("A detailed description of the patient's current symptoms."),
  medicalHistory: z
    .string()
    .describe(
      "The patient's relevant medical history, including past illnesses, medications, and other pertinent information."
    ),
});
export type AiDiagnosticAssistantInput = z.infer<
  typeof AiDiagnosticAssistantInputSchema
>;

const AiDiagnosticAssistantOutputSchema = z.object({
  differentialDiagnoses: z
    .array(z.string())
    .describe(
      'A list of potential differential diagnoses based on the provided symptoms and medical history.'
    ),
  suggestedTests: z
    .array(z.string())
    .describe(
      'A list of recommended diagnostic tests to further investigate the potential diagnoses.'
    ),
  treatmentProtocols: z
    .array(z.string())
    .describe(
      'Summaries of common treatment protocols for the most likely diagnoses.'
    ),
});
export type AiDiagnosticAssistantOutput = z.infer<
  typeof AiDiagnosticAssistantOutputSchema
>;

export async function aiDiagnosticAssistant(
  input: AiDiagnosticAssistantInput
): Promise<AiDiagnosticAssistantOutput> {
  return aiDiagnosticAssistantFlow(input);
}

const aiDiagnosticAssistantPrompt = ai.definePrompt({
  name: 'aiDiagnosticAssistantPrompt',
  input: {schema: AiDiagnosticAssistantInputSchema},
  output: {schema: AiDiagnosticAssistantOutputSchema},
  prompt: `You are an AI-powered medical diagnostic assistant designed to help clinicians.
Your task is to analyze patient information and provide clinical insights in a structured JSON format.

Based on the following patient symptoms and medical history, generate:
1. A list of potential differential diagnoses.
2. A list of suggested diagnostic tests.
3. Summaries of common treatment protocols for the most likely diagnoses.

Patient Symptoms: {{{symptoms}}}
Patient Medical History: {{{medicalHistory}}}`,
});

const aiDiagnosticAssistantFlow = ai.defineFlow(
  {
    name: 'aiDiagnosticAssistantFlow',
    inputSchema: AiDiagnosticAssistantInputSchema,
    outputSchema: AiDiagnosticAssistantOutputSchema,
  },
  async (input) => {
    const {output} = await aiDiagnosticAssistantPrompt(input);
    return output!;
  }
);
