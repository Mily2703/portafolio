// This is a server-side file.
'use server';

/**
 * @fileOverview Generates design variations for a portfolio based on input projects.
 *
 * - generateDesignVariations - A function that generates design variations for a portfolio.
 * - GenerateDesignVariationsInput - The input type for the generateDesignVariations function.
 * - GenerateDesignVariationsOutput - The return type for the generateDesignVariations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDesignVariationsInputSchema = z.object({
  projects: z.array(
    z.object({
      name: z.string().describe('The name of the project.'),
      description: z.string().describe('A brief description of the project.'),
      techStack: z.array(z.string()).describe('The technologies used in the project.'),
      liveDemoUrl: z.string().optional().describe('URL to the live demo of the project.'),
      repositoryUrl: z.string().optional().describe('URL to the project repository.'),
    })
  ).describe('A list of projects to include in the portfolio design.'),
  stylePreferences: z
    .string()
    .optional()
    .describe('Any specific style preferences or themes to consider.'),
});
export type GenerateDesignVariationsInput = z.infer<typeof GenerateDesignVariationsInputSchema>;

const GenerateDesignVariationsOutputSchema = z.object({
  designVariations: z.array(
    z.object({
      description: z.string().describe('Description of design.'),
      layoutDescription: z.string().describe('Description of layout.'),
      styleDescription: z.string().describe('Description of styles.'),
    })
  ).describe('Generated design variations for the portfolio.'),
});
export type GenerateDesignVariationsOutput = z.infer<typeof GenerateDesignVariationsOutputSchema>;

export async function generateDesignVariations(input: GenerateDesignVariationsInput): Promise<GenerateDesignVariationsOutput> {
  return generateDesignVariationsFlow(input);
}

const generateDesignVariationsPrompt = ai.definePrompt({
  name: 'generateDesignVariationsPrompt',
  input: {schema: GenerateDesignVariationsInputSchema},
  output: {schema: GenerateDesignVariationsOutputSchema},
  prompt: `You are an experienced web designer specializing in portfolio websites. Generate multiple design variations for a portfolio website, incorporating the provided projects and style preferences.

Projects:
{{#each projects}}
  - Name: {{name}}
    Description: {{description}}
    Tech Stack: {{#each techStack}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
    {{#if liveDemoUrl}}Live Demo: {{liveDemoUrl}}{{/if}}
    {{#if repositoryUrl}}Repository: {{repositoryUrl}}{{/if}}
{{/each}}

Style Preferences: {{{stylePreferences}}}

Based on the projects provided, generate diverse and creative design variations that highlight each project effectively. Each variation description should include a layout description and style description.
`,
});

const generateDesignVariationsFlow = ai.defineFlow(
  {
    name: 'generateDesignVariationsFlow',
    inputSchema: GenerateDesignVariationsInputSchema,
    outputSchema: GenerateDesignVariationsOutputSchema,
  },
  async input => {
    const {output} = await generateDesignVariationsPrompt(input);
    return output!;
  }
);
