export class tarjeta{
primero:string;
segundo:string;
genero:string;

ciudad:string;
estado:string;
pais:string;

clasificacion:string;
correo:string;
constructor(arreglo:string[]) {
        this.primero = arreglo[0];
        this.segundo = arreglo[1];
        this.genero = arreglo[2];
        this.ciudad = arreglo[3];
        this.estado = arreglo[4];
        this.pais = arreglo[5];
        this.correo = arreglo[6];
        this.clasificacion = '0'; //por defecto es gris
    }

setClasif(n:string){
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
