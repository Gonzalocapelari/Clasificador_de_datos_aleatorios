var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export class lectorApi {
    constructor() {
        this.contenido = []; // por que tan complicado un vector... {-}_{-}
        this.url = 'https://randomuser.me/api/';
    }
    getUsuarioApi() {
        return __awaiter(this, void 0, void 0, function* () {
            this.respuestaHTTP = yield fetch(this.url);
            //recibe el httm en respuesta
            this.respuesta = yield this.respuestaHTTP.json();
            this.contenido[0] = this.respuesta.results[0].name.first;
            this.contenido[1] = this.respuesta.results[0].name.last;
            this.contenido[2] = this.respuesta.results[0].gender;
            this.contenido[3] = this.respuesta.results[0].location.city;
            this.contenido[4] = this.respuesta.results[0].location.state;
            this.contenido[5] = this.respuesta.results[0].location.country;
            this.contenido[6] = this.respuesta.results[0].email;
            return this.contenido;
        });
    }
}
