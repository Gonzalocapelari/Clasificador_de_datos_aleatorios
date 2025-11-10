export class tarjeta{
primero:string;
segundo:string;
genero:string;

ciudad:string;
estado:string;
pais:string;

clasificacion:number;
correo:string;
constructor(primero: string, segundo: string, genero: string, ciudad: string, estado: string, pais: string, correo: string  ) {
        this.primero = primero;
        this.segundo = segundo;
        this.genero = genero;
        this.ciudad = ciudad;
        this.estado = estado;
        this.pais = pais;
        this.correo = correo;
        this.clasificacion = 0; //por defecto es gris
    }

setClasif(n:number){
    this.clasificacion=n;
}
getClasif(){
    return this.clasificacion;
}

getPrimero():string{
    return this.primero;
}
getSegundo():string{
    return this.segundo;
}
getGenero():string{
    return this.genero
}
getCiudad():string{
    return this.ciudad;
}
getEstado():string{
    return this.estado
}
getPais():string{
    return this.pais;
}
getCorreo():string{
    return this.correo
}

};
