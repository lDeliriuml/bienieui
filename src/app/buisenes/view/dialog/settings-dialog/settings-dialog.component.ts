import {Component, OnInit} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {
  DEFAULT_LANGUAGE, DELAY_TIME,
  DialogMode,
  DialogResult,
  FIELD_NAME_BIENIE_IZDELIE,
  LANGUAGE_LIST
} from "../../../../app.constant";
import {BienieIzdelie} from "../../../data/model/dto/impl/BienieIzdelie";
import {OpenDialogService} from "../../../data/service/Optionalservice/open-dialog.service";
import {TranslateService} from "@ngx-translate/core";
import {BienieIzdelieService} from "../../../data/service/Impl/bienie-izdelie.service";
import {EventsService} from '../../../data/service/Optionalservice/events.service';
import {SearchBienieIzdelie} from '../../../data/model/search/Imp/SearchBienieIzdelie';
import {IBaseDTO} from '../../../data/model/dto/IBaseDTO';
import {ABaseSearch} from '../../../data/model/search/ABaseSearch';
import {BienieIzdelieDialogComponent} from '../bienie-izdelie-dialog/bienie-izdelie-dialog.component';
import {FormControl, FormGroup} from '@angular/forms';
import {debounceTime, Subject} from 'rxjs';

@Component({
  selector: 'app-settings-dialog',
  templateUrl: './settings-dialog.component.html',
  styleUrls: ['./settings-dialog.component.css']
})
export class SettingsDialogComponent implements OnInit {
  readonly languageList = LANGUAGE_LIST;
  readonly fieldNameBienieIzdelieList = FIELD_NAME_BIENIE_IZDELIE;
  dialogTitle: string;
  currentLanguage: string;

  bienieIzdelieSearch: SearchBienieIzdelie;
  bienieIzdelieList: BienieIzdelie[];
  bienieIzdelieListTotalFounded: number;
  bienieIzdelieListIaChange: boolean;
  selectedBienieIzdelie: BienieIzdelie;
  fgBienieIzdelieSearch: FormGroup;

  private bienieIzdelieSearchSubject: Subject<any> = new Subject<any>();

  constructor(private activeModal: NgbActiveModal,
              private openDialogService: OpenDialogService,
              private bienieIzdelieService: BienieIzdelieService,
              private translateService: TranslateService,
              private eventsService: EventsService) {
    this.bienieIzdelieSearchSubject.pipe(debounceTime(DELAY_TIME)).subscribe(() => {
      this.onSearchBienieIzdelieList(this.bienieIzdelieSearch);
    });
  }

  ngOnInit(): void {
    this.initDialogDefault();
    this.initFgBienieIzdelieSearch();
    this._onFgBienieIzdelieSearch();
    this._changeLanguage();
    this.onSearchBienieIzdelieList(this.bienieIzdelieSearch);
  }

  //установка начальных значений переменных
  initDialogDefault(): void {
    if (!this.dialogTitle) this.dialogTitle = this.translateService.instant('TEXT.SETTINGS');
    if (!this.currentLanguage) this.currentLanguage = DEFAULT_LANGUAGE;
    if (!this.bienieIzdelieSearch) this.bienieIzdelieSearch = new SearchBienieIzdelie();
    if (!this.bienieIzdelieList) this.bienieIzdelieList = [];
    this.bienieIzdelieListIaChange = false;
    if (!this.bienieIzdelieListTotalFounded) this.bienieIzdelieListTotalFounded = 0;
    if (!this.selectedBienieIzdelie) this.selectedBienieIzdelie = null;
  }

  //инициализация реактивной форм группы
  initFgBienieIzdelieSearch(): void {
    this.fgBienieIzdelieSearch = new FormGroup({
      name: new FormControl({value: null, disabled: false}),
      shifr: new FormControl({value: null, disabled: false})
    });
  }

  //подписка на изменение fc в fgTask
  _onFgBienieIzdelieSearch(): void {
    const fcNameName: string = 'name';
    const fcNameShifr: string = 'shifr';

    //подписка на изменение значения у name
    this.fgBienieIzdelieSearch.get(fcNameName).valueChanges.subscribe(nameValue => {
      this.bienieIzdelieSearch.name = nameValue;
      this.bienieIzdelieSearchSubject.next(null);
    });
    //подписка на изменение значения у shifr
    this.fgBienieIzdelieSearch.get(fcNameShifr).valueChanges.subscribe(shifrValue => {
      this.bienieIzdelieSearch.shifr = shifrValue;
      this.bienieIzdelieSearchSubject.next(null);
    });
  }

  //подписка на смену языка
  _changeLanguage() {
    this.eventsService.currentLanguage$.subscribe(currentLanguage => {
      if (currentLanguage) this.currentLanguage = currentLanguage;
    });
  }

