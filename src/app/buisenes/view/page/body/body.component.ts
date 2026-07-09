import {Component, OnInit} from '@angular/core';
import {BienieName} from '../../../data/model/dto/impl/BienieName';
import {TranslateService} from '@ngx-translate/core';
import {CalcBienieResult} from '../../../data/model/CalcBienieResult';
import {EventsService} from '../../../data/service/Optionalservice/events.service';
import {CalcBienieData} from '../../../data/model/CalcBienieData';
import {OpenDialogService} from '../../../data/service/Optionalservice/open-dialog.service';
import {CalcService} from '../../../data/service/Impl/calc.service';
import {FileAction} from '../../../../util/FileAction';
import {ReportService} from '../../../data/service/Impl/report.service';
import {DELAY_TIME, DialogResult, RadarColor} from '../../../../app.constant';
import {BienieNameService} from '../../../data/service/Impl/bienie-name.service';
import {debounceTime} from 'rxjs/operators';

@Component({
  selector: 'app-body',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.css']
})
export class BodyComponent implements OnInit {
  readonly radarColor: RadarColor[] = [RadarColor.A1, RadarColor.C, RadarColor.RESULT];
  currentSelectedBienieName: BienieName;
  calcBienieName: BienieName;
  calcBienieDataList: CalcBienieData[];
  calcBienieResultTmp: CalcBienieResult;
  calcBienieResult: CalcBienieResult;

  constructor(private translateService: TranslateService,
              private openDialogService: OpenDialogService,
              private eventsService: EventsService,
              private reportService: ReportService,
              private calcService: CalcService,
              private bienieNameService: BienieNameService) {
  }

  ngOnInit(): void {
    this.initDefaultValue();
    this._changeSelectedBienieName();
    this._exportSelectedBienieName();
    this._deleteSelectedBienieName();
    this._onDetectChangeInputValueCalculate();
    this._calcBienieName();
    this._saveBienieName();
    this._exportBienieName();
  }
  //установка начальных значений переменных
  initDefaultValue(): void {
    if (!this.currentSelectedBienieName) this.currentSelectedBienieName = null;
    if (!this.calcBienieName) this.calcBienieName = null;
    if (!this.calcBienieDataList) this.calcBienieDataList = [];
    if (!this.calcBienieResultTmp) this.calcBienieResultTmp = null;
    if (!this.calcBienieResult) this.calcBienieResult = null;
  }

  //подписка на изменений выбранного расчета в истории
  _changeSelectedBienieName() {
    this.eventsService.currentSelectedBienieName$.subscribe(currentSelectedBienieName => {
      this.currentSelectedBienieName = currentSelectedBienieName;
    });
  }
  //подписка на экспорт в Excel выбранного расчета в истории
  _exportSelectedBienieName() {
    this.eventsService.exportSelectedBienieName$.subscribe(exportSelectedBienieName => {
      if (exportSelectedBienieName) this.exportExcel(exportSelectedBienieName);
    });
  }
  //подписка на удаление выбранного расчета в истории
  _deleteSelectedBienieName() {
    this.eventsService.deleteSelectedBienieName$.subscribe(deleteSelectedBienieName => {
      if (deleteSelectedBienieName) {
        this.openDialogService.openConfirmDialog(
          this.translateService.instant('TEXT.DELETE-BIENIE-NAME') + ": " + deleteSelectedBienieName.id,
          this.translateService.instant('TEXT.DELETE')).closed.subscribe(dialogResult => {
          if (dialogResult === DialogResult.CONFIRM)
            this.bienieNameService.delete(deleteSelectedBienieName.id).subscribe(deleteBienieNameResult => {
              if (deleteBienieNameResult) this.eventsService.onSearchBienieNameList();
            }, error => {
              this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
              console.log('Произошла какая-то ошибка при удалении записи из истории. Искать в функции _deleteSelectedBienieName в BodyComponent');
            });
        }, error => {
          this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
          console.log('Произошла какая-то ошибка при подтверждении удаления. Искать в функции _deleteSelectedBienieName в BodyComponent');
        });
      }
    })
  }

