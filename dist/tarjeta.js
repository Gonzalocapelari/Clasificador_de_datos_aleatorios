export class tarjeta {
    constructor(arreglo) {
        this.primero = arreglo[0];
        this.segundo = arreglo[1];
        this.genero = arreglo[2];
        this.ciudad = arreglo[3];
        this.estado = arreglo[4];
        this.pais = arreglo[5];
        this.correo = arreglo[6];
        this.clasificacion = '0'; //por defecto es gris
    }
    setClasif(n) {
        this.clasificacion = n;
    }
    getClasif() {
        return this.clasificacion;
    }
    getPrimero() {
        return this.primero;
    }
    getSegundo() {
        return this.segundo;
    }
    getGenero() {
        return this.genero;
    }
    getCiudad() {
        return this.ciudad;
    }
    getEstado() {
        return this.estado;
    }
    getPais() {
        return this.pais;
    }
    getCorreo() {
        return this.correo;
    }
}
;
