import { obtenerTipo } from "./api.js";
import { multiplicador } from "./types.js";


document.getElementById("botonCalcular").addEventListener("click", calcular);
async function calcular () {
let pokemon1 = document.getElementById("pokemon1").value;
let pokemon2 = document.getElementById("pokemon2").value;
let tipos1 = await obtenerTipo(pokemon1.trim().toLowerCase());
let tipos2 = await obtenerTipo(pokemon2.trim().toLowerCase());

//let existe1 = await comprobante(pokemon1);
//let existe2 = await comprobante(pokemon2);

if (!tipos1 || !tipos2) {
    document.getElementById("solucion").innerHTML = "Error de pokemon, no encontrado";
        return;
    } 
let texto = "";
for (let i = 0; i < tipos1.length; i++) {
    let mult = multiplicador(tipos1[i], tipos2);
    texto += `${tipos1[i]} contra ${pokemon2}: x${mult}<br>`;
}
    document.getElementById("solucion").innerHTML = texto;
/*if (tipos1 && tipos2) {    
    document.getElementById("solucion").innerHTML=`<p>El pokemon 1 es ${pokemon1}<br>El pokemon 2 es ${pokemon2}</p>`
} else {
    document.getElementById("solucion").innerHTML=`Error de pokemon, no encontrado`
}*/
}