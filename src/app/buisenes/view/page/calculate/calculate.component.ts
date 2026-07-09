import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {BienieIzdelie} from '../../../data/model/dto/impl/BienieIzdelie';
import {TranslateService} from '@ngx-translate/core';
import {BienieIzdelieService} from '../../../data/service/Impl/bienie-izdelie.service';
import {OpenDialogService} from '../../../data/service/Optionalservice/open-dialog.service';
import {A1, C, RadarColor} from '../../../../app.constant';
import {EventsService} from '../../../data/service/Optionalservice/events.service';
import {BienieName} from '../../../data/model/dto/impl/BienieName';
import {BienieData} from '../../../data/model/dto/impl/BienieData';
import {BienieResult} from '../../../data/model/dto/impl/BienieResult';
import {BienieInterimResult} from '../../../data/model/dto/impl/BienieInterimResult';
import {CalcBienieResult} from '../../../data/model/CalcBienieResult';

@Component({
  selector: 'app-calculate',
  templateUrl: './calculate.component.html',
  styleUrls: ['./calculate.component.css']
})
export class CalculateComponent implements OnInit {
  readonly squareTitleA1: string = A1;
  readonly squareTitleC: string = C;
  readonly colorA1: string = RadarColor.A1;
  readonly colorC: string = RadarColor.C;
  readonly ticksMin: number[] = [-0.02, -0.02];
  currentBienieIzdelieList: BienieIzdelie[];
  currentBienieIzdelie: BienieIzdelie;
  saveAndExportIsAllowed: boolean;
  recalcBienieName: BienieName;
  calcBienieName: BienieName;
  calcBienieResult: CalcBienieResult;
  fgBienieName: FormGroup;

  constructor(private translateService: TranslateService,
              private openDialogService: OpenDialogService,
              private eventsService: EventsService,
              private bienieIzdelieService: BienieIzdelieService) {
  }

