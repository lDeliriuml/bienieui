import { Injectable } from '@angular/core';
import {CRUDBienieIzdelieService} from '../CRUDService/Impl/crudbienie-izdelie.service';
import {SearchBienieIzdelieService} from '../SearchService/Impl/search-bienie-izdelie.service';
import {BienieIzdelie} from '../../model/dto/impl/BienieIzdelie';
import {Observable} from 'rxjs';
import {SearchBienieIzdelie} from '../../model/search/Imp/SearchBienieIzdelie';

@Injectable({
  providedIn: 'root'
})
export class BienieIzdelieService {
  constructor(private crudBienieIzdelieService: CRUDBienieIzdelieService,
              private searchBienieIzdelieService: SearchBienieIzdelieService) {
  }

  create(bienieIzdelie: BienieIzdelie): Observable<BienieIzdelie> {
    return this.crudBienieIzdelieService.create(bienieIzdelie);
  }
  //вроде не используется нигде
  read(id: number): Observable<BienieIzdelie> {
    return this.crudBienieIzdelieService.read(id);
  }

  update(bienieIzdelie: BienieIzdelie): Observable<BienieIzdelie> {
    return this.crudBienieIzdelieService.update(bienieIzdelie);
  }

  delete(id: number): Observable<BienieIzdelie> {
    return this.crudBienieIzdelieService.delete(id);
  }

  searchPage(bienieIzdelieSearch: SearchBienieIzdelie): Observable<any> {
    return this.searchBienieIzdelieService.searchPage(bienieIzdelieSearch);
  }

  getAll(): Observable<BienieIzdelie[]> {
    return this.searchBienieIzdelieService.getAll();
  }
}
