export class lectorApi{
    contenido: string[] = []; // por que tan complicado un vector... {-}_{-}
    url:string;
    respuesta:any
    respuestaHTTP:any
    constructor(){
    this.url = 'https://randomuser.me/api/' 
    }

   async getUsuarioApi():Promise<string[]>{
this.respuestaHTTP=await fetch(this.url)
 //recibe el httm en respuesta
this.respuesta = await this.respuestaHTTP.json()

this.contenido[0] = this.respuesta.results[0].name.first;
this.contenido[1] = this.respuesta.results[0].name.last;
this.contenido[2] = this.respuesta.results[0].gender;
this.contenido[3] = this.respuesta.results[0].location.city;
this.contenido[4] = this.respuesta.results[0].location.state;
this.contenido[5] = this.respuesta.results[0].location.country;
this.contenido[6] = this.respuesta.results[0].email;
return this.contenido;
    }
}