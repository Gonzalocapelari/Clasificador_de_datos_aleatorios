export class lectorApi{
    contenido: string[] = []; // por que tan complicado un vector... {-}_{-}
    url:string;
    respuesta:any
    respuestaHTTP:any
    constructor(){
    this.url = 'https://randomuser.me/api/' 
    }

   async getUsuarioApi(){
this.respuestaHTTP=await fetch(this.url)
 //recibe el httm en respuesta
this.respuesta = await this.respuestaHTTP.json()

this.contenido[0]=this.respuesta[0].name.first;
this.contenido[1]=this.respuesta[0].name.second;
this.contenido[2]=this.respuesta[0].gender;
this.contenido[3]=this.respuesta[0].city;
this.contenido[4]=this.respuesta[0].state;
this.contenido[5]=this.respuesta[0].country;
this.contenido[6]=this.respuesta[0].email

return this.contenido;
    }
}