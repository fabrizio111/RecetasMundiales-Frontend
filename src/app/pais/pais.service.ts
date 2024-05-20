import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { PaisDetail } from './pais-detail';

@Injectable({
  providedIn: 'root'
})
export class PaisService {
  private apiUrl: string = environment.baseUrl + 'paises';

  constructor(private http: HttpClient) { }

  getPaises(): Observable<PaisDetail[]> {
    return this.http.get<PaisDetail[]>(this.apiUrl);
  }

  getPais(id: string): Observable<PaisDetail> {
    return this.http.get<PaisDetail>(this.apiUrl + "/" + id);
  }

}