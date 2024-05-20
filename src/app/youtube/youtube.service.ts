import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class YoutubeService {
  private url: string = 'https://www.googleapis.com/youtube/v3/search';

  constructor(private http: HttpClient, private sanitzer: DomSanitizer) {}

  getAssociatedVideos(q: string): Observable<any> {
    const urlParams = new HttpParams()
      .set('part', 'snippet')
      .set('key', 'AIzaSyAInw29dREi277RsOMmTlHmFlxOzyNyGSc')
      .set('q', q)
      .set('topicId', '/m/02wbm')
      .set('type', 'video')
      .set('videoEmbeddable', 'true')
      .set('maxResults', 5)
      .set('relevanceLanguage', 'en')
      .set('order', 'relevance');
    const options = { params: urlParams };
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
