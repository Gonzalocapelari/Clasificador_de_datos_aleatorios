"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tarjeta = void 0;
var tarjeta = /** @class */ (function () {
    function tarjeta(primero, segundo, genero, ciudad, estado, pais, correo) {
        this.primero = primero;
        this.segundo = segundo;
        this.genero = genero;
        this.ciudad = ciudad;
        this.estado = estado;
        this.pais = pais;
        this.correo = correo;
        this.clasificacion = 0; //por defecto es gris
    }
    tarjeta.prototype.setClasif = function (n) {
        this.clasificacion = n;
    };
    tarjeta.prototype.getClasif = function () {
        return this.clasificacion;
    };
    tarjeta.prototype.getPrimero = function () {
        return this.primero;
    };
    tarjeta.prototype.getSegundo = function () {
        return this.segundo;
    };
    tarjeta.prototype.getGenero = function () {
        return this.genero;
    };
    tarjeta.prototype.getCiudad = function () {
        return this.ciudad;
    };
    tarjeta.prototype.getEstado = function () {
        return this.estado;
    };
    tarjeta.prototype.getPais = function () {
        return this.pais;
    };
    tarjeta.prototype.getCorreo = function () {
        return this.correo;
    };
    return tarjeta;
}());
exports.tarjeta = tarjeta;
;
