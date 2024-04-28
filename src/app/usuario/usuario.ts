export class Usuario {
  id: number;
  login: string;
  urlFotoPerfil: string;
  bio: string;
  nacionalidad: string;

  constructor(id: number,
    login: string,
    urlFotoPerfil: string,
    bio: string, nacionalidad: string){
      this.id = id;
      this.login = login;
      this.urlFotoPerfil = urlFotoPerfil;
      this.bio = bio;
      this.nacionalidad = nacionalidad;
    }
}
