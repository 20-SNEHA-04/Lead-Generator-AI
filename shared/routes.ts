import { z } from 'zod';
import { leads, generateLeadsSchema } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  leads: {
    generate: {
      method: 'POST' as const,
      path: '/api/leads/generate',
      input: generateLeadsSchema,
      responses: {
        200: z.array(z.custom<typeof leads.$inferSelect>()),
        400: errorSchemas.validation,
        500: errorSchemas.internal,
      },
    },
    list: {
      method: 'GET' as const,
      path: '/api/leads',
      responses: {
        200: z.array(z.custom<typeof leads.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type GenerateLeadsInput = z.infer<typeof api.leads.generate.input>;
export type LeadsResponse = z.infer<typeof api.leads.generate.responses[200]>;
