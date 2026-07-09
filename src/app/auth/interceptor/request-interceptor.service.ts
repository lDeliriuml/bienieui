import { Injectable } from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class RequestInterceptorService implements HttpInterceptor{

  constructor() { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // понадобится для получения session на backend
    req = req.clone({
      withCredentials: true // разрешить отправку куков на backend
    });
    return next.handle(req); // отправляем исходящий запрос дальше на backend
  }
}
