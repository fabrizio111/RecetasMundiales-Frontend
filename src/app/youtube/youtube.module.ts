import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { YoutubeComponent } from './youtube.component';

@NgModule({
  imports: [CommonModule],
  declarations: [YoutubeComponent],
  exports: [YoutubeComponent],
})
export class YoutubeModule {}
