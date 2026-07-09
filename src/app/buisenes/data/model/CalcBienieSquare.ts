import {CalcBienieAngleInSquare} from "./CalcBienieAngleInSquare";

export class CalcBienieSquare extends CalcBienieAngleInSquare {
  square: number = 0;
  calcBienieAngleInSquareMap: Map<number, CalcBienieAngleInSquare> = new Map<number, CalcBienieAngleInSquare>();
  sumX: number = 0;
  sumY: number = 0;
  vector: number = 0;
  angle: number = 0;
}
