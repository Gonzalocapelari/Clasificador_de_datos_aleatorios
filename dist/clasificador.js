export class clasificador {
    constructor() {
        this.dominios = []; //dominions conocidos
        this.dominios = ['com', 'net', 'ar', 'yahoo', 'org', 'uk'];
    }
    clasificar(tarjeta) {
        if (tarjeta.getPais() == "United States") {
            tarjeta.setClasif('2'); //"High Priority Lead"
            return tarjeta;
        }
        else if (tarjeta.getPais() == "United Kingdom" && this.validarDominio(tarjeta.getCorreo())) {
            tarjeta.setClasif('1');
        }
        else {
            tarjeta.setClasif('0');
        }
    }
    validarDominio(correo) {
        //hacer logica de ver el dominio
        let inicio = correo.length - 5; //4 antes de q termine
        let cantidad = 5; //cant a sustraer
        let cadena = correo.slice(inicio, inicio + cantidad); //substract no se usa mas
        // cadena.substring o cadena.slice 
        for (let i = 0; i < this.dominios.length; i++) { //buble que recorre los dominios
            if (cadena.search(new RegExp(this.dominios[i], 'i')) > 0) {
                return true;
            }
            else {
                return false;
            }
        } //aca busco en la subcadena con search los valores q coincidan con mi vector
    }
}
// const clase = new clasificador()
// clase.validarDominio('pepe@gmail.web')
