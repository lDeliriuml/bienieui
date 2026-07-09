import {Inject, Injectable, InjectionToken} from '@angular/core';
import {ABaseService} from '../abase.service';
import {CALC_URL_TOKEN} from '../../../../app.constant';
import {HttpClient} from '@angular/common/http';
import {CalcBienieResult} from '../../model/CalcBienieResult';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CalcService extends ABaseService {
  constructor(@Inject(CALC_URL_TOKEN) baseUrl: InjectionToken<string>, httpClient: HttpClient) {
    super(baseUrl, httpClient);
  }

  calc(calcBienieResult: CalcBienieResult): Observable<CalcBienieResult> {
    return this.httpClient.post<CalcBienieResult>(`${this.baseUrl}`, calcBienieResult);
  }
}
