var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { tarjeta } from './tarjeta.js'; // Ruta al otro archivo
import { lectorApi } from './lectorApi.js';
import { clasificador } from './clasificador.js';
// let tarjet = new tarjeta(a,b,c,d,e,f,g);
const divprincipal = document.getElementById('c1');
const cantidadTarjetas = 6;
const arraytarjetas = [];
let lector = new lectorApi();
let indice = 0;
const clasificator = new clasificador();
function generarTarjeta() {
    return __awaiter(this, void 0, void 0, function* () {
        const usuarios = yield lector.getUsuarioApi(); //Espera que el lector haga sus cosas y lo guarda en una variable
        console.log("Usuario recibido:", usuarios);
        arraytarjetas.push(new tarjeta(usuarios)); //despues ya si le meto el dato bien
        clasificator.clasificar(arraytarjetas[indice]);
        //yo queria hacer arraytarjetas.push(new tarjeta(lector.getUsuarioApi())) lo cual es incorrecto por que espera un promise
        // Creamos la columna
        const col = document.createElement('div');
        col.className = 'col s12 m6';
        // Creamos la tarjeta principal
        const card = document.createElement('div');
        switch (arraytarjetas[indice].getClasif()) {
            case '0':
                card.className = 'card grey darken-1';
                break;
            case '1':
                card.className = 'card blue darken-1';
                break;
            case '2':
                card.className = 'card green darken-1';
                break;
            default:
                card.className = 'card grey lighten-1'; // color por defecto
                break;
        }
        // --- Contenido principal ---
        const cardContent = document.createElement('div');
        cardContent.className = 'card-content white-text';
        const cardTitle = document.createElement('span');
        cardTitle.className = 'card-title';
        cardTitle.textContent = arraytarjetas[indice].getPrimero() + " " + arraytarjetas[indice].getSegundo(); // ← acá después lo reemplazás
        const cardText = document.createElement('p');
        cardText.innerHTML = arraytarjetas[indice].getCiudad() + "<br>" + arraytarjetas[indice].getGenero() + "<br>" + arraytarjetas[indice].getPais() + "<br>" + arraytarjetas[indice].getCorreo(); // ← lo mismo acá
        // Agregamos título y texto al contenido
        cardContent.appendChild(cardTitle);
        cardContent.appendChild(cardText);
        // --- Sección de acciones ---
        const cardAction = document.createElement('div');
        cardAction.className = 'card-action';
        //   const link1 = document.createElement('a');
        //   link1.href = '#';
        //   link1.textContent = 'Primer enlace'; // ← después lo reemplazo
        //   const link2 = document.createElement('a');
        //   link2.href = '#';
        //   link2.textContent = 'Segundo enlace'; // ← opcional
        // Agregolos enlaces a la acción
        //   cardAction.appendChild(link1);
        //   cardAction.appendChild(link2);
        // --- Armado jerarquía completa ---
        card.appendChild(cardContent);
        card.appendChild(cardAction);
        col.appendChild(card);
        // Finalmente, insertamos todo en el contenedor principal
        divprincipal === null || divprincipal === void 0 ? void 0 : divprincipal.appendChild(col);
        indice++;
    });
}
document.addEventListener('DOMContentLoaded', () => __awaiter(void 0, void 0, void 0, function* () {
    for (let i = 0; i < cantidadTarjetas; i++) {
        yield generarTarjeta();
    }
}));
