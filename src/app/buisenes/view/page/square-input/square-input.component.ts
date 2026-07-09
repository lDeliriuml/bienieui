import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {EventsService} from '../../../data/service/Optionalservice/events.service';
import {BienieData} from '../../../data/model/dto/impl/BienieData';

@Component({
  selector: 'app-square-input',
  templateUrl: './square-input.component.html',
  styleUrls: ['./square-input.component.css']
})
export class SquareInputComponent implements OnInit {
  bienieDataResult: BienieData;
  fgSquare: FormGroup;

  @Input()
  squareTitle: string;
  bienieData: BienieData;
  @Input('bienieData')
  set setCalcBienieData(bienieData: BienieData) {
    if (bienieData) {
      this.bienieData = bienieData;
      if (this.fgSquare) this.fgSquare.patchValue(this.bienieData);
    }
  }
  @Output()
  bienieDataOutput: EventEmitter<BienieData> = new EventEmitter<BienieData>();

  constructor(private eventsService: EventsService) {
  }

  ngOnInit(): void {
    this.initDefaultValue();
    this.initFgSquare();
    this._onFgSquare();
    this._onClearSquare();
  }

  //установка начальных значений переменных
  initDefaultValue(): void {
    if (!this.squareTitle) this.squareTitle = 'square-name-default';
    if (!this.bienieDataResult) this.bienieDataResult = null;
  }

  //инициализация реактивной форм группы
  initFgSquare(): void {
    this.fgSquare = new FormGroup({
      b0: new FormControl({value: this.bienieData.b0, disabled: false}, [Validators.required]),
      b45: new FormControl({value: this.bienieData.b45, disabled: false}, [Validators.required]),
      b90: new FormControl({value: this.bienieData.b90, disabled: false}, [Validators.required]),
      b135: new FormControl({value: this.bienieData.b135, disabled: false}, [Validators.required]),
      b180: new FormControl({value: this.bienieData.b180, disabled: false}, [Validators.required]),
      b225: new FormControl({value: this.bienieData.b225, disabled: false}, [Validators.required]),
      b270: new FormControl({value: this.bienieData.b270, disabled: false}, [Validators.required]),
      b315: new FormControl({value: this.bienieData.b315, disabled: false}, [Validators.required])
    });
    this.onSaveChangeCalcBienieData();
  }

  //подписка на изменение fc в fgTask
  _onFgSquare() {
    this.fgSquare.valueChanges.subscribe(fgValueListResult => {
      Object.keys(fgValueListResult).forEach(key => {
        //при вводе 01 приходит значение 1, так что 0 сам по себе просто отсекается
        if (fgValueListResult[key] == null) this.fgSquare.get(key).setValue(0);
      });
      this.onSaveChangeCalcBienieData();
      this.eventsService.onDetectChangeInputValueCalculate();
    });
  }

  //подписка на очищение введеных значений замеров
  _onClearSquare() {
    this.eventsService.clearSquare$.subscribe(clearSquareResult => {
      if (clearSquareResult) this.fgSquare.reset();
    });
  }

  //сохранение введеных значений замеров
  onSaveChangeCalcBienieData(): void {
    if (!this.bienieDataResult) this.bienieDataResult = new BienieData(this.bienieData.square);
    Object.keys(this.fgSquare.controls).forEach(fcName => {
      this.bienieDataResult[fcName] = this.fgSquare.get(fcName).value;
    });
    this.bienieDataOutput.emit(this.bienieDataResult);
  }
}
