import {Inject, Injectable, InjectionToken} from '@angular/core';
import {ACRUDService} from "../acrud.service";
import {BienieIzdelie} from "../../../model/dto/impl/BienieIzdelie";
import {BIENIE_IZDELIE_URL_TOKEN} from "../../../../../app.constant";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class CRUDBienieIzdelieService extends ACRUDService<BienieIzdelie>{
  constructor(@Inject(BIENIE_IZDELIE_URL_TOKEN) baseUrl: InjectionToken<string>, httpClient: HttpClient) {
    super(baseUrl, httpClient);
  }
}
