import {ABaseDTO} from '../ABaseDTO';

export class BienieResult extends ABaseDTO{
  sumVector: number;
  angleSumVector: number;
  disbalance: number;
  disbalance1: number;
  disbalance2: number;
  angleWeight: number;
  massWeight: number;
  massWeight1: number;
  massWeight2: number;

  constructor(sumVector: number, angleSumVector: number, disbalance: number, disbalance1: number, disbalance2: number,
              angleWeight: number, massWeight: number, massWeight1: number, massWeight2: number) {
    super();
    this.sumVector = sumVector;
    this.angleSumVector = angleSumVector;
    this.disbalance = disbalance;
    this.disbalance1 = disbalance1;
    this.disbalance2 = disbalance2;
    this.angleWeight = angleWeight;
    this.massWeight = massWeight;
    this.massWeight1 = massWeight1;
    this.massWeight2 = massWeight2;
  }
}
