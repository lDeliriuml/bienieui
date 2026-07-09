import {Component, OnInit} from '@angular/core';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {EventsService} from '../../../data/service/Optionalservice/events.service';
import {DEFAULT_APP_VERSION} from '../../../../app.constant';

@Component({
  selector: 'app-news-dialog',
  templateUrl: './news-dialog.component.html',
  styleUrls: ['./news-dialog.component.css']
})
export class NewsDialogComponent implements OnInit {
  oldAppVersion: string;
  currentAppVersion: string;
  allNews: string[] = [];

  constructor(private activeModal: NgbActiveModal,
              private eventsService: EventsService) {
  }

  ngOnInit(): void {
    this.currentAppVersion = DEFAULT_APP_VERSION;
    this._changeAppVersion();
    this.writeNews();
  }

  //подписка на версию приложения
  _changeAppVersion() {
    this.eventsService.currentAppVersion$.subscribe(currentVersion => {
      if (currentVersion) {
        this.oldAppVersion = currentVersion;
      }
    });
  }

  //поиск строки с номером версии
  findVersionNumber(text: string): boolean {
    if (text.trim().length == 0) return false;
    return text.includes('Версия');
  }

  //получение массива из строки с номером версии
  getTextList(text: string): string[] {
    return text.split(' ');
  }

  //проверка подстроки на совпадение с регулярным выражением написания номера версии
  checkSubtext(subtext: string): boolean {
    return subtext.search(/v.\d+.\d+.\d+/) != -1;
  }

  //закрыть диалоговое окно
  onClickCancel() {
    this.activeModal.close();
  }

  //записи для отображения новостей
  writeNews() {
    this.allNews.push('Версия v.2.0.0 от 18 сентября 2024');
    this.allNews.push('-Переделан общий интерфейс.');
    this.allNews.push('-Изменена формула расчета биений.');
    this.allNews.push('');
  }

}
