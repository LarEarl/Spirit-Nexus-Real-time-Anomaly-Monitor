import { z } from 'zod';

export const ThreatLevelSchema = z.enum(['Low', 'Medium', 'High', 'Critical']);

export const SpiritStatusSchema = z.enum(['Active', 'Captured']);

export const SpiritSchema = z.object({
  id: z.string(),
  name: z.string(),
  threatLevel: ThreatLevelSchema,
  location: z.string(),
  status: SpiritStatusSchema,
});

export const SpiritsArraySchema = z.array(SpiritSchema);

export const CaptureResponseSchema = z.object({
  success: z.boolean(),
  spirit: SpiritSchema.optional(),
  error: z.string().optional(),
});

export const SpiritUpdateEventSchema = z.object({
  id: z.string(),
  threatLevel: ThreatLevelSchema,
});
