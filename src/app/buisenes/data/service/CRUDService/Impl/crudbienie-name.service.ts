import {Inject, Injectable, InjectionToken} from '@angular/core';
import {ACRUDService} from "../acrud.service";
import {BienieName} from "../../../model/dto/impl/BienieName";
import {BIENIE_NAME_URL_TOKEN} from "../../../../../app.constant";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class CRUDBienieNameService extends ACRUDService<BienieName>{
  constructor(@Inject(BIENIE_NAME_URL_TOKEN) baseUrl: InjectionToken<string>, httpClient: HttpClient) {
    super(baseUrl, httpClient);
  }
}
