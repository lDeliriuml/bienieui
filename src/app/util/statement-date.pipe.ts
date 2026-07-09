import {Pipe, PipeTransform} from '@angular/core';
import {DatePipe} from "@angular/common";
import {TranslateService} from "@ngx-translate/core";

@Pipe({
  name: 'StatementDate'
})
export class StatementDatePipe implements PipeTransform {
  constructor(private translateService: TranslateService) {
  }

  transform(date: Date | string, format: string = 'mediumDate'): string {

    if (date == null) {
      return this.translateService.instant('DATE.NO-DATE');
    }
    date = new Date(date);
    const currentDate = new Date().getDate();

    if (date.getDate() === currentDate) {
      return this.translateService.instant('DATE.TODAY');
    }

    if (date.getDate() === currentDate - 1) {
      return this.translateService.instant('DATE.YESTERDAY');
    }

    if (date.getDate() === currentDate + 1) {
      return this.translateService.instant('DATE.TOMORROW');

    }

    return new DatePipe('ru-RU').transform(date, format); //показывать дату в нужой локали
  }

}
