import {Component, Input} from '@angular/core';
import {CalcBienieSquare} from '../../../data/model/CalcBienieSquare';
import {ChartConfiguration, ChartType} from 'chart.js';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-radar-chart',
  templateUrl: './radar-chart.component.html',
  styleUrls: ['./radar-chart.component.css']
})
export class RadarChartComponent {
  radarChartType: ChartType = 'radar';
  radarChartAroundLabels: string[];
  radarChartOptions: ChartConfiguration<'radar'>['options'];
  radarChartDatasets: ChartConfiguration<'radar'>['data']['datasets'];
  ticks = {};

  @Input('minMaxStepSize')
  set setMinMaxStepSize(minMaxStepSize: number) {
    if (minMaxStepSize)
    {
      this.ticks = {suggestedMin: minMaxStepSize, suggestedMax: minMaxStepSize};
      this.radarChartOptions = {responsive: true, scales: {r: this.ticks}};
    }
  }

  title: string;
  @Input('title')
  set setTitle(title: string) {
    this.title = title;
    this.createChart();
  }

  color: string;
  @Input('color')
  set setColor(color: string) {
    this.color = color;
    this.createChart();
  }

  bienieSquare: CalcBienieSquare;
  @Input('bienieSquare')
  set setBienieSquare(bienieSquare: CalcBienieSquare) {
    this.bienieSquare = bienieSquare;
    this.createChart();
  }

  constructor(private translateService: TranslateService) { }

  ngOnInit(): void {
  }

  createChart(): void {
    if (this.title && this.color && this.bienieSquare && this.ticks) {
      this.radarChartAroundLabels = [];
      this.radarChartDatasets = [];
      let data = [];
      for (let key in this.bienieSquare.calcBienieAngleInSquareMap) {
        this.radarChartAroundLabels.push(key);
        data.push(this.bienieSquare.calcBienieAngleInSquareMap[key].vector);
      }
      this.radarChartDatasets.push({
        data: data,
        label: this.translateService.instant('TEXT.TITLE-' + this.title.toUpperCase()),
        pointBackgroundColor: this.color,
        borderColor: this.color,
        backgroundColor: this.color.replace(')', ', 0.2)')
      });
    }
  }
}
