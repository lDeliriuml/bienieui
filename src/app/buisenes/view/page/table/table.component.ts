import {Component, Input, Output, EventEmitter, OnInit} from '@angular/core';
import {IBaseDTO} from '../../../data/model/dto/IBaseDTO';
import {ABaseSearch} from '../../../data/model/search/ABaseSearch';
import {DEFAULT_SORT_COLUMN, DEFAULT_SORT_DIRECTION} from '../../../../app.constant';
import {SortingConfig} from '../../../../util/SortingConfig';
import {BienieName} from '../../../data/model/dto/impl/BienieName';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements OnInit {
  objectList: any[];
  @Input('objectList')
  set setObjectList(objectList: IBaseDTO[]) {
    this.objectList = [];
    if (objectList && objectList.length > 0) this.objectList = objectList;
  }
  @Input()
  objectSearch: ABaseSearch;
  @Input()
  totalFoundedObjects: number;
  @Input()
  fieldNameList: string[];
  @Input()
  selectedObject: IBaseDTO;
  @Output()
  selectedObjectOutput: EventEmitter<IBaseDTO> = new EventEmitter<IBaseDTO>()
  @Output()
  objectSearchOutput: EventEmitter<ABaseSearch> = new EventEmitter<ABaseSearch>()

  constructor() {
  }

  ngOnInit(): void {
    this.initDefaultValue();
  }

  //установка начальных значений переменных
  initDefaultValue(): void {
    if (!this.selectedObject) this.selectedObject = null;
    if (!this.fieldNameList) this.fieldNameList = [];
    if (!this.objectList) this.objectList = [];
    if (!this.totalFoundedObjects) this.totalFoundedObjects = 0;
    if (!this.objectSearch) this.objectSearch = new ABaseSearch();
  }

  //выбрали элемент в таблице
  onClickSelectElement(element: IBaseDTO) {
    this.selectedObject != element ? this.selectedObject = element : this.selectedObject = null;
    this.selectedObjectOutput.emit(this.selectedObject)
  }

  //изменили колонку/метод сортировки
  onClickSortChanged(fieldName: string): void {
    this.objectSearch.pageNumber = 0;
    if (fieldName) {// важен порядок: сперва направление, потом поле
      let sortColumnTemp;
      let sortDirectionTemp;
      if (fieldName.indexOf(this.objectSearch.sortColumn) === -1) {
        sortDirectionTemp = SortingConfig.selectSortDirection(null);
        sortColumnTemp = fieldName;
      } else {
        sortDirectionTemp = SortingConfig.selectSortDirection(this.objectSearch.sortDirection);
        if (!sortDirectionTemp) {
          sortColumnTemp = DEFAULT_SORT_COLUMN;
          sortDirectionTemp = DEFAULT_SORT_DIRECTION;
        } else {
          sortColumnTemp = fieldName;
        }
      }
      this.objectSearch.sortColumn = sortColumnTemp;
      this.objectSearch.sortDirection = sortDirectionTemp;
    }
    this.objectSearchOutput.emit(this.objectSearch);
  }

  //изменили что-то в table-paginator
  onPageChanged(objectSearch: ABaseSearch): void {
    this.objectSearch = objectSearch;
    this.objectSearchOutput.emit(this.objectSearch);
  }

  //проверяем является ли заданное поле в задании датой
  checkColumnHeaderNameForDate(headerName: string): string {
    //instanceof - позволяет проверить, принадлежит ли объект указанному классу
    let headerNameList: any[] = [];
    if (this.objectList && this.objectList.length > 0)
      headerNameList = Object.keys(new BienieName()).filter(key => new BienieName()[key] instanceof Date);
    if (headerNameList.find(headerNameTemp => headerNameTemp === headerName))
      return headerName;
    else
      return null;
  }
}
