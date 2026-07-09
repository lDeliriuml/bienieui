import {ABaseDTO} from '../ABaseDTO';

export class BienieInterimResult extends ABaseDTO{
  square: number;
  sumX: number;
  sumY: number;
  vector: number;
  angle: number;

  constructor(square: number, sumX: number, sumY: number, vector: number, angle: number) {
    super();
    this.square = square;
    this.sumX = sumX;
    this.sumY = sumY;
    this.vector = vector;
    this.angle = angle;
  }
}
