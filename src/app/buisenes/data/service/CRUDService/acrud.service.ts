import {Injectable, InjectionToken} from '@angular/core';
import {IBaseDTO} from "../../model/dto/IBaseDTO";
import {ABaseService} from "../abase.service";
import {ICRUDService} from "./icrud.service";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export abstract class ACRUDService<D extends IBaseDTO> extends  ABaseService implements ICRUDService<D>{
   protected constructor(baseUrl: InjectionToken<string>, httpClient: HttpClient) {
     super(baseUrl, httpClient)
   }

  create(d: D): Observable<D>{
    return this.httpClient.put<D>(this.baseUrl + '/add', d);
  }
  read(id: number): Observable<D>{
    return this.httpClient.post<D>(this.baseUrl + '/get', id);
  }
  update(d: D):Observable <D>{
    return this.httpClient.patch<D>(this.baseUrl + '/update', d);
  }
  delete(id: number): Observable<D>{
    return this.httpClient.post<D>(this.baseUrl + '/delete', id);
  }
}
