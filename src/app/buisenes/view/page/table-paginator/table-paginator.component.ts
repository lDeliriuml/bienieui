import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {ABaseSearch} from '../../../data/model/search/ABaseSearch';

@Component({
  selector: 'app-table-paginator',
  templateUrl: './table-paginator.component.html',
  styleUrls: ['./table-paginator.component.css']
})
export class TablePaginatorComponent implements OnInit {
  @Input()
  objectSearch: ABaseSearch;
  @Input()
  totalFoundedObjects: number;
  @Output()
  objectSearchOutput: EventEmitter<ABaseSearch> = new EventEmitter<ABaseSearch>();

  constructor() {
  }

  ngOnInit(): void {
  }

  //public get - для использования переменных в коде html
  get PageSize() {
    return PageSize;
  }

  //получить список стринговых значений из enum
  getPageSizeList(): any[] {
    return Object.values(PageSize).filter(key => typeof key === 'string');
  }

  //получить корректное отображение номеров страниц типа '1-5 из 50'
  getCurrentElementNumbers(pageNumber: number, pageSize: number, totalElements: number): string {
    if (totalElements < pageSize || totalElements < pageNumber * pageSize) return ((pageNumber - 1) * pageSize) + 1 + '-' + totalElements;
    return ((pageNumber - 1) * pageSize) + 1 + '-' + pageNumber * pageSize;
  }

  //нажали на кнопку сменить страницу
  onClickPageChanged(pageChange: any): void {
    if (this.objectSearch.pageNumber !== (pageChange - 1)) {
      this.objectSearch.pageNumber = pageChange - 1;
      this.objectSearchOutput.emit(this.objectSearch);
    }
  }

  //выбрали другое кол-во элементов на странице
  onClickPageSizeChanged(pageSizeChange: any): void {
    if (this.objectSearch.pageSize !== pageSizeChange) {
      this.objectSearch.pageNumber = 0;
      this.objectSearch.pageSize = pageSizeChange;
      this.objectSearchOutput.emit(this.objectSearch);
    }
  }
}

//enum для кол-ва страниц, сделан тут, чтобы переносить в другие проекты без особых изменений
export enum PageSize {
  "V5" = 5,
  "V10" = 10,
  "V25" = 25
}
