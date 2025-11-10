"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clasificador = void 0;
var clasificador = /** @class */ (function () {
    function clasificador() {
        this.dominios = []; //dominions conocidos
        this.dominios = ['.com', '.net', '.ar', '.ru', '.org', 'uk'];
    }
    clasificador.prototype.clasificar = function (tarjeta) {
        if (tarjeta.getPais() == "United States") {
            tarjeta.setClasif(2); //"High Priority Lead"
            return tarjeta;
        }
        else if (tarjeta.getPais() != "United States" && this.validarDominio(tarjeta.getCorreo())) {
            tarjeta.setClasif(1);
        }
        else {
            tarjeta.setClasif(0);
        }
    };
    clasificador.prototype.validarDominio = function (correo) {
        //hacer logica de ver el dominio
        var inicio = correo.length - 4; //4 antes de q termine
        var cantidad = 4; //cant a sustraer
        var cadena = correo.slice(inicio, inicio + cantidad); //substract no se usa mas
        // cadena.substring o cadena.slice 
        for (var i = 0; i < this.dominios.length; i++) { //buble que recorre los dominios
            if (cadena.search(new RegExp(this.dominios[i], 'i')) > 0) {
                return true;
            }
            else {
                return false;
            }
        } //aca busco en la subcadena con search los valores q coincidan con mi vector
    };
    return clasificador;
}());
exports.clasificador = clasificador;
var clase = new clasificador();
clase.validarDominio('pepe@gmail.web');
