import { z } from "zod";

export const simulationStateSchema = z.object({
  cartPosition: z.number(),
  cartVelocity: z.number(),
  poleAngle: z.number(),
  poleAngularVelocity: z.number(),
  isBalanced: z.boolean(),
  epoch: z.number(),
  correctionRound: z.number(),
  totalRounds: z.number(),
  mode: z.enum(["manual", "auto"]),
  earthquakeEnabled: z.boolean(),
  windEnabled: z.boolean(),
  windDirection: z.enum(["left", "right"]),
});

export const physicsConfigSchema = z.object({
  gravity: z.number(),
  cartMass: z.number(),
  poleMass: z.number(),
  poleLength: z.number(),
  damping: z.number(),
  maxForce: z.number(),
});

export const actionSchema = z.object({
  force: z.number(),
  timestamp: z.number(),
});

export type SimulationState = z.infer<typeof simulationStateSchema>;
export type PhysicsConfig = z.infer<typeof physicsConfigSchema>;
export type Action = z.infer<typeof actionSchema>;