  //поиск списка изделий
  onSearchBienieIzdelieList(bienieIzdelieSearch: ABaseSearch): void {
    if (bienieIzdelieSearch) {
      this.bienieIzdelieSearch = bienieIzdelieSearch as SearchBienieIzdelie;
      this.bienieIzdelieService.searchPage(this.bienieIzdelieSearch).subscribe(bienieIzdelieListResult => {
        this.bienieIzdelieList = [];
        this.bienieIzdelieList = bienieIzdelieListResult.content;
        this.bienieIzdelieListTotalFounded = bienieIzdelieListResult.totalElements;
        if (this.bienieIzdelieList.length > 0) {
          let detectedBienieIzdelie = null;
          if (this.selectedBienieIzdelie) {
            let detectedBienieIzdelieTemp = this.bienieIzdelieList.find(bIzdelie => bIzdelie.id === this.selectedBienieIzdelie.id);
            if (detectedBienieIzdelieTemp) {
              this.selectedBienieIzdelie = detectedBienieIzdelie = detectedBienieIzdelieTemp;
            }
          }
          this.onSelectBienieIzdelie(detectedBienieIzdelie);//автоматически выбираем ранее выбранное
        } else {
          this.onSelectBienieIzdelie(null);//автоматически ничего не выбираем
        }
      }, error => {
        this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
        console.log('Произошла какая-то ошибка с получением изделий. Искать в функции onSearchBienieIzdelieList в SettingsDialogComponent');
      });
    } else {
      this.openDialogService.openInformationDialog(
        this.translateService.instant('ERROR.ATTENTION'), this.translateService.instant('TEXT.SEARCH-OBJECT-IS-EMPTY'));
      console.log('Поисковый объект пуст. Искать функцию onSearchBienieIzdelieList в SettingsDialogComponent');
    }
  }

  //выбрали один из языков
  onClickChangeLang(language: string) {
    this.eventsService.changeLanguage(language);
  }

  //выбрали изделие в таблице
  onSelectBienieIzdelie(bienieIzdelie: IBaseDTO) {
    this.selectedBienieIzdelie = bienieIzdelie as BienieIzdelie;
  }

  //открыть диалоговое окно для работы с объектом
  onOpenDialog(currentOpenDialog: any, dialogMode: DialogMode, dialogTitle: string, bienieIzdelie: BienieIzdelie): void {
    this.openDialogService.openDialog(currentOpenDialog, dialogMode, dialogTitle, bienieIzdelie, 'md').closed.subscribe(dialogResult => {
      if (dialogResult === DialogResult.ACCEPT) {
        this.onSearchBienieIzdelieList(this.bienieIzdelieSearch);
        this.bienieIzdelieListIaChange = true;
      }
    }, error => {
      this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
      console.log('Произошла какая-то ошибка при работе с изделием. Искать в функции onOpenDialog в settings-dialog.');
    });
  }

  //нажали кнопку добавить
  onClickAdd() {
    this.onOpenDialog(BienieIzdelieDialogComponent,
      DialogMode.CREATE, this.translateService.instant('TEXT.ADD-BIENIE-IZDELIE'), new BienieIzdelie());
  }

  //нажали кнопку редактировать
  onClickView() {
    if (this.selectedBienieIzdelie) {
      this.onOpenDialog(BienieIzdelieDialogComponent,
        DialogMode.VIEW, this.translateService.instant('TEXT.VIEW-BIENIE-IZDELIE'), this.selectedBienieIzdelie);
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.SELECTED-OBJECT-IS-EMPTY'));
    }
  }

  //нажали кнопку редактировать
  onClickEdit() {
    if (this.selectedBienieIzdelie) {
      this.onOpenDialog(BienieIzdelieDialogComponent,
        DialogMode.EDIT, this.translateService.instant('TEXT.EDIT-BIENIE-IZDELIE'), this.selectedBienieIzdelie);
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.SELECTED-OBJECT-IS-EMPTY'));
    }
  }

  //нажали кнопку удалить
  onClickDelete() {
    if (this.selectedBienieIzdelie) {
      this.onOpenDialog(BienieIzdelieDialogComponent,
        DialogMode.DELETE, this.translateService.instant('TEXT.DELETE-BIENIE-IZDELIE'), this.selectedBienieIzdelie);
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.SELECTED-OBJECT-IS-EMPTY'));
    }
  }

  //нажали кнопку закрыть
  onClickCancel() {
    if(this.bienieIzdelieListIaChange) this.eventsService.onCloseSettings();
    this.activeModal.dismiss(DialogResult.EXIT);
  }
}
