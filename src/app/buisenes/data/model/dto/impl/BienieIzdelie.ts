import {ABaseDTO} from "../ABaseDTO";

export class BienieIzdelie extends ABaseDTO {
  name: string = "";
  shifr: string = "";
  mass: number;
  radius: number;
  koef: number;
  l: number;
  la: number;
  lb: number;
  r1: number;
  r2: number;
  date: Date = new Date();
  username: string = "";
}
