import * as z from 'zod';

const CompositionElement = z.object({
  type: z.literal('composition', 'Composition source must be an object with type "composition"'),
  elements: z.array(z.object({
    type: z.literal(['text', 'image', 'video', 'shape', 'composition']),
  })).min(2, 'Composition must have at least two elements'),
});

interface ValidationResult {
  isValid: boolean;
  error: string | null;
}

export default function validateCompositionSource(source: any): ValidationResult {
  const parsed = CompositionElement.safeParse(source);

  if (!parsed.success) {
    return {
      isValid: false,
      error: z.prettifyError(parsed.error),
    };
  }

  return {
    isValid: true,
    error: null,
  };
}