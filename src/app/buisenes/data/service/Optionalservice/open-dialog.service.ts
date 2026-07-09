import {Injectable} from '@angular/core';
import {NgbModal, NgbModalConfig} from "@ng-bootstrap/ng-bootstrap";
import {InformationDialogComponent} from "../../../view/dialog/information-dialog/information-dialog.component";
import {SettingsDialogComponent} from "../../../view/dialog/settings-dialog/settings-dialog.component";
import {DialogMode} from "../../../../app.constant";
import {IBaseDTO} from '../../model/dto/IBaseDTO';
import {NewsDialogComponent} from '../../../view/dialog/news-dialog/news-dialog.component';

@Injectable({
  providedIn: 'root'
})
export class OpenDialogService {

  constructor(private modalService: NgbModal,
              private configModalDialog: NgbModalConfig) {
    configModalDialog.backdrop = 'static';
    configModalDialog.keyboard = false;
    configModalDialog.scrollable = true;
  }

  openInformationDialog(dialogTitle: string, dialogMessage: string, buttonConfirm: boolean = false, sizeModalDialog: string = 'md'): any {
    const informationDialog = this.modalService.open(InformationDialogComponent, {size: sizeModalDialog});
    informationDialog.componentInstance.dialogTitle = dialogTitle;
    informationDialog.componentInstance.dialogMessage = dialogMessage;
    informationDialog.componentInstance.buttonConfirm = buttonConfirm;
    return informationDialog;
  }
  //todo внимательно посомтреть как работает error чтоб выдавать не свой текст в название а название ошибки а потом ее описание
  openExceptionDialog(errorTitle: string, errorMessage: any): void {
    let errorMessageTemp = !errorMessage.error ?
      errorMessage :
      (!errorMessage.error.exception ? errorMessage.error : errorMessage.error.message);
    this.openInformationDialog(errorTitle, errorMessageTemp);
  }
  openSettingsDialog(): any {
    return this.modalService.open(SettingsDialogComponent, {size: 'lg'});
  }
  openDialog(dialog: any, dialogMode: DialogMode, dialogTitle: string, object: IBaseDTO = null, sizeModalDialog: string = 'lg'): any {
    let openDialog: any;
    openDialog = this.modalService.open(dialog, {size: sizeModalDialog});
    openDialog.componentInstance.dialogMode = dialogMode;
    openDialog.componentInstance.dialogTitle = dialogTitle;
    if (object) openDialog.componentInstance.bienieIzdelie = object;
    return openDialog;
  }
  openConfirmDialog(dialogTitle: string, dialogMessage: string): any {
    return this.openInformationDialog(dialogTitle, dialogMessage, true);
  }
  openNewsDialog(): any {
    const openNewsDialog = this.modalService.open(NewsDialogComponent, {size: 'xl'});
    return openNewsDialog;
  }
}
