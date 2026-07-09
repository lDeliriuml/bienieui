import {Inject, Injectable, InjectionToken} from '@angular/core';
import {ABaseService} from '../abase.service';
import {REPORT_URL_TOKEN} from '../../../../app.constant';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {BienieName} from '../../model/dto/impl/BienieName';

@Injectable({
  providedIn: 'root'
})
export class ReportService extends ABaseService {
  constructor(@Inject(REPORT_URL_TOKEN) baseUrl: InjectionToken<string>, httpClient: HttpClient) {
    super(baseUrl, httpClient);
  }
  doReport(bienieName: BienieName): Observable<HttpResponse<Blob>> {
    // return this.httpClient.post<Blob>(`${this.baseUrl}`, bienieName, {observe: 'response', responseType: 'blob' as 'json'});
    return of(null);
  }
}
