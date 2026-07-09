import {IBaseDTO} from "../../model/dto/IBaseDTO";
import {IBaseSearch} from "../../model/search/IBaseSearch";
import {Observable} from "rxjs";

export interface ISearchService <D extends IBaseDTO, S extends IBaseSearch>{
  searchPage(s:S): Observable<any>;
  getAll(): Observable<D[]>;
}
