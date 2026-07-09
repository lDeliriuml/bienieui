import {Component, OnInit} from '@angular/core';
import {DialogMode, DialogResult} from "../../../../app.constant";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {BienieIzdelie} from "../../../data/model/dto/impl/BienieIzdelie";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {BienieIzdelieService} from "../../../data/service/Impl/bienie-izdelie.service";
import {TranslateService} from '@ngx-translate/core';
import {EventsService} from '../../../data/service/Optionalservice/events.service';
import {OpenDialogService} from '../../../data/service/Optionalservice/open-dialog.service';

@Component({
  selector: 'app-izdelie-add-edit-dialog',
  templateUrl: './bienie-izdelie-dialog.component.html',
  styleUrls: ['./bienie-izdelie-dialog.component.css']
})
export class BienieIzdelieDialogComponent implements OnInit {
  dialogTitle: string;
  dialogMode: DialogMode;
  bienieIzdelie: BienieIzdelie;
  newBienieIzdelie: BienieIzdelie;
  fgBienieIzdelie: FormGroup;

  constructor(private activeModal: NgbActiveModal,
              private translateService: TranslateService,
              private openDialogService: OpenDialogService,
              private bienieIzdelieService: BienieIzdelieService) {
  }

  ngOnInit() {
    this.initDialogDefault();
    this.initFgBienieIzdelie();
  }

  //public get - для использования переменных в коде html
  public get DialogMode() {
    return DialogMode;
  }

  //установка начальных значений переменных
  initDialogDefault(): void {
    if (!this.dialogTitle) this.dialogTitle = this.translateService.instant('TEXT.VIEW');
    if (!this.dialogMode) this.dialogMode = DialogMode.VIEW;
    if (!this.bienieIzdelie) this.bienieIzdelie = null;
    if (!this.newBienieIzdelie) this.newBienieIzdelie = new BienieIzdelie();
  }

  //инициализация реактивной форм группы
  initFgBienieIzdelie(): void {
    this.fgBienieIzdelie = new FormGroup({
      id: new FormControl({value: this.bienieIzdelie?.id, disabled: true}),
      name: new FormControl({value: this.bienieIzdelie?.name, disabled: false}, Validators.required),
      shifr: new FormControl({value: this.bienieIzdelie?.shifr, disabled: false}, Validators.required),
      mass: new FormControl({value: this.bienieIzdelie?.mass, disabled: false}, Validators.required),
      koef: new FormControl({value: this.bienieIzdelie?.koef, disabled: false}, Validators.required),
      radius: new FormControl({value: this.bienieIzdelie?.radius, disabled: false}, Validators.required),
      l: new FormControl({value: this.bienieIzdelie?.l, disabled: false}, Validators.required),
      la: new FormControl({value: this.bienieIzdelie?.la, disabled: false}, Validators.required),
      lb: new FormControl({value: this.bienieIzdelie?.lb, disabled: false}, Validators.required),
      r1: new FormControl({value: this.bienieIzdelie?.r1, disabled: false}, Validators.required),
      r2: new FormControl({value: this.bienieIzdelie?.r2, disabled: false}, Validators.required)
    });
    if (this.checkDialogMode([DialogMode.VIEW, DialogMode.DELETE])) this.fgBienieIzdelie.disable();
  }

  //проверка текущего режима диалогового окна с заданными
  checkDialogMode(dialogModeForCheck: DialogMode[]): boolean {
    let isEqual: boolean = false;
    dialogModeForCheck.forEach(dialogMode => {
      if (dialogMode === this.dialogMode) isEqual = true;
    })
    return isEqual;
  }

  //проверка эелементов на откючение
  isDisabled(dialogModeForCheck: DialogMode[] = []): boolean {
    return this.checkDialogMode(dialogModeForCheck) || this.fgBienieIzdelie.disabled;
  }

  //проверка кнопок на отображения
  isShowButton(dialogModeForCheck: DialogMode[]): boolean {
    return this.checkDialogMode(dialogModeForCheck);
  }

  //получить идентификаторы обязательности заполнения поля
  isRequired(fcName: string, returnBoolean: boolean = false): any {
    let fcRequired = !this.checkDialogMode([DialogMode.VIEW, DialogMode.DELETE]) &&
      this.fgBienieIzdelie.get(fcName).hasValidator(Validators.required);
    return returnBoolean ? fcRequired : (fcRequired ? ' *' : '');
  }

