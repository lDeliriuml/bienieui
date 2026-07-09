import {Component, Input} from '@angular/core';
import {BienieName} from '../../../data/model/dto/impl/BienieName';

@Component({
  selector: 'app-view-bienie-result',
  templateUrl: './view-bienie-result.component.html',
  styleUrls: ['./view-bienie-result.component.css']
})
export class ViewBienieResultComponent {
  @Input()
  bienieName: BienieName;
}
