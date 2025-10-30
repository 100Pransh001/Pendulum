export class QLearningAgent {
  private qTable: Map<string, number[]>;
  private readonly actions: number[];
  private readonly learningRate: number;
  private readonly discountFactor: number;
  private readonly explorationRate: number;
  private readonly explorationDecay: number;
  private currentExploration: number;

  constructor() {
    this.qTable = new Map();
    this.actions = [-10, -5, 0, 5, 10];
    this.learningRate = 0.1;
    this.discountFactor = 0.95;
    this.explorationRate = 0.3;
    this.explorationDecay = 0.995;
    this.currentExploration = this.explorationRate;
  }

  private discretizeState(cartPos: number, cartVel: number, poleAngle: number, poleAngVel: number): string {
    const posB = Math.floor(cartPos / 0.5);
    const velB = Math.floor(cartVel / 0.5);
    const angleB = Math.floor((poleAngle * 180 / Math.PI) / 5);
    const angVelB = Math.floor(poleAngVel / 0.5);
    return `${posB},${velB},${angleB},${angVelB}`;
  }

  private getQValues(state: string): number[] {
    if (!this.qTable.has(state)) {
      this.qTable.set(state, new Array(this.actions.length).fill(0));
    }
    return this.qTable.get(state)!;
  }

  selectAction(cartPos: number, cartVel: number, poleAngle: number, poleAngVel: number): number {
    const state = this.discretizeState(cartPos, cartVel, poleAngle, poleAngVel);
    
    if (Math.random() < this.currentExploration) {
      return this.actions[Math.floor(Math.random() * this.actions.length)];
    }

    const qValues = this.getQValues(state);
    const maxQ = Math.max(...qValues);
    const bestActions = qValues
      .map((q, i) => (q === maxQ ? i : -1))
      .filter(i => i !== -1);
    const actionIndex = bestActions[Math.floor(Math.random() * bestActions.length)];
    return this.actions[actionIndex];
  }

  learn(
    prevCartPos: number,
    prevCartVel: number,
    prevPoleAngle: number,
    prevPoleAngVel: number,
    action: number,
    reward: number,
    nextCartPos: number,
    nextCartVel: number,
    nextPoleAngle: number,
    nextPoleAngVel: number
  ): void {
    const prevState = this.discretizeState(prevCartPos, prevCartVel, prevPoleAngle, prevPoleAngVel);
    const nextState = this.discretizeState(nextCartPos, nextCartVel, nextPoleAngle, nextPoleAngVel);

    const actionIndex = this.actions.indexOf(action);
    if (actionIndex === -1) return;

    const currentQ = this.getQValues(prevState)[actionIndex];
    const nextMaxQ = Math.max(...this.getQValues(nextState));

    const newQ = currentQ + this.learningRate * (reward + this.discountFactor * nextMaxQ - currentQ);

    const qValues = this.getQValues(prevState);
    qValues[actionIndex] = newQ;

    this.currentExploration *= this.explorationDecay;
  }

  calculateReward(poleAngle: number, cartPos: number): number {
    const anglePenalty = Math.abs(poleAngle) * 10;
    const positionPenalty = Math.abs(cartPos) * 2;
    
    if (Math.abs(poleAngle) < 0.05 && Math.abs(cartPos) < 2) {
      return 1 - anglePenalty - positionPenalty;
    }
    
    return -anglePenalty - positionPenalty - 1;
  }

  getTableSize(): number {
    return this.qTable.size;
  }

  getExplorationRate(): number {
    return this.currentExploration;
  }
}
