import { type SimulationState, type PhysicsConfig } from "@shared/schema";

export interface IStorage {
  saveSimulationState(state: SimulationState): Promise<void>;
  getSimulationState(): Promise<SimulationState | undefined>;
  savePhysicsConfig(config: PhysicsConfig): Promise<void>;
  getPhysicsConfig(): Promise<PhysicsConfig | undefined>;
}

export class MemStorage implements IStorage {
  private simulationState: SimulationState | undefined;
  private physicsConfig: PhysicsConfig | undefined;

  constructor() {
    this.simulationState = undefined;
    this.physicsConfig = undefined;
  }

  async saveSimulationState(state: SimulationState): Promise<void> {
    this.simulationState = state;
  }

  async getSimulationState(): Promise<SimulationState | undefined> {
    return this.simulationState;
  }

  async savePhysicsConfig(config: PhysicsConfig): Promise<void> {
    this.physicsConfig = config;
  }

  async getPhysicsConfig(): Promise<PhysicsConfig | undefined> {
    return this.physicsConfig;
  }
}

export const storage = new MemStorage();
