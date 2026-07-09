import { Injectable } from '@angular/core';
import {CRUDBienieNameService} from '../CRUDService/Impl/crudbienie-name.service';
import {SearchBienieNameService} from '../SearchService/Impl/search-bienie-name.service';
import {BienieName} from '../../model/dto/impl/BienieName';
import {Observable} from 'rxjs';
import {SearchBienieName} from '../../model/search/Imp/SearchBienieName';

@Injectable({
  providedIn: 'root'
})
export class BienieNameService {

  constructor(private crudBienieNameService: CRUDBienieNameService,
              private searchBienieNameService: SearchBienieNameService) { }

  create(bienieName: BienieName): Observable<BienieName> {
    return this.crudBienieNameService.create(bienieName);
  }
//вроде не используется нигде
  read(id: number): Observable<BienieName> {
    return this.crudBienieNameService.read(id);
  }
//вроде не используется нигде
  update(bienieName: BienieName): Observable<BienieName> {
    return this.crudBienieNameService.update(bienieName);
  }

  delete(id: number): Observable<BienieName> {
    return this.crudBienieNameService.delete(id);
  }

  searchPage(bienieNameSearch: SearchBienieName): Observable<any> {
    return this.searchBienieNameService.searchPage(bienieNameSearch);
  }
//вроде не используется нигде
  getAll(): Observable<BienieName[]> {
    return this.searchBienieNameService.getAll();
  }
}
