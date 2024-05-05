import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Ingrediente } from './ingrediente';
import { IngredienteDetail } from './ingrediente-detail';

@Injectable({
  providedIn: 'root',
})
export class IngredienteService {
  private apiUrl: string = environment.baseUrl + 'ingredientes';

  constructor(private http: HttpClient) {}

  getIngredientes(): Observable<IngredienteDetail[]> {
    return this.http.get<IngredienteDetail[]>(this.apiUrl);
  }
}