  //сохранение из fgBienieIzdelie в newBienieIzdelie
  onSaveBienieIzdelie() {
    if (!this.newBienieIzdelie) this.newBienieIzdelie = new BienieIzdelie();

    this.newBienieIzdelie.id = this.fgBienieIzdelie.get('id').value;
    this.newBienieIzdelie.name = this.fgBienieIzdelie.get('name').value;
    this.newBienieIzdelie.shifr = this.fgBienieIzdelie.get('shifr').value;
    this.newBienieIzdelie.mass = this.fgBienieIzdelie.get('mass').value;
    this.newBienieIzdelie.radius = this.fgBienieIzdelie.get('radius').value;
    this.newBienieIzdelie.koef = this.fgBienieIzdelie.get('koef').value;
    this.newBienieIzdelie.l = this.fgBienieIzdelie.get('l').value;
    this.newBienieIzdelie.la = this.fgBienieIzdelie.get('la').value;
    this.newBienieIzdelie.lb = this.fgBienieIzdelie.get('lb').value;
    this.newBienieIzdelie.r1 = this.fgBienieIzdelie.get('r1').value;
    this.newBienieIzdelie.r2 = this.fgBienieIzdelie.get('r2').value;

    this.newBienieIzdelie.date = new Date();
    this.newBienieIzdelie.username = 'Некто Нектович';//todo потом, при запуске с авторизацией, это удалить
  }

  //нажали добавить bienieIzdelie
  onClickCreate() {
    if (this.fgBienieIzdelie.valid) {
      this.onSaveBienieIzdelie();
      this.bienieIzdelieService.create(this.newBienieIzdelie).subscribe(newBienieIzdelieResult => {
        if (newBienieIzdelieResult) this.activeModal.close(DialogResult.ACCEPT);
      }, error => {
        this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
        console.log('Произошла какая-то ошибка при создании. Искать в функции onClikcCreate в BienieIzdelieDialogComponent');
      });
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.CONDITIONS-NOT-MET'));
    }
  }

  //нажали редактировать bienieIzdelie
  onClickEdit() {
    if (this.fgBienieIzdelie.valid) {
      this.onSaveBienieIzdelie();
      this.bienieIzdelieService.update(this.newBienieIzdelie).subscribe(newBienieIzdelieResult => {
        if (newBienieIzdelieResult) this.activeModal.close(DialogResult.ACCEPT);
      }, error => {
        this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
        console.log('Произошла какая-то ошибка при редактировании. Искать в функции onClickEdit в BienieIzdelieDialogComponent');
      });
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.CONDITIONS-NOT-MET'));
    }
  }

  //нажали удалить bienieIzdelie
  onClickDelete() {
    //тут менять this.bienieIzdelie.id на что-то другое чтоб выдавать не номер а например шифр в окне подтвеждения удаления
    this.openDialogService.openConfirmDialog(
      this.translateService.instant('TEXT.DELETE-BIENIE-IZDELIE') + ": " + this.bienieIzdelie.id,
      this.translateService.instant('TEXT.DELETE')).closed.subscribe(dialogResult => {
      if (dialogResult === DialogResult.CONFIRM)
        this.bienieIzdelieService.delete(this.bienieIzdelie.id).subscribe(deleteBienieIzdelieResult => {
          if (deleteBienieIzdelieResult) this.activeModal.close(DialogResult.ACCEPT);
        }, error => {
          this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
          console.log('Произошла какая-то ошибка при удалении. Искать в функции onClickDelete в BienieIzdelieDialogComponent');
        });
      //надо ли закрывать диалоговое окно, если мы не подтвердили удаление?
      // if (dialogResult === DialogResult.CANCEL)
      //   this.activeModal.close(DialogResult.CANCEL);
    }, error => {
      this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
      console.log('Произошла какая-то ошибка при подтверждении удаления. Искать в функции onClickDelete в BienieIzdelieDialogComponent');
    });
  }

  //нажали закрыть
  onClickCancel() {
    this.activeModal.dismiss(DialogResult.EXIT);
  }
}

