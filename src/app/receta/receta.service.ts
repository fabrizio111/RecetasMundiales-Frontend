import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { RecetaDetail } from './recetaDetail';

@Injectable({
  providedIn: 'root'
})
export class RecetaService {
  private apiUrl: string = environment.baseUrl + 'recetas';

  constructor(private http: HttpClient) { }

  getRecetas(): Observable<RecetaDetail[]> {
    return this.http.get<RecetaDetail[]>(this.apiUrl);
  }

  getReceta(id: string): Observable<RecetaDetail> {
    return this.http.get<RecetaDetail>(this.apiUrl + "/" + id);
  }

}
