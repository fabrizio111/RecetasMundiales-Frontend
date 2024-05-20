import { Component, Input, OnInit } from '@angular/core';
import { YoutubeService } from './youtube.service';
import { SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-youtube',
  templateUrl: './youtube.component.html',
  styleUrls: ['./youtube.component.css'],
})
export class YoutubeComponent implements OnInit {
  videos: any = {};
  @Input() keyword: string = 'recetas faciles caseras';
  error: string = '';

  constructor(private youtubeService: YoutubeService) {}

  getAssociatedVideos(keyword: string): void {
    this.keyword = keyword;
    this.youtubeService.getAssociatedVideos(keyword).subscribe(
      (videos) => {
        this.videos = videos;
      },
      (err) => {
        this.error = err;
      }
    );
  }

  getVideoSource(id: string): SafeResourceUrl {
    return this.youtubeService.getVideoSource(id);
  }

  ngOnInit(): void {
    this.getAssociatedVideos(this.keyword);
  }
}
