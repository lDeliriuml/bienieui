import { Injectable } from '@angular/core';
import {Role, User} from '../../../../auth/service/auth.service';
import {BehaviorSubject} from 'rxjs';
import {BienieName} from '../../model/dto/impl/BienieName';
import {CalcBienieResult} from '../../model/CalcBienieResult';

@Injectable({
  providedIn: 'root'
})
export class EventsService {
  currentUser$ = new BehaviorSubject<User>(null);//текущий пользователь
  setCurrentUser(user: User) {
    this.currentUser$.next(user);
  }
  currentLanguage$ = new BehaviorSubject<string>(null);//выбранный язык приложения
  changeLanguage(selectedLanguage: string) {
    this.currentLanguage$.next(selectedLanguage);
  }
  currentRole$ = new BehaviorSubject<Role>(null);//выбранная роль
  changeRole(selectedRole: Role) {
    this.currentRole$.next(selectedRole);
  }
  currentAppVersion$ = new BehaviorSubject<string>(null);//текущая версия приложения
  changeAppVersion(currentAppVersion: string) {
    this.currentAppVersion$.next(currentAppVersion);
  }
  closeSettings$ = new BehaviorSubject<boolean>(false);//закрытие окна настроек
  onCloseSettings() {
    this.closeSettings$.next(true);
  }
  changeUser$ = new BehaviorSubject<boolean>(false);//смена пользователя (разлогивание)
  logout() {
    this.changeUser$.next(true);
  }
  resetCookie$ = new BehaviorSubject<boolean>(false);//сброс куков
  resetCookie() {
    this.resetCookie$.next(true);
  }

  searchBienieNameList$ = new BehaviorSubject<boolean>(true);//поиск списка расчетов
  onSearchBienieNameList() {
    this.searchBienieNameList$.next(true);
  }
  currentSelectedBienieName$ = new BehaviorSubject<BienieName>(null);//выбранный расчет в истории
  changeSelectedBienieName(selectedBienieName: BienieName) {
    this.currentSelectedBienieName$.next(selectedBienieName);
  }
  recalcSelectedBienieName$ = new BehaviorSubject<BienieName>(null);//повторить расчет выбранного расчета
  onRecalcSelectedBienieName(recalcSelectedBienieName: BienieName) {
    this.recalcSelectedBienieName$.next(recalcSelectedBienieName);
  }
  exportSelectedBienieName$ = new BehaviorSubject<BienieName>(null);//экспорт в Excel выбранного расчета
  onExportSelectedBienieName(exportSelectedBienieName: BienieName) {
    this.exportSelectedBienieName$.next(exportSelectedBienieName);
  }
  deleteSelectedBienieName$ = new BehaviorSubject<BienieName>(null);//удаление выбранного расчета
  onDeleteSelectedBienieName(deleteSelectedBienieName: BienieName) {
    this.deleteSelectedBienieName$.next(deleteSelectedBienieName);
  }

  detectChangeInputValueCalculate$ = new BehaviorSubject<boolean>(false);//обнаружение изменения во входных параметрах
  onDetectChangeInputValueCalculate() {
    this.detectChangeInputValueCalculate$.next(true);
  }
  calcBienieName$ = new BehaviorSubject<BienieName>(null);//рассчитать новые данные
  onCalcBienieName(calcBienieName: BienieName) {
    this.calcBienieName$.next(calcBienieName);
  }
  saveBienieName$ = new BehaviorSubject<BienieName>(null);//сохранение в бД нового расчета
  onSaveBienieName(saveBienieName: BienieName) {
    this.saveBienieName$.next(saveBienieName);
  }
  exportBienieName$ = new BehaviorSubject<BienieName>(null);//экспорт в Excel нового расчета
  onExportBienieName(exportBienieName: BienieName) {
    this.exportBienieName$.next(exportBienieName);
  }
  clearSquare$ = new BehaviorSubject<boolean>(false);//очистить введеные данные в квадраты
  onClearSquare() {
    this.clearSquare$.next(true);
  }

  calcBienieResult$ = new BehaviorSubject<CalcBienieResult>(null);//повторить расчет выбранного расчета
  setCalcBienieResult(calcBienieResult: CalcBienieResult) {
    this.calcBienieResult$.next(calcBienieResult);
  }
}
