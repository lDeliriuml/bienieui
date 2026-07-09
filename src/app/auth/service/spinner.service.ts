import { Injectable } from '@angular/core';
import {BehaviorSubject} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  spinnerVisibility = new BehaviorSubject(false);//отображение спинера загрузки
  showSpinner(): void {
    // console.log('спиннер есть');
    this.spinnerVisibility.next(true);
  }
  hideSpinner(): void {
    // console.log('спиннера нету');
    this.spinnerVisibility.next(false);
  }
}