  //подписка на обнаружения изменений во входных параметрах для расчета
  _onDetectChangeInputValueCalculate() {
    this.eventsService.detectChangeInputValueCalculate$.pipe(debounceTime(DELAY_TIME)).subscribe(detectChangeInputValueCalculate => {
      if (detectChangeInputValueCalculate) {
        this.calcBienieName = null;
        this.calcBienieResult = null;
        this.eventsService.setCalcBienieResult(this.calcBienieResult);
      }
    });
  }
  //подписка на сохранение в БД нвого расчета
  _calcBienieName() {
    this.eventsService.calcBienieName$.subscribe(calcBienieName => {
      if (calcBienieName) {
        this.calcBienieName = calcBienieName;
        this.onCalc(this.calcBienieName);
      }
    });
  }
  //подписка на сохранение в БД нового расчета
  _saveBienieName() {
    this.eventsService.saveBienieName$.subscribe(saveBienieName => {
      if (saveBienieName) {
        this.calcBienieName = saveBienieName;
        this.bienieNameService.create(this.calcBienieName).subscribe(result => {
          if (result) this.eventsService.onSearchBienieNameList();
        }, error => {
          this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
          console.log('Произошла какая-то ошибка при сохранении расчета. Искать в функции _saveBienieName в BodyComponent');
        });
      }
    });
  }
  //подписка на экспорт в Excel нового расчета
  _exportBienieName() {
    this.eventsService.exportBienieName$.subscribe(exportBienieName => {
      if (exportBienieName) this.exportExcel(exportBienieName);
    })
  }

  //выполнить расчет
  onCalc(bienieName: BienieName): void {
    this.calcBienieResultTmp = new CalcBienieResult(bienieName.bienieIzdelie);
    bienieName.bienieDataList.forEach(bienieData => {
      const bienieDataTmp = {};
      bienieDataTmp[0] = bienieData.b0;
      bienieDataTmp[45] = bienieData.b45;
      bienieDataTmp[90] = bienieData.b90;
      bienieDataTmp[135] = bienieData.b135;
      bienieDataTmp[180] = bienieData.b180;
      bienieDataTmp[225] = bienieData.b225;
      bienieDataTmp[270] = bienieData.b270;
      bienieDataTmp[315] = bienieData.b315;
      if (!this.calcBienieResultTmp.calcBienieDataList) this.calcBienieResultTmp.calcBienieDataList = [];
      this.calcBienieResultTmp.calcBienieDataList.push(new CalcBienieData(bienieData.square));
      this.calcBienieResultTmp.calcBienieDataList.find(s => s.square === bienieData.square).data = bienieDataTmp;
    });

    this.calcService.calc(this.calcBienieResultTmp).subscribe(calcBienieResult => {
      if (calcBienieResult) {
        this.eventsService.setCalcBienieResult(calcBienieResult);
        this.calcBienieResult = calcBienieResult;
      } else {
        console.log('Произошла какая-то ошибка при получении результата. Искать в функции onCalc в BodyComponent');
      }
    }, error => {
      this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
      console.log('Произошла какая-то ошибка при получении результата. Искать в функции onCalc в BodyComponent');
    });
  }
  //экспорт в Excel
  exportExcel(bienieName: BienieName): void {
    this.reportService.doReport(bienieName).subscribe(result => {
      if (result) {
        const fileName = result.headers.get('content-disposition').match(/.*filename=\"?([^;\"]+)\"?.*/);
        const data = result.body;
        FileAction.downloadFile(fileName[1], data);
      } else {
        this.openDialogService.openInformationDialog("ВНИМАНИЕ!", "Тут с сервера должен по сути прийти файл с отчетом, но стоит заглушка");
      }
    }, error => {
      this.openDialogService.openExceptionDialog(this.translateService.instant('ERROR.EXCEPTION'), error);
      console.log('Произошла какая-то ошибка при выполнении экспорта в Excel. Искать в функции exportExcel в BodyComponent');
    });
  }
}

