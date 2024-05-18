import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class YoutubeService {
  private url: string = 'https://www.googleapis.com/youtube/v3/search';
  private urlParams = new HttpParams()
    .set('part', 'snippet')
    .set('key', 'AIzaSyBHBM2eODbS2nDnvz7uVw_gxKDp831nyxE')
    .set('topicId', '/m/02wbm')
    .set('type', 'video')
    .set('videoEmbeddable', 'true')
    .set('maxResults', 5);

  constructor(private http: HttpClient, private sanitzer: DomSanitizer) {}

  getAssociatedVideos(q: string): Observable<any> {
    this.urlParams.set('q', q);
    const options = { params: this.urlParams };
    return this.http.get<any>(this.url, options);
  }

  getVideoSource(id: string): SafeResourceUrl {
    if (id != '') {
      const url = 'https://www.youtube.com/embed/' + id;
      return this.sanitzer.bypassSecurityTrustResourceUrl(url);
    } else {
      return '';
    }
  }
}
