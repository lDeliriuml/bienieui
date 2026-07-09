import {Injectable, InjectionToken} from '@angular/core';
import {IBaseDTO} from "../../model/dto/IBaseDTO";
import {IBaseSearch} from "../../model/search/IBaseSearch";
import {ABaseService} from "../abase.service";
import {ISearchService} from "./isearch-service";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export abstract class ASearchService <D extends IBaseDTO, S extends IBaseSearch> extends  ABaseService implements  ISearchService<D, S> {
  protected constructor(baseUrl: InjectionToken<string>, httpClient: HttpClient) {
    super(baseUrl, httpClient)
  }

  searchPage(s: S): Observable<any> {
    return this.httpClient.post<any>(this.baseUrl + '/search', s);
  }
  getAll(): Observable<D[]> {
    return this.httpClient.post<D[]>(this.baseUrl + '/getAll', null)
  }
}
