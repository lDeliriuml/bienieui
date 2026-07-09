import {BienieData} from "./BienieData";
import {BienieIzdelie} from "./BienieIzdelie";
import {ABaseDTO} from "../ABaseDTO";
import {BienieResult} from './BienieResult';
import {BienieInterimResult} from './BienieInterimResult';

export class BienieName extends ABaseDTO{
  engineNumber: string = "";
  rotorNumber: string = "";
  valNumber: string = "";
  bienieIzdelie: BienieIzdelie = new BienieIzdelie();
  bienieDataList: BienieData[] = [];
  date: Date = new Date();
  username: string = "";
  bienieResultList: BienieResult[] = [];
  bienieInterimResultList: BienieInterimResult[] = [];
}
