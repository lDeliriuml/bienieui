import {IBaseDTO} from "../../model/dto/IBaseDTO";
import {Observable} from "rxjs";


export interface ICRUDService <D extends IBaseDTO> {
  create(d: D): Observable<D>;
  read(id: number): Observable<D>;
  update(d: D): Observable<D>;
  delete(id: number): Observable<D>
}
