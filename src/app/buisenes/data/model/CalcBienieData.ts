import {BienieData} from './dto/impl/BienieData';

export class CalcBienieData {
  data: Map<number, number> = new Map<number, number>();
  square: number = 0;

  constructor(square: number) {
    this.square = square;
  }
}
