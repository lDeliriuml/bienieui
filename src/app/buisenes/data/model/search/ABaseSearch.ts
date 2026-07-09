import {IBaseSearch} from "./IBaseSearch";
import {
  DEFAULT_PAGE_NUMBER,
  DEFAULT_PAGE_SIZE,
  DEFAULT_SORT_COLUMN,
  DEFAULT_SORT_DIRECTION
} from "../../../../app.constant";

export class ABaseSearch implements IBaseSearch{
  name: string = "";
  pageNumber: number = DEFAULT_PAGE_NUMBER;
  pageSize: number = DEFAULT_PAGE_SIZE;
  sortColumn: string = DEFAULT_SORT_COLUMN;
  sortDirection: string = DEFAULT_SORT_DIRECTION;
}
