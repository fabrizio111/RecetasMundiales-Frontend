import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { UsuarioDetail } from './usuarioDetail';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private apiUrl: string = environment.baseUrl + 'usuarios';

  constructor(private http: HttpClient) { }

  getUsuarios(): Observable<UsuarioDetail[]> {
    return this.http.get<UsuarioDetail[]>(this.apiUrl);
  }

  getUsuario(id: string): Observable<UsuarioDetail> {
    return this.http.get<UsuarioDetail>(this.apiUrl + "/" + id);
  }

  filterUsuariosByRecipesCount(minRecipes: number): Observable<UsuarioDetail[]> {
    return this.http.get<UsuarioDetail[]>(this.apiUrl +"/filterByRecipeCount?minRecipes=" + minRecipes);
  }

}
