import {Component, Input, OnInit} from '@angular/core';
import {CalcBienieResult} from '../../../data/model/CalcBienieResult';
import {TranslateService} from '@ngx-translate/core';
import {ChartConfiguration, ChartType} from 'chart.js';
import {EventsService} from '../../../data/service/Optionalservice/events.service';

@Component({
  selector: 'app-radar-chart-result',
  templateUrl: './radar-chart-result.component.html',
  styleUrls: ['./radar-chart-result.component.css']
})
export class RadarChartResultComponent implements OnInit {
  radarChartType: ChartType = 'radar';
  radarChartAroundLabels: string[];
  radarChartOptions: ChartConfiguration<'radar'>['options'] = {responsive: false};
  radarChartDatasets: ChartConfiguration<'radar'>['data']['datasets'];
  calcBienieResult: CalcBienieResult;

  colors: string[];
  @Input('colors')
  set setColors(colors: string[]) {
    this.colors = colors;
    this.createChart();
  }

  constructor(private translateService: TranslateService,
              private eventsService: EventsService) { }

  ngOnInit(): void {
    this._getCalcBienieResult();
  }
  _getCalcBienieResult(): void {
    this.eventsService.calcBienieResult$.subscribe(calcBienieResult => {
      this.calcBienieResult = calcBienieResult;
      this.createChart();
    })
  }

  createChart(): void {
    if (this.calcBienieResult && this.colors) {
      this.radarChartAroundLabels = [];
      this.radarChartDatasets = [];
      const dataShlitc = [];
      const dataPoverh = [];
      const dataResult = [];
      for (let i = 0; i < 360; i++) {
        if (i % 10 === 0){
          this.radarChartAroundLabels.push((i).toString());
        } else {
          this.radarChartAroundLabels.push('');
        }
        dataShlitc.push(0);
        dataPoverh.push(0);
        dataResult.push(0);
      }
      const datas = [];
      const labels = [];
      labels.push(this.translateService.instant('RESULT.VECTOR-SHLITC'));
      const angleShitc = this.calcBienieResult.calcBienieSquareList[0].angle;
      dataShlitc[angleShitc + 1] = this.calcBienieResult.calcBienieSquareList[0].vector;
      datas.push(dataShlitc);
      labels.push(this.translateService.instant('RESULT.VECTOR-POVERH'));
      const anglePoverh = this.calcBienieResult.calcBienieSquareList[1].angle;
      dataPoverh[anglePoverh + 1] = this.calcBienieResult.calcBienieSquareList[1].vector;
      datas.push(dataPoverh);
      labels.push(this.translateService.instant('RESULT.RESULT'));
      const angleResult = this.calcBienieResult.calcBienieMeasurement.angleSumVector;
      dataResult[angleResult + 1] = this.calcBienieResult.calcBienieMeasurement.sumVector;
      datas.push(dataResult);
      if (datas.length == labels.length && datas.length == this.colors.length) {
        datas.forEach((data, index) => {
          this.radarChartDatasets.push({
            data: datas[index],
            label: labels[index],
            backgroundColor: this.colors[index].replace(')', ', 0.2)'),
            borderColor: this.colors[index],
            pointBackgroundColor: this.colors[index]
          });
        });
      }
    }
  }
}
