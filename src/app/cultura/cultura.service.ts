import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { CulturaDetail } from './cultura-detail';


@Injectable({
  providedIn: 'root'
})
export class CulturaService {
  private apiUrl: string = environment.baseUrl + 'culturas';

constructor(private http: HttpClient) { }

getCulturas(): Observable<CulturaDetail[]> {
  return this.http.get<CulturaDetail[]>(this.apiUrl);
}

getCultura(id:string): Observable<CulturaDetail> {
  return this.http.get<CulturaDetail>(this.apiUrl + "/" + id);
}

}
