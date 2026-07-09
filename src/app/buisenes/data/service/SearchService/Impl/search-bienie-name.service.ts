import {Inject, Injectable, InjectionToken} from '@angular/core';
import {ASearchService} from "../asearch-service";
import {BienieName} from "../../../model/dto/impl/BienieName";
import {SearchBienieName} from "../../../model/search/Imp/SearchBienieName";
import {BIENIE_NAME_URL_TOKEN} from "../../../../../app.constant";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class SearchBienieNameService extends ASearchService<BienieName, SearchBienieName>{
  constructor(@Inject(BIENIE_NAME_URL_TOKEN) baseUrl: InjectionToken<string>, httpClient: HttpClient) {
    super(baseUrl, httpClient);
  }
}