  ngOnInit(): void {
    this.initDefaultValue();
    this.initFgBienieName();
    this._onFgBienieName();
    this._onDetectChangeInputValueCalculate();
    this._onCloseSettings();
    this._recalcSelectedBienieName();
    this._getCalcBienieResult();
  }
  //установка начальных значений переменных
  initDefaultValue(): void {
    if (!this.currentBienieIzdelieList) this.currentBienieIzdelieList = [];
    if (!this.currentBienieIzdelie) this.currentBienieIzdelie = null;
    this.getBienieIzdelieList();
    this.saveAndExportIsAllowed = false;
    if (!this.recalcBienieName) this.recalcBienieName = new BienieName();
    this.recalcBienieName.bienieDataList.push(new BienieData(1));
    this.recalcBienieName.bienieDataList.push(new BienieData(2));
    if (!this.calcBienieName) this.calcBienieName = new BienieName();
    if (!this.calcBienieResult) this.calcBienieResult = null;
  }
  //инициализация реактивной форм группы
  initFgBienieName(): void {
    this.fgBienieName = new FormGroup({
      shifr: new FormControl({value: this.recalcBienieName.bienieIzdelie.shifr, disabled: false}, [Validators.required]),
      engineNumber: new FormControl({value: this.recalcBienieName.engineNumber, disabled: false}, [Validators.required]),
      rotorNumber: new FormControl({value: this.recalcBienieName.rotorNumber, disabled: false}, [Validators.required]),
      valNumber: new FormControl({value: this.recalcBienieName.valNumber, disabled: false}, [Validators.required])
    });
  }
  //подписка на изменение fc в fgBienieName
  _onFgBienieName() {
    const fcNameShifr: string = 'shifr';
    //выбор изделие из списка
    this.fgBienieName.get(fcNameShifr).valueChanges.subscribe(izdelieShifrResult => {
      let selectedBienieIzdelie = this.currentBienieIzdelieList.find(bienieIzdelie => {
        return bienieIzdelie.shifr === izdelieShifrResult;
      });
      if (!this.currentBienieIzdelie || !selectedBienieIzdelie || selectedBienieIzdelie.id != this.currentBienieIzdelie.id) {
        this.currentBienieIzdelie = selectedBienieIzdelie;
        this.eventsService.onDetectChangeInputValueCalculate();
      }
    });
  }
  //подписка на обнаружения изменений во входных параметрах для расчета
  _onDetectChangeInputValueCalculate() {
    this.eventsService.detectChangeInputValueCalculate$.subscribe(detectChangeInputValueCalculate => {
      if (detectChangeInputValueCalculate) this.saveAndExportIsAllowed = false;
    });
  }
  //подписка на закрытие окна настроек
  _onCloseSettings() {
    this.eventsService.closeSettings$.subscribe(signalAboutCloseSettings => {
      if (signalAboutCloseSettings) {
        this.getBienieIzdelieList();
        this.eventsService.onDetectChangeInputValueCalculate();
      }
    });
  }
  //подписка на повторный расчет выбранного расчета в истории
  _recalcSelectedBienieName() {
    this.eventsService.recalcSelectedBienieName$.subscribe(recalcSelectedBienieName => {
      if (recalcSelectedBienieName) {
        this.recalcBienieName = recalcSelectedBienieName;
        //todo при повторном нажатии на рекалк у нас не обновляются квадратики, надо исправить, но как???
        this.saveAndExportIsAllowed = false;
        this.fgBienieName.reset();
        this.fgBienieName.get('shifr').setValue(this.recalcBienieName.bienieIzdelie.shifr);
        //если надо чтоб заполнялись все поля, то добавить
        // this.fgBienieName.patchValue(recalcSelectedBienieName);
      }
    });
  }
  //подписка на получение результата
  _getCalcBienieResult(): void {
    this.eventsService.calcBienieResult$.subscribe(calcBienieResult => {
      this.calcBienieName.bienieResultList = [];
      this.calcBienieName.bienieInterimResultList = [];
      this.calcBienieResult = calcBienieResult;
      if (calcBienieResult) {
        this.calcBienieName.bienieResultList.push(
          new BienieResult(calcBienieResult.calcBienieMeasurement.sumVector,
            calcBienieResult.calcBienieMeasurement.angleSumVector,
            calcBienieResult.calcBienieMeasurement.disbalance,
            calcBienieResult.calcBienieMeasurement.disbalance1,
            calcBienieResult.calcBienieMeasurement.disbalance2,
            calcBienieResult.calcBienieMeasurement.angleWeight,
            calcBienieResult.calcBienieMeasurement.massWeight,
            calcBienieResult.calcBienieMeasurement.massWeight1,
            calcBienieResult.calcBienieMeasurement.massWeight2));
        calcBienieResult.calcBienieSquareList.forEach(calcBS => {
          this.calcBienieName.bienieInterimResultList.push(
            new BienieInterimResult(calcBS.square, calcBS.sumX, calcBS.sumY, calcBS.vector, calcBS.angle));
        });
      }
      //todo делать ли явную передачу заполненного calcBienieName в компонент Body, сейчас т.к. сылка остается,
      // то действия по добавлению bienieResultList и bienieInterimResultList уходят в Body т.к. там сылка есть на этот объект
    });
  }
  //получить список изделий
  getBienieIzdelieList(): void {
    this.bienieIzdelieService.getAll().subscribe(bienieIzdelieListResult => {
      if (bienieIzdelieListResult) this.currentBienieIzdelieList = bienieIzdelieListResult;
    });
  }
  //получить идентификаторы обязательности заполнения поля
  isRequired(fcName: string, returnBoolean: boolean = false): any {
    let fcRequired = this.fgBienieName.get(fcName).hasValidator(Validators.required);
    return returnBoolean ? fcRequired : (fcRequired ? ' *' : '');
  }
  //получение названия изделия
  getBienieIzdelieViewName(bienieIzdelie: BienieIzdelie): string {
    return this.translateService.instant('TEXT.BIENIE-IZDELIE') + " " + bienieIzdelie.shifr + " (" + bienieIzdelie.name + ")";
  }
  //изменение доступности сохранять и экспортировать расчет
  changeSaveAndExport(): boolean {
    return this.saveAndExportIsAllowed && this.fgBienieName.valid;
  }
  //нажали выполнить расчет
  onClickCalculate(): void {
    if (this.fgBienieName.get('shifr').valid) {
      this.saveAndExportIsAllowed = true;
      this.calcBienieName.bienieIzdelie = this.currentBienieIzdelie;
      this.eventsService.onCalcBienieName(this.calcBienieName);
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.CONDITIONS-NOT-MET'));
    }
  }
  //нажали на сохранить в базу
  onClickSave(): void {
    if (this.changeSaveAndExport()) {
      this.calcBienieName.bienieIzdelie = this.currentBienieIzdelie;//уже выполнено поидее в onClickCalculate
      this.calcBienieName.engineNumber = this.fgBienieName.get('engineNumber').value;
      this.calcBienieName.rotorNumber = this.fgBienieName.get('rotorNumber').value;
      this.calcBienieName.valNumber = this.fgBienieName.get('valNumber').value;
      this.calcBienieName.date = new Date();
      this.calcBienieName.username = 'Некто Нектович';//todo потом, при запуске с авторизацией, это удалить
      this.eventsService.onSaveBienieName(this.calcBienieName);
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.CONDITIONS-NOT-MET'));
    }
  }
  //нажали на экспорт в Excel
  onClickExportExcel(): void {
    if (this.changeSaveAndExport()) {
      this.onClickSave();
      this.eventsService.onExportBienieName(this.calcBienieName);
    } else {
      this.openDialogService.openInformationDialog(this.translateService.instant('ERROR.ATTENTION'),
        this.translateService.instant('TEXT.CONDITIONS-NOT-MET'));
    }
  }
  //нажали очистку полей ввода
  onClickClear(): void {
    this.fgBienieName.reset();
    this.eventsService.onClearSquare();
  }
  //изменение ввода замеров
  onChangeBienieData(bienieData: BienieData): void {
    let indexBienieData = this.calcBienieName.bienieDataList.findIndex(bD => bD.square == bienieData.square);
    indexBienieData == -1 ?
      this.calcBienieName.bienieDataList.push(bienieData) :
      this.calcBienieName.bienieDataList.splice(indexBienieData, 1, bienieData);
  }
}
