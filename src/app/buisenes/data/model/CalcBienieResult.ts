import {BienieIzdelie} from "./dto/impl/BienieIzdelie";
import {CalcBienieSquare} from "./CalcBienieSquare";
import {CalcBienieMeasurement} from "./CalcBienieMeasurement";

export class CalcBienieResult {
  engineNumber: string = "";
  rotorNumber: string = "";
  valNumber: string = "";
  username: string ="";
  date: Date = new Date();

  bienieIzdelie: BienieIzdelie = new BienieIzdelie();
  calcBienieDataList: any[] = [];
  calcBienieSquareList: CalcBienieSquare[] = [];
  calcBienieMeasurement: CalcBienieMeasurement = new CalcBienieMeasurement();

  constructor(bienieIzdelie: BienieIzdelie) {
    this.bienieIzdelie = bienieIzdelie;
  }
}
