import { Component, Input, OnInit } from '@angular/core';
import { RecetaDetail } from '../recetaDetail';
import { ActivatedRoute } from '@angular/router';
import { RecetaService } from '../receta.service';

@Component({
  selector: 'app-receta-detail',
  templateUrl: './receta-detail.component.html',
  styleUrls: ['./receta-detail.component.css'],
})
export class RecetaDetailComponent implements OnInit {
  recetaId!: string;
  @Input() recetaDetail!: RecetaDetail;

  constructor(
    private route: ActivatedRoute,
    private recetaService: RecetaService
  ) {}

  getReceta() {
    this.recetaService.getReceta(this.recetaId).subscribe((receta) => {
      this.recetaDetail = receta;
      this.sortComentarios();
    });
  }

  private sortComentarios() {
    if (this.recetaDetail && this.recetaDetail.comentarios) {
      this.recetaDetail.comentarios.sort((a, b) => {
        if (a.usuario.login < b.usuario.login) {
          return -1;
        } else if (a.usuario.login > b.usuario.login) {
          return 1;
        } else {
          return 0;
        }
      });
    }
  }

  ngOnInit() {
    if (this.recetaDetail === undefined) {
      this.recetaId = this.route.snapshot.paramMap.get('id')!;
      if (this.recetaId) {
        this.getReceta();
      }
    }
  }
}
