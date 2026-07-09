import {Component, OnInit} from '@angular/core';
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {TranslateService} from '@ngx-translate/core';
import {DialogResult} from '../../../../app.constant';

@Component({
  selector: 'app-information-dialog',
  templateUrl: './information-dialog.component.html',
  styleUrls: ['./information-dialog.component.css']
})
export class InformationDialogComponent implements OnInit {
  dialogTitle: string;
  dialogMessage: string;
  buttonConfirm: boolean;

  constructor(private activeModal: NgbActiveModal,
              private translateService: TranslateService) {
  }

  ngOnInit(): void {
    this.initDialogDefault();
  }

  //установка начальных значений переменных
  initDialogDefault(): void {
    if (!this.dialogTitle) this.dialogTitle = this.translateService.instant("TEXT.INFORMATION");
    if (!this.dialogMessage) this.dialogMessage = this.translateService.instant("TEXT.INFORMATION-IS-EMPTY");
    if (!this.buttonConfirm) this.buttonConfirm = false;
  }

  //нажали подтвердить
  onClickConfirm(): void {
    this.activeModal.close(DialogResult.CONFIRM);
  }

  //нажали закрыть
  onClickCancel(): void {
    this.activeModal.dismiss(DialogResult.EXIT);
  }
}
