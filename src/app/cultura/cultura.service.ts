import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Cultura } from './cultura';


@Injectable({
  providedIn: 'root'
})
export class CulturaService {
  private apiUrl: string = environment.baseUrl + 'culturas';

constructor(private http: HttpClient) { }

getCulturas(): Observable<Cultura[]> {
  return this.http.get<Cultura[]>(this.apiUrl);
}

}
