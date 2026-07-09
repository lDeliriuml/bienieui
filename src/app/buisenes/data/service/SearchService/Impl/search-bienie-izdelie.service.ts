import {Inject, Injectable, InjectionToken} from '@angular/core';
import {ASearchService} from "../asearch-service";
import {BienieIzdelie} from "../../../model/dto/impl/BienieIzdelie";
import {SearchBienieIzdelie} from "../../../model/search/Imp/SearchBienieIzdelie";
import {HttpClient} from "@angular/common/http";
import {BIENIE_IZDELIE_URL_TOKEN} from "../../../../../app.constant";

@Injectable({
  providedIn: 'root'
})
export class SearchBienieIzdelieService extends ASearchService<BienieIzdelie, SearchBienieIzdelie> {
  constructor(@Inject(BIENIE_IZDELIE_URL_TOKEN) baseUrl: InjectionToken<string>, httpClient: HttpClient) {
    super(baseUrl, httpClient);
  }
}
