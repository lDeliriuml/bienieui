import {Component, OnInit} from '@angular/core';
import {DELAY_TIME, FIELD_NAME_BIENIE_NAME} from '../../../../app.constant';
import {SearchBienieName} from '../../../data/model/search/Imp/SearchBienieName';
import {BienieName} from '../../../data/model/dto/impl/BienieName';
import {FormControl, FormGroup} from '@angular/forms';
import {debounceTime} from 'rxjs';
import {TranslateService} from '@ngx-translate/core';
import {OpenDialogService} from '../../../data/service/Optionalservice/open-dialog.service';
import {BienieNameService} from '../../../data/service/Impl/bienie-name.service';
import {ABaseSearch} from '../../../data/model/search/ABaseSearch';
import {IBaseDTO} from '../../../data/model/dto/IBaseDTO';
import {EventsService} from '../../../data/service/Optionalservice/events.service';

@Component({
  selector: 'app-calculate-history',
  templateUrl: './calculate-history.component.html',
  styleUrls: ['./calculate-history.component.css']
})
export class CalculateHistoryComponent implements OnInit {
  readonly fieldNameBienieNameList = FIELD_NAME_BIENIE_NAME;
  bienieNameSearch: SearchBienieName;
  bienieNameList: BienieName[];
  bienieNameListTotalFounded: number;
  selectedBienieName: BienieName;
  fgBienieNameSearch: FormGroup;

  constructor(private translateService: TranslateService,
              private openDialogService: OpenDialogService,
              private eventsService: EventsService,
              private bienieNameService: BienieNameService) {
  }

  ngOnInit(): void {
    this.initDefaultValue();
    this.initFgBienieNameSearch();
    this._onFgBienieNameSearch();
    this._searchBienieNameList();
  }

  //установка начальных значений переменных
  initDefaultValue(): void {
    if (!this.bienieNameSearch) this.bienieNameSearch = new SearchBienieName();
    if (!this.bienieNameList) this.bienieNameList = [];
    if (!this.bienieNameListTotalFounded) this.bienieNameListTotalFounded = 0;
    if (!this.selectedBienieName) this.selectedBienieName = null;
  }

  //инициализация реактивной форм группы
  initFgBienieNameSearch(): void {
    this.fgBienieNameSearch = new FormGroup({
      engineNumber: new FormControl({value: null, disabled: false}),
      izdelieName: new FormControl({value: null, disabled: false}),
      izdelieShifr: new FormControl({value: null, disabled: false})
    });
  }

  //подписка на изменение fc в fgTask
  _onFgBienieNameSearch(): void {
    const fcNameEngineNumber: string = 'engineNumber';
    const fcNameIzdelieName: string = 'izdelieName';
    const fcNameIzdelieShifr: string = 'izdelieShifr';

    //подписка на изменение значения у engine
    this.fgBienieNameSearch.get(fcNameEngineNumber).valueChanges.subscribe(engineNumberValue => {
      this.bienieNameSearch.engineNumber = engineNumberValue;
      this.eventsService.onSearchBienieNameList();
    });
    //подписка на изменение значения у izdelieName
    this.fgBienieNameSearch.get(fcNameIzdelieName).valueChanges.subscribe(izdelieNameValue => {
      this.bienieNameSearch.name = izdelieNameValue;
      this.eventsService.onSearchBienieNameList();
    });
    //подписка на изменение значения у izdelieShifr
    this.fgBienieNameSearch.get(fcNameIzdelieShifr).valueChanges.subscribe(izdelieShifrValue => {
      this.bienieNameSearch.shifr = izdelieShifrValue;
      this.eventsService.onSearchBienieNameList();
    });
  }

  //подписка на поиск истории расчетов
  _searchBienieNameList() {
    this.eventsService.searchBienieNameList$.pipe(debounceTime(DELAY_TIME)).subscribe(signalForSearch => {
      if (signalForSearch) {
        if (this.bienieNameSearch) {
          this.bienieNameService.searchPage(this.bienieNameSearch).subscribe(bienieNameListResult => {
            this.bienieNameList = [];
            this.bienieNameList = bienieNameListResult.content;
            this.bienieNameListTotalFounded = bienieNameListResult.totalElements;
            if (this.bienieNameList.length > 0) {
              let detectedBienieName = null;
              if (this.selectedBienieName) {
                let detectedBienieNameTemp = this.bienieNameList.find(bienieName => bienieName.id === this.selectedBienieName.id);
                if (detectedBienieNameTemp) {
                  this.selectedBienieName = detectedBienieName = detectedBienieNameTemp;
                }
              }
              this.onSelectBienieName(detectedBienieName);//автоматически выбираем ранее выбранное
            } else {
              this.onSelectBienieName(null);//автоматически ничего не выбираем
            }
          }, error => {
            this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
            console.log('Произошла какая-то ошибка с получением истории измерений. Искать в функции _searchBienieNameList в CalculateHistoryComponent.');
          });
        } else {
          this.openDialogService.openInformationDialog(
            this.translateService.instant('ERROR.ATTENTION'), this.translateService.instant('TEXT.SEARCH-OBJECT-IS-EMPTY'));
          console.log('Поисковый объект пуст. Искать функцию _searchBienieNameList в CalculateHistoryComponent.');
        }
      }
    });
  }

  //поиск списка изделий (вызывается при смене сортировки и страницы)
  onSearchBienieNameList(bienieNameSearch: ABaseSearch): void {
    if (bienieNameSearch) {
      this.bienieNameSearch = bienieNameSearch as SearchBienieName;
      this.eventsService.onSearchBienieNameList();
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.SEARCH-OBJECT-IS-EMPTY'));
    }
  }

  //выбрали расчет в таблице
  onSelectBienieName(bienieName: IBaseDTO): void {
    this.selectedBienieName = bienieName as BienieName;
    this.eventsService.changeSelectedBienieName(this.selectedBienieName);
  }

  //нажали на пересчитать
  onClickReCalculate(): void {
    if (this.selectedBienieName) {
      this.eventsService.onRecalcSelectedBienieName(this.selectedBienieName);
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.SELECTED-OBJECT-IS-EMPTY'));
    }
  }

  //нажали на экспорт в Excel
  onClickExportExcel(): void {
    if (this.selectedBienieName)
      this.eventsService.onExportSelectedBienieName(this.selectedBienieName);
    else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.SELECTED-OBJECT-IS-EMPTY'));
    }
  }

  //нажали на кнопку удалить
  onClickDelete(): void {
    if (this.selectedBienieName)
      this.eventsService.onDeleteSelectedBienieName(this.selectedBienieName);
    else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.SELECTED-OBJECT-IS-EMPTY'));
    }
  }
}
