import {ABaseDTO} from "../ABaseDTO";

export class BienieData extends ABaseDTO{
  square: number = 0;
  b0: number = 0;
  b45: number = 0;
  b90: number = 0;
  b135: number = 0;
  b180: number = 0;
  b225: number = 0;
  b270: number = 0;
  b315: number = 0;

  constructor(square: number) {
    super();
    this.square = square;
  }
}
